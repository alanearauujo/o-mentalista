"use strict";
let motorEstado = "off";
function carregarMotor() {
    if (motorEstado !== "off")
        return;
    if (location.protocol === "file:" || typeof WebAssembly !== "object")
        return;
    motorEstado = "carregando";
    renderMotor();
    const sc = document.createElement("script");
    sc.src = RAIZ + "wasm/wasm_exec.js";
    sc.onload = async () => {
        try {
            const go = new window.Go();
            const resp = await fetch(RAIZ + "wasm/motor.wasm");
            if (!resp.ok)
                throw new Error("HTTP " + resp.status);
            const { instance } = await WebAssembly.instantiate(await resp.arrayBuffer(), go.importObject);
            go.run(instance); // o Go dispara o evento "motor-pronto"
        }
        catch (e) {
            motorEstado = "falhou";
            renderMotor();
        }
    };
    sc.onerror = () => { motorEstado = "falhou"; renderMotor(); };
    document.head.appendChild(sc);
}
addEventListener("motor-pronto", () => { motorEstado = "pronto"; renderMotor(); });
function renderMotor() {
    const el = $("motorTag");
    if (!el)
        return;
    const txt = {
        desligado: "JavaScript generator",
        carregando: "Loading the Go engine...",
        pronto: `Go engine ${window.mentalistaMotor ? window.mentalistaMotor.versao() : ""} · unique solution guaranteed`,
        falhou: "JavaScript generator (the Go engine didn't load here)",
    };
    el.textContent = txt[motorEstado];
    el.dataset.estado = motorEstado;
}
/** Dificuldade sobe a cada 3 casos aleatórios resolvidos: 1 fácil, 2 médio, 3 difícil. */
function dificuldadeAleatoria() { return 1 + Math.min(2, Math.floor(P.rand / 3)); }
function casoAleatorio() {
    if (window.mentalistaMotor) {
        try {
            const semente = Math.floor(Math.random() * 4294967295);
            return JSON.parse(window.mentalistaMotor.gerarCaso(semente, dificuldadeAleatoria()));
        }
        catch (e) { /* cai para o gerador em JS */ }
    }
    return genCase();
}
/* carrega o motor quando o navegador estiver ocioso, para não atrasar a abertura */
setTimeout(() => ("requestIdleCallback" in window ? window.requestIdleCallback(carregarMotor) : carregarMotor()), 2500);
