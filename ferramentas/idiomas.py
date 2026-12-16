#!/usr/bin/env python3
"""Traduções do jogo (inglês e espanhol).

O código e os textos são escritos em português. Este script não muda o código:
no build, ele lê o JavaScript compilado (dist/) e o index.html, acha cada texto
visível e gera cópias traduzidas em en/ e es/.

  python ferramentas/idiomas.py extrair   atualiza i18n/catalogo.json com os textos novos
  python ferramentas/idiomas.py faltando  lista o que ainda não foi traduzido
  python ferramentas/idiomas.py gerar     escreve en/ e es/ (o build.py chama isto)

i18n/en.json e i18n/es.json: {"texto em português": "tradução"}. O que não estiver
traduzido continua em português, então nada quebra quando surge um texto novo.
"""
from __future__ import annotations

import hashlib
import json
import re
import shutil
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
I18N = RAIZ / "i18n"
IDIOMAS = {"en": "en", "es": "es"}
HTML_LANG = {"en": "en", "es": "es"}

# ---------------------------------------------------------------- lexer de JS
REGEX_ANTES = set("(,=:[!&|?{};+-*%<>~^")
PALAVRAS_REGEX = {"return", "typeof", "case", "in", "of", "new", "delete", "void", "throw", "else", "do"}


def pedacos_js(src: str):
    """Devolve (ini, fim, aspas) de cada string e de cada trecho fixo de template.
    ini/fim delimitam só o conteúdo (sem as aspas); aspas é ' " ou `."""
    out = []
    n = len(src)

    def codigo(i: int, fecha: str | None) -> int:
        """Lê código a partir de i até achar `fecha` no nível zero ('}' dentro de ${})."""
        prof = 0
        ultimo = ""  # último caractere significativo
        palavra = ""
        while i < n:
            c = src[i]
            if c in " \t\r\n":
                i += 1
                continue
            if c == "/" and i + 1 < n and src[i + 1] == "/":
                j = src.find("\n", i)
                i = n if j < 0 else j
                continue
            if c == "/" and i + 1 < n and src[i + 1] == "*":
                j = src.find("*/", i + 2)
                i = n if j < 0 else j + 2
                continue
            if c in "'\"":
                j = i + 1
                while j < n and src[j] != c:
                    j += 2 if src[j] == "\\" else 1
                out.append((i + 1, j, c))
                i = j + 1
                ultimo, palavra = c, ""
                continue
            if c == "`":
                i = template(i + 1)
                ultimo, palavra = "`", ""
                continue
            if c == "/" and (ultimo == "" or ultimo in REGEX_ANTES or palavra in PALAVRAS_REGEX):
                j = i + 1
                classe = False
                while j < n:
                    d = src[j]
                    if d == "\\":
                        j += 2
                        continue
                    if d == "[":
                        classe = True
                    elif d == "]":
                        classe = False
                    elif d == "/" and not classe:
                        break
                    elif d == "\n":
                        break
                    j += 1
                j += 1
                while j < n and src[j].isalpha():
                    j += 1
                i = j
                ultimo, palavra = "/", ""
                continue
            if c == "{":
                prof += 1
            elif c == "}":
                if prof == 0 and fecha == "}":
                    return i
                prof -= 1
            if c.isalnum() or c in "_$":
                palavra = palavra + c if (ultimo and (ultimo.isalnum() or ultimo in "_$")) else c
            else:
                palavra = ""
            ultimo = c
            i += 1
        return i

    def template(i: int) -> int:
        ini = i
        while i < n:
            c = src[i]
            if c == "\\":
                i += 2
                continue
            if c == "`":
                out.append((ini, i, "`"))
                return i + 1
            if c == "$" and i + 1 < n and src[i + 1] == "{":
                out.append((ini, i, "`"))
                i = codigo(i + 2, "}") + 1
                ini = i
                continue
            i += 1
        return i

    codigo(0, None)
    return out


ESC = {"n": "\n", "t": "\t", "r": "\r", "\\": "\\", "'": "'", '"': '"', "`": "`", "$": "$", "0": "\0"}


def desescapar(s: str) -> str:
    def f(m: re.Match) -> str:
        c = m.group(1)
        if c.startswith("u"):
            return chr(int(c[1:].strip("{}"), 16))
        if c.startswith("x"):
            return chr(int(c[1:], 16))
        return ESC.get(c, c)
    return re.sub(r"\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|.)", f, s, flags=re.S)


def escapar(s: str, aspas: str) -> str:
    s = s.replace("\\", "\\\\").replace("\n", "\\n")
    s = s.replace(aspas, "\\" + aspas)
    if aspas == "`":
        s = s.replace("${", "\\${")
    return s


