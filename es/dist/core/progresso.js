"use strict";
/* ===== Progresso geral e epílogo ===== */
function pct() {
    const all = Q.filter(q => !(P.nosp && q.sp)), ms = MURAL.filter(m => !(P.nosp && m.sp));
    const parts = [[all.filter(q => P.seen[q.id]).length / all.length, 25], [ms.filter(m => P.mural[m.id]).length / ms.length, 15], [CASES.filter(c => P.inv[c.id]).length / CASES.length, 15], [ACH.filter(a => P.ach[a[0]] && a[0] !== "epilogo").length / (ACH.length - 1), 25], [DOS.filter(d => d[6]()).length / DOS.length, 20]];
    return Math.floor(parts.reduce((s, p) => s + p[0] * p[1], 0));
}
function renderPct() {
    const p = pct();
    $("pctTxt").textContent = p + "%";
    requestAnimationFrame(() => $("pctBar").style.width = p + "%");
    $("goEpi").hidden = p < 100;
    $("pctHint").textContent = p >= 100 ? "Todo resuelto. Los modos Lisbon, Supervivencia y Caso aleatorio siguen siendo infinitos." : "Preguntas vistas, murales, casos, logros y expedientes cuentan para el total.";
}
const EPI = ["Sacramento, al final de la tarde.", "El equipo ya se fue a casa. El sofá de cuero sigue en su sitio.", "En el escritorio de Lisbon, alguien dejó una taza de té, todavía caliente.", "Todos los archivos están cerrados.", "Pero Jane diría que siempre queda un detalle más."];
function playEpi() {
    const box = $("epi");
    box.hidden = false;
    $("epiTxt").innerHTML = "";
    $("epiOk").hidden = true;
    $("epiCup").classList.remove("on");
    let li = 0;
    const line = () => {
        if (li >= EPI.length) {
            $("epiCup").classList.add("on");
            $("epiOk").hidden = false;
            $("epiOk").focus();
            return;
        }
        const el = document.createElement("div");
        el.className = "ln";
        $("epiTxt").appendChild(el);
        const s = EPI[li++];
        let k = 0;
        if (RM) {
            el.textContent = s;
            return setTimeout(line, 400);
        }
        const iv = setInterval(() => { el.textContent = s.slice(0, ++k); if (k % 3 === 0)
            tone(900, .02, "square", .015); if (k >= s.length) {
            clearInterval(iv);
            setTimeout(line, 700);
        } }, 45);
    };
    line();
}
$("goEpi").onclick = playEpi;
$("epiOk").onclick = () => { $("epi").hidden = true; P.honor = true; save(); unlock("epilogo"); SFX.win(); confetti(); renderMenu(); };
