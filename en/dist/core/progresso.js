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
    $("pctHint").textContent = p >= 100 ? "Everything solved. Lisbon, Survival and Random case modes go on forever." : "Questions seen, wall files, cases, achievements and dossiers all count toward the total.";
}
const EPI = ["Sacramento, late afternoon.", "The team has gone home. The leather couch is still in its spot.", "On Lisbon's desk, someone left a cup of tea, still warm.", "Every file is closed.", "But Jane would say there's always one more detail."];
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
