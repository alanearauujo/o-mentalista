"use strict";
/* ===== Pêndulo: hipnose por reflexo =====
   Um relógio de bolso balança. Toque (ou aperte espaço) quando ele passar
   pela faixa do centro. Acertos aceleram o balanço e estreitam a faixa;
   três erros acordam o paciente. */
let PD, pdRaf;
function startPend() {
    PD = { t: 0, w: 2.1, amp: 52, zone: 13, score: 0, lives: 3, combo: 0, last: performance.now(), over: false, cool: 0 };
    show("pend");
    $("pdAgain").hidden = true;
    $("pdMsg").textContent = "Toca cuando el reloj pase por el centro.";
    pdHud();
    cancelAnimationFrame(pdRaf);
    pdRaf = requestAnimationFrame(pdLoop);
}
function pdAngle() { return PD.amp * Math.sin(PD.t * PD.w); }
function pdHud() {
    $("pdS").textContent = PD.score;
    $("pdB").textContent = P.best.pend || 0;
    $("pdL").innerHTML = [0, 1, 2].map(i => `<i class="${i < PD.lives ? "on" : ""}"></i>`).join("");
    const z = $("pdZone");
    z.setAttribute("d", arc(PD.zone));
    $("pend").style.setProperty("--hyp", Math.min(1, PD.score / 25));
}
function arc(deg) { const r = 180, a = deg * Math.PI / 180, x = Math.sin(a) * r, y = Math.cos(a) * r; return `M${200 - x} ${20 + y}A${r} ${r} 0 0 0 ${200 + x} ${20 + y}`; }
function pdLoop(now) {
    if (!PD || PD.over || $("pend").hidden)
        return;
    const dt = Math.min(.05, (now - PD.last) / 1000);
    PD.last = now;
    PD.t += dt;
    const a = pdAngle();
    $("pdArm").setAttribute("transform", `rotate(${a} 200 20)`);
    const inZ = Math.abs(a) < PD.zone;
    $("pdZone").classList.toggle("hot", inZ);
    pdRaf = requestAnimationFrame(pdLoop);
}
function pdTap() {
    if (!PD || PD.over)
        return;
    const now = performance.now();
    if (now - PD.cool < 180)
        return;
    PD.cool = now;
    const a = Math.abs(pdAngle());
    if (a < PD.zone) {
        const perfect = a < PD.zone / 3, pts = perfect ? 2 : 1;
        PD.combo++;
        PD.score += pts;
        PD.w *= 1.045;
        PD.zone = Math.max(4.5, PD.zone * .95);
        pdPop(perfect ? "Perfecto +2" : "+1", true);
        (perfect ? SFX.ach : SFX.ok)();
        if (PD.combo % 5 === 0)
            pdPop(`Trance x${PD.combo}`, true);
    }
    else {
        PD.lives--;
        PD.combo = 0;
        pdPop("Fuera de ritmo", false);
        SFX.bad();
        const f = $("flash");
        f.classList.remove("go");
        void f.offsetWidth;
        f.classList.add("go");
        if (PD.lives <= 0)
            return pdEnd();
    }
    pdHud();
    track("pendulo", PD.score, true);
    if (PD.score >= 20)
        unlock("pendulo20");
}
function pdPop(txt, ok) {
    const s = document.createElement("span");
    s.className = "pdpop " + (ok ? "ok" : "bad");
    s.textContent = txt;
    $("pdStage").appendChild(s);
    setTimeout(() => s.remove(), 900);
}
function pdEnd() {
    PD.over = true;
    cancelAnimationFrame(pdRaf);
    const rec = PD.score > (P.best.pend || 0);
    if (rec)
        P.best.pend = PD.score;
    P.stats.games++;
    unlock("primeiro");
    save();
    SFX.lose();
    gain(PD.score * 6, PD.score, $("pdStage"));
    enviarPlacar("pend", PD.score);
    $("pdMsg").innerHTML = `El paciente despertó. <b>${PD.score}</b> puntos${rec ? ", nuevo récord" : ""}.`;
    pdHud();
    $("pdAgain").hidden = false;
    $("pdAgain").focus();
}
$("pdStage").addEventListener("pointerdown", e => { e.preventDefault(); pdTap(); });
document.addEventListener("keydown", e => { if (!$("pend").hidden && (e.code === "Space" || e.key === "Enter") && document.activeElement !== $("pdAgain")) {
    e.preventDefault();
    pdTap();
} });
$("pdAgain").onclick = startPend;
$("pdQuit").onclick = () => { if (PD)
    PD.over = true; renderMenu(); show("menu"); };
$("goPend").onclick = startPend;
