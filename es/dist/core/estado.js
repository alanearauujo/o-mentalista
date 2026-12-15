"use strict";
/* ===== Estado salvo ===== */
const KEY = "mentalista-v2";
const DEF = { seen: {}, best: {}, ach: {}, stats: { games: 0, answered: 0, correct: 0, tea: 0 }, daily: {}, sound: true, nosp: false, mem: 0, mural: {}, inv: {}, lis: { best: 0, ends: {} }, rand: 0, dos: {}, honor: false, xp: 0, coins: 0, skin: "cbi", mark: "tinta", owned: { cbi: 1, tinta: 1 }, miss: {} };
let P;
try {
    P = Object.assign(structuredClone(DEF), JSON.parse(localStorage.getItem(KEY)) || {});
}
catch (e) {
    P = structuredClone(DEF);
}
try {
    const old = JSON.parse(localStorage.getItem("mentalista-best"));
    if (old && old.m > P.mem)
        P.mem = old.m;
}
catch (e) { }
/* O jogo mudou de endereço. Quem abrir o endereço antigo vai direto para o novo,
   levando o progresso guardado neste aparelho (no pedaço depois do #, que não vai a nenhum servidor). */
const NOVO_ENDERECO = "https://mentalist4fun.onrender.com/";
if (location.hostname.endsWith("github.io")) {
    let destino = NOVO_ENDERECO;
    try {
        const d = localStorage.getItem(KEY);
        if (d)
            destino += "#importar=" + btoa(unescape(encodeURIComponent(d)));
    }
    catch (e) { }
    location.replace(destino);
}
/* ===== Idioma =====
   O jogo em português fica na raiz; /en e /es são cópias traduzidas no build
   (ferramentas/idiomas.py). RAIZ aponta para os arquivos compartilhados. */
const RAIZ = window.RAIZ || "";
const IDIOMA = (document.documentElement.lang || "pt-BR").slice(0, 2);
const tr = (s) => (window.TRAD || {})[s] || s;
function irIdioma(l, salvar = true) {
    if (salvar)
        try {
            localStorage.setItem("mentalista-lang", l);
        }
        catch (e) { }
    if (l === IDIOMA)
        return;
    location.href = RAIZ + (l === "pt" ? "" : l + "/") + location.hash;
}
(() => {
    let l = "";
    try {
        l = localStorage.getItem("mentalista-lang") || "";
    }
    catch (e) { }
    if (!l && IDIOMA === "pt" && !RAIZ) {
        const n = (navigator.language || "").slice(0, 2);
        if (n === "en" || n === "es")
            l = n;
    }
    if (l && l !== IDIOMA && !location.hostname.endsWith("github.io") && window.top === window)
        irIdioma(l, false);
})();
const save = () => { P.salvoEm = Date.now(); try {
    localStorage.setItem(KEY, JSON.stringify(P));
}
catch (e) { } if (typeof nuvemAgendar === "function")
    nuvemAgendar(); };
const $ = (id) => document.getElementById(id);
const shuf = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) {
    const j = r() * (i + 1) | 0;
    [a[i], a[j]] = [a[j], a[i]];
} return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LV = { f: { n: "Recluta", t: 25, m: 1, d: "Para quien vio la 1.ª temporada" }, m: { n: "Agente", t: 20, m: 1.5, d: "Fan que siguió la cacería" }, d: { n: "Consultor", t: 18, m: 2, d: "Detalles, actores y detrás de cámaras" }, l: { n: "Mentalista", t: 12, m: 3, d: "Episodios, nombres y minucias" } };
const pool = lv => Q.filter(q => q.lv === lv && !(P.nosp && q.sp));
/* sorteio sem repetição: usa as nunca vistas primeiro, e só recicla quando acabam */
function pick(lv, n, avoid) {
    const p = pool(lv).filter(q => !avoid.has(q.id));
    let fresh = shuf(p.filter(q => !P.seen[q.id]));
    if (fresh.length < n) {
        p.forEach(q => delete P.seen[q.id]);
        fresh = [...fresh, ...shuf(p.filter(q => !fresh.includes(q)))];
    }
    const out = fresh.slice(0, n);
    out.forEach(q => avoid.add(q.id));
    return out;
}
