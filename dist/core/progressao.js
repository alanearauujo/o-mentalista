"use strict";
/* ===== Progressão: XP, patentes, moedas de prata, missões e loja ===== */
const RANKS = ["Estagiário", "Recruta", "Agente", "Agente sênior", "Investigador", "Consultor", "Supervisor", "Mentalista", "Lenda do CBI"];
const xpFor = l => Math.round(120 * Math.pow(l, 1.45));
function lvInfo() { let l = 1, x = P.xp; while (x >= xpFor(l)) {
    x -= xpFor(l);
    l++;
} return { l, x, need: xpFor(l), rank: RANKS[Math.min(Math.floor((l - 1) / 3), RANKS.length - 1)] }; }
ACH.push(["skin1", "Novo visual", "Compre uma skin na loja"], ["nivel10", "Carreira sólida", "Chegue ao nível 10"], ["missoes", "Ordens cumpridas", "Cumpra 9 missões diárias"], ["xicaras8", "Mão mais rápida que o olho", "Vença 8 rodadas seguidas das xícaras"], ["pendulo20", "Olhar fixo", "Faça 20 pontos no pêndulo"]);
function hudTop() {
    const i = lvInfo();
    $("lvN").textContent = i.l;
    $("lvRank").textContent = i.rank;
    $("lvBar").style.width = (i.x / i.need * 100) + "%";
    $("coinN").textContent = P.coins;
}
function gain(xp, coins, from) {
    const before = lvInfo().l;
    P.xp += Math.round(xp);
    P.coins += Math.round(coins);
    save();
    if (coins > 0)
        flyCoins(from, Math.round(coins));
    else
        hudTop();
    const after = lvInfo().l;
    if (after > before)
        setTimeout(() => levelUp(after), coins > 0 ? 700 : 200);
}
function flyCoins(from, n) {
    const box = $("coinBox").getBoundingClientRect(), r = from && from.getBoundingClientRect ? from.getBoundingClientRect() : { left: innerWidth / 2 - 20, top: innerHeight / 2, width: 40, height: 40 };
    if (RM) {
        hudTop();
        return;
    }
    const k = Math.min(n, 10);
    for (let i = 0; i < k; i++) {
        const c = document.createElement("span");
        c.className = "flycoin";
        document.body.appendChild(c);
        const x0 = r.left + r.width / 2 + (Math.random() - .5) * 40, y0 = r.top + r.height / 2 + (Math.random() - .5) * 20, x1 = box.left + box.width / 2, y1 = box.top + box.height / 2;
        c.animate([{ transform: `translate(${x0}px,${y0}px) scale(.4)`, opacity: 0 }, { transform: `translate(${x0 + (Math.random() - .5) * 80}px,${y0 - 60}px) scale(1)`, opacity: 1, offset: .3 }, { transform: `translate(${x1}px,${y1}px) scale(.6)`, opacity: 1 }], { duration: 650 + i * 70, easing: "cubic-bezier(.5,0,.6,1)", fill: "forwards" }).onfinish = () => { c.remove(); tone(1400 + i * 40, .05, "triangle", .04); if (i === k - 1) {
            hudTop();
            const b = $("coinBox");
            b.classList.remove("bump");
            void b.offsetWidth;
            b.classList.add("bump");
        } };
    }
}
function levelUp(l) {
    const i = lvInfo(), bonus = 20 + l * 5;
    P.coins += bonus;
    save();
    hudTop();
    $("luN").textContent = l;
    $("luRank").textContent = i.rank;
    $("luBonus").textContent = `+${bonus} moedas de prata`;
    const o = $("lvup");
    o.hidden = false;
    o.classList.remove("go");
    void o.offsetWidth;
    o.classList.add("go");
    SFX.win();
    confetti();
    if (l >= 10)
        unlock("nivel10");
    setTimeout(() => $("luOk").focus(), 300);
}
$("luOk").onclick = () => { $("lvup").hidden = true; };
/* ----- Missões diárias ----- */
const MISS = [
    ["acertos", "Acerte {n} perguntas", [15, 25, 40]],
    ["seq", "Faça {n} acertos seguidos", [5, 8, 12]],
    ["mural", "Resolva {n} arquivo(s) do mural", [1, 2]],
    ["caso", "Resolva {n} caso(s) na sala de interrogatório", [1, 2]],
    ["leitura", "Use a leitura fria {n} vezes", [3, 6]],
    ["lisdias", "Fique {n} dias no comando como Lisbon", [10, 20]],
    ["palacio", "Lembre {n} evidências numa partida do palácio", [6, 10]],
    ["xicaras", "Vença {n} rodadas das xícaras", [3, 6]],
    ["pendulo", "Faça {n} pontos no pêndulo", [8, 15]],
    ["pistas", "Encontre {n} pistas nas cenas do crime", [6, 12]],
    ["cena", "Resolva {n} cena(s) do crime", [1, 2]],
    ["historia", "Termine {n} capítulo(s) do modo história", [1, 2]],
    ["vinculo", "Ganhe {n} de vínculo entre Jane e Lisbon", [2, 3]]
];
function missions() {
    if (P.miss.day !== today()) {
        let s = 0;
        for (const c of today() + "m")
            s = (s * 31 + c.charCodeAt(0)) >>> 0;
        const rnd = () => { s = (s * 1103515245 + 12345) >>> 0; return s / 4294967296; };
        const pickd = shuf(MISS, rnd).slice(0, 3).map(m => { const t = rnd() * m[2].length | 0; return [m[0], m[2][t], t]; });
        P.miss = { day: today(), list: pickd, prog: {}, claimed: {}, done: {} };
        save();
    }
    return P.miss;
}
function track(k, v, isMax) {
    const m = missions(), it = m.list.find(x => x[0] === k);
    if (!it)
        return;
    m.prog[k] = isMax ? Math.max(m.prog[k] || 0, v) : (m.prog[k] || 0) + v;
    if (m.prog[k] >= it[1] && !m.done[k]) {
        m.done[k] = 1;
        toast(`Missão cumprida: <b>${esc(MISS.find(x => x[0] === k)[1].replace("{n}", it[1]))}</b>`);
        SFX.ach();
    }
    save();
}
function renderMissions() {
    const m = missions();
    $("missions").innerHTML = m.list.map(([k, n, t]) => {
        const p = Math.min(m.prog[k] || 0, n), done = p >= n, cl = m.claimed[k], rw = [30, 50, 80][t], xp = [60, 100, 150][t];
        return `<div class="mis ${done ? "done" : ""} ${cl ? "cl" : ""}"><div class="mtx">${esc(MISS.find(x => x[0] === k)[1].replace("{n}", n))}</div><div class="mbar"><i style="width:${p / n * 100}%"></i></div><div class="mft"><span>${p}/${n}</span><button class="claim" data-k="${k}" ${done && !cl ? "" : "disabled"}>${cl ? "Recebido" : `+${rw} moedas · +${xp} XP`}</button></div></div>`;
    }).join("");
    const now = new Date(), mid = new Date(now);
    mid.setHours(24, 0, 0, 0);
    const dif = mid.getTime() - now.getTime(), h = Math.floor(dif / 36e5), mi = Math.floor(dif % 36e5 / 6e4);
    $("misReset").textContent = `Novas missões em ${h}h${String(mi).padStart(2, "0")}`;
}
$("missions").onclick = e => {
    const b = e.target.closest(".claim");
    if (!b || b.disabled)
        return;
    const m = missions(), it = m.list.find(x => x[0] === b.dataset.k);
    m.claimed[it[0]] = 1;
    P.stats.missions = (P.stats.missions || 0) + 1;
    if (P.stats.missions >= 9)
        unlock("missoes");
    gain([60, 100, 150][it[2]], [30, 50, 80][it[2]], b);
    renderMissions();
};
/* ----- Loja de skins ----- */
const SKINS = [
    ["cbi", "Arquivo CBI", 0, "#121110", "#e3c88f", "#c8161d", "Pasta parda e tinta vermelha. O clássico."],
    ["fbi", "FBI Austin", 120, "#0d1420", "#c9d6e8", "#2f7de1", "Azul federal e aço do Texas."],
    ["malibu", "Malibu à meia-noite", 180, "#0b1a1c", "#f0d9b5", "#ff6b4a", "Mar escuro, areia e um farol coral."],
    ["sotao", "Sótão de Jane", 220, "#17110b", "#e8c48a", "#d4762c", "Madeira velha e luz de vela."],
    ["napa", "Safra de Napa", 260, "#160b10", "#e7c6a4", "#b0164a", "Vinho tinto e rótulo antigo."],
    ["visualize", "Visualize", 300, "#f4f0e6", "#e9dcc0", "#9a6b00", "Branco e dourado de seita. Tema claro."],
    ["noir", "Noir", 400, "#0c0c0c", "#d9d9d9", "#e0161d", "Preto e branco, com uma única cor."]
];
const MARKS = [["tinta", "Tinta vermelha", 0, "#c8161d"], ["giz", "Giz", 80, "#efeae0"], ["ouro", "Ouro", 150, "#e8c25a"], ["neon", "Neon", 200, "#ff2bd6"]];
function applySkin(sk, mk) { const r = document.documentElement; r.dataset.skin = sk || P.skin; r.dataset.mark = mk || P.mark; }
function renderShop() {
    const btn = (id, price, kind) => { const own = P.owned[id], on = (kind === "s" ? P.skin : P.mark) === id; return `<button class="buy ${on ? "on" : ""}" data-id="${id}" data-kind="${kind}" ${on || (!own && P.coins < price) ? "disabled" : ""}>${on ? "Em uso" : own ? "Usar" : `Comprar · ${price}`}</button>`; };
    $("shopSkins").innerHTML = SKINS.map(s => `<div class="sk" data-pv="${s[0]}"><div class="sw" style="background:${s[3]}"><i style="background:${s[4]}"></i><i style="background:${s[5]}"></i><svg viewBox="0 0 48 48" class="ico" style="color:${s[5]}">${ICON.smile.replace(/var\(--mark\)/g, s[5])}</svg></div><b>${esc(s[1])}</b><small>${esc(s[6])}</small>${btn(s[0], s[2], "s")}</div>`).join("");
    $("shopMarks").innerHTML = MARKS.map(m => `<div class="sk mk" data-pvm="${m[0]}"><div class="sw" style="background:var(--dark)"><svg viewBox="0 0 48 48" class="ico mk-${m[0]}">${ICON.smile.replace(/var\(--mark\)/g, m[3])}</svg></div><b>${esc(m[1])}</b>${btn(m[0], m[2], "m")}</div>`).join("");
}
function shopClick(e) {
    const b = e.target.closest(".buy");
    if (!b || b.disabled)
        return;
    const id = b.dataset.id, kind = b.dataset.kind, item = (kind === "s" ? SKINS : MARKS).find(x => x[0] === id);
    if (!P.owned[id]) {
        if (P.coins < item[2])
            return;
        P.coins -= item[2];
        P.owned[id] = 1;
        unlock("skin1");
        confetti();
        SFX.win();
    }
    else
        SFX.click();
    if (kind === "s")
        P.skin = id;
    else
        P.mark = id;
    save();
    applySkin();
    renderShop();
    hudTop();
}
$("shopSkins").onclick = $("shopMarks").onclick = shopClick;
/* passar o mouse experimenta o tema na hora */
$("shopSkins").addEventListener("pointerover", e => { const c = e.target.closest(".sk"); if (c && e.pointerType === "mouse")
    applySkin(c.dataset.pv); });
$("shopSkins").addEventListener("pointerleave", () => applySkin());
$("shopMarks").addEventListener("pointerover", e => { const c = e.target.closest(".sk"); if (c && e.pointerType === "mouse")
    applySkin(null, c.dataset.pvm); });
$("shopMarks").addEventListener("pointerleave", () => applySkin());
