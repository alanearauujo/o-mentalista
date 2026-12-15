"use strict";
/* ===== Cena do crime explorável (canvas 2D) =====
   Cada cena é desenhada por código num espaço lógico de 1000x600, com luz animada.
   O jogador passeia a lupa pelo cenário, toca nas pistas, que vão para o caderno,
   e no fim responde às perguntas de dedução. Para criar uma cena nova, basta
   acrescentar um objeto em CENAS com a função de desenho, as pistas e as perguntas. */
const W = 1000, H = 600;
/* ---------- primitivas de desenho ---------- */
function ret(c, x, y, w, h, cor) { c.fillStyle = cor; c.fillRect(x, y, w, h); }
function circ(c, x, y, r, cor) { c.fillStyle = cor; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
function poli(c, pts, cor) { c.fillStyle = cor; c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2)
    c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
function linha(c, pts, cor, w) { c.strokeStyle = cor; c.lineWidth = w; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2)
    c.lineTo(pts[i], pts[i + 1]); c.stroke(); }
function brilho(c, x, y, r, cor, a) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, cor.replace("A", String(a)));
    g.addColorStop(1, cor.replace("A", "0"));
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
}
/** gerador fixo para que os livros e o papel de parede sejam sempre iguais */
function rngFixo(seed) { return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
/** contorno de giz de uma pessoa deitada, sem nada gráfico */
function giz(c, x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.strokeStyle = "rgba(240,236,226,.85)";
    c.lineWidth = 3;
    c.setLineDash([9, 5]);
    c.beginPath();
    c.arc(-70, -6, 16, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.moveTo(-54, -14);
    c.lineTo(20, -22);
    c.lineTo(78, -40);
    c.moveTo(20, -22);
    c.lineTo(84, -6);
    c.moveTo(-54, 4);
    c.lineTo(22, 12);
    c.lineTo(86, 30);
    c.moveTo(22, 12);
    c.lineTo(80, 48);
    c.moveTo(-40, -14);
    c.lineTo(-20, -52);
    c.moveTo(-36, 6);
    c.lineTo(-6, 44);
    c.stroke();
    c.restore();
}
/* ---------- cena 1: biblioteca ---------- */
function desenharBiblioteca(c, t) {
    const r = rngFixo(7);
    const parede = c.createLinearGradient(0, 0, 0, 430);
    parede.addColorStop(0, "#2a1c13");
    parede.addColorStop(1, "#1b120b");
    ret(c, 0, 0, W, 430, parede);
    for (let x = 0; x < W; x += 40)
        ret(c, x, 0, 2, 430, "rgba(255,220,170,.03)");
    ret(c, 0, 430, W, 170, "#33200f");
    for (let y = 440; y < H; y += 26)
        ret(c, 0, y, W, 2, "rgba(0,0,0,.25)");
    // estante
    ret(c, 30, 50, 250, 380, "#4a2f1d");
    ret(c, 40, 60, 230, 360, "#2a190e");
    for (let row = 0; row < 4; row++) {
        const by = 70 + row * 88;
        ret(c, 40, by + 76, 230, 8, "#4a2f1d");
        let bx = 46;
        while (bx < 262) {
            const bw = 10 + r() * 14, bh = 50 + r() * 22;
            const cores = ["#7a2a22", "#2f4a3a", "#3c3a6b", "#8a6a2a", "#5a2a4a", "#2a4a6a"];
            ret(c, bx, by + 76 - bh, bw - 2, bh, cores[Math.floor(r() * cores.length)]);
            ret(c, bx + 2, by + 82 - bh, bw - 6, 2, "rgba(255,230,160,.35)");
            bx += bw;
        }
    }
    // lareira com brasas
    ret(c, 300, 240, 140, 190, "#5b4a40");
    ret(c, 318, 300, 104, 130, "#120a06");
    ret(c, 292, 232, 156, 14, "#6d5a4d");
    const fl = .55 + .25 * Math.sin(t * 6) + .1 * Math.sin(t * 13);
    brilho(c, 370, 410, 90, "rgba(255,120,40,A)", .55 * fl);
    for (let i = 0; i < 6; i++)
        circ(c, 335 + i * 14, 418 - (i % 2) * 4, 5, `rgba(255,${120 + i * 15},40,${.6 + .3 * Math.sin(t * 5 + i)})`);
    poli(c, [352, 408, 384, 402, 392, 414, 358, 418], "#d8cdb8");
    poli(c, [372, 404, 384, 402, 390, 410], "#3a2a1a"); // papel meio queimado
    // escrivaninha, abajur, taças, agenda
    ret(c, 455, 300, 210, 16, "#6b4426");
    ret(c, 465, 316, 18, 114, "#4b2e18");
    ret(c, 637, 316, 18, 114, "#4b2e18");
    ret(c, 520, 316, 80, 50, "#55351d");
    const fl2 = .85 + .08 * Math.sin(t * 9) + .05 * Math.sin(t * 23);
    brilho(c, 620, 250, 230, "rgba(255,200,120,A)", .38 * fl2);
    linha(c, [620, 300, 620, 248], "#c9a35a", 4);
    poli(c, [592, 250, 648, 250, 636, 214, 604, 214], "#d9b46a");
    circ(c, 620, 300, 9, "#8a6a2a");
    for (const gx of [478, 506]) {
        poli(c, [gx - 9, 268, gx + 9, 268, gx + 5, 284, gx - 5, 284], "rgba(200,220,235,.55)");
        linha(c, [gx, 284, gx, 298], "rgba(200,220,235,.7)", 2);
        ret(c, gx - 7, 297, 14, 3, "rgba(200,220,235,.7)");
    }
    ret(c, 476, 272, 8, 6, "rgba(130,20,30,.8)");
    ret(c, 500, 274, 10, 6, "rgba(130,20,30,.8)");
    poli(c, [530, 296, 590, 290, 594, 300, 534, 304], "#efe6d2");
    linha(c, [562, 291, 564, 302], "#a8987a", 1.5);
    // janela com lua e trinco
    ret(c, 690, 70, 150, 200, "#3a2716");
    const ceu = c.createLinearGradient(0, 80, 0, 260);
    ceu.addColorStop(0, "#0b1426");
    ceu.addColorStop(1, "#1c2c48");
    ret(c, 700, 80, 130, 180, ceu);
    circ(c, 790, 120, 18, "#e8e2c8");
    circ(c, 798, 114, 16, "#13213a");
    for (let i = 0; i < 9; i++)
        circ(c, 705 + (i * 47) % 120, 90 + (i * 31) % 150, 1.2 + (Math.sin(t * 2 + i) + 1) * .5, "#dfe6ff");
    ret(c, 762, 80, 6, 180, "#3a2716");
    ret(c, 700, 168, 130, 6, "#3a2716");
    ret(c, 756, 160, 18, 20, "#c9a35a"); // trinco
    poli(c, [660, 60, 700, 60, 700, 300, 672, 300], "#6a1d1d");
    poli(c, [830, 60, 872, 60, 862, 300, 830, 300], "#6a1d1d");
    c.globalAlpha = .08;
    poli(c, [700, 260, 830, 260, 900, 600, 560, 600], "#cfd8ff");
    c.globalAlpha = 1;
    // quadro de chaves
    ret(c, 880, 100, 90, 60, "#5a3a22");
    for (const kx of [900, 925, 950])
        circ(c, kx, 118, 3, "#c9a35a");
    linha(c, [900, 118, 900, 140], "#d9b46a", 3);
    linha(c, [950, 118, 950, 140], "#d9b46a", 3);
    circ(c, 900, 144, 6, "#d9b46a");
    circ(c, 950, 144, 6, "#d9b46a");
    // relógio de pêndulo parado
    ret(c, 890, 180, 80, 250, "#3b2414");
    ret(c, 898, 300, 64, 110, "#24150a");
    circ(c, 930, 230, 30, "#efe6d2");
    circ(c, 930, 230, 30, "rgba(0,0,0,0)");
    c.strokeStyle = "#3b2414";
    c.lineWidth = 2;
    c.beginPath();
    c.arc(930, 230, 30, 0, Math.PI * 2);
    c.stroke();
    const ah = (10 + 47 / 60) / 12 * Math.PI * 2, am = 47 / 60 * Math.PI * 2;
    linha(c, [930, 230, 930 + Math.sin(ah) * 15, 230 - Math.cos(ah) * 15], "#1a120b", 3);
    linha(c, [930, 230, 930 + Math.sin(am) * 23, 230 - Math.cos(am) * 23], "#1a120b", 2);
    linha(c, [930, 300, 922, 380], "#c9a35a", 2);
    circ(c, 922, 386, 9, "#c9a35a");
    linha(c, [905, 300, 955, 340], "rgba(240,240,240,.35)", 1.5); // vidro rachado
    // tapete, poltrona tombada, giz
    c.fillStyle = "#5e1c1c";
    c.beginPath();
    c.ellipse(560, 515, 260, 62, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "#8a3a2a";
    c.lineWidth = 4;
    c.beginPath();
    c.ellipse(560, 515, 240, 52, 0, 0, Math.PI * 2);
    c.stroke();
    giz(c, 540, 505, .9);
    c.save();
    c.translate(790, 470);
    c.rotate(-1.2);
    ret(c, -40, -30, 80, 60, "#5a2e2e");
    ret(c, -46, -40, 92, 16, "#6e3a3a");
    c.restore();
    circ(c, 818, 520, 5, "#e8c25a");
    circ(c, 818, 520, 2, "#fff6");
    poli(c, [400, 452, 440, 446, 444, 470, 404, 474], "#f2ede0");
    linha(c, [410, 458, 434, 455], "#8a8070", 1);
    linha(c, [410, 464, 430, 462], "#8a8070", 1);
    // poeira na luz do abajur
    for (let i = 0; i < 18; i++) {
        const px = 540 + ((i * 53 + t * 12) % 180), py = 160 + ((i * 37 + t * 8 * (i % 3 + 1)) % 200);
        circ(c, px, py, 1.2, `rgba(255,230,180,${.25 + .2 * Math.sin(t + i)})`);
    }
}
/* ---------- cena 2: camarim ---------- */
function desenharCamarim(c, t) {
    ret(c, 0, 0, W, 440, "#3a0f17");
    for (let x = 0; x < W; x += 36)
        ret(c, x, 0, 14, 440, "rgba(0,0,0,.16)");
    ret(c, 0, 440, W, 160, "#3b2615");
    for (let x = 0; x < W; x += 90)
        ret(c, x, 440, 2, 160, "rgba(0,0,0,.3)");
    // arara de figurinos e luvas no chão
    linha(c, [40, 90, 290, 90], "#9a9a9a", 6);
    linha(c, [50, 90, 50, 440], "#7a7a7a", 5);
    linha(c, [280, 90, 280, 440], "#7a7a7a", 5);
    const capas = ["#1d1d3a", "#5a0f1a", "#0f3a2a", "#2a2a2a", "#4a3a0f"];
    capas.forEach((cc, i) => { const x = 70 + i * 42, sw = Math.sin(t * 1.3 + i) * 3; poli(c, [x, 96, x + 36, 96, x + 44 + sw, 330, x - 8 + sw, 330], cc); linha(c, [x + 18, 90, x + 18, 98], "#bbb", 2); });
    poli(c, [140, 466, 176, 460, 184, 478, 150, 486], "#f4f1ea");
    poli(c, [176, 460, 190, 454, 196, 466, 184, 478], "#f4f1ea");
    for (let i = 0; i < 7; i++)
        circ(c, 150 + i * 6, 470 + (i % 2) * 6, 1.6, "#d8d8d8");
    // penteadeira com espelho de lâmpadas
    ret(c, 330, 50, 340, 240, "#2b2420");
    ret(c, 350, 70, 300, 200, "#7d8fa0");
    const ref = c.createLinearGradient(350, 70, 650, 270);
    ref.addColorStop(0, "rgba(255,255,255,.25)");
    ref.addColorStop(.5, "rgba(255,255,255,0)");
    ref.addColorStop(1, "rgba(255,255,255,.12)");
    ret(c, 350, 70, 300, 200, ref);
    c.save();
    c.font = "bold 26px 'Special Elite', monospace";
    c.fillStyle = "rgba(200,20,40,.85)";
    c.rotate(-.04);
    c.fillText("ME ROBASTE", 395, 150);
    c.fillText("EL TRUCO", 410, 190);
    c.restore();
    for (let i = 0; i < 8; i++) {
        const on = .75 + .25 * Math.sin(t * 3 + i * 1.7);
        const bx = 344 + i * 44;
        brilho(c, bx, 58, 26, "rgba(255,230,160,A)", .5 * on);
        circ(c, bx, 58, 8, `rgba(255,240,200,${on})`);
    }
    for (let i = 0; i < 5; i++) {
        const by = 92 + i * 44;
        circ(c, 338, by, 8, "#fff1c8");
        circ(c, 662, by, 8, "#fff1c8");
    }
    ret(c, 320, 290, 360, 22, "#4b2e1a");
    ret(c, 340, 312, 20, 128, "#3a2212");
    ret(c, 640, 312, 20, 128, "#3a2212");
    poli(c, [400, 280, 436, 280, 432, 300, 404, 300], "#f2ede6");
    c.strokeStyle = "#f2ede6";
    c.lineWidth = 4;
    c.beginPath();
    c.arc(440, 288, 7, -1.2, 1.2);
    c.stroke();
    ret(c, 396, 300, 44, 4, "#e6e0d6");
    for (let i = 0; i < 3; i++) {
        const sy = 270 - i * 6 - ((t * 20) % 20);
        c.strokeStyle = `rgba(255,255,255,${.25 - i * .07})`;
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(412 + i * 6, sy + 6);
        c.quadraticCurveTo(406 + i * 6, sy, 414 + i * 6, sy - 8);
        c.stroke();
    }
    ret(c, 548, 262, 60, 28, "#151515");
    ret(c, 540, 286, 76, 6, "#151515");
    ret(c, 548, 270, 60, 5, "#7a1020");
    ret(c, 606, 300, 34, 10, "#2a2a2a");
    linha(c, [612, 300, 636, 294], "#6b4a2a", 5);
    circ(c, 637, 293, 2.5, `rgba(255,${120 + 60 * Math.sin(t * 4)},40,.9)`);
    // cartaz do show
    ret(c, 720, 70, 150, 220, "#e8d4a6");
    ret(c, 730, 80, 130, 200, "#1d1d3a");
    c.fillStyle = "#e8c25a";
    c.font = "bold 20px 'Special Elite', monospace";
    c.fillText("VALDEZ", 753, 118);
    c.font = "14px 'Special Elite', monospace";
    c.fillText("& CELESTE", 760, 140);
    circ(c, 795, 200, 30, "#2b2b55");
    poli(c, [770, 250, 820, 250, 812, 270, 778, 270], "#f4f1ea");
    circ(c, 772, 230, 7, "#f4f1ea");
    circ(c, 818, 230, 7, "#f4f1ea");
    // porta trancada e duto solto
    ret(c, 890, 150, 92, 290, "#5a3a22");
    ret(c, 902, 164, 68, 120, "#4a2e18");
    ret(c, 902, 296, 68, 130, "#4a2e18");
    circ(c, 900, 300, 5, "#c9a35a");
    ret(c, 900, 318, 22, 8, "#c9a35a");
    ret(c, 900, 40, 80, 50, "#1a1a1a");
    for (let i = 0; i < 5; i++)
        ret(c, 904 + i * 15, 44, 8, 42, "#555");
    c.save();
    c.translate(980, 90);
    c.rotate(.5 + Math.sin(t * 2) * .03);
    ret(c, -80, 0, 80, 10, "#777");
    c.restore();
    // cadeira com caderno
    ret(c, 690, 420, 80, 14, "#4b2e1a");
    ret(c, 694, 434, 8, 60, "#3a2212");
    ret(c, 758, 434, 8, 60, "#3a2212");
    ret(c, 700, 330, 64, 90, "#4b2e1a");
    poli(c, [700, 404, 752, 400, 756, 420, 704, 424], "#8a5a3a");
    linha(c, [728, 402, 730, 422], "#5a3a22", 2);
    giz(c, 480, 520, .85);
    for (let i = 0; i < 14; i++) {
        const px = (i * 77 + t * 6) % W, py = 120 + ((i * 41 + t * 5) % 260);
        circ(c, px, py, 1, `rgba(255,220,200,${.15 + .1 * Math.sin(t + i)})`);
    }
}
const CENAS = [
    {
        id: "biblioteca", titulo: "La biblioteca de Harold Vance",
        intro: "El coleccionista Harold Vance apareció muerto en la biblioteca de la mansión. Lisbon quiere hechos. Jane ya pasea por la sala con las manos en los bolsillos.",
        desenhar: desenharBiblioteca,
        pistas: [
            { id: "relogio", x: 930, y: 232, r: 40, nome: "Reloj parado", texto: "El cristal se rajó y las agujas se pararon a las 22:47. Se cayó en la pelea.", essencial: true },
            { id: "janela", x: 765, y: 170, r: 34, nome: "Ventana cerrada", texto: "El pestillo está echado por dentro. Nadie salió por aquí.", essencial: true },
            { id: "chaves", x: 925, y: 130, r: 34, nome: "Gancho vacío", texto: "Falta la llave de la biblioteca. Quien salió, salió por la puerta y se llevó la llave.", essencial: true },
            { id: "tacas", x: 492, y: 280, r: 36, nome: "Dos copas", texto: "Dos copas de vino servidas. Harold bebió con alguien que conocía.", essencial: true },
            { id: "agenda", x: 562, y: 297, r: 32, nome: "Agenda abierta", texto: "Nota del día: \"22:30 — Leo. Conversación seria.\"", essencial: true },
            { id: "bilhete", x: 372, y: 410, r: 32, nome: "Carta medio quemada", texto: "\"...cambio el testamento mañana. Leo se queda sin nada...\"", essencial: true },
            { id: "abotoadura", x: 818, y: 520, r: 26, nome: "Gemelo dorado", texto: "Grabado con las iniciales L.V., caído debajo del sillón volcado.", essencial: true },
            { id: "receita", x: 422, y: 462, r: 30, nome: "Receta del médico", texto: "Firmada por el Dr. Pratt a las 21:05. Salió de la mansión antes de las 21:30." },
            { id: "lareira", x: 340, y: 380, r: 30, nome: "Chimenea encendida", texto: "Alguien encendió el fuego después de las 22:00. Las brasas siguen vivas." },
        ],
        perguntas: [
            { q: "¿A qué hora murió Harold?", op: ["A las 22:47", "A las 21:05", "Después de medianoche"], base: ["relogio"], x: "El reloj que cayó en la pelea se paró a las 22:47." },
            { q: "¿Por dónde salió el asesino?", op: ["Por la puerta, con la llave del gancho", "Por la ventana", "Por un pasadizo secreto"], base: ["janela", "chaves"], x: "La ventana estaba cerrada por dentro y la llave desapareció del gancho." },
            { q: "¿Harold conocía al asesino?", op: ["Sí, bebió vino con él", "No, lo pillaron por sorpresa", "No se puede saber"], base: ["tacas"], x: "Nadie sirve vino a un desconocido." },
            { q: "¿Quién mató a Harold?", op: ["Leo, el sobrino", "Dr. Pratt, el médico", "Marta, el ama de llaves"], base: ["agenda", "bilhete", "abotoadura"], x: "Leo tenía cita, iba a perder la herencia y dejó el gemelo L.V. El médico se fue antes de las 21:30." },
        ],
        fim: "Leo Vance confesó. Fue a la biblioteca a suplicar por la herencia, la conversación se volvió pelea y el reloj cayó junto con su tío.",
    },
    {
        id: "camarim", titulo: "El último truco de Valdez",
        intro: "El mago Valdez murió en su camerino poco antes del espectáculo, con la puerta cerrada por dentro. Todo el teatro jura que fue magia. Jane sonríe: la magia es su especialidad.",
        desenhar: desenharCamarim,
        pistas: [
            { id: "xicara", x: 420, y: 290, r: 32, nome: "Taza de té", texto: "Olor a almendras amargas. Veneno en el té, servido antes del espectáculo.", essencial: true },
            { id: "espelho", x: 500, y: 165, r: 60, nome: "Mensaje en el espejo", texto: "\"ME ROBASTE EL TRUCO\", escrito con pintalabios.", essencial: true },
            { id: "caderno", x: 728, y: 412, r: 32, nome: "Cuaderno de trucos", texto: "El número principal de Valdez dibujado a mano, firmado \"C. Moreau\", hace diez años.", essencial: true },
            { id: "luva", x: 168, y: 470, r: 34, nome: "Guante blanco", texto: "Un guante de escena con polvo blanco en los dedos, tirado detrás del perchero.", essencial: true },
            { id: "cartaz", x: 795, y: 180, r: 54, nome: "Cartel del espectáculo", texto: "\"Valdez & Celeste\". La asistente aparece con guantes blancos. Su nombre completo es Celeste Moreau.", essencial: true },
            { id: "duto", x: 940, y: 66, r: 36, nome: "Rejilla del conducto suelta", texto: "Los tornillos se quitaron por dentro. Alguien pequeño y ágil pasó por aquí.", essencial: true },
            { id: "trinco", x: 912, y: 322, r: 30, nome: "Pestillo de la puerta", texto: "Cerrado por dentro, sin marcas. La puerta nunca se abrió.", essencial: true },
            { id: "charuto", x: 624, y: 298, r: 28, nome: "Puro en el cenicero", texto: "Del representante Bruno. Estuvo aquí por la tarde, discutiendo el contrato, y se fue a las 18:00." },
            { id: "cartola", x: 578, y: 276, r: 30, nome: "Chistera de doble fondo", texto: "El compartimento secreto está vacío. Hoy no hay palomas." },
        ],
        perguntas: [
            { q: "¿Cómo murió Valdez?", op: ["Veneno en el té", "Un golpe", "Asfixia"], base: ["xicara"], x: "El olor a almendra delata el veneno en el té." },
            { q: "¿Cómo salió el asesino de un camerino cerrado?", op: ["Por el conducto de ventilación", "Por la puerta, con una llave de repuesto", "Nunca estuvo dentro"], base: ["duto", "trinco"], x: "La puerta nunca se abrió y la rejilla del conducto se soltó por dentro." },
            { q: "¿Cuál fue el móvil?", op: ["Le robaron el truco principal", "Una deuda de juego", "Celos del representante"], base: ["espelho", "caderno"], x: "El mensaje y el cuaderno muestran que el número era de C. Moreau." },
            { q: "¿Quién mató a Valdez?", op: ["Celeste, la asistente", "Bruno, el representante", "Ivo, el tramoyista"], base: ["luva", "cartaz", "caderno"], x: "Celeste Moreau creó el truco, usa guantes blancos y el guante tenía el polvo del veneno." },
        ],
        fim: "Celeste Moreau confesó. Diez años de asistente, viendo su propio truco aplaudido con el nombre de otro. El último número fue suyo.",
    },
];
let CN = null, cnRaf = 0;
const cnCanvas = () => $("cnCanvas");
function abrirCena(id) {
    const c = CENAS.find(x => x.id === id);
    CN = { c, achadas: [], dicas: 0, erros: 0, fase: "explorar", pulso: null, ondas: [], resp: [], mx: -999, my: -999, lupa: false };
    fresh = [];
    show("cena");
    $("cnT").textContent = c.titulo;
    $("cnIntro").textContent = c.intro;
    $("cnDed").hidden = true;
    $("cnExp").hidden = false;
    renderCaderno();
    ajustarCanvas();
    cancelAnimationFrame(cnRaf);
    cnRaf = requestAnimationFrame(cnLoop);
}
function ajustarCanvas() {
    const cv = cnCanvas(), w = cv.clientWidth, dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(w * .6 * dpr);
    cv.style.height = w * .6 + "px";
}
function cnLoop(now) {
    if (!CN || $("cena").hidden)
        return;
    const cv = cnCanvas(), c = cv.getContext("2d"), k = cv.width / W, t = now / 1000;
    c.setTransform(k, 0, 0, k, 0, 0);
    c.clearRect(0, 0, W, H);
    CN.c.desenhar(c, RM ? 0 : t);
    CN.achadas.forEach((id, i) => { const p = CN.c.pistas.find(x => x.id === id); marcador(c, p.x, p.y - p.r * .2, i + 1); });
    CN.ondas = CN.ondas.filter(o => now - o.t0 < 700);
    CN.ondas.forEach(o => { const a = (now - o.t0) / 700; c.strokeStyle = `rgba(232,194,90,${1 - a})`; c.lineWidth = 4; c.beginPath(); c.arc(o.x, o.y, 20 + a * 60, 0, Math.PI * 2); c.stroke(); });
    if (CN.pulso && now - CN.pulso.t0 < 2200) {
        const a = ((now - CN.pulso.t0) % 700) / 700;
        c.strokeStyle = `rgba(255,255,255,${.8 - a * .8})`;
        c.lineWidth = 3;
        c.beginPath();
        c.arc(CN.pulso.x, CN.pulso.y, 18 + a * 50, 0, Math.PI * 2);
        c.stroke();
    }
    // vinheta de lanterna em volta do cursor
    if (CN.fase === "explorar" && CN.mx > -500) {
        const g = c.createRadialGradient(CN.mx, CN.my, 60, CN.mx, CN.my, 420);
        g.addColorStop(0, "rgba(0,0,0,0)");
        g.addColorStop(1, "rgba(0,0,0,.5)");
        c.fillStyle = g;
        c.fillRect(0, 0, W, H);
    }
    desenharLupa();
    cnRaf = requestAnimationFrame(cnLoop);
}
function marcador(c, x, y, n) {
    poli(c, [x - 13, y + 10, x + 13, y + 10, x + 8, y - 12, x - 8, y - 12], "#f2c230");
    poli(c, [x - 13, y + 10, x + 13, y + 10, x + 11, y + 14, x - 11, y + 14], "#b88a10");
    c.fillStyle = "#1a1a1a";
    c.font = "bold 14px 'Libre Franklin', sans-serif";
    c.textAlign = "center";
    c.fillText(String(n), x, y + 6);
    c.textAlign = "left";
}
function desenharLupa() {
    const lupa = $("cnLupa");
    if (!CN || !CN.lupa || CN.fase !== "explorar") {
        lupa.style.opacity = "0";
        return;
    }
    const cv = cnCanvas(), k = cv.width / W, z = 2.2, lw = lupa.width, lx = CN.mx * k, ly = CN.my * k, sw = lw / z;
    const lc = lupa.getContext("2d");
    lc.clearRect(0, 0, lw, lw);
    lc.drawImage(cv, lx - sw / 2, ly - sw / 2, sw, sw, 0, 0, lw, lw);
    const r = cv.getBoundingClientRect(), css = r.width / W;
    lupa.style.opacity = "1";
    lupa.style.transform = `translate(${CN.mx * css - lupa.clientWidth / 2}px,${CN.my * css - lupa.clientHeight / 2}px)`;
}
function pontoCena(e) { const r = cnCanvas().getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }
function renderCaderno() {
    if (!CN)
        return;
    const ess = CN.c.pistas.filter(p => p.essencial), achEss = ess.filter(p => CN.achadas.includes(p.id)).length;
    $("cnN").textContent = `${CN.achadas.length}/${CN.c.pistas.length}`;
    $("cnEss").textContent = `${achEss}/${ess.length}`;
    $("cnLista").innerHTML = CN.achadas.map((id, i) => { const p = CN.c.pistas.find(x => x.id === id); return `<li class="${i === CN.achadas.length - 1 ? "novo" : ""}"><b>${i + 1}. ${esc(p.nome)}</b><span>${esc(p.texto)}</span></li>`; }).join("") || `<li class="vazio">Pasa la lupa por el escenario y toca lo que te parezca raro.</li>`;
    $("cnResolver").disabled = achEss < ess.length;
    $("cnResolver").textContent = achEss < ess.length ? `Te faltan ${ess.length - achEss} pistas esenciales` : "Hacer la deducción";
    $("cnDica").disabled = CN.dicas >= 2 || achEss >= ess.length;
}
$("cnCanvas").addEventListener("pointermove", (e) => { if (!CN)
    return; [CN.mx, CN.my] = pontoCena(e); CN.lupa = e.pointerType === "mouse" || e.pressure > 0; });
$("cnCanvas").addEventListener("pointerleave", () => { if (CN) {
    CN.lupa = false;
    CN.mx = CN.my = -999;
} });
$("cnCanvas").addEventListener("pointerdown", (e) => {
    if (!CN || CN.fase !== "explorar")
        return;
    const [x, y] = pontoCena(e);
    CN.mx = x;
    CN.my = y;
    const p = CN.c.pistas.find(p => !CN.achadas.includes(p.id) && Math.hypot(p.x - x, p.y - y) < p.r);
    if (p) {
        CN.achadas.push(p.id);
        CN.ondas.push({ x: p.x, y: p.y, t0: performance.now() });
        SFX.ok();
        renderCaderno();
        gain(6, 1, $("cnCaderno"));
        track("pistas", 1);
        $("cnMsg").textContent = p.nome + ": " + p.texto;
    }
    else {
        tone(220, .06, "sine", .04);
    }
});
$("cnDica").onclick = () => {
    if (!CN)
        return;
    const p = CN.c.pistas.find(p => p.essencial && !CN.achadas.includes(p.id));
    if (!p)
        return;
    CN.dicas++;
    CN.pulso = { x: p.x, y: p.y, t0: performance.now() };
    SFX.click();
    renderCaderno();
    $("cnMsg").textContent = "Jane señala con la barbilla un rincón de la sala.";
};
$("cnResolver").onclick = () => { if (!CN)
    return; CN.fase = "deduzir"; $("cnExp").hidden = true; $("cnDed").hidden = false; renderDeducao(); $("cnDed").scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" }); };
function renderDeducao() {
    if (!CN)
        return;
    const c = CN.c;
    if (!CN.ordem)
        CN.ordem = c.perguntas.map(q => shuf(q.op));
    $("cnPerg").innerHTML = c.perguntas.map((q, i) => {
        const r = CN.resp[i];
        const ops = CN.ordem[i];
        return `<div class="dq ${r !== undefined ? (ops[r] === q.op[0] ? "ok" : "no") : ""}"><h4>${i + 1}. ${esc(q.q)}</h4><div class="bank">${ops.map((o, j) => `<button class="word ${r === j ? "sel" : ""}" data-q="${i}" data-j="${j}" ${r !== undefined ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>${r !== undefined ? `<p class="dx">${ops[r] === q.op[0] ? "Correcto." : "No."} ${esc(q.x)} <small>Pistas: ${q.base.map(b => esc(c.pistas.find(p => p.id === b).nome)).join(", ")}</small></p>` : ""}</div>`;
    }).join("");
    if (CN.resp.filter(x => x !== undefined).length === c.perguntas.length && CN.fase !== "fim")
        fimCena();
}
$("cnPerg").onclick = (e) => {
    const b = e.target.closest(".word");
    if (!b || b.disabled || !CN)
        return;
    const i = +b.dataset.q, j = +b.dataset.j;
    CN.resp[i] = j;
    const certo = CN.ordem[i][j] === CN.c.perguntas[i].op[0];
    if (!certo)
        CN.erros++;
    (certo ? SFX.ok : SFX.bad)();
    renderDeducao();
};
function fimCena() {
    if (!CN)
        return;
    CN.fase = "fim";
    const n = CN.c.perguntas.length, certas = n - CN.erros, estrelas = Math.max(certas === n ? 3 - (CN.dicas ? 1 : 0) : certas >= n - 1 ? 2 : 1, 1);
    P.cenas = P.cenas || {};
    P.cenas[CN.c.id] = Math.max(P.cenas[CN.c.id] || 0, estrelas);
    P.stats.games++;
    save();
    unlock("primeiro");
    unlock("cena1");
    if (CENAS.every(c => (P.cenas || {})[c.id]))
        unlock("cenas");
    if (certas === n && !CN.dicas)
        unlock("cenaperfeita");
    track("cena", 1);
    $("cnFim").innerHTML = `<span class="stamp" id="cnStamp"></span><h3>${certas}/${n} deducciones correctas</h3><p class="stars">${"★".repeat(estrelas)}${"☆".repeat(3 - estrelas)}</p><p>${esc(CN.c.fim)}</p><div class="row" style="justify-content:flex-start"><button class="again" id="cnOutra">Otra escena</button><button class="home" id="cnVolta">Menú</button></div>`;
    stamp($("cnStamp"), certas === n ? "CASO CERRADO" : "CASO DÉBIL", certas === n);
    if (certas >= n - 1)
        $("cnFim").insertAdjacentHTML("beforeend", falaJL());
    if (certas === n) {
        SFX.win();
        confetti();
    }
    else
        SFX.lose();
    setTimeout(() => gain(40 + estrelas * 25, 8 + estrelas * 6, $("cnFim")), 500);
}
$("cnFim").addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t || !CN)
        return;
    if (t.id === "cnOutra") {
        const i = CENAS.findIndex(c => c.id === CN.c.id);
        abrirCena(CENAS[(i + 1) % CENAS.length].id);
    }
    if (t.id === "cnVolta") {
        renderMenu();
        show("menu");
    }
});
$("cnSair").onclick = () => { renderMenu(); show("menu"); };
$("cenasLista").onclick = (e) => { const b = e.target.closest(".file"); if (b)
    abrirCena(b.dataset.cena); };
addEventListener("resize", () => { if (CN && !$("cena").hidden)
    ajustarCanvas(); });
function renderCenasMenu() {
    $("cenasLista").innerHTML = CENAS.map(c => { const s = (P.cenas || {})[c.id]; return `<button class="file" data-cena="${c.id}"><b>${esc(c.titulo)}</b><span class="${s ? "ok" : ""}">${s ? "★".repeat(s) + "☆".repeat(3 - s) : `${c.pistas.length} pistas`}</span></button>`; }).join("");
}
ACH.push(["cena1", "Guantes de perito", "Resuelve una escena del crimen"], ["cenas", "Todas las escenas", "Resuelve todas las escenas del crimen"], ["cenaperfeita", "La mirada de Jane", "Acierta todas las deducciones de una escena sin pedir pista"]);
