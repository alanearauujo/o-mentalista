#!/usr/bin/env python3
"""Ferramentas do banco de perguntas de O Mentalista.

O arquivo dados/perguntas.json é a fonte de verdade. Este script:
  validar   confere todas as regras e sai com erro se algo estiver errado
  gerar     valida e escreve src/dados/perguntas.ts (usado pelo jogo)
  stats     mostra quantas perguntas há por nível, tipo e spoiler

Uso:
  python ferramentas/perguntas.py validar
  python ferramentas/perguntas.py gerar
  python ferramentas/perguntas.py stats
"""
from __future__ import annotations

import json
import sys
import unicodedata
from collections import Counter
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
JSON_PATH = RAIZ / "dados" / "perguntas.json"
TS_PATH = RAIZ / "src" / "dados" / "perguntas.ts"

NIVEIS = {"f": "Recruta", "m": "Agente", "d": "Consultor", "l": "Mentalista"}
TIPOS = {"m": "múltipla escolha", "v": "verdadeiro ou falso", "o": "ordenar"}
MAX_EXPLICACAO = 180


def hash_js(texto: str) -> str:
    """Mesmo hash que o jogo usa para dar um id estável a cada pergunta.

    Reproduz em Python: let h=5381; for (const c of s) h=(h*33 ^ c.charCodeAt(0))>>>0; h.toString(36)
    """
    h = 5381
    for ch in texto:
        unidade = ord(ch) if ord(ch) <= 0xFFFF else 0xD800 + ((ord(ch) - 0x10000) >> 10)
        h = ((h * 33) ^ unidade) & 0xFFFFFFFF
    digitos = "0123456789abcdefghijklmnopqrstuvwxyz"
    if h == 0:
        return "0"
    s = ""
    while h:
        h, r = divmod(h, 36)
        s = digitos[r] + s
    return s


def _normal(t: str) -> str:
    t = unicodedata.normalize("NFKD", t.lower())
    return "".join(c for c in t if c.isalnum())


def validar(perguntas: list[dict]) -> list[str]:
    """Devolve a lista de erros encontrados (vazia quando está tudo certo)."""
    erros: list[str] = []
    vistos: dict[str, int] = {}
    ids: dict[str, int] = {}
    for i, p in enumerate(perguntas, 1):
        onde = f"pergunta {i}"
        texto = p.get("pergunta", "")
        if p.get("nivel") not in NIVEIS:
            erros.append(f"{onde}: nível inválido {p.get('nivel')!r}")
        tipo = p.get("tipo")
        if tipo not in TIPOS:
            erros.append(f"{onde}: tipo inválido {tipo!r}")
        if not isinstance(texto, str) or len(texto.strip()) < 8:
            erros.append(f"{onde}: texto da pergunta vazio ou curto demais")
            continue
        if not texto.rstrip().endswith(("?", ".")):
            erros.append(f"{onde}: deve terminar com ? ou .")
        if tipo == "v":
            if not isinstance(p.get("resposta"), bool):
                erros.append(f"{onde}: verdadeiro ou falso precisa de 'resposta' true/false")
        elif tipo in ("m", "o"):
            ops = p.get("opcoes")
            if not isinstance(ops, list) or len(ops) != 4:
                erros.append(f"{onde}: precisa de exatamente 4 opções")
            elif len({_normal(o) for o in ops}) != 4:
                erros.append(f"{onde}: há opções repetidas")
            elif any(not str(o).strip() for o in ops):
                erros.append(f"{onde}: há opção vazia")
        exp = p.get("explicacao", "")
        if not exp or not exp.strip():
            erros.append(f"{onde}: falta a explicação")
        elif len(exp) > MAX_EXPLICACAO:
            erros.append(f"{onde}: explicação com {len(exp)} caracteres (máximo {MAX_EXPLICACAO})")
        chave = _normal(texto)
        if chave in vistos:
            erros.append(f"{onde}: repete a pergunta {vistos[chave]}")
        vistos[chave] = i
        pid = hash_js(texto)
        if pid in ids:
            erros.append(f"{onde}: id {pid} colide com a pergunta {ids[pid]}")
        ids[pid] = i
    return erros


def carregar(caminho: Path = JSON_PATH) -> list[dict]:
    dados = json.loads(caminho.read_text(encoding="utf-8"))
    return dados["perguntas"]


def para_ts(perguntas: list[dict]) -> str:
    linhas = []
    for p in perguntas:
        quarto = p["resposta"] if p["tipo"] == "v" else p["opcoes"]
        # o id vai pronto, calculado do texto em português: assim a versão traduzida
        # do jogo reconhece as mesmas perguntas já vistas
        item = [p["nivel"], p["tipo"], p["pergunta"], quarto, p["explicacao"], 1 if p.get("spoiler") else 0, hash_js(p["pergunta"])]
        linhas.append("  " + json.dumps(item, ensure_ascii=False) + ",")
    corpo = "\n".join(linhas)
    return (
        "/* GERADO por ferramentas/perguntas.py a partir de dados/perguntas.json.\n"
        "   Não edite à mão: mude o JSON e rode `python ferramentas/perguntas.py gerar`. */\n"
        f"const RAW: LinhaPergunta[] = [\n{corpo}\n];\n"
    )


def stats(perguntas: list[dict]) -> str:
    por_nivel = Counter(p["nivel"] for p in perguntas)
    por_tipo = Counter(p["tipo"] for p in perguntas)
    spoilers = sum(1 for p in perguntas if p.get("spoiler"))
    out = [f"Total: {len(perguntas)} perguntas ({spoilers} com spoiler)"]
    out += [f"  {NIVEIS[k]:<11} {por_nivel.get(k, 0)}" for k in NIVEIS]
    out += [f"  {TIPOS[k]:<20} {por_tipo.get(k, 0)}" for k in TIPOS]
    return "\n".join(out)


def main(argv: list[str]) -> int:
    cmd = argv[1] if len(argv) > 1 else "validar"
    perguntas = carregar()
    erros = validar(perguntas)
    if erros:
        print(f"{len(erros)} problema(s) em {JSON_PATH.relative_to(RAIZ)}:")
        for e in erros:
            print("  -", e)
        return 1
    if cmd == "validar":
        print(f"OK: {len(perguntas)} perguntas válidas.")
    elif cmd == "gerar":
        TS_PATH.parent.mkdir(parents=True, exist_ok=True)
        TS_PATH.write_text(para_ts(perguntas), encoding="utf-8")
        print(f"Gerado {TS_PATH.relative_to(RAIZ)} com {len(perguntas)} perguntas.")
    elif cmd == "stats":
        print(stats(perguntas))
    else:
        print(__doc__)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