# ---------------------------------------------------------------- o que é texto visível
TAG = re.compile(r"(<[^<>]*>)")
ATRIB = re.compile(r'\b(title|aria-label|placeholder|alt|content)="([^"]*)"')
FORA = re.compile(r"=>|\bfunction\b|var\(|rgba?\(|\d+px|#[0-9a-fA-F]{3}|https?:|\.js\b|\.css\b|\.png\b|\.wasm\b|Bearer|application/|serif|Arial|Georgia|monospace|^[.#\[]|^\s*[a-z-]+:|::|\bdata-|\bclass=|^[a-z]+(-[a-z]+)+$")
TECLAS = {"Enter", "Escape", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Tab", "Space", "Backspace",
          "GET", "POST", "PUT", "OPTIONS", "Authorization", "Content-Type", "CBI", "FBI", "Go", "TypeScript", "JSON"}
SOLTAS = {  # palavras minúsculas soltas que aparecem na tela
    "janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro",
    "dezembro", "sobe", "cai", "jogador", "jogadores", "moedas", "pts", "dias", "rodadas", "acertos", "pontos", "de",
    "em", "e", "ou", "momentos", "perguntas", "vistas", "disponível", "agora", "hoje", "ontem", "ligado", "desligado",
    "biblioteca", "adega", "estufa", "garagem", "cozinha"}


def visivel(s: str) -> bool:
    t = s.strip()
    if not t or not re.search(r"[A-Za-zÀ-ÿ]", t) or len(t) > 4000:
        return False
    if t in TECLAS or FORA.search(t):
        return False
    if " " not in t:
        if t in SOLTAS or t == "pt-BR":
            return True
        if re.fullmatch(r"[A-ZÀ-Ú][a-zà-ÿ]+[.!?:…]?|[A-ZÀ-Ú]{2,}[A-ZÀ-Ú.!?]*|[A-ZÀ-Ú][a-zà-ÿ]+(-[a-zà-ÿ]+)+", t):
            return True
        if re.search(r"[À-ÿ]", t) and re.fullmatch(r"[A-Za-zÀ-ÿ.,!?:…]+", t):
            return True
        return False
    return True


def segmentos(texto: str):
    """Quebra um texto com HTML em pedaços traduzíveis: (ini, fim) no texto."""
    pos = 0
    for parte in TAG.split(texto):
        if parte.startswith("<") and parte.endswith(">"):
            for m in ATRIB.finditer(parte):
                if m.group(1) != "content" or len(m.group(2)) > 20:
                    yield pos + m.start(2), pos + m.end(2)
        else:
            t = parte.strip()
            if t:
                a = pos + parte.index(t)
                yield a, a + len(t)
        pos += len(parte)


def textos_js(src: str):
    for ini, fim, aspas in pedacos_js(src):
        bruto = src[ini:fim]
        txt = desescapar(bruto)
        for a, b in segmentos(txt):
            if visivel(txt[a:b]):
                yield txt[a:b]


def textos_html(html: str):
    corpo = re.sub(r"<script\b.*?</script>|<style\b.*?</style>|<svg\b.*?</svg>|<!--.*?-->", lambda m: " " * len(m.group(0)), html, flags=re.S)
    for a, b in segmentos(corpo):
        t = corpo[a:b]
        if visivel(t):
            yield t


def arquivos_js():
    return sorted((RAIZ / "dist").rglob("*.js"))


# ---------------------------------------------------------------- comandos
def ler(nome: str) -> dict:
    """catalogo.json vem do disco; en.json/es.json são montados dos lotes em i18n/lotes/*.py,
    cada um com uma lista T de (português, inglês, espanhol)."""
    if nome in ("en.json", "es.json"):
        col = 1 if nome == "en.json" else 2
        out: dict[str, str] = {}
        for lote in sorted((I18N / "lotes").glob("*.py")):
            ns: dict = {}
            exec(lote.read_text(encoding="utf-8"), ns)
            for linha in ns["T"]:
                if linha[col] and linha[col] != linha[0]:
                    out[linha[0]] = linha[col]
        return out
    p = I18N / nome
    return json.loads(p.read_text(encoding="utf-8")) if p.exists() else {}


