"use strict";
/* ===== Instalar como app (PWA) =====
   O service worker (sw.js) guarda o jogo no aparelho para abrir sem internet.
   Só roda no site de verdade (GitHub Pages ou localhost), nunca dentro de um iframe. */
let pedidoInstalar = null;
const emApp = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const ehIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function mostrarInstalar() {
    const box = $("instalar");
    if (!box)
        return;
    if (emApp()) {
        box.hidden = true;
        return;
    }
    if (pedidoInstalar) {
        box.hidden = false;
        $("instBtn").hidden = false;
        $("instTxt").textContent = "Se abre como una app, a pantalla completa, y funciona sin internet.";
        return;
    }
    if (ehIOS() && "serviceWorker" in navigator) {
        box.hidden = false;
        $("instBtn").hidden = true;
        $("instTxt").innerHTML = "En Safari, toca <b>Compartir</b> y después <b>Añadir a pantalla de inicio</b>.";
    }
}
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); pedidoInstalar = e; mostrarInstalar(); });
addEventListener("appinstalled", () => { pedidoInstalar = null; $("instalar").hidden = true; unlock("app"); toast("Juego instalado. Está en tu pantalla de inicio."); });
$("instBtn").onclick = async () => {
    if (!pedidoInstalar)
        return;
    pedidoInstalar.prompt();
    await pedidoInstalar.userChoice.catch(() => null);
    pedidoInstalar = null;
    mostrarInstalar();
};
if ("serviceWorker" in navigator && window.top === window && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    const tinha = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register(RAIZ + "sw.js").catch(() => { });
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (tinha)
        toast("Actualización descargada. Aparecerá la próxima vez que abras el juego."); });
}
if (emApp())
    document.documentElement.classList.add("app");
ACH.push(["app", "En el bolsillo", "Instala el juego en el móvil o en el ordenador"]);
mostrarInstalar();
/* seletor de idioma (Ajustes e rodapé) */
document.querySelectorAll("[data-lang]").forEach(b => {
    b.classList.toggle("on", b.dataset.lang === IDIOMA);
    b.setAttribute("aria-pressed", String(b.dataset.lang === IDIOMA));
    b.onclick = () => irIdioma(b.dataset.lang);
});
/* faixa de aviso do modo prévia */
if (PREVIA) {
    const f = document.createElement("div");
    f.className = "faixa-previa";
    f.innerHTML = `Modo vista previa: capítulos futuros abiertos, nada de ellos se guarda. <button type="button">Salir de la vista previa</button>`;
    f.querySelector("button").onclick = () => { try {
        localStorage.removeItem("mentalista-previa");
    }
    catch (e) { } location.reload(); };
    document.body.appendChild(f);
}
