"""Testa o modo prévia: liga pela página de estatísticas, joga o capítulo 2 sem salvar
nada e sai da prévia. Precisa do site em localhost:8765 (python -m http.server 8765)."""
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={"width":390,"height":844},locale="pt-BR"); pg=await ctx.new_page(); errs=[]
        pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/estatisticas.html"); await pg.evaluate("document.getElementById('painel').hidden=false")
        pg.on("dialog", lambda d: asyncio.ensure_future(d.dismiss()))
        print("botão:", await pg.inner_text("#previa")); await pg.click("#previa"); await pg.wait_for_timeout(300); print("depois:", await pg.inner_text("#previa"))
        await pg.goto("http://localhost:8765/",wait_until="networkidle"); await pg.wait_for_timeout(500)
        print("faixa:", await pg.evaluate("document.querySelector('.faixa-previa')?.innerText"))
        antes=await pg.evaluate("JSON.stringify(P.arco||{})")
        await pg.evaluate("abrirCapitulo('jlcasados')")
        for i in range(400):
            st=await pg.evaluate("""()=>{ $('lvup').className=''; if(!$('hsFim').hidden) return 'fim:'+$('hsFimT').textContent+' | '+$('hsFimInfo').textContent; const bs=[...document.querySelectorAll('#hsEsc button')]; if(bs.length){bs[0].click();return 'esc'} proxFala(); return 'f'}""")
            if st.startswith('fim'): print(st); break
            await pg.wait_for_timeout(5)
        print("arco antes/depois:", antes, await pg.evaluate("JSON.stringify(P.arco||{})"))
        await pg.evaluate("$('hsMenu').click()"); await pg.wait_for_timeout(300)
        await pg.screenshot(path="/tmp/previa.png")
        await pg.click(".faixa-previa button"); await pg.wait_for_load_state("networkidle"); await pg.wait_for_timeout(400)
        print("faixa depois de sair:", await pg.evaluate("!!document.querySelector('.faixa-previa')"), errs)
        await b.close()
asyncio.run(main())
