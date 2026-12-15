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
        $("instTxt").textContent = "Opens like an app, full screen, and works offline.";
        return;
    }
    if (ehIOS() && "serviceWorker" in navigator) {
        box.hidden = false;
        $("instBtn").hidden = true;
        $("instTxt").innerHTML = "In Safari, tap <b>Share</b> and then <b>Add to Home Screen</b>.";
    }
}
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); pedidoInstalar = e; mostrarInstalar(); });
addEventListener("appinstalled", () => { pedidoInstalar = null; $("instalar").hidden = true; unlock("app"); toast("Game installed. It's on your home screen."); });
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
        toast("Update downloaded. You'll see it next time you open the game."); });
}
if (emApp())
    document.documentElement.classList.add("app");
ACH.push(["app", "In your pocket", "Install the game on your phone or computer"]);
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
    f.innerHTML = `Preview mode: future chapters unlocked, nothing from them is saved. <button type="button">Leave preview</button>`;
    f.querySelector("button").onclick = () => { try {
        localStorage.removeItem("mentalista-previa");
    }
    catch (e) { } location.reload(); };
    document.body.appendChild(f);
}
