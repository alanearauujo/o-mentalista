"use strict";
/* ===== Avatar do jogador =====
   Um agente do CBI que cada jogador monta: pele, cabelo, roupa, acessório,
   expressão e fundo. É um boneco original do jogador, nunca um personagem da série.
   O código do avatar é curto ("s2.h1.c3.r0.k2.a1.e0.b3"), vai para a conta no
   servidor e aparece no ranking ao lado do apelido. */
const AV_PADRAO = { f: 0, s: 2, h: 0, c: 1, r: 0, k: 0, a: 0, e: 0, b: 0 };
const AV_PELE = ["#f6d7c3", "#eac0a0", "#d9a27c", "#b97a56", "#8d5a3c", "#5e3a26"];
const AV_CABELO_COR = ["#1c1410", "#4a2e1c", "#8a5a32", "#c99a5a", "#e8d08a", "#9a2a1e", "#8a8a8a", "#e8e4dc"];
const AV_ROUPA_COR = ["#22252c", "#3a4a6a", "#6a2a2a", "#2a4a3a", "#6a5a3a", "#5a3a6a", "#c8c0b0", "#1a1a1a"];
const AV_FUNDO = ["#3a3226", "#24344a", "#4a2a2a", "#2a4034", "#4a4030", "#3a2a4a"];
/* nome, preço (0 = de graça) */
const AV_PECAS = {
    f: { titulo: "Silhueta", itens: [["Reta", 0], ["Curvilínea", 0]] },
    s: { titulo: "Pele", itens: AV_PELE.map((_, i) => [`Tom ${i + 1}`, 0]) },
    h: { titulo: "Cabelo", itens: [["Curto", 0], ["Coque", 0], ["Longo", 0], ["Cacheado", 0], ["Raspado", 40], ["Franja", 60], ["Rabo de cavalo", 60], ["Careca", 40]] },
    c: { titulo: "Cor do cabelo", itens: AV_CABELO_COR.map((_, i) => [["Preto", "Castanho", "Castanho-claro", "Loiro escuro", "Loiro", "Ruivo", "Grisalho", "Branco"][i], i < 5 ? 0 : 50]) },
    r: { titulo: "Roupa", itens: [["Terno de agente", 0], ["Terno de três peças", 120], ["Jaqueta de couro", 100], ["Blazer", 0], ["Moletom de folga", 0], ["Colete tático", 150], ["Sobretudo", 180], ["Roupa de gala", 250], ["Camisa xadrez", 80], ["Jaleco da perícia", 120]] },
    k: { titulo: "Cor da roupa", itens: AV_ROUPA_COR.map((_, i) => [["Grafite", "Azul-marinho", "Vinho", "Verde-escuro", "Caramelo", "Ameixa", "Areia", "Preto"][i], i < 4 ? 0 : 40]) },
    a: { titulo: "Acessório", itens: [["Nenhum", 0], ["Distintivo", 0], ["Óculos", 0], ["Chapéu", 120], ["Cachecol", 90], ["Lupa", 150], ["Crachá", 30], ["Fone de escuta", 100]] },
    e: { titulo: "Expressão", itens: [["Sorriso", 0], ["Sério", 0], ["Desconfiado", 0], ["Surpreso", 0]] },
    b: { titulo: "Fundo", itens: AV_FUNDO.map((_, i) => [["Arquivo", "Noite", "Tijolo", "Floresta", "Deserto", "Ameixa"][i], i < 3 ? 0 : 50]) },
};
const AV_ORDEM = ["f", "r", "k", "h", "c", "s", "a", "e", "b"];
function avatarLer(cod) {
    const out = { ...AV_PADRAO };
    for (const p of (cod || "").split(".")) {
        const k = p[0], n = Number(p.slice(1));
        if (k in out && Number.isInteger(n) && n >= 0 && n < AV_PECAS[k].itens.length)
            out[k] = n;
    }
    return out;
}
const avatarEscrever = (a) => AV_ORDEM.map(k => k + a[k]).join(".");
const avatarCodigo = () => P.avatar || "";
const avTem = (k, i) => AV_PECAS[k].itens[i][1] === 0 || !!(P.owned || {})["av:" + k + i];
/* ----- desenho -----
   O agente é desenhado de corpo inteiro num quadro de 200x480, com luz e sombra.
   O retrato (ranking, editor) é um recorte da cabeça e dos ombros do mesmo desenho.
   Pernas e braços ficam em grupos próprios para a animação de andar. */
