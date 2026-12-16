"""Joga um capítulo do modo história do começo ao fim em pt/en/es, pelos dois caminhos
(sempre a primeira escolha e sempre a última), com a data simulada em 2027-12-31 para
abrir capítulos futuros. Precisa do site servido em localhost:8765:
    python -m http.server 8765        (na raiz do repositório)
    python ferramentas/navegador/jogar_capitulo.py jlcasados
Requer: pip install playwright && playwright install chromium"""
import sys
CAP = sys.argv[1] if len(sys.argv) > 1 else "jlcasados"
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for lang in ["","en","es"]:
          for modo in ["first","last"]:
            ctx=await b.new_context(locale="pt-BR"); await ctx.add_init_script("(()=>{const D=Date;class F extends D{constructor(...a){a.length?super(...a):super('2027-12-31T12:00:00')}static now(){return new D('2027-12-31T12:00:00').getTime()}};window.Date=F})()")
            pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
            await pg.goto(f"http://localhost:8765/{lang}",wait_until="networkidle")
            await pg.evaluate(f"abrirCapitulo('{CAP}')"); n=0
            for i in range(300):
                st=await pg.evaluate("""(m)=>{ $('lvup').className=''; if(!$('hsFim').hidden) return 'fim:'+$('hsFimT').textContent; const bs=[...document.querySelectorAll('#hsEsc button')]; if(bs.length){(m=='first'?bs[0]:bs[bs.length-1]).click();return 'esc'} proxFala(); return 'f'}""",modo)
                n+=1
                if st.startswith('fim'): print(lang or 'pt',modo,st,n,errs); break
                await pg.wait_for_timeout(5)
            else: print(lang,modo,'TRAVOU')
            await ctx.close()
        await b.close()
asyncio.run(main())