def extrair() -> None:
    vistos: dict[str, str] = {}
    for f in arquivos_js():
        for t in textos_js(f.read_text(encoding="utf-8")):
            vistos.setdefault(t, f.relative_to(RAIZ).as_posix())
    for t in textos_html((RAIZ / "index.html").read_text(encoding="utf-8")):
        vistos.setdefault(t, "index.html")
    I18N.mkdir(exist_ok=True)
    (I18N / "catalogo.json").write_text(json.dumps(vistos, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{len(vistos)} textos, {sum(map(len, vistos))} caracteres.")
    for l in IDIOMAS:
        tr = ler(f"{l}.json")
        print(f"  {l}: {sum(1 for t in vistos if t in tr)} traduzidos")


def faltando(lingua: str = "en") -> None:
    cat = ler("catalogo.json")
    tr = ler(f"{lingua}.json")
    for t, onde in cat.items():
        if t not in tr:
            print(json.dumps([onde, t], ensure_ascii=False))


def traduzir_texto(txt: str, tr: dict) -> str:
    partes = []
    pos = 0
    for a, b in segmentos(txt):
        trecho = txt[a:b]
        novo = tr.get(trecho)
        if novo is not None and visivel(trecho):
            partes.append(txt[pos:a])
            partes.append(novo)
            pos = b
    partes.append(txt[pos:])
    return "".join(partes)


CAMPO_INTERNO = re.compile(r"[{,]\s*(l|ir|id|sim|nao|k|e|p|tipo|lugar|base)\s*:\s*$")


def interno(src: str, ini: int) -> bool:
    """Strings que o código usa como chave (nome de cenário, id de nó...) nunca são traduzidas."""
    return bool(CAMPO_INTERNO.search(src[max(0, ini - 40):ini - 1]))


CONECTIVOS = {"e", "de", "em", "ou", "a", "o"}


def traduzir_js(src: str, tr: dict) -> str:
    pedacos = sorted(pedacos_js(src), key=lambda p: p[0], reverse=True)
    for ini, fim, aspas in pedacos:
        if aspas != "`" and interno(src, ini):
            continue
        bruto = src[ini:fim]
        txt = desescapar(bruto)
        if txt in CONECTIVOS:
            continue  # "e", "de" sozinhos são chaves internas; na tela vêm com espaço em volta
        novo = traduzir_texto(txt, tr)
        if novo != txt:
            src = src[:ini] + escapar(novo, aspas) + src[fim:]
    return src


def traduzir_html(html: str, tr: dict, lingua: str) -> str:
    # protege scripts, estilos e svgs; traduz o resto
    guard: list[str] = []

    def guarda(m: re.Match) -> str:
        guard.append(m.group(0))
        return f"\0{len(guard) - 1}\0"
    corpo = re.sub(r"<script\b.*?</script>|<style\b.*?</style>|<svg\b.*?</svg>|<!--.*?-->", guarda, html, flags=re.S)
    corpo = traduzir_texto(corpo, tr)
    corpo = re.sub(r"\0(\d+)\0", lambda m: guard[int(m.group(1))], corpo)
    corpo = corpo.replace('<html lang="pt-BR"', f'<html lang="{HTML_LANG[lingua]}"', 1)
    # os arquivos compartilhados ficam um nível acima
    corpo = re.sub(r'(href|src)="(css/|icones/|config\.js|manifest\.webmanifest)', r'\1="../\2', corpo)
    # arquivo à parte (gerado em gerar), não <script> embutido: a CSP do site bloqueia código embutido
    cabeca = '<script src="dist/idioma.js"></script>\n'
    corpo = corpo.replace("<script src=\"../config.js", cabeca + "<script src=\"../config.js", 1)
    return corpo


def gerar() -> None:
    for lingua in IDIOMAS:
        tr = {k: v for k, v in ler(f"{lingua}.json").items() if v}
        destino = RAIZ / lingua
        if destino.exists():
            shutil.rmtree(destino)
        for f in arquivos_js():
            alvo = destino / f.relative_to(RAIZ)
            alvo.parent.mkdir(parents=True, exist_ok=True)
            alvo.write_text(traduzir_js(f.read_text(encoding="utf-8"), tr), encoding="utf-8")
        srv = {k[6:]: v for k, v in tr.items() if k.startswith("__srv:")}
        (destino / "dist" / "idioma.js").write_text(f'window.RAIZ="../";window.TRAD={json.dumps(srv, ensure_ascii=False)};\n', encoding="utf-8")
        html = traduzir_html((RAIZ / "index.html").read_text(encoding="utf-8"), tr, lingua)
        # o JS traduzido é outro arquivo: versão pelo conteúdo dele, não pelo do português
        def versao(m: re.Match) -> str:
            arq = destino / m.group(1)
            v = hashlib.sha256(arq.read_bytes()).hexdigest()[:8] if arq.exists() else "0"
            return f'src="{m.group(1)}?v={v}"'
        html = re.sub(r'src="(dist/[^"?]+)(?:\?v=[0-9a-f]*)?"', versao, html)
        (destino / "index.html").write_text(html, encoding="utf-8")
        feitos = sum(1 for k in ler("catalogo.json") if k in tr)
        print(f"{lingua}/: {feitos} textos traduzidos")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "gerar"
    {"extrair": extrair, "gerar": gerar, "faltando": lambda: faltando(*(sys.argv[2:3] or ["en"]))}[cmd]()
