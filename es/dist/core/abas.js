"use strict";
/* ===== Abas do menu: Jogar, Histórias, Ranking e Perfil =====
   A aba aberta fica no endereço (#historias, #ranking...), então dá para mandar
   o link direto de uma aba e o botão de voltar do jogo volta para ela. */
const ABAS = ["jogar", "historias", "ranking", "perfil"];
let abaAtual = "jogar";
function irAba(a, rolar = true) {
    if (!ABAS.includes(a))
        a = "jogar";
    const mudou = a !== abaAtual;
    abaAtual = a;
    document.querySelectorAll("#menu [data-aba]").forEach(s => {
        s.hidden = s.dataset.aba !== a;
        if (!s.hidden && mudou && !RM) {
            s.classList.remove("abaentra");
            void s.offsetWidth;
            s.classList.add("abaentra");
        }
    });
    document.querySelectorAll("#abas [data-a]").forEach(b => {
        const on = b.dataset.a === a;
        b.classList.toggle("on", on);
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
    });
    try {
        history.replaceState(null, "", a === "jogar" ? location.pathname + location.search : "#" + a);
    }
    catch (e) { /* ambiente sem histórico */ }
    if (a === "ranking") {
        renderPlacar();
        if (typeof renderConta === "function" && !$("rkConta").textContent.trim())
            renderConta();
    }
    if (rolar && mudou)
        scrollTo(0, 0);
}
/* pontinho nas abas quando há algo novo esperando */
function marcarAbas() {
    const arco = P.arco || {};
    const capNovo = ARCO.some(c => c.nos.inicio && (!c.libera || c.libera <= today()) && arco[c.id] === undefined);
    const histNova = [...CAPITULOS, ...EXTRAS.filter(c => !c.requer?.())].some(c => !P.historia?.[c.id]);
    const missao = !!document.querySelector("#missions .claim:not([disabled])");
    const pontos = { historias: capNovo || histNova, perfil: missao };
    document.querySelectorAll("#abas [data-a]").forEach(b => {
        const p = b.querySelector(".ponto");
        if (p)
            p.hidden = !pontos[b.dataset.a];
    });
}
$("abas").onclick = (e) => { const b = e.target.closest("[data-a]"); if (b) {
    SFX.click();
    irAba(b.dataset.a);
} };
$("abas").onkeydown = (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d)
        return;
    const i = (ABAS.indexOf(abaAtual) + d + ABAS.length) % ABAS.length;
    irAba(ABAS[i]);
    $("abas").querySelector(`[data-a="${ABAS[i]}"]`).focus();
};
addEventListener("hashchange", () => irAba(location.hash.slice(1) || "jogar"));
const ajustarTopo = () => $("abas").style.setProperty("--topo", (document.querySelector("header")?.offsetHeight || 57) + "px");
addEventListener("resize", ajustarTopo);
ajustarTopo();
irAba(location.hash.slice(1) || "jogar", false);
