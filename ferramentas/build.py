#!/usr/bin/env python3
"""Build completo do jogo, igual no Windows, no Mac, no Linux e no GitHub Actions.

  python ferramentas/build.py          gera perguntas, compila TypeScript e o motor em Go
  python ferramentas/build.py testes   roda todos os testes (Python e Go) e a checagem de tipos
  python ferramentas/build.py servir   abre o jogo em http://localhost:8000 (o motor em Go precisa disso)
"""
from __future__ import annotations

import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent


def rodar(cmd: list[str], **kw) -> None:
    print("$", " ".join(cmd))
    subprocess.run(cmd, cwd=RAIZ, check=True, shell=os.name == "nt" and cmd[0] in ("npx", "tsc"), **kw)


def tsc() -> list[str]:
    local = RAIZ / "node_modules" / ".bin" / ("tsc.cmd" if os.name == "nt" else "tsc")
    if local.exists():
        return [str(local)]
    return ["tsc"] if shutil.which("tsc") else ["npx", "--yes", "tsc"]


def build() -> None:
    rodar([sys.executable, "ferramentas/perguntas.py", "gerar"])
    shutil.rmtree(RAIZ / "dist", ignore_errors=True)
    rodar(tsc() + ["-p", "."])
    if shutil.which("go"):
        env = dict(os.environ, GOOS="js", GOARCH="wasm")
        (RAIZ / "wasm").mkdir(exist_ok=True)
        rodar(["go", "build", "-trimpath", "-ldflags=-s -w", "-o", "wasm/motor.wasm", "./motor"], env=env)
        goroot = subprocess.run(["go", "env", "GOROOT"], capture_output=True, text=True, check=True).stdout.strip()
        for origem in (Path(goroot) / "lib" / "wasm" / "wasm_exec.js", Path(goroot) / "misc" / "wasm" / "wasm_exec.js"):
            if origem.exists():
                shutil.copy(origem, RAIZ / "wasm" / "wasm_exec.js")
                break
    else:
        print("Go não encontrado: mantive o motor.wasm que já estava na pasta wasm/.")
    versionar_index()
    gerar_sw()
    rodar([sys.executable, "ferramentas/idiomas.py", "extrair"])
    rodar([sys.executable, "ferramentas/idiomas.py", "gerar"])
    print("Build pronto.")


REF = re.compile(r'(href|src)="((?:css|dist|icones)/[^"?]+|config\.js|manifest\.webmanifest)(?:\?v=[0-9a-f]*)?"')


def versionar_index() -> None:
    """Põe ?v=<hash> em cada CSS e JS do index.html. Arquivo mudou, endereço muda, e
    nenhum navegador fica preso numa cópia antiga guardada."""
    idx = RAIZ / "index.html"
    def troca(m: re.Match) -> str:
        arq = RAIZ / m.group(2)
        v = hashlib.sha256(arq.read_bytes()).hexdigest()[:8] if arq.exists() else "0"
        return f'{m.group(1)}="{m.group(2)}?v={v}"'
    idx.write_text(REF.sub(troca, idx.read_text(encoding="utf-8")), encoding="utf-8", newline="\n")


def gerar_sw() -> None:
    """Escreve sw.js com a lista de arquivos do jogo e uma versão que muda quando qualquer um muda."""
    # exatamente os endereços que o index.html pede (com ?v=), mais os carregados depois
    html = (RAIZ / "index.html").read_text(encoding="utf-8")
    pedidos = [m.group(0).split('"')[1] for m in REF.finditer(html)]
    extras = ["wasm/wasm_exec.js", "icones/icone-192.png", "icones/icone-512.png", "icones/icone-mascara-512.png"]
    arquivos = ["./", "index.html"] + list(dict.fromkeys(pedidos + extras))
    h = hashlib.sha256()
    for a in arquivos[1:] + ["wasm/motor.wasm"]:
        a = a.split("?")[0]
        if (RAIZ / a).exists():
            h.update(a.encode()); h.update((RAIZ / a).read_bytes())
    modelo = (RAIZ / "ferramentas" / "sw-modelo.js").read_text(encoding="utf-8")
    sw = modelo.replace("__VERSAO__", h.hexdigest()[:12]).replace("__ARQUIVOS__", json.dumps(arquivos, indent=2))
    (RAIZ / "sw.js").write_text(sw, encoding="utf-8")
    print(f"sw.js: {len(arquivos)} arquivos, versão {h.hexdigest()[:12]}")


def testes() -> None:
    rodar([sys.executable, "ferramentas/perguntas.py", "validar"])
    rodar([sys.executable, "-m", "unittest", "discover", "-s", "ferramentas", "-v"])
    rodar(tsc() + ["-p", ".", "--noEmit"])
    if shutil.which("go"):
        rodar(["go", "vet", "./..."])
        rodar(["go", "test", "./..."])
    print("Todos os testes passaram.")


def servir() -> None:
    print("Abra http://localhost:8000 no navegador (Ctrl+C para parar).")
    subprocess.run([sys.executable, "-m", "http.server", "8000"], cwd=RAIZ)


if __name__ == "__main__":
    {"testes": testes, "servir": servir}.get(sys.argv[1] if len(sys.argv) > 1 else "", build)()
