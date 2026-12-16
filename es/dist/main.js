"use strict";
/* ===== Ligações ===== */
let last = "quiz", lastLv = "m";
$("levels").onclick = e => { const b = e.target.closest(".lvc"); if (b) {
    lastLv = b.dataset.lv;
    newGame("quiz", lastLv);
} };
$("goCamp").onclick = () => newGame("camp");
$("goDaily").onclick = () => newGame("daily");
$("goMem").onclick = startMem;
$("again").onclick = () => last === "mem" ? startMem() : newGame(last, lastLv);
$("home").onclick = () => { renderMenu(); show("menu"); };
$("copy").onclick = async () => { try {
    await navigator.clipboard.writeText(G.share);
    toast("Resultado copiado");
}
catch (e) {
    toast(esc(G.share));
} };
$("snd").onclick = () => setSound(!P.sound);
$("sndBox").onchange = e => setSound(e.target.checked);
$("musBox").onchange = e => setMusica(e.target.checked);
$("nosp").onchange = e => { P.nosp = e.target.checked; save(); renderMenu(); };
$("reset").onclick = () => { if ($("reset").dataset.c) {
    trocarP({});
    save();
    setSound(true);
    renderMenu();
    $("reset").textContent = "Reiniciar progreso";
    delete $("reset").dataset.c;
    toast("Progreso reiniciado");
}
else {
    $("reset").dataset.c = 1;
    $("reset").textContent = "Toca de nuevo para confirmar";
} };
setSound(P.sound);
applySkin();
renderMenu();
/* abertura: a pasta se abre uma vez por sessão */
(() => {
    const it = $("intro");
    let seen = false;
    try {
        seen = !!sessionStorage.getItem("intro");
    }
    catch (e) { }
    if (seen || RM) {
        it.classList.add("gone");
        return;
    }
    setTimeout(() => it.classList.add("open"), 900);
    setTimeout(() => it.classList.add("gone"), 2000);
    try {
        sessionStorage.setItem("intro", "1");
    }
    catch (e) { }
})();
/* o sorriso do topo acompanha o mouse */
(() => {
    const sm = document.querySelector(".hero .smile");
    if (!sm || RM)
        return;
    addEventListener("pointermove", e => { if ($("menu").hidden || e.pointerType !== "mouse")
        return; const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; sm.style.transform = `perspective(700px) rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`; });
})();