let avN = 0;
function avTom(hex, q) {
    const n = parseInt(hex.slice(1), 16), f = (c) => Math.max(0, Math.min(255, Math.round(q < 0 ? c * (1 + q) : c + (255 - c) * q)));
    return "#" + [n >> 16, (n >> 8) & 255, n & 255].map(c => f(c).toString(16).padStart(2, "0")).join("");
}
function avMix(a, b, t) {
    const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
    return "#" + [16, 8, 0].map(k => Math.round(((x >> k) & 255) * (1 - t) + ((y >> k) & 255) * t).toString(16).padStart(2, "0")).join("");
}
function avFigura(a, e, id) {
    const pele = AV_PELE[a.s], peleS = avTom(pele, -.18), peleL = avTom(pele, .12);
    const cab = AV_CABELO_COR[a.c], cabL = avTom(cab, .28), cabS = avTom(cab, -.35);
    const roupa = AV_ROUPA_COR[a.k], roupaL = avTom(roupa, .16), roupaS = avTom(roupa, -.32);
    const curva = a.f === 1;
    const sL = curva ? 60 : 52, sR = 200 - sL, wL = curva ? 80 : 72, wR = 200 - wL, wy = curva ? 214 : 230, hL = curva ? 64 : 72, hR = 200 - hL;
    const defs = `<radialGradient id="${id}p" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="${peleL}"/><stop offset=".7" stop-color="${pele}"/><stop offset="1" stop-color="${peleS}"/></radialGradient>
    <linearGradient id="${id}c" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${cabL}"/><stop offset=".55" stop-color="${cab}"/><stop offset="1" stop-color="${cabS}"/></linearGradient>
    <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${roupaS}"/><stop offset=".35" stop-color="${roupaL}"/><stop offset=".65" stop-color="${roupa}"/><stop offset="1" stop-color="${roupaS}"/></linearGradient>
    <linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${avTom(pele, -.1)}"/><stop offset=".35" stop-color="${pele}"/></linearGradient>
    <pattern id="${id}x" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${roupa}"/><rect width="16" height="5" y="5" fill="${roupaS}" opacity=".55"/><rect width="5" height="16" x="5" fill="${roupaS}" opacity=".45"/><rect width="1.5" height="16" x="12" fill="${roupaL}" opacity=".5"/></pattern>`;
    const P = `url(#${id}p)`, C = `url(#${id}c)`, R = `url(#${id}r)`;
    const sombra = "rgba(0,0,0,.22)";
    /* --- calças, sapatos, saia --- */
    const calca = [0, 1, 6].includes(a.r) ? roupa : a.r === 2 || a.r === 8 ? "#34465e" : a.r === 4 ? avTom(roupa, -.12) : a.r === 5 ? "#3a3a30" : "#26272c";
    const sapato = a.r === 4 ? "#e8e4dc" : "#141414";
    const perna = (lado) => {
        const x0 = lado < 0 ? hL + 2 : 101, x1 = lado < 0 ? 99 : hR - 2, b0 = lado < 0 ? 78 : 103, b1 = lado < 0 ? 97 : 122;
        const sap = lado < 0 ? `M${b0 - 4} 452 L${b1 + 1} 452 L${b1 + 1} 466 L${b0 - 12} 466 Q${b0 - 12} 458 ${b0 - 4} 452Z` : `M${b0 - 1} 452 L${b1 + 4} 452 Q${b1 + 12} 458 ${b1 + 12} 466 L${b0 - 1} 466Z`;
        const vinco = `M${(x0 + x1) / 2} 290 L${(b0 + b1) / 2} 450`;
        return `<g class="${lado < 0 ? "avpl" : "avpr"}" style="transform-origin:${lado < 0 ? 88 : 112}px 262px"><path d="M${x0} 258 L${x1} 258 L${b1} 454 L${b0} 454Z" fill="${calca}"/><path d="M${lado < 0 ? x0 : x1} 258 L${lado < 0 ? b0 : b1} 454 L${lado < 0 ? b0 + 6 : b1 - 6} 454 L${lado < 0 ? x0 + 8 : x1 - 8} 258Z" fill="${sombra}"/><path d="${vinco}" stroke="rgba(255,255,255,.08)" stroke-width="1.5"/><path d="${sap}" fill="${sapato}"/><path d="${sap}" fill="none" stroke="rgba(255,255,255,.12)"/></g>`;
    };
    let pernas = a.r === 7 ? "" : perna(-1) + perna(1);
    let saia = "";
    if (a.r === 7)
        saia = `<g class="avsaia" style="transform-origin:100px ${wy}px"><path d="M${wL} ${wy} C${wL - 8} 320 58 410 50 468 L150 468 C142 410 ${wR + 8} 320 ${wR} ${wy}Z" fill="${R}"/><path d="M92 ${wy + 10} C90 330 84 410 80 468 M112 ${wy + 10} C116 330 122 410 126 468" stroke="${roupaS}" stroke-width="2" fill="none" opacity=".6"/><path d="M50 468 L150 468" stroke="${roupaS}" stroke-width="3"/></g>`;
    /* --- tronco --- */
    const tronco = `M${sL} 122 C${sL - 2} 150 ${wL - 3} 190 ${wL} ${wy} C${hL} 244 ${hL} 256 ${hL} 268 L${hR} 268 C${hR} 256 ${hR} 244 ${wR} ${wy} C${wR + 3} 190 ${sR + 2} 150 ${sR} 122 C${sR - 10} 110 114 106 100 108 C86 106 ${sL + 10} 110 ${sL} 122Z`;
    const peito = "";
    const camisaV = (w, fundo, cor = "#f2efe8") => `<path d="M${100 - w} 108 L100 ${fundo} L${100 + w} 108Z" fill="${cor}"/>`;
    const gravata = `<path d="M97.5 112 L102.5 112 L104.5 160 L100 168 L95.5 160Z" fill="#8a1a1a"/><path d="M97 110 L103 110 L102 116 L98 116Z" fill="#6a1010"/>`;
    const lapela = (fundo) => `<path d="M91 108 L100 ${fundo} L${sL + 22} 136 L${sL + 16} 122Z" fill="${roupaS}" opacity=".85"/><path d="M109 108 L100 ${fundo} L${sR - 22} 136 L${sR - 16} 122Z" fill="${roupaS}" opacity=".85"/>`;
    const botoes = (ys) => ys.map(y => `<circle cx="100" cy="${y}" r="2.2" fill="${roupaS}"/>`).join("");
    let torso = "", manga = R, braçoNu = false, capuz = "";
    switch (a.r) {
        case 0:
            torso = `<path d="${tronco}" fill="${R}"/>${camisaV(10, 166)}${gravata}${lapela(166)}${botoes([186, 210])}<path d="M100 166 L100 268" stroke="${roupaS}" stroke-width="1.4"/>${peito}`;
            break;
        case 1:
            torso = `<path d="${tronco}" fill="${R}"/><path d="M88 108 L100 176 L112 108Z" fill="${roupaL}"/>${camisaV(6, 150)}${gravata}${botoes([160, 172])}${lapela(178)}${botoes([196, 216])}${peito}`;
            break;
        case 2:
            torso = `<path d="${tronco}" fill="${R}"/><path d="M86 108 L114 108 L112 268 L88 268Z" fill="#8c8c8c"/><path d="M86 108 Q100 120 114 108" fill="none" stroke="#6e6e6e" stroke-width="2"/><path d="M86 108 L${sL + 12} 132 L88 160Z M114 108 L${sR - 12} 132 L112 160Z" fill="${roupaS}"/><path d="M88 160 L88 268 M112 160 L112 268" stroke="#c9c2b0" stroke-width="1.5"/><path d="M${wL + 4} ${wy} L${wR - 4} ${wy}" stroke="${roupaS}" stroke-width="5" opacity=".5"/>`;
            break;
        case 3:
            torso = `<path d="${tronco}" fill="${R}"/><path d="M86 105 Q100 122 114 105 L112 268 L88 268Z" fill="#ebdfcc"/><path d="M88 105 Q100 118 112 105" stroke="#d8c8b0" stroke-width="2" fill="none"/>${lapela(200)}${peito}`;
            break;
        case 4:
            capuz = `<path d="M78 106 Q100 130 122 106 Q124 94 100 92 Q76 94 78 106Z" fill="${roupaS}"/>`;
            torso = `<path d="${tronco}" fill="${R}"/><path d="M90 110 Q100 120 110 110" stroke="${roupaS}" stroke-width="3" fill="none"/><path d="M95 116 L94 150 M105 116 L106 150" stroke="#f2efe8" stroke-width="2"/><path d="M78 206 L122 206 L128 250 L72 250Z" fill="${roupaS}" opacity=".6"/><path d="M${hL} 260 L${hR} 260" stroke="${roupaS}" stroke-width="8"/>${peito}`;
            break;
        case 5:
            torso = `<path d="${tronco}" fill="#2b2f36"/>${camisaV(8, 124, "#3a3f48")}<path d="M${sL + 8} 128 L${sR - 8} 128 L${hR - 3} 252 L${hL + 3} 252Z" fill="#46513a"/><path d="M${sL + 8} 128 L${sL + 20} 128 L${sL + 22} 252 M${sR - 8} 128 L${sR - 20} 128 L${sR - 22} 252" stroke="#323a2a" stroke-width="3" fill="none"/>${[176, 206, 236].map(y => `<path d="M${wL + 6} ${y} L${wR - 6} ${y}" stroke="#323a2a" stroke-width="2"/>`).join("")}<text x="100" y="166" text-anchor="middle" font-size="15" font-weight="900" fill="#e8c25a" font-family="Arial,sans-serif" letter-spacing="1">CBI</text>`;
            manga = "#2b2f36";
            break;
        case 6:
            torso = `<path d="${tronco}" fill="${R}"/>${camisaV(9, 160)}${gravata}<path d="M${sL} 122 L${sL - 6} 372 L${hL + 30} 372 L96 268Z M${sR} 122 L${sR + 6} 372 L${hR - 30} 372 L104 268Z" fill="${R}"/><path d="M90 106 L${sL + 2} 118 L${sL + 18} 170 L100 168Z M110 106 L${sR - 2} 118 L${sR - 18} 170 L100 168Z" fill="${roupaS}" opacity=".8"/><path d="M${wL - 2} ${wy} L${wR + 2} ${wy}" stroke="${roupaS}" stroke-width="7"/><rect x="94" y="${wy - 5}" width="12" height="10" rx="1" fill="none" stroke="#c9a35a" stroke-width="2"/><path d="M${sL - 3} 300 L${sL - 6} 372" stroke="${roupaS}" stroke-width="2" opacity=".6"/>`;
            break;
        case 7:
            braçoNu = true;
            torso = `<path d="${tronco}" fill="${P}"/><path d="M${sL + 10} 144 Q100 156 ${sR - 10} 144 L${wR} ${wy} L${wL} ${wy}Z" fill="${R}"/><path d="M${sL + 10} 144 Q100 156 ${sR - 10} 144" stroke="#e8c25a" stroke-width="2" fill="none"/><path d="M${wL} ${wy} L${wR} ${wy}" stroke="#e8c25a" stroke-width="2"/>`;
            break;
        case 8:
            torso = `<path d="${tronco}" fill="url(#${id}x)"/><path d="${tronco}" fill="${R}" opacity=".25"/><path d="M90 106 L100 124 L110 106 L104 104 L100 112 L96 104Z" fill="${roupaS}"/><path d="M100 124 L100 268" stroke="${roupaS}" stroke-width="2"/>${[150, 180, 210, 240].map(y => `<circle cx="102.5" cy="${y}" r="1.8" fill="#e8e4dc"/>`).join("")}<path d="M${hL} 262 L${hR} 262" stroke="#4a3a2a" stroke-width="7"/><rect x="95" y="257" width="10" height="10" rx="1" fill="#c9a35a"/>`;
            manga = `url(#${id}x)`;
            break;
        case 9:
            torso = `<path d="${tronco}" fill="#bcd0e8"/>${gravata}<path d="M${sL} 122 C${sL - 3} 160 ${hL - 4} 260 ${hL - 6} 336 L98 336 L98 150 L90 106Z M${sR} 122 C${sR + 3} 160 ${hR + 4} 260 ${hR + 6} 336 L102 336 L102 150 L110 106Z" fill="#f2f0ea"/><path d="M90 106 L98 150 L${sL + 16} 132Z M110 106 L102 150 L${sR - 16} 132Z" fill="#dcd8ce"/><rect x="${sR - 34}" y="170" width="18" height="16" fill="none" stroke="#c8c2b6" stroke-width="1.5"/><path d="M${sR - 28} 160 L${sR - 28} 174" stroke="#2a5ab0" stroke-width="2.5"/>`;
            manga = "#f2f0ea";
            break;
    }
    if (a.r === 6 || a.r === 9)
        pernas = perna(-1) + perna(1);
    /* --- braços --- */
    const braco = (lado) => {
        const ox = lado < 0 ? sL + 4 : sR - 4, x = lado < 0 ? sL : sR, d = lado < 0 ? -1 : 1;
        const path = `M${x - 2 * d} 120 C${x + 10 * d} 130 ${x + 13 * d} 186 ${x + 10 * d} 244 L${x - 6 * d} 244 C${x - 7 * d} 196 ${x - 6 * d} 150 ${x - 14 * d} 126Z`;
        const mao = `<path d="M${x - 5 * d} 242 C${x - 7 * d} 254 ${x - 3 * d} 266 ${x + 2 * d} 266 C${x + 8 * d} 264 ${x + 11 * d} 254 ${x + 9 * d} 242Z" fill="${P}"/>`;
        const punho = braçoNu ? "" : a.r === 0 || a.r === 1 || a.r === 6 ? `<path d="M${x - 6 * d} 240 L${x + 10 * d} 240 L${x + 10 * d} 244 L${x - 6 * d} 244Z" fill="#f2efe8"/>` : "";
        const lupa = a.a === 5 && lado > 0 ? `<path d="M${x + 4} 262 L${x + 14} 286" stroke="#5a3a20" stroke-width="5" stroke-linecap="round"/><circle cx="${x + 20}" cy="298" r="12" fill="rgba(200,230,255,.3)" stroke="#c9a35a" stroke-width="4"/>` : "";
        return `<g transform="rotate(${lado < 0 ? 5 : -5} ${ox} 124)"><g class="${lado < 0 ? "avbl" : "avbr"}" style="transform-origin:${ox}px 124px"><path d="${path}" fill="${braçoNu ? P : manga}"/><path d="M${x + 10 * d} 244 L${x + 4 * d} 244 C${x + 6 * d} 196 ${x + 6 * d} 150 ${x - 2 * d} 124" fill="${sombra}" opacity=".7"/>${punho}${mao}${lupa}</g></g>`;
    };
    /* --- cabeça --- */
    const nuca = `<path d="M89 84 L89 114 Q100 126 111 114 L111 84Z" fill="url(#${id}n)"/>`;
    const cranio = `<ellipse cx="100" cy="52" rx="27" ry="29" fill="${P}"/>`;
    const orelhas = `<ellipse cx="73" cy="64" rx="4.5" ry="8" fill="${pele}"/><ellipse cx="127" cy="64" rx="4.5" ry="8" fill="${pele}"/><path d="M72 60 Q74 64 73 68 M128 60 Q126 64 127 68" stroke="${peleS}" stroke-width="1.5" fill="none"/>`;
    const rostoF = `M73 58 C73 32 127 32 127 58 C127 80 116 94 100 98 C84 94 73 80 73 58Z`;
    const queixo = "";
    const olhoCor = ["#3a2618", "#4a3a26", "#2e4a5a", "#3a4a2a"][(a.s + a.c) % 4];
    const olho = (x) => {
        const fech = e === 2 ? 2.2 : e === 3 ? 6 : 4.4, base = 63;
        return `<path d="M${x - 7.5} ${base} Q${x} ${base - fech - 1} ${x + 7.5} ${base} Q${x} ${base + 3.6} ${x - 7.5} ${base}Z" fill="#f4efe9"/>` +
            `<circle cx="${x}" cy="${base - .2}" r="${e === 2 ? 2.4 : 3.3}" fill="${olhoCor}"/><circle cx="${x}" cy="${base - .2}" r="1.5" fill="#0c0a08"/><circle cx="${x + 1.1}" cy="${base - 1.4}" r=".9" fill="#fff"/>` +
            `<path d="M${x - 8} ${base + .4} Q${x} ${base - fech - 1.6} ${x + 8} ${base}" stroke="#241610" stroke-width="1.8" fill="none" stroke-linecap="round"/>` +
            `<path d="M${x - 6} ${base + 3.2} Q${x} ${base + 4.6} ${x + 6} ${base + 2.6}" stroke="${peleS}" stroke-width="1" fill="none"/>` +
            (curva ? `<path d="M${x + (x < 100 ? -8 : 8)} ${base} l${x < 100 ? -2.5 : 2.5} -2" stroke="#241610" stroke-width="1.3"/>` : "");
    };
    const sob = (x, lado) => {
        const y = e === 3 ? 51 : 54, sobe = e === 2 && lado > 0 ? -3 : 0, desce = e === 2 && lado < 0 ? 1.5 : 0, w = curva ? 2 : 2.8;
        return `<path d="M${x - 8 * lado} ${y + 2 + desce} Q${x - 1 * lado} ${y - 3 + sobe} ${x + 8 * lado} ${y + 1 + sobe + (e === 1 ? 1 : 0)}" stroke="${cabS}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    };
    const labio = avMix(avTom(pele, -.22), curva ? "#b03a4c" : "#a0524e", curva ? .5 : .3);
    const boca = e === 0 ? `<path d="M90.5 83 Q100 93 109.5 83 Q100 86.5 90.5 83Z" fill="${labio}"/><path d="M92.5 84 Q100 89 107.5 84 Q100 86 92.5 84Z" fill="#f4efe9"/><path d="M90 82.6 Q100 85.5 110 82.6" stroke="${avTom(labio, -.3)}" stroke-width="1.2" fill="none"/>`
        : e === 1 ? `<path d="M91 85 Q95.5 82.4 100 83.6 Q104.5 82.4 109 85 Q100 86 91 85Z" fill="${labio}"/><path d="M91 85 Q100 90 109 85 Q100 86.5 91 85Z" fill="${avTom(labio, .08)}"/>`
            : e === 2 ? `<path d="M92 86 Q99 84 109 82 Q102 86.5 92 86Z" fill="${labio}"/><path d="M92 86 Q101 89 109 82" stroke="${avTom(labio, -.25)}" stroke-width="1.2" fill="none"/>`
                : `<ellipse cx="100" cy="87" rx="5" ry="6.4" fill="${avTom(labio, -.4)}"/><ellipse cx="100" cy="87" rx="5" ry="6.4" fill="none" stroke="${labio}" stroke-width="2.4"/>`;
    const nariz = `<path d="M100 64 C99 70 97 75 96.5 77 Q100 80 103.5 77" stroke="rgba(0,0,0,.2)" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M101 66 L102 75" stroke="${peleL}" stroke-width="1.4" opacity=".6"/>`;
    const rubor = `<ellipse cx="85" cy="76" rx="7" ry="4" fill="#e07a6a" opacity=".16"/><ellipse cx="115" cy="76" rx="7" ry="4" fill="#e07a6a" opacity=".16"/>`;
    const rosto = `<path d="${rostoF}" fill="${P}"/>${queixo}` + olho(89) + olho(111) + sob(89, -1) + sob(111, 1) + nariz + rubor + boca;
    /* --- cabelo --- */
    const fios = (ds) => ds.map(d => `<path d="${d}" stroke="${cabL}" stroke-width="1.1" fill="none" opacity=".45"/>`).join("");
    let atras = "", frente = "", sobreOmbro = "";
    const capacete = `M72 62 C69 30 86 19 100 19 C114 19 131 30 128 62 C125 46 116 39 100 39 C84 39 75 46 72 62Z`;
    switch (a.h) {
        case 0:
            frente = `<path d="M71 60 C68 28 88 16 106 18 C124 20 132 34 129 60 C126 46 120 38 109 35 C96 40 84 41 74 60Z" fill="${C}"/>` + fios(["M80 40 Q94 26 112 24", "M106 34 Q118 30 126 44", "M86 34 Q96 28 104 30"]);
            break;
        case 1:
            atras = `<circle cx="100" cy="22" r="15" fill="${C}"/><path d="M90 22 Q100 12 110 22" stroke="${cabL}" stroke-width="1.2" fill="none" opacity=".5"/>`;
            frente = `<path d="M73 60 C71 30 86 22 100 22 C114 22 129 30 127 60 C124 45 114 36 100 36 C86 36 76 45 73 60Z" fill="${C}"/>` + fios(["M100 36 Q90 28 78 40", "M100 36 Q110 28 122 40"]);
            break;
        case 2:
            atras = `<path d="M71 52 C64 110 62 160 70 196 L130 196 C138 160 136 110 129 52Z" fill="${C}"/>`;
            frente = `<path d="${capacete}" fill="${C}"/><path d="M100 22 L100 40" stroke="${cabS}" stroke-width="1.5"/>` + fios(["M98 26 Q84 30 76 50", "M102 26 Q116 30 124 50"]);
            sobreOmbro = `<path d="M74 54 C68 96 70 140 78 168 L88 166 C82 136 80 100 82 62Z" fill="${C}"/><path d="M126 54 C132 96 130 140 122 168 L112 166 C118 136 120 100 118 62Z" fill="${C}"/>` + fios(["M78 70 C74 110 76 140 82 162", "M122 70 C126 110 124 140 118 162"]);
            break;
        case 3:
            atras = [[74, 44], [84, 28], [100, 22], [116, 28], [126, 44], [70, 62], [130, 62], [72, 80], [128, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="${C}"/>`).join("");
            frente = [[80, 38], [92, 30], [106, 30], [118, 38], [74, 52], [126, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${C}"/><path d="M${x - 5} ${y} q5 -6 10 0" stroke="${cabL}" stroke-width="1.2" fill="none" opacity=".5"/>`).join("");
            break;
        case 4:
            frente = `<path d="M73 58 C71 30 86 22 100 22 C114 22 129 30 127 58 C124 46 114 40 100 40 C86 40 76 46 73 58Z" fill="${cab}" opacity=".6"/>`;
            break;
        case 5:
            atras = `<path d="M70 50 C64 84 68 104 76 108 L124 108 C132 104 136 84 130 50Z" fill="${C}"/>`;
            frente = `<path d="M71 68 C66 28 86 18 100 18 C114 18 134 28 129 68 L125 56 C120 50 114 52 110 50 C104 54 96 50 92 52 C86 50 80 52 75 56Z" fill="${C}"/>` + fios(["M84 30 Q90 40 88 50", "M100 26 Q102 40 100 50", "M116 30 Q112 40 112 50"]);
            break;
        case 6:
            atras = `<path d="M118 34 C156 44 156 116 140 170 C134 136 132 96 116 62Z" fill="${C}"/><path d="M124 46 C146 60 146 110 138 150" stroke="${cabL}" stroke-width="1.2" fill="none" opacity=".45"/>`;
            frente = `<path d="M72 62 C68 28 88 18 104 19 C122 20 132 32 128 62 C124 44 112 36 96 38 C86 40 78 48 72 62Z" fill="${C}"/><path d="M74 50 C68 66 69 84 74 97 C75 82 75 66 78 54Z M126 50 C132 66 131 84 126 97 C125 82 125 66 122 54Z" fill="${C}"/>` + fios(["M96 38 Q84 30 80 46", "M104 24 Q120 30 124 48", "M90 30 Q100 22 112 24"]);
            break;
        case 7:
            frente = `<ellipse cx="94" cy="32" rx="12" ry="5" fill="#fff" opacity=".16"/>`;
            break;
    }
    /* --- acessórios --- */
    let accCab = "", accCorpo = "";
    switch (a.a) {
        case 1:
            accCorpo = `<path d="M${sL + 18} 150 l6 -4 6 4 -1.5 8 -4.5 3 -4.5 -3Z" fill="#e8c25a" stroke="#9a7a2a"/><circle cx="${sL + 24}" cy="153" r="2" fill="#9a7a2a"/>`;
            break;
        case 2:
            accCab = `<rect x="80" y="57.5" width="18" height="11" rx="4" fill="rgba(200,220,240,.18)" stroke="#1a1410" stroke-width="2"/><rect x="102" y="57.5" width="18" height="11" rx="4" fill="rgba(200,220,240,.18)" stroke="#1a1410" stroke-width="2"/><path d="M98 61 L102 61 M80 61 L73 59 M120 61 L127 59" stroke="#1a1410" stroke-width="2"/>`;
            break;
        case 3:
            accCab = `<path d="M62 42 Q100 30 138 42 Q132 50 100 47 Q68 50 62 42Z" fill="#2a221c"/><path d="M76 40 Q76 12 100 10 Q124 12 124 40 Q112 34 100 34 Q88 34 76 40Z" fill="#33291f"/><path d="M77 36 Q100 29 123 36 L123 41 Q100 34 77 41Z" fill="#7a1616"/>`;
            break;
        case 4:
            accCorpo = `<path d="M84 102 Q100 118 116 102 L120 114 Q100 130 80 114Z" fill="#b8161c"/><path d="M106 118 L112 176 L100 176 L98 120Z" fill="#9a1218"/><path d="M100 168 L112 168 M100 172 L112 172" stroke="#e8c25a" stroke-width="1.2"/>`;
            break;
        case 6:
            accCorpo = `<path d="M90 108 L94 150 M110 108 L106 150" stroke="#2a4a8a" stroke-width="2"/><rect x="90" y="148" width="20" height="26" rx="2" fill="#f2efe8" stroke="#2a4a8a"/><rect x="93" y="152" width="7" height="9" fill="#9ab"/><path d="M102 154 L108 154 M102 158 L107 158 M93 166 L107 166" stroke="#2a4a8a" stroke-width="1.2"/>`;
            break;
        case 7:
            accCab = `<path d="M127 70 C132 76 130 84 126 88" stroke="#1a1a1a" stroke-width="2" fill="none"/><ellipse cx="128" cy="66" rx="3" ry="4" fill="#1a1a1a"/><path d="M126 88 C122 96 124 104 120 112" stroke="#1a1a1a" stroke-width="1.5" fill="none" stroke-dasharray="2 2"/>`;
            break;
    }
    const corpo = `<ellipse class="avchao" cx="100" cy="468" rx="58" ry="8" fill="rgba(0,0,0,.35)"/>${atras}${pernas}${braco(-1)}${capuz}${nuca}<g class="avtronco">${torso}${saia}${accCorpo}</g>${braco(1)}${cranio}${orelhas}${rosto}${frente}${sobreOmbro}${accCab}`;
    return { defs, corpo };
}
/* retrato, recortado em círculo. "exp" troca a expressão (usado nas histórias) */
function avatarSVG(cod, exp) {
    const a = avatarLer(cod), id = "av" + (++avN), { defs, corpo } = avFigura(a, exp ?? a.e, id), fundo = AV_FUNDO[a.b];
    return `<svg class="avsvg" viewBox="40 8 120 120" role="img" aria-label="Avatar"><defs>${defs}<clipPath id="${id}k"><circle cx="100" cy="68" r="60"/></clipPath><radialGradient id="${id}f" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="${avTom(fundo, .22)}"/><stop offset="1" stop-color="${avTom(fundo, -.35)}"/></radialGradient></defs><g clip-path="url(#${id}k)"><rect x="40" y="8" width="120" height="120" fill="url(#${id}f)"/>${corpo}</g></svg>`;
}
/* corpo inteiro, fundo transparente: editor e histórias */
function avatarCorpo(cod, exp) {
    const a = avatarLer(cod), id = "av" + (++avN), { defs, corpo } = avFigura(a, exp ?? a.e, id);
    return `<svg class="avcorpo" viewBox="0 0 200 480" role="img" aria-label="Seu agente"><defs>${defs}</defs><g class="avbob">${corpo}</g></svg>`;
}
const avatarMini = (cod) => `<span class="avmini" aria-hidden="true">${avatarSVG(cod)}</span>`;
/* ----- editor no Perfil ----- */
let avAba = "r";
function renderAvatar() {
    const box = $("avEditor");
    if (!box)
        return;
    const a = avatarLer(avatarCodigo());
    $("avPrevia").innerHTML = avatarCorpo(avatarCodigo());
    $("avAbas").innerHTML = AV_ORDEM.map(k => `<button class="chip ${k === avAba ? "on" : ""}" data-k="${k}" role="tab" aria-selected="${k === avAba}">${esc(AV_PECAS[k].titulo)}</button>`).join("");
    $("avItens").innerHTML = AV_PECAS[avAba].itens.map(([nome, preco], i) => {
        const tem = avTem(avAba, i), on = a[avAba] === i, teste = avatarEscrever({ ...a, [avAba]: i });
        return `<button class="avitem ${on ? "on" : ""} ${tem ? "" : "preco"}" data-i="${i}" aria-pressed="${on}" title="${esc(nome)}">${"frk".includes(avAba) ? avatarCorpo(teste) : avatarSVG(teste)}<span>${esc(nome)}</span>${tem ? "" : `<small>${preco} moedas</small>`}</button>`;
    }).join("");
}
function escolherPeca(k, i) {
    const [nome, preco] = AV_PECAS[k].itens[i];
    if (!avTem(k, i)) {
        if (P.coins < preco) {
            toast(`Faltam <b>${preco - P.coins}</b> moedas para ${esc(nome)}. Jogue mais um pouco.`);
            SFX.bad();
            return;
        }
        P.coins -= preco;
        P.owned = P.owned || {};
        P.owned["av:" + k + i] = 1;
        hudTop();
        toast(`Comprou <b>${esc(nome)}</b>`);
        SFX.ach();
        unlock("avatar1");
    }
    else
        SFX.click();
    const a = avatarLer(avatarCodigo());
    a[k] = i;
    P.avatar = avatarEscrever(a);
    save();
    renderAvatar();
    avatarEnviar();
}
let avTimer = 0;
function avatarEnviar() {
    const c = conta();
    if (!c || !placarUrl())
        return;
    clearTimeout(avTimer);
    avTimer = setTimeout(async () => {
        const cod = avatarCodigo();
        if (!cod || c.avatar === cod)
            return;
        const r = await api("/api/avatar", { method: "POST", body: JSON.stringify({ avatar: cod }) });
        if (r.ok) {
            c.avatar = cod;
            gravarLocal();
            placarOnline = {};
        }
    }, 1500);
}
$("avAbas").onclick = (e) => { const b = e.target.closest("[data-k]"); if (b) {
    avAba = b.dataset.k;
    SFX.click();
    renderAvatar();
} };
$("avItens").onclick = (e) => { const b = e.target.closest("[data-i]"); if (b)
    escolherPeca(avAba, Number(b.dataset.i)); };
$("avSorte").onclick = () => {
    const a = avatarLer(avatarCodigo());
    for (const k of AV_ORDEM) {
        const livres = AV_PECAS[k].itens.map((_, i) => i).filter(i => avTem(k, i));
        a[k] = livres[Math.random() * livres.length | 0];
    }
    P.avatar = avatarEscrever(a);
    save();
    SFX.click();
    renderAvatar();
    avatarEnviar();
};
$("avPrevia").onclick = () => { const p = $("avPrevia"); p.classList.remove("anda"); void p.offsetWidth; p.classList.add("anda"); setTimeout(() => p.classList.remove("anda"), 2700); };
ACH.push(["avatar1", "Guarda-roupa", "Compre uma peça para o seu agente"]);
