"use strict";
/* ===== Ranking =====
   Sempre guarda os 10 melhores de cada modo neste aparelho. Se config.js tiver
   o endereço do servidor (window.PLACAR_URL), também envia e lê o ranking online.
   O servidor está em servidor/ (Go) e o README explica como hospedar. */
const PLACAR_MODOS = [
    ["surv", "Sobrevivência", "pts"], ["camp", "Caça ao Red John", "pts"], ["pend", "Pêndulo", "pontos"],
    ["shell", "Mão rápida", "rodadas"], ["lis", "Lisbon no comando", "dias"],
];
let placarAba = "surv";
let placarOnline = {};
const placarUrl = () => String(window.PLACAR_URL || "").replace(/\/+$/, "");
function nomeJogador() { return (P.nick || "").trim(); }
function guardarLocal(modo, pontos) {
    P.placarLocal = P.placarLocal || {};
    const lista = P.placarLocal[modo] = P.placarLocal[modo] || [];
    lista.push({ n: nomeJogador() || "Você", p: pontos, d: today() });
    lista.sort((a, b) => b.p - a.p);
    lista.splice(10);
    save();
}
async function enviarPlacar(modo, pontos) {
    if (!(pontos > 0))
        return;
    guardarLocal(modo, pontos);
    const url = placarUrl(), nome = nomeJogador();
    if (!url || nome.length < 2)
        return;
    try {
        const ctl = new AbortController();
        setTimeout(() => ctl.abort(), 6000);
        const r = await fetch(url + "/api/placar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ modo, nome, pontos: Math.round(pontos), versao: 1 }), signal: ctl.signal });
        if (r.ok) {
            placarOnline[modo] = null;
            toast("Pontuação enviada ao ranking online");
        }
    }
    catch (e) { /* sem conexão: fica só o ranking local */ }
}
async function carregarOnline(modo) {
    const url = placarUrl();
    if (!url)
        return null;
    try {
        const ctl = new AbortController();
        setTimeout(() => ctl.abort(), 6000);
        const r = await fetch(`${url}/api/placar?modo=${encodeURIComponent(modo)}&limite=10`, { signal: ctl.signal });
        if (!r.ok)
            return null;
        const j = await r.json();
        return (j.itens || []).map((x) => ({ n: String(x.nome), p: Number(x.pontos), d: String(x.data || "") }));
    }
    catch (e) {
        return null;
    }
}
async function renderPlacar() {
    $("rkAbas").innerHTML = PLACAR_MODOS.map(m => `<button class="rkab ${m[0] === placarAba ? "on" : ""}" data-m="${m[0]}" role="tab" aria-selected="${m[0] === placarAba}">${esc(m[1])}</button>`).join("");
    $("rkNick").value = P.nick || "";
    const unidade = PLACAR_MODOS.find(m => m[0] === placarAba)[2];
    const desenhar = (lista, online) => {
        $("rkStatus").textContent = online ? "Ranking online" : placarUrl() ? "Sem conexão com o servidor. Mostrando o ranking deste aparelho." : "Ranking deste aparelho. Para o ranking online, configure o servidor (veja o README).";
        $("rkLista").innerHTML = lista.length ? lista.map((x, i) => `<li class="${i < 3 ? "top" + (i + 1) : ""} ${x.n === nomeJogador() ? "eu" : ""}"><span class="pos">${i + 1}</span><b>${esc(x.n)}</b><span class="pts">${x.p} ${unidade}</span></li>`).join("") : `<li class="vazio">Ninguém pontuou aqui ainda. Seja o primeiro.</li>`;
    };
    desenhar((P.placarLocal || {})[placarAba] || [], false);
    if (placarUrl()) {
        if (!placarOnline[placarAba])
            placarOnline[placarAba] = await carregarOnline(placarAba);
        if (placarOnline[placarAba])
            desenhar(placarOnline[placarAba], true);
    }
}
$("rkAbas").onclick = (e) => { const b = e.target.closest(".rkab"); if (b) {
    placarAba = b.dataset.m;
    renderPlacar();
} };
$("rkNick").addEventListener("change", () => {
    const v = String($("rkNick").value).replace(/[^\p{L}\p{N} _.-]/gu, "").trim().slice(0, 16);
    P.nick = v;
    $("rkNick").value = v;
    save();
    toast(v ? `Agora você aparece como <b>${esc(v)}</b>` : "Nome apagado");
});
