"use strict";
/* ===== Estatísticas de uso =====
   Manda ao servidor eventos curtos: visita, modo aberto, capítulo aberto e tempo de
   tela. O número do navegador é aleatório, fica só neste aparelho e o servidor o
   embaralha com a data antes de contar: dá para saber quantas pessoas vieram no dia,
   não quem são. Nada roda dentro de prévias (iframes) nem sem servidor configurado. */
const statLigado = () => typeof placarUrl === "function" && !!placarUrl() && window.top === window && /^https?:$/.test(location.protocol);
function statVid() {
    try {
        let v = localStorage.getItem("mentalista-vid");
        if (!v) {
            v = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now();
            localStorage.setItem("mentalista-vid", v);
        }
        return v;
    }
    catch (e) {
        return "sem-armazenamento-" + Date.now();
    }
}
function statEnviar(ev) {
    if (!statLigado())
        return;
    const corpo = JSON.stringify(ev), url = placarUrl() + "/api/evento";
    try {
        if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([corpo], { type: "text/plain" })))
            return;
    }
    catch (e) { /* cai no fetch */ }
    fetch(url, { method: "POST", body: corpo, keepalive: true, headers: { "Content-Type": "text/plain" } }).catch(() => { });
}
const statModo = (id) => { if (id && id !== "menu" && id !== "end")
    statEnviar({ t: "modo", v: id }); };
const statCap = (id) => statEnviar({ t: "cap", v: id });
/* tempo com a tela visível, enviado quando a pessoa sai ou troca de aba */
let statDesde = document.visibilityState === "visible" ? Date.now() : 0, statAcum = 0;
function statFecharTempo() {
    if (statDesde) {
        statAcum += Date.now() - statDesde;
        statDesde = 0;
    }
    const s = Math.round(statAcum / 1000);
    if (s >= 5) {
        statEnviar({ t: "tempo", s: Math.min(s, 4 * 3600) });
        statAcum = 0;
    }
}
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden")
        statFecharTempo();
    else
        statDesde = Date.now();
});
addEventListener("pagehide", statFecharTempo);
setTimeout(() => statEnviar({ t: "visita", v: statVid(), l: IDIOMA, d: matchMedia("(pointer:coarse)").matches ? "cel" : "pc" }), 800);
