"use strict";
/* ===== Avatar do jogador =====
   Um agente do CBI que cada jogador monta: pele, cabelo, roupa, acessório,
   expressão e fundo. É um boneco original do jogador, nunca um personagem da série.
   O código do avatar é curto ("s2.h1.c3.r0.k2.a1.e0.b3"), vai para a conta no
   servidor e aparece no ranking ao lado do apelido. */
const AV_PADRAO = { s: 2, h: 0, c: 1, r: 0, k: 0, a: 0, e: 0, b: 0 };
const AV_PELE = ["#f6d7c3", "#eac0a0", "#d9a27c", "#b97a56", "#8d5a3c", "#5e3a26"];
const AV_CABELO_COR = ["#1c1410", "#4a2e1c", "#8a5a32", "#c99a5a", "#e8d08a", "#9a2a1e", "#8a8a8a", "#e8e4dc"];
const AV_ROUPA_COR = ["#22252c", "#3a4a6a", "#6a2a2a", "#2a4a3a", "#6a5a3a", "#5a3a6a", "#c8c0b0", "#1a1a1a"];
const AV_FUNDO = ["#3a3226", "#24344a", "#4a2a2a", "#2a4034", "#4a4030", "#3a2a4a"];
/* nome, preço (0 = de graça) */
const AV_PECAS = {
    s: { titulo: "Pele", itens: AV_PELE.map((_, i) => [`Tom ${i + 1}`, 0]) },
    h: { titulo: "Cabelo", itens: [["Curto", 0], ["Coque", 0], ["Longo", 0], ["Cacheado", 0], ["Raspado", 40], ["Franja", 60], ["Rabo de cavalo", 60], ["Careca", 40]] },
    c: { titulo: "Cor do cabelo", itens: AV_CABELO_COR.map((_, i) => [["Preto", "Castanho", "Castanho-claro", "Loiro escuro", "Loiro", "Ruivo", "Grisalho", "Branco"][i], i < 5 ? 0 : 50]) },
    r: { titulo: "Roupa", itens: [["Terno de agente", 0], ["Terno de três peças", 120], ["Jaqueta de couro", 100], ["Blazer", 0], ["Moletom de folga", 0], ["Colete tático", 150], ["Sobretudo", 180], ["Roupa de gala", 250], ["Camisa xadrez", 80], ["Jaleco da perícia", 120]] },
    k: { titulo: "Cor da roupa", itens: AV_ROUPA_COR.map((_, i) => [["Grafite", "Azul-marinho", "Vinho", "Verde-escuro", "Caramelo", "Ameixa", "Areia", "Preto"][i], i < 4 ? 0 : 40]) },
    a: { titulo: "Acessório", itens: [["Nenhum", 0], ["Distintivo", 0], ["Óculos", 0], ["Chapéu", 120], ["Cachecol", 90], ["Lupa", 150], ["Crachá", 30], ["Fone de escuta", 100]] },
    e: { titulo: "Expressão", itens: [["Sorriso", 0], ["Sério", 0], ["Desconfiado", 0], ["Surpreso", 0]] },
    b: { titulo: "Fundo", itens: AV_FUNDO.map((_, i) => [["Arquivo", "Noite", "Tijolo", "Floresta", "Deserto", "Ameixa"][i], i < 3 ? 0 : 50]) },
};
const AV_ORDEM = ["r", "k", "h", "c", "s", "a", "e", "b"];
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
/* desenho em SVG, 120x120. "exp" troca a expressão (usado nas histórias) */
function avatarSVG(cod, exp) {
    const a = avatarLer(cod), e = exp ?? a.e;
    const pele = AV_PELE[a.s], cab = AV_CABELO_COR[a.c], roupa = AV_ROUPA_COR[a.k], fundo = AV_FUNDO[a.b];
    const sombra = "rgba(0,0,0,.18)";
    let atras = "", frente = "", corpo = "", rosto = "", acc = "";
    // cabelo atrás da cabeça
    if (a.h === 2)
        atras = `<path d="M34 50 Q34 22 60 22 Q86 22 86 50 L90 96 Q60 104 30 96 Z" fill="${cab}"/>`;
    if (a.h === 3)
        atras = [[38, 40], [48, 28], [62, 25], [76, 30], [84, 42], [36, 56], [86, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${cab}"/>`).join("");
    if (a.h === 6)
        atras = `<path d="M80 40 Q100 52 92 84 Q86 70 80 62 Z" fill="${cab}"/>`;
    // corpo (roupa)
    const ombros = `M14 120 C16 94 36 86 60 86 C84 86 104 94 106 120 Z`;
    corpo = `<path d="${ombros}" fill="${a.r === 9 ? "#eeeae2" : roupa}"/>`;
    const camisa = `<path d="M50 86 L60 104 L70 86 Z" fill="#f2efe8"/>`;
    switch (a.r) {
        case 0:
            corpo += camisa + `<path d="M58 90 L62 90 L64 112 L60 116 L56 112 Z" fill="#8a1a1a"/><path d="M44 88 L60 112 L52 120 L38 92 Z M76 88 L60 112 L68 120 L82 92 Z" fill="${sombra}"/>`;
            break;
        case 1:
            corpo += camisa + `<path d="M46 92 L60 110 L74 92 L76 120 L44 120 Z" fill="${roupa}" stroke="${sombra}" stroke-width="2"/><circle cx="60" cy="112" r="1.8" fill="${sombra}"/><circle cx="60" cy="118" r="1.8" fill="${sombra}"/>`;
            break;
        case 2:
            corpo += `<path d="M48 86 L60 98 L72 86 L70 92 L60 104 L50 92 Z" fill="#3a2a20"/><path d="M60 100 L60 120" stroke="#b8b0a0" stroke-width="2"/><path d="M40 90 L50 104 M80 90 L70 104" stroke="${sombra}" stroke-width="3"/>`;
            break;
        case 3:
            corpo += `<path d="M50 86 Q60 100 70 86 L68 120 L52 120 Z" fill="#e8dccf"/><path d="M44 88 L56 108 L50 120 L36 94 Z M76 88 L64 108 L70 120 L84 94 Z" fill="${sombra}"/>`;
            break;
        case 4:
            corpo += `<path d="M40 90 Q60 104 80 90 Q78 84 60 84 Q42 84 40 90 Z" fill="${sombra}"/><path d="M54 96 L53 110 M66 96 L67 110" stroke="#f2efe8" stroke-width="2"/>`;
            break;
        case 5:
            corpo += camisa + `<path d="M34 96 L48 88 L56 120 L28 120 Z M86 96 L72 88 L64 120 L92 120 Z" fill="#2a2e26"/><text x="73" y="110" font-size="7" font-weight="800" fill="#e8c25a" font-family="Arial">CBI</text>`;
            break;
        case 6:
            corpo += camisa + `<path d="M42 82 L56 102 L50 120 L30 98 Z M78 82 L64 102 L70 120 L90 98 Z" fill="${sombra}" stroke="${roupa}" stroke-width="2"/>`;
            break;
        case 7:
            corpo = `<path d="${ombros}" fill="${pele}"/><path d="M26 104 Q60 92 94 104 L100 120 L20 120 Z" fill="${roupa}"/><path d="M36 102 Q60 96 84 102" stroke="#e8c25a" stroke-width="2" fill="none"/>`;
            break;
        case 8:
            corpo += [96, 104, 112].map(y => `<path d="M20 ${y} L100 ${y}" stroke="${sombra}" stroke-width="2"/>`).join("") + [36, 48, 72, 84].map(x => `<path d="M${x} 90 L${x} 120" stroke="${sombra}" stroke-width="2"/>`).join("") + `<path d="M48 86 L60 96 L72 86" stroke="#f2efe8" stroke-width="3" fill="none"/>`;
            break;
        case 9:
            corpo += `<path d="M50 86 L60 100 L70 86 Z" fill="${roupa}"/><path d="M44 88 L58 112 M76 88 L62 112" stroke="#cfc8bc" stroke-width="2"/><rect x="72" y="104" width="12" height="9" fill="none" stroke="#cfc8bc"/><path d="M76 98 L76 106" stroke="#3a6ad0" stroke-width="2"/>`;
            break;
    }
    // pescoço e cabeça
    const cabeca = `<rect x="52" y="70" width="16" height="18" rx="4" fill="${pele}"/><path d="M52 82 Q60 88 68 82 L68 86 Q60 92 52 86 Z" fill="${sombra}"/><circle cx="37" cy="54" r="5" fill="${pele}"/><circle cx="83" cy="54" r="5" fill="${pele}"/><ellipse cx="60" cy="52" rx="23" ry="26" fill="${pele}"/>`;
    // cabelo na frente
    switch (a.h) {
        case 0:
            frente = `<path d="M37 48 Q36 24 60 24 Q84 24 83 48 Q76 34 60 34 Q44 34 37 48 Z" fill="${cab}"/>`;
            break;
        case 1:
            frente = `<circle cx="60" cy="22" r="10" fill="${cab}"/><path d="M37 50 Q36 26 60 26 Q84 26 83 50 Q74 34 60 34 Q46 34 37 50 Z" fill="${cab}"/>`;
            break;
        case 2:
            frente = `<path d="M37 56 Q34 24 60 24 Q86 24 83 56 Q80 36 68 34 Q60 42 48 36 Q40 40 37 56 Z" fill="${cab}"/>`;
            break;
        case 3:
            frente = [[44, 32], [56, 28], [68, 29], [78, 36], [40, 44], [82, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${cab}"/>`).join("");
            break;
        case 4:
            frente = `<path d="M38 46 Q38 26 60 26 Q82 26 82 46 Q72 34 60 34 Q48 34 38 46 Z" fill="${cab}" opacity=".55"/>`;
            break;
        case 5:
            frente = `<path d="M37 50 Q36 24 60 24 Q84 24 83 50 L80 42 L74 46 L68 40 L60 46 L52 40 L46 46 L40 42 Z" fill="${cab}"/>`;
            break;
        case 6:
            frente = `<path d="M37 48 Q36 24 60 24 Q84 24 83 48 Q74 32 60 32 Q46 32 37 48 Z" fill="${cab}"/><circle cx="82" cy="40" r="4" fill="#c8161d"/>`;
            break;
        case 7:
            frente = `<path d="M44 34 Q60 28 76 34" stroke="rgba(255,255,255,.35)" stroke-width="3" fill="none"/>`;
            break;
    }
    // rosto pela expressão: 0 sorriso, 1 sério, 2 desconfiado, 3 surpreso
    const olho = (x) => e === 3 ? `<circle cx="${x}" cy="52" r="3.4" fill="#1c1410"/><circle cx="${x + 1}" cy="51" r="1" fill="#fff"/>` : e === 2 ? `<path d="M${x - 4} 52 L${x + 4} 52" stroke="#1c1410" stroke-width="3" stroke-linecap="round"/>` : `<circle cx="${x}" cy="52" r="2.6" fill="#1c1410"/>`;
    const sobr = e === 2 ? `<path d="M44 44 L56 46 M64 44 L76 41" stroke="${cab}" stroke-width="3" stroke-linecap="round"/>` : e === 3 ? `<path d="M44 42 Q50 38 56 42 M64 42 Q70 38 76 42" stroke="${cab}" stroke-width="3" fill="none" stroke-linecap="round"/>` : `<path d="M45 45 L55 45 M65 45 L75 45" stroke="${cab}" stroke-width="3" stroke-linecap="round"/>`;
    const boca = e === 0 ? `<path d="M51 64 Q60 72 69 64" stroke="#7a2a2a" stroke-width="3" fill="none" stroke-linecap="round"/>` : e === 1 ? `<path d="M53 66 L67 66" stroke="#7a2a2a" stroke-width="3" stroke-linecap="round"/>` : e === 2 ? `<path d="M52 67 Q60 63 69 65" stroke="#7a2a2a" stroke-width="3" fill="none" stroke-linecap="round"/>` : `<ellipse cx="60" cy="67" rx="4" ry="5" fill="#7a2a2a"/>`;
    rosto = olho(50) + olho(70) + sobr + boca + `<path d="M60 54 Q58 60 61 61" stroke="${sombra}" stroke-width="2" fill="none"/><circle cx="46" cy="61" r="4" fill="#e88a8a" opacity=".25"/><circle cx="74" cy="61" r="4" fill="#e88a8a" opacity=".25"/>`;
    // acessórios
    switch (a.a) {
        case 1:
            acc = `<path d="M30 100 L36 96 L42 100 L40 108 L36 111 L32 108 Z" fill="#e8c25a" stroke="#9a7a2a"/>`;
            break;
        case 2:
            acc = `<circle cx="50" cy="52" r="7" fill="rgba(255,255,255,.15)" stroke="#1c1410" stroke-width="2"/><circle cx="70" cy="52" r="7" fill="rgba(255,255,255,.15)" stroke="#1c1410" stroke-width="2"/><path d="M57 52 L63 52 M43 51 L37 50 M77 51 L83 50" stroke="#1c1410" stroke-width="2"/>`;
            break;
        case 3:
            acc = `<path d="M30 36 Q60 28 90 36 Q86 42 60 40 Q34 42 30 36 Z" fill="#2a221c"/><path d="M40 34 Q42 12 60 14 Q78 12 80 34 Z" fill="#2a221c"/><path d="M41 30 Q60 26 79 30 L79 34 Q60 30 41 34 Z" fill="#8a1a1a"/>`;
            break;
        case 4:
            acc = `<path d="M44 82 Q60 94 76 82 L78 90 Q60 100 42 90 Z" fill="#c8161d"/><path d="M70 90 L74 112 L66 112 L64 92 Z" fill="#a81218"/>`;
            break;
        case 5:
            acc = `<circle cx="92" cy="96" r="11" fill="rgba(200,230,255,.3)" stroke="#c9a35a" stroke-width="4"/><path d="M84 104 L74 116" stroke="#5a3a20" stroke-width="6" stroke-linecap="round"/>`;
            break;
        case 6:
            acc = `<path d="M50 86 L56 104 M70 86 L64 104" stroke="#2a4a8a" stroke-width="2"/><rect x="52" y="104" width="16" height="12" rx="2" fill="#f2efe8" stroke="#2a4a8a"/><rect x="55" y="107" width="5" height="6" fill="#9ab"/>`;
            break;
        case 7:
            acc = `<path d="M36 50 Q36 24 60 24 Q84 24 84 50" stroke="#1a1a1a" stroke-width="4" fill="none"/><rect x="31" y="46" width="9" height="14" rx="3" fill="#1a1a1a"/><path d="M36 60 Q40 70 50 68" stroke="#1a1a1a" stroke-width="2" fill="none"/>`;
            break;
    }
    return `<svg class="avsvg" viewBox="0 0 120 120" role="img" aria-label="Avatar"><defs><clipPath id="avc"><circle cx="60" cy="60" r="60"/></clipPath></defs><g clip-path="url(#avc)"><rect width="120" height="120" fill="${fundo}"/><circle cx="60" cy="60" r="44" fill="rgba(255,255,255,.06)"/>${atras}${corpo}${cabeca}${frente}${rosto}${acc}</g></svg>`;
}
const avatarMini = (cod) => `<span class="avmini" aria-hidden="true">${avatarSVG(cod)}</span>`;
/* ----- editor no Perfil ----- */
let avAba = "r";
function renderAvatar() {
    const box = $("avEditor");
    if (!box)
        return;
    const a = avatarLer(avatarCodigo());
    $("avPrevia").innerHTML = avatarSVG(avatarCodigo());
    $("avAbas").innerHTML = AV_ORDEM.map(k => `<button class="chip ${k === avAba ? "on" : ""}" data-k="${k}" role="tab" aria-selected="${k === avAba}">${esc(AV_PECAS[k].titulo)}</button>`).join("");
    $("avItens").innerHTML = AV_PECAS[avAba].itens.map(([nome, preco], i) => {
        const tem = avTem(avAba, i), on = a[avAba] === i, teste = avatarEscrever({ ...a, [avAba]: i });
        return `<button class="avitem ${on ? "on" : ""} ${tem ? "" : "preco"}" data-i="${i}" aria-pressed="${on}" title="${esc(nome)}">${avatarSVG(teste)}<span>${esc(nome)}</span>${tem ? "" : `<small>${preco} moedas</small>`}</button>`;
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
ACH.push(["avatar1", "Guarda-roupa", "Compre uma peça para o seu agente"]);
