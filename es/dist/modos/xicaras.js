"use strict";
/* ===== Mão rápida: o jogo das xícaras =====
   Uma moeda de prata vai para baixo de uma xícara, as xícaras trocam de lugar
   e o jogador aponta onde ela está. Cada rodada tem mais trocas e mais velocidade;
   a partir da 6ª rodada entra uma quarta xícara. */
let SH;
const CUP = '<svg viewBox="0 0 120 110" class="cupsvg" aria-hidden="true"><path d="M14 100h92l-12-74H26z" class="cb"/><path d="M26 26h68" class="cr"/><path d="M94 40c18 2 20 30 4 34" class="ch"/><path d="M8 100h104" class="cs"/></svg>';
function startShell() { SH = { round: 1, won: 0, busy: false }; show("shell"); shellRound(); }
function slotX(n, i) { const w = $("cups").clientWidth, cw = Math.min(130, w / n - 10); return { x: (w / n) * i + (w / n - cw) / 2, cw }; }
function shellLayout() {
    const n = SH.n;
    [...$("cups").querySelectorAll(".cup")].forEach((c, ci) => { const { x, cw } = slotX(n, SH.pos[ci]); c.style.width = cw + "px"; c.style.transform = `translate(${x}px,0)`; });
}
async function shellRound() {
    SH.busy = true;
    SH.n = SH.round >= 6 ? 4 : 3;
    const n = SH.n, swaps = 3 + SH.round * 2, dur = Math.max(170, 520 - SH.round * 35);
    SH.pos = [...Array(n).keys()];
    SH.coin = Math.random() * n | 0;
    $("shR").textContent = SH.round;
    $("shW").textContent = SH.won;
    $("shB").textContent = P.best.shell || 0;
    $("shMsg").textContent = "Fíjate bien dónde está la moneda.";
    $("cups").innerHTML = Array.from({ length: n }, (_, i) => `<button class="cup" data-c="${i}" disabled aria-label="Taza ${i + 1}">${CUP}</button>`).join("") + `<span class="coin" id="coin"></span>`;
    shellLayout();
    const cups = [...$("cups").querySelectorAll(".cup")], coin = $("coin");
    const placeCoin = () => { const { x, cw } = slotX(n, SH.pos[SH.coin]); coin.style.transform = `translate(${x + cw / 2 - 16}px,0)`; };
    placeCoin();
    const lift = (ci, up) => new Promise(r => { const c = cups[ci], { x } = slotX(n, SH.pos[ci]); c.animate([{ transform: `translate(${x}px,${up ? 0 : -80}px)` }, { transform: `translate(${x}px,${up ? -80 : 0}px)` }], { duration: RM ? 1 : 320, easing: "cubic-bezier(.3,.7,.3,1)", fill: "forwards" }).onfinish = r; });
    coin.style.opacity = 1;
    await lift(SH.coin, true);
    await wait(700);
    await lift(SH.coin, false);
    coin.style.opacity = 0;
    $("shMsg").textContent = "Embaralhando...";
    for (let s = 0; s < swaps; s++) {
        let a = Math.random() * n | 0, b = Math.random() * n | 0;
        if (a === b)
            b = (a + 1) % n;
        const ca = SH.pos.indexOf(a), cb = SH.pos.indexOf(b), xa = slotX(n, a).x, xb = slotX(n, b).x;
        tone(300 + Math.random() * 200, .05, "triangle", .03);
        await Promise.all([
            new Promise(r => cups[ca].animate([{ transform: `translate(${xa}px,0)` }, { transform: `translate(${(xa + xb) / 2}px,-26px) scale(1.05)` }, { transform: `translate(${xb}px,0)` }], { duration: RM ? 1 : dur, easing: "ease-in-out", fill: "forwards" }).onfinish = r),
            new Promise(r => cups[cb].animate([{ transform: `translate(${xb}px,0)` }, { transform: `translate(${(xa + xb) / 2}px,18px) scale(.95)` }, { transform: `translate(${xa}px,0)` }], { duration: RM ? 1 : dur, easing: "ease-in-out", fill: "forwards" }).onfinish = r)
        ]);
        SH.pos[ca] = b;
        SH.pos[cb] = a;
    }
    placeCoin();
    cups.forEach(c => c.disabled = false);
    SH.busy = false;
    $("shMsg").textContent = "¿Dónde está la moneda? Toca una taza.";
    SH.lift = lift;
}
const wait = ms => new Promise(r => setTimeout(r, RM ? 0 : ms));
$("cups").onclick = async (e) => {
    const b = e.target.closest(".cup");
    if (!b || b.disabled || SH.busy)
        return;
    SH.busy = true;
    [...$("cups").querySelectorAll(".cup")].forEach(c => c.disabled = true);
    const ci = +b.dataset.c, ok = ci === SH.coin;
    $("coin").style.opacity = 1;
    await SH.lift(ci, true);
    if (!ok) {
        await SH.lift(SH.coin, true);
    }
    if (ok) {
        SH.won++;
        SFX.ok();
        track("xicaras", 1);
        gain(10 + SH.round * 3, 2, b);
        $("shMsg").textContent = SH.round % 5 === 0 ? "Jane estaría orgulloso." : "¡Encontrada! Siguiente ronda, más rápida.";
        if (SH.won >= 8)
            unlock("xicaras8");
        await wait(900);
        SH.round++;
        shellRound();
    }
    else {
        SFX.bad();
        const rec = SH.won > (P.best.shell || 0);
        if (rec)
            P.best.shell = SH.won;
        P.stats.games++;
        unlock("primeiro");
        save();
        $("shMsg").innerHTML = `La moneda estaba en otra taza. Ganaste <b>${SH.won}</b> rodada${SH.won === 1 ? "" : "s"}${rec ? ", nuevo récord" : ""}.`;
        enviarPlacar("shell", SH.won);
        $("shAgain").hidden = false;
        $("shAgain").focus();
    }
};
$("shAgain").onclick = () => { $("shAgain").hidden = true; startShell(); };
$("shQuit").onclick = () => { renderMenu(); show("menu"); };
$("goShell").onclick = () => { $("shAgain").hidden = true; startShell(); };
addEventListener("resize", () => { if (SH && !$("shell").hidden && !SH.busy)
    shellLayout(); });
