"""Gera o .docx de leitura do arco Jane & Lisbon a partir dos capítulos do jogo."""
import sys
sys.path.insert(0, '.')
from arco_novo import CAPS
from arco_novo2 import CAPS2
from docx import Document
from docx.shared import Pt
DATA = {"2026-12-15": "15/12", "2026-12-16": "16/12", "2026-12-17": "17/12", "2026-12-19": "19/12", "2026-12-20": "20/12", "2026-12-22": "22/12", "2026-12-24": "24/12", "2026-12-27": "27/12", "2026-12-29": "29/12", "2026-12-31": "31/12", "2027-01-10": "10/01"}
TIPO = {"bom": "Final bom", "medio": "Final médio", "ruim": "Final ruim"}
EXTRA = {"interrompe": "A interrupção", "exercicio": "O exercício", "manha": "De manhã", "quarto": "O quarto", "chegada": "A chegada", "conversa": "A pergunta", "depois": "Depois da meia-noite", "hosp": "No hospital", "jane": "O Jane chega", "visco": "O visco", "cacos": "A xícara", "noite": "Dez da noite", "pista": "A pista", "suspeito": "O suspeito", "fogos": "A contagem", "telefone": "O telefone", "telhado": "No telhado", "annie": "A pergunta da Annie", "despedida": "A despedida", "biblioteca": "Na biblioteca", "escada": "Na escadaria", "estac": "No estacionamento", "pier": "No píer", "confronto": "O confronto", "confissao": "A confissão", "madrugada": "Três da manhã", "manhaBoa": "De manhã (vínculo 4 ou mais)", "manhaLeve": "De manhã (vínculo abaixo de 4)", "segunda": "Segunda-feira"}
d = Document(); d.styles['Normal'].font.size = Pt(11.5)
d.add_heading("Jane & Lisbon: o arco completo", 0)
d.add_heading("Como ler", 1)
d.add_paragraph("São 11 capítulos escritos, na ordem do jogo, com todos os caminhos. O capítulo 12 (Meias de lã, libera em 24/01) ainda é só o aviso de \"em breve\".")
for b in ["Cada cena tem como título a escolha que leva até ela, ou o lugar onde acontece.", "No fim de uma cena aparecem as escolhas, com quanto cada uma soma (ou tira) do vínculo entre Jane e Lisbon.", "O vínculo vale de um capítulo para o outro. Onde o texto diz \"Com vínculo N ou mais\", o total acumulado decide o caminho. Os dois finais aparecem no fim de cada capítulo.", "Texto em itálico é do narrador."]:
    d.add_paragraph(b, style="List Bullet")
for c in CAPS + CAPS2:
    nos = c["nos"]; nome = {}
    for k, n in nos.items():
        for x, ir, v in n.get("e", []): nome.setdefault(ir, x[0].strip('"'))
    for k in nos: nome.setdefault(k, EXTRA.get(k, k.capitalize()))
    for k in EXTRA:
        if k in nos and k in ("pier", "confronto", "confissao", "madrugada", "manhaBoa", "manhaLeve", "segunda"): nome[k] = EXTRA[k]
    d.add_heading(f"{c['n']}. {c['titulo'][0]}", 1)
    p = d.add_paragraph(); r = p.add_run(c['resumo'][0]); r.italic = True; p.add_run(f" Ponto de vista: {c['ponto']}. Libera em {DATA[c['libera']]}.")
    def alvo(k): return nos[k]['fim'][2][0] if 'fim' in nos[k] else nome[k]
    for k, n in nos.items():
        if "fim" in n:
            tp, selo, tt, x = n["fim"]; d.add_heading(f"{TIPO[tp]} · {selo[0]} · {tt[0]}", 3); d.add_paragraph(x[0]); continue
        if k != "inicio" and n.get("f"): d.add_heading(nome[k], 2)
        for q, x in n.get("f", []):
            p = d.add_paragraph()
            if q == "Narrador": r = p.add_run(x[0]); r.italic = True
            else: r = p.add_run(q + ": "); r.bold = True; p.add_run(x[0])
        if "e" in n:
            p = d.add_paragraph(); r = p.add_run("Escolhas: "); r.bold = True
            p.add_run("  ·  ".join(x[0] + (f" (vínculo {'+' if v > 0 else ''}{v})" if v else "") for x, ir, v in n["e"]))
        if "se" in n:
            v, a, b = n["se"]; p = d.add_paragraph(); r = p.add_run(f"Com vínculo {v} ou mais: {alvo(a)}. Abaixo disso: {alvo(b)}."); r.italic = True
d.add_heading("12. Meias de lã", 1)
p = d.add_paragraph(); r = p.add_run("Ele não usa meias. Ela decidiu resolver isso. E Cho decidiu não ver nada."); r.italic = True; p.add_run(" Libera em 24/01. Ainda não escrito.")
d.save(sys.argv[1] if len(sys.argv) > 1 else '/mnt/user-data/outputs/arco.docx'); print("ok")
