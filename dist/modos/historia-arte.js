"use strict";
/* ===== Cenários do modo história (canvas 2D) =====
   Cada lugar dos capítulos tem um cenário desenhado por código num espaço de
   1600x900, recortado para preencher a tela. Os cenários se mexem de leve:
   lâmpadas tremulando, sol nascendo, neon falhando, faróis, chuva no reflexo. */
const AW = 1600, AH = 900;
function ceu(c, cores, ate = AH) {
    const g = c.createLinearGradient(0, 0, 0, ate);
    cores.forEach((cor, i) => g.addColorStop(i / (cores.length - 1), cor));
    ret(c, 0, 0, AW, ate, g);
}
function morros(c, base, amp, cor, fase) {
    c.fillStyle = cor;
    c.beginPath();
    c.moveTo(0, AH);
    for (let x = 0; x <= AW; x += 20)
        c.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin(x / 260 + fase)) - amp * .3 * Math.sin(x / 90 + fase * 2));
    c.lineTo(AW, AH);
    c.closePath();
    c.fill();
}
function barril(c, x, y, r, num) {
    c.fillStyle = "#5a361c";
    c.beginPath();
    c.ellipse(x, y, r, r, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "#2a160a";
    c.lineWidth = r * .1;
    for (const k of [.98, .72]) {
        c.beginPath();
        c.ellipse(x, y, r * k, r * k, 0, 0, Math.PI * 2);
        c.stroke();
    }
    c.strokeStyle = "rgba(255,210,150,.12)";
    c.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
        c.beginPath();
        c.moveTo(x + i * r * .3, y - r * .95);
        c.lineTo(x + i * r * .3, y + r * .95);
        c.stroke();
    }
    if (num) {
        c.fillStyle = "#e8d8b8";
        c.font = `bold ${r * .5}px 'Special Elite', monospace`;
        c.textAlign = "center";
        c.fillText(num, x, y + r * .18);
        c.textAlign = "left";
    }
}
function janelaLuz(c, x, y, w, h, ceuCor) {
    ret(c, x - 10, y - 10, w + 20, h + 20, "#2a1d14");
    const g = c.createLinearGradient(0, y, 0, y + h);
    ceuCor.forEach((cor, i) => g.addColorStop(i / (ceuCor.length - 1), cor));
    ret(c, x, y, w, h, g);
    ret(c, x + w / 2 - 3, y, 6, h, "#2a1d14");
    ret(c, x, y + h / 2 - 3, w, 6, "#2a1d14");
}
const LUGARES = {
    vinha(c, t) {
        ceu(c, ["#2c2148", "#6a3a5a", "#d07a4a", "#f2b06a"], 600);
        const sy = 560 - Math.min(80, t * 6);
        brilho(c, 980, sy, 420, "rgba(255,190,110,A)", .55);
        circ(c, 980, sy, 70, "#ffd9a0");
        morros(c, 560, 70, "#3a2a48", 0);
        morros(c, 600, 50, "#2c2238", 2);
        ret(c, 1180, 430, 220, 140, "#21182a");
        poli(c, [1170, 432, 1290, 360, 1410, 432], "#21182a");
        ret(c, 1300, 360, 40, 90, "#21182a");
        circ(c, 1235, 480, 8, `rgba(255,200,120,${.6 + .3 * Math.sin(t * 2)})`);
        ret(c, 0, 600, AW, 300, "#3a2a14");
        for (let i = -9; i <= 9; i++) {
            const xb = 800 + i * 210;
            c.strokeStyle = "#1f2a12";
            c.lineWidth = 26 - Math.abs(i);
            c.beginPath();
            c.moveTo(800 + i * 18, 600);
            c.lineTo(xb, AH + 40);
            c.stroke();
        }
        for (let i = -8; i <= 8; i++)
            for (let k = 0; k < 6; k++) {
                const f = k / 6, x = 800 + i * (18 + f * 190), y = 610 + f * 290;
                circ(c, x, y, 3 + f * 9, "#4a2448");
            }
        for (let i = 0; i < 5; i++) {
            const bx = (t * 40 + i * 300) % 1800 - 100, by = 200 + i * 30 + Math.sin(t * 3 + i) * 8;
            linha(c, [bx - 10, by - 6, bx, by, bx + 10, by - 6], "#2a1d30", 3);
        }
    },
    adega(c, t) {
        ret(c, 0, 0, AW, AH, "#1a110a");
        for (let i = 0; i < 4; i++) {
            const x = 100 + i * 380;
            c.fillStyle = "#2e1f14";
            c.beginPath();
            c.moveTo(x, 700);
            c.lineTo(x, 300);
            c.arc(x + 170, 300, 170, Math.PI, 0);
            c.lineTo(x + 340, 700);
            c.closePath();
            c.fill();
            c.fillStyle = "#130b06";
            c.beginPath();
            c.moveTo(x + 30, 700);
            c.lineTo(x + 30, 310);
            c.arc(x + 170, 310, 140, Math.PI, 0);
            c.lineTo(x + 310, 700);
            c.closePath();
            c.fill();
        }
        for (let i = 0; i < 3; i++) {
            const lx = 460 + i * 380, f = .7 + .2 * Math.sin(t * 7 + i * 2) + .1 * Math.sin(t * 17 + i);
            linha(c, [lx, 0, lx, 120], "#3a2a1a", 3);
            brilho(c, lx, 140, 300, "rgba(255,170,80,A)", .35 * f);
            circ(c, lx, 140, 12, `rgba(255,220,150,${f})`);
        }
        ret(c, 0, 700, AW, 200, "#24180f");
        for (let x = 0; x < AW; x += 110)
            ret(c, x, 700, 3, 200, "rgba(0,0,0,.35)");
        for (const [x, y, r, n] of [[160, 640, 90, ""], [360, 640, 90, ""], [260, 480, 90, ""], [1240, 640, 90, "12"], [1440, 640, 90, ""], [1340, 480, 90, ""]])
            barril(c, x, y, r, n);
        c.fillStyle = "rgba(90,10,20,.5)";
        c.beginPath();
        c.ellipse(1250, 780, 90, 18, 0, 0, Math.PI * 2);
        c.fill();
    },
    noite(c, t) {
        LUGARES.adega(c, 0);
        ret(c, 0, 0, AW, AH, "rgba(5,8,20,.72)");
        const ang = -.5 + Math.sin(t * .9) * .55, x0 = 300, y0 = 820;
        c.save();
        c.globalCompositeOperation = "lighter";
        const g = c.createRadialGradient(x0, y0, 10, x0, y0, 900);
        g.addColorStop(0, "rgba(255,240,190,.35)");
        g.addColorStop(1, "rgba(255,240,190,0)");
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(x0, y0);
        c.lineTo(x0 + Math.cos(ang - .18) * 1200, y0 + Math.sin(ang - .18) * 1200);
        c.lineTo(x0 + Math.cos(ang + .18) * 1200, y0 + Math.sin(ang + .18) * 1200);
        c.closePath();
        c.fill();
        c.restore();
        circ(c, x0, y0, 14, "#fff2c8");
    },
    casa(c, t) {
        ret(c, 0, 0, AW, AH, "#3a2e24");
        for (let x = 0; x < AW; x += 60)
            ret(c, x, 0, 30, 640, "rgba(255,255,255,.025)");
        janelaLuz(c, 980, 120, 360, 400, ["#bcd6e8", "#e8d6b0"]);
        c.globalAlpha = .12;
        poli(c, [980, 520, 1340, 520, 1500, 900, 760, 900], "#fff3d0");
        c.globalAlpha = 1;
        ret(c, 0, 640, AW, 260, "#2a2018");
        ret(c, 200, 520, 560, 150, "#5a3a30");
        ret(c, 180, 470, 600, 70, "#6a4638");
        ret(c, 170, 520, 50, 160, "#6a4638");
        ret(c, 740, 520, 50, 160, "#6a4638");
        for (const [x, w] of [[300, 120], [480, 90]]) {
            ret(c, x, 200, w, 150, "#1f1712");
            ret(c, x + 10, 210, w - 20, 130, "#8a7a60");
        }
        linha(c, [880, 640, 880, 420], "#2a2018", 6);
        poli(c, [840, 420, 920, 420, 900, 360, 860, 360], "#e8d0a0");
        brilho(c, 880, 400, 160, "rgba(255,220,150,A)", .3 + .05 * Math.sin(t * 3));
        ret(c, 1420, 560, 60, 80, "#4a3020");
        for (let i = 0; i < 6; i++)
            circ(c, 1450 + Math.cos(i) * 40, 520 + Math.sin(i * 2) * 30, 28, "#2f4a2a");
    },
    escritorio(c, t) {
        ret(c, 0, 0, AW, AH, "#26302f");
        janelaLuz(c, 220, 110, 520, 300, ["#9fc0d8", "#e0e8ee"]);
        for (let y = 120; y < 410; y += 22)
            ret(c, 220, y, 520, 9, "rgba(40,50,50,.55)");
        c.globalAlpha = .1;
        for (let i = 0; i < 12; i++)
            poli(c, [220, 130 + i * 22, 740, 130 + i * 22, 900, 640 + i * 22, 300, 640 + i * 22], "#fff");
        c.globalAlpha = 1;
        ret(c, 900, 150, 420, 240, "#e8ece8");
        ret(c, 910, 160, 400, 220, "#f6f8f4");
        const pins = [[960, 210], [1100, 190], [1240, 230], [1010, 320], [1180, 330], [1280, 300]];
        pins.forEach(([x, y], i) => { ret(c, x - 26, y - 18, 52, 40, i % 2 ? "#e8d8a8" : "#d8e0e8"); circ(c, x, y - 18, 5, "#c8161d"); });
        linha(c, [960, 192, 1100, 172, 1240, 212, 1180, 312, 1010, 302, 960, 192], "#c8161d", 2);
        ret(c, 0, 640, AW, 260, "#1c2222");
        ret(c, 950, 560, 520, 24, "#4a5050");
        ret(c, 980, 584, 18, 160, "#3a4040");
        ret(c, 1420, 584, 18, 160, "#3a4040");
        ret(c, 1100, 470, 140, 90, "#111");
        ret(c, 1108, 478, 124, 74, `rgba(120,180,200,${.55 + .05 * Math.sin(t * 4)})`);
        ret(c, 1160, 560, 20, 10, "#222");
        ret(c, 80, 600, 560, 120, "#5a3420");
        ret(c, 60, 560, 600, 70, "#6a3e26");
        ret(c, 50, 600, 50, 170, "#6a3e26");
        ret(c, 620, 600, 50, 170, "#6a3e26");
        for (let i = 0; i < 4; i++)
            linha(c, [120 + i * 140, 600, 120 + i * 140, 700], "rgba(0,0,0,.25)", 2);
        ret(c, 1320, 520, 34, 40, "#f2ede6");
        for (let i = 0; i < 3; i++) {
            const sy = 500 - i * 14 - ((t * 25) % 18);
            c.strokeStyle = `rgba(255,255,255,${.3 - i * .08})`;
            c.lineWidth = 3;
            c.beginPath();
            c.moveTo(1330 + i * 7, sy + 10);
            c.quadraticCurveTo(1322 + i * 7, sy, 1334 + i * 7, sy - 10);
            c.stroke();
        }
    },
    salao(c, t) {
        ret(c, 0, 0, AW, AH, "#1c0e24");
        brilho(c, 800, 520, 520, "rgba(170,110,255,A)", .25 + .08 * Math.sin(t * 2));
        for (const lado of [0, 1])
            for (let i = 0; i < 7; i++) {
                const x = lado ? AW - 60 - i * 50 : 60 + i * 50, sw = Math.sin(t * 1.2 + i) * 6;
                poli(c, [x - 40, 0, x + 40, 0, x + 30 + sw, AH, x - 30 + sw, AH], i % 2 ? "#4a1a5a" : "#3a1248");
            }
        ret(c, 0, 700, AW, 200, "#150a1a");
        c.fillStyle = "#2a1630";
        c.beginPath();
        c.ellipse(800, 640, 300, 60, 0, 0, Math.PI * 2);
        c.fill();
        ret(c, 520, 640, 560, 160, "#2a1630");
        c.fillStyle = "#4a2a5a";
        c.beginPath();
        c.ellipse(800, 640, 300, 60, 0, 0, Math.PI);
        c.fill();
        const p = .7 + .3 * Math.sin(t * 2.5);
        brilho(c, 800, 540, 200, "rgba(200,170,255,A)", .5 * p);
        const g = c.createRadialGradient(780, 520, 10, 800, 545, 80);
        g.addColorStop(0, "#f2e8ff");
        g.addColorStop(.5, "#9a7ad8");
        g.addColorStop(1, "#3a2a6a");
        circ(c, 800, 545, 80, g);
        ret(c, 760, 618, 80, 20, "#c9a35a");
        for (let i = 0; i < 5; i++) {
            c.save();
            c.translate(600 + i * 40, 650);
            c.rotate(-.3 + i * .15);
            ret(c, -18, -28, 36, 56, "#efe6d2");
            ret(c, -14, -24, 28, 48, "#6a2a5a");
            c.restore();
        }
        for (let i = 0; i < 7; i++) {
            const x = 700 + i * 34;
            linha(c, [x, 0, x, 70 + (i % 3) * 20], "#c9a35a", 2);
            circ(c, x, 76 + (i % 3) * 20, 6, `rgba(255,240,200,${.6 + .3 * Math.sin(t * 4 + i)})`);
        }
    },
    velas(c, t) {
        ret(c, 0, 0, AW, AH, "#0c0604");
        c.fillStyle = "#2a1a10";
        c.beginPath();
        c.ellipse(800, 680, 520, 110, 0, 0, Math.PI * 2);
        c.fill();
        const pos = [[560, 640], [660, 610], [780, 600], [900, 605], [1020, 620], [1100, 655], [500, 690], [1160, 700], [820, 720]];
        pos.forEach(([x, y], i) => { const f = .75 + .15 * Math.sin(t * 9 + i * 1.7) + .1 * Math.sin(t * 21 + i); brilho(c, x, y - 70, 170, "rgba(255,160,60,A)", .35 * f); ret(c, x - 12, y - 60, 24, 60, "#efe2c8"); c.fillStyle = `rgba(255,${200 + 30 * f},120,${f})`; c.beginPath(); c.ellipse(x + Math.sin(t * 7 + i) * 2, y - 74, 7, 15 * f, 0, 0, Math.PI * 2); c.fill(); });
        for (const [x, s] of [[360, 1], [1240, -1], [800, 0]]) {
            c.fillStyle = "#050302";
            c.beginPath();
            c.arc(x, 420, 70, 0, Math.PI * 2);
            c.fill();
            ret(c, x - 120, 480, 240, 260, "#050302");
        }
    },
    chuva(c, t) {
        ceu(c, ["#05070c", "#121a26"]);
        for (let i = 0; i < 40; i++)
            circ(c, (i * 97) % AW, 380 + (i * 13) % 40, 2, `rgba(255,220,150,${.3 + .2 * Math.sin(t + i)})`);
        ret(c, 0, 520, AW, 380, "#0c1016");
        poli(c, [700, 520, 900, 520, 1600, 900, 0, 900], "#151b24");
        for (let i = 0; i < 6; i++) {
            const y = 560 + i * 60 + ((t * 120) % 60);
            ret(c, 790 - i * 8, y, 20 + i * 4, 30 + i * 6, "#9aa2a8");
        }
        c.save();
        c.globalCompositeOperation = "lighter";
        for (const dx of [-60, 60]) {
            const g = c.createRadialGradient(800 + dx, 700, 10, 800 + dx * 4, 900, 500);
            g.addColorStop(0, "rgba(255,250,220,.45)");
            g.addColorStop(1, "rgba(255,250,220,0)");
            c.fillStyle = g;
            c.beginPath();
            c.moveTo(800 + dx, 690);
            c.lineTo(800 + dx * 12 - 200, 900);
            c.lineTo(800 + dx * 12 + 200, 900);
            c.closePath();
            c.fill();
        }
        c.restore();
        ret(c, 660, 620, 280, 80, "#1a1e26");
        poli(c, [700, 620, 900, 620, 870, 570, 730, 570], "#222833");
        circ(c, 740, 660, 16, "#fff8e0");
        circ(c, 860, 660, 16, "#fff8e0");
        for (let i = 0; i < 30; i++) {
            const x = (i * 53 + t * 40) % AW;
            linha(c, [x, 760 + (i % 5) * 26, x + 30, 760 + (i % 5) * 26], `rgba(255,250,220,${.08 + .06 * Math.sin(t * 3 + i)})`, 2);
        }
    },
    motel(c, t) {
        ceu(c, ["#07040a", "#1a0c14"]);
        ret(c, 0, 640, AW, 260, "#120a0c");
        ret(c, 200, 360, 1200, 280, "#2a1a1e");
        ret(c, 180, 340, 1240, 26, "#3a2228");
        for (let i = 0; i < 8; i++) {
            const x = 250 + i * 145;
            ret(c, x, 440, 80, 200, i === 5 ? "#3a2a1a" : "#1a1014");
            c.fillStyle = "#c9a35a";
            c.font = "bold 22px 'Libre Franklin', sans-serif";
            c.fillText(String(i + 7), x + 28, 430);
            if (i === 5)
                brilho(c, x + 40, 540, 120, "rgba(255,200,120,A)", .3);
        }
        const on = Math.sin(t * 20) > -.85 && !(t % 4 > 3.6 && t % 4 < 3.75);
        ret(c, 640, 120, 320, 120, "#14080c");
        c.font = "bold 84px 'Libre Franklin', sans-serif";
        c.textAlign = "center";
        if (on) {
            c.shadowColor = "#ff2b6a";
            c.shadowBlur = 40;
            c.fillStyle = "#ff5a8a";
        }
        else
            c.fillStyle = "#4a1a2a";
        c.fillText("MOTEL", 800, 210);
        c.shadowBlur = 0;
        c.textAlign = "left";
        if (on)
            brilho(c, 800, 180, 420, "rgba(255,60,110,A)", .18);
        if (on) {
            c.fillStyle = "rgba(255,90,138,.12)";
            c.beginPath();
            c.ellipse(800, 700, 260, 26, 0, 0, Math.PI * 2);
            c.fill();
        }
        ret(c, 1260, 560, 220, 80, "#20242c");
        poli(c, [1290, 560, 1450, 560, 1420, 520, 1320, 520], "#2a3038");
    },
    madrugada(c, t) {
        ceu(c, ["#060c1a", "#13213a", "#1c2c48"], 560);
        for (let i = 0; i < 60; i++)
            circ(c, (i * 131) % AW, (i * 71) % 400, 1 + (i % 3) * .5, `rgba(220,230,255,${.3 + .3 * Math.sin(t * 2 + i)})`);
        for (let i = 0; i < 30; i++)
            ret(c, i * 55, 470 - (i * 37) % 90, 50, 90 + (i * 37) % 90, "#0a1220");
        for (let i = 0; i < 80; i++)
            circ(c, (i * 37) % AW, 430 + (i * 23) % 120, 2, `rgba(255,210,140,${.5 + .3 * Math.sin(t + i)})`);
        ret(c, 0, 560, AW, 340, "#0a1424");
        for (let i = 0; i < 24; i++)
            ret(c, (i * 71 + t * 20) % AW, 600 + (i * 31) % 280, 60 + (i % 4) * 30, 2, "rgba(160,190,230,.18)");
        c.strokeStyle = "#1a2232";
        c.lineWidth = 14;
        c.beginPath();
        c.moveTo(0, 470);
        c.lineTo(AW, 470);
        c.stroke();
        for (let k = 0; k < 2; k++) {
            c.beginPath();
            c.moveTo(200 + k * 700, 470);
            c.quadraticCurveTo(550 + k * 700, 250, 900 + k * 700, 470);
            c.stroke();
        }
        for (let x = 220; x < 1580; x += 50)
            linha(c, [x, 470, x, 470 - Math.max(0, 200 - Math.abs(((x - 200) % 700) - 350) * .57)], "#1a2232", 4);
        for (const x of [200, 900, 1600])
            ret(c, x - 20, 470, 40, 240, "#121a28");
        for (const x of [1180, 1230]) {
            ret(c, x - 8, 700, 16, 50, "#05080e");
            circ(c, x, 690, 10, "#05080e");
        }
    },
    amanhecer(c, t) {
        ceu(c, ["#2a2a4a", "#a8606a", "#f2b27a", "#ffe0a8"], 560);
        const sy = 560 - Math.min(140, t * 8);
        brilho(c, 800, sy, 500, "rgba(255,210,140,A)", .6);
        circ(c, 800, sy, 90, "#ffe6b0");
        morros(c, 560, 60, "#5a3a48", 1);
        ret(c, 0, 560, AW, 340, "#3a2a2a");
        poli(c, [770, 560, 830, 560, 1300, 900, 300, 900], "#2a2024");
        for (let i = 0; i < 6; i++) {
            const y = 580 + i * 55 + ((t * 90) % 55);
            ret(c, 798 - i * 3, y, 4 + i * 2, 18 + i * 6, "#e8d8a8");
        }
        for (let i = 0; i < 6; i++) {
            const x = 120 + i * 260;
            linha(c, [x, 560 - i * 6, x, 380 - i * 6], "#2a1c24", 6);
            linha(c, [x - 30, 400 - i * 6, x + 30, 400 - i * 6], "#2a1c24", 4);
        }
        c.strokeStyle = "#2a1c24";
        c.lineWidth = 2;
        c.beginPath();
        for (let i = 0; i < 5; i++) {
            const x = 120 + i * 260;
            c.moveTo(x, 400 - i * 6);
            c.quadraticCurveTo(x + 130, 430 - i * 6, x + 260, 400 - (i + 1) * 6);
        }
        c.stroke();
        const cx = 760 + Math.sin(t * .8) * 6;
        ret(c, cx - 70, 760, 140, 50, "#1a1418");
        poli(c, [cx - 50, 760, cx + 50, 760, cx + 36, 726, cx - 36, 726], "#241c22");
        circ(c, cx - 46, 788, 7, "#ff4a4a");
        circ(c, cx + 46, 788, 7, "#ff4a4a");
    },
};
let arteRaf = 0, arteT0 = 0, arteLugar = "";
let arteUlt = 0;
function arteHistoria(lugar) {
    if (lugar !== arteLugar) {
        arteLugar = lugar;
        arteT0 = performance.now();
        FXC.trincas = [];
        FXC.janela = false;
        FXC.proxRaio = 0;
    }
    cancelAnimationFrame(arteRaf);
    const desenhar = (now) => {
        const cv = $("hsArte");
        if (!cv || $("hist").hidden)
            return;
        const w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
        if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
            cv.width = Math.round(w * dpr);
            cv.height = Math.round(h * dpr);
        }
        const c = cv.getContext("2d"), k = Math.max(cv.width / AW, cv.height / AH);
        c.setTransform(k, 0, 0, k, (cv.width - AW * k) / 2, (cv.height - AH * k) / 2 - (cv.height < AH * k ? (AH * k - cv.height) * .1 : 0));
        const tt = RM ? 30 : (now - arteT0) / 1000, dt = Math.min(.1, Math.max(0, (now - (arteUlt || now)) / 1000));
        arteUlt = now;
        const lugarDesenho = PINTURA() && arteLugar === "escritorio" ? "mesa" : arteLugar;
        (LUGARES[lugarDesenho] || LUGARES.escritorio)(c, tt);
        desenharFx(c, tt, RM ? 1 : dt);
        if (PINTURA())
            acabamentoPintura(c, tt);
        if (!RM)
            arteRaf = requestAnimationFrame(desenhar);
    };
    arteRaf = requestAnimationFrame(desenhar);
}
addEventListener("resize", () => { if (arteLugar && !$("hist").hidden)
    arteHistoria(arteLugar); });
/* ===== Cenários novos e efeitos de cena =====
   hr(i): número "aleatório" fixo por índice, para gotas, janelas e luzes não pularem entre quadros. */
const hr = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
/* cada efeito guarda a HORA em que começou; a intensidade sai do tempo que passou, então nada fica
   preso na tela mesmo se a animação parar (celular economizando bateria, "reduzir movimento"). */
const FXC = { flashT: 0, flashCor: "255,255,255", sangueT: 0, focoT: 0, calorT: 0, trincas: [], janela: false, proxRaio: 0, raioT: 0 };
const fxIdade = (t0) => t0 ? (performance.now() - t0) / 1000 : 99;
function gotasVidro(c, t, n, x0 = 0, y0 = 0, w = AW, h = AH, escala = 1) {
    for (let i = 0; i < n; i++) {
        const desce = hr(i * 3) < .3, vel = 8 + hr(i * 5) * 30;
        const x = x0 + hr(i) * w, y = y0 + ((hr(i * 7) * h + (desce ? t * vel : 0)) % h), r = (2 + hr(i * 11) * 5) * escala;
        if (desce)
            linha(c, [x, y - r * 6, x, y], "rgba(190,210,230,.12)", r * .8);
        circ(c, x, y, r, "rgba(150,170,190,.28)");
        circ(c, x - r * .3, y - r * .3, r * .35, "rgba(255,255,255,.45)");
    }
}
function fumaca(c, x, y, t, n = 3) {
    for (let i = 0; i < n; i++) {
        const sy = y - i * 16 - ((t * 22) % 20);
        c.strokeStyle = `rgba(255,255,255,${.28 - i * .07})`;
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(x + i * 6, sy + 12);
        c.quadraticCurveTo(x - 8 + i * 6 + Math.sin(t * 2 + i) * 4, sy, x + 4 + i * 6, sy - 12);
        c.stroke();
    }
}
function predios(c, base, cor, t, semente, luzes = .25) {
    for (let i = 0; i < 26; i++) {
        const w = 50 + hr(i + semente) * 70, x = i * 64 - 30, h = 120 + hr(i * 3 + semente) * 260;
        ret(c, x, base - h, w, h, cor);
        for (let yy = base - h + 16; yy < base - 20; yy += 26)
            for (let xx = x + 8; xx < x + w - 12; xx += 18)
                if (hr(xx * 7 + yy + semente) < luzes)
                    ret(c, xx, yy, 8, 12, `rgba(255,214,150,${.5 + .3 * Math.sin(t * .5 + xx)})`);
    }
}
Object.assign(LUGARES, {
    /* dentro do carro, de madrugada, olhando a rua pela chuva */
    carro(c, t) {
        ceu(c, ["#04060b", "#0e1520", "#1a2230"], 620);
        predios(c, 600, "#070a10", t, 3, .08);
        /* o prédio do suspeito, na frente */
        ret(c, 980, 250, 300, 350, "#0b0f17");
        for (let k = 0; k < 4; k++)
            for (let j = 0; j < 5; j++)
                ret(c, 1000 + j * 56, 280 + k * 74, 30, 40, "#05070b");
        if (FXC.janela) {
            brilho(c, 1127, 452, 220, "rgba(255,210,140,A)", .45);
            ret(c, 1112, 432, 30, 40, "#ffd890");
        }
        for (const x of [300, 760, 1420]) {
            linha(c, [x, 620, x, 300], "#10151c", 8);
            brilho(c, x + 30, 300, 200, "rgba(255,200,120,A)", .35);
            circ(c, x + 30, 302, 10, "#ffe2a8");
        }
        ret(c, 0, 600, AW, 300, "#0a0d13");
        for (let i = 0; i < 20; i++)
            linha(c, [(i * 97 + t * 15) % AW, 640 + (i % 6) * 40, (i * 97 + t * 15) % AW + 60, 640 + (i % 6) * 40], "rgba(255,210,150,.08)", 2);
        /* vidro: gotas e embaçado das bordas */
        gotasVidro(c, t, 90, 160, 60, 1280, 560);
        const emb = c.createRadialGradient(800, 380, 260, 800, 380, 820);
        emb.addColorStop(0, "rgba(180,195,210,0)");
        emb.addColorStop(1, "rgba(180,195,210,.38)");
        ret(c, 0, 0, AW, 680, emb);
        /* limpador passa de vez em quando */
        const ciclo = t % 9;
        if (ciclo < 1.2) {
            const a = Math.PI * (1.05 - Math.sin(ciclo / 1.2 * Math.PI) * .75);
            linha(c, [520, 690, 520 + Math.cos(a) * 640, 690 + Math.sin(a) * 640], "#05070a", 10);
        }
        /* estrutura do carro */
        poli(c, [0, 0, 200, 0, 130, 700, 0, 760], "#06080c");
        poli(c, [AW, 0, 1400, 0, 1470, 700, AW, 760], "#06080c");
        ret(c, 0, 0, AW, 60, "#06080c");
        ret(c, 720, 60, 160, 50, "#0c0f14");
        ret(c, 728, 66, 144, 38, "#1b2230");
        c.fillStyle = "#0b0d12";
        c.beginPath();
        c.moveTo(0, 700);
        c.quadraticCurveTo(800, 610, AW, 700);
        c.lineTo(AW, AH);
        c.lineTo(0, AH);
        c.closePath();
        c.fill();
        c.strokeStyle = "#141820";
        c.lineWidth = 26;
        c.beginPath();
        c.arc(330, 900, 230, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();
        /* rádio: 3:00 piscando, e as duas bebidas no painel */
        ret(c, 760, 690, 120, 44, "#05080a");
        c.fillStyle = `rgba(90,230,200,${.75 + .25 * Math.sin(t * 3)})`;
        c.font = "bold 30px 'Courier New', monospace";
        c.textAlign = "center";
        c.fillText(Math.floor(t) % 2 ? "3:00" : "3 00", 820, 724);
        c.textAlign = "left";
        brilho(c, 820, 712, 140, "rgba(90,230,200,A)", .12);
        poli(c, [1040, 700, 1100, 700, 1092, 640, 1048, 640], "#e8e0d0");
        ret(c, 1046, 640, 50, 10, "#c9b48a");
        fumaca(c, 1066, 620, t);
        ret(c, 560, 650, 56, 50, "#d8ccb8");
        c.strokeStyle = "#d8ccb8";
        c.lineWidth = 7;
        c.beginPath();
        c.arc(620, 674, 14, -1.3, 1.3);
        c.stroke();
        linha(c, [574, 650, 568, 690], "#c9a35a", 2);
        ret(c, 562, 688, 12, 14, "#c9a35a");
        fumaca(c, 586, 630, t + 1);
    },
    /* estrada na serra com neve, vista de dentro do carro */
    serra(c, t) {
        ceu(c, ["#8fa4b8", "#c6d2dc", "#e8eef2"], 520);
        morros(c, 300, 60, "#a9b8c6", 1);
        morros(c, 360, 50, "#93a5b5", 2);
        for (let i = 0; i < 22; i++) {
            const x = (i * 83) % AW - 20, h = 90 + hr(i) * 90, y = 470 + hr(i * 3) * 50;
            poli(c, [x, y, x + 40, y - h, x + 80, y], "#2f4a3c");
            poli(c, [x + 14, y - h * .45, x + 40, y - h, x + 66, y - h * .45], "rgba(255,255,255,.75)");
        }
        ret(c, 0, 520, AW, 380, "#eef3f6");
        poli(c, [700, 520, 900, 520, 1400, AH, 200, AH], "#5a6470");
        for (let k = 0; k < 6; k++) {
            const v = ((t * .6 + k / 6) % 1), y = 520 + v * v * 380, w = 6 + v * 30;
            ret(c, 800 - w / 2, y, w, 10 + v * 40, "rgba(255,240,180,.85)");
        }
        for (let i = 0; i < 120; i++) {
            const x = (hr(i) * AW + t * (20 + hr(i * 2) * 40)) % AW, y = (hr(i * 5) * AH + t * (40 + hr(i * 3) * 60)) % AH;
            circ(c, x, y, 1.5 + hr(i * 7) * 2.5, "rgba(255,255,255,.85)");
        }
        const emb = c.createRadialGradient(800, 400, 300, 800, 400, 850);
        emb.addColorStop(0, "rgba(255,255,255,0)");
        emb.addColorStop(1, "rgba(220,230,240,.45)");
        ret(c, 0, 0, AW, 700, emb);
        poli(c, [0, 0, 180, 0, 120, 700, 0, 760], "#1a1d22");
        poli(c, [AW, 0, 1420, 0, 1480, 700, AW, 760], "#1a1d22");
        ret(c, 0, 0, AW, 50, "#1a1d22");
        c.fillStyle = "#15181c";
        c.beginPath();
        c.moveTo(0, 710);
        c.quadraticCurveTo(800, 630, AW, 710);
        c.lineTo(AW, AH);
        c.lineTo(0, AH);
        c.closePath();
        c.fill();
        ret(c, 1120, 690, 160, 40, "#6a1e24");
        for (let i = 0; i < 5; i++)
            linha(c, [1130 + i * 30, 690, 1130 + i * 30, 730], "rgba(255,255,255,.25)", 3);
    },
    /* o para-brisa de perto, depois do tiro: o papel preso no limpador */
    parabrisa(c, t) {
        ret(c, 0, 0, AW, AH, "#05070b");
        for (let i = 0; i < 26; i++) {
            const azul = i % 2, p = .5 + .5 * Math.sin(t * 6 + (azul ? Math.PI : 0));
            brilho(c, hr(i) * AW, 120 + hr(i * 4) * 400, 70 + hr(i * 9) * 90, azul ? "rgba(60,110,255,A)" : "rgba(255,40,50,A)", .22 * p);
        }
        for (let i = 0; i < 16; i++)
            brilho(c, hr(i + 50) * AW, 200 + hr(i * 2 + 50) * 300, 50 + hr(i * 3) * 50, "rgba(255,210,150,A)", .15);
        gotasVidro(c, t, 70, 0, 0, AW, AH, 2.2);
        c.save();
        c.translate(820, 610);
        c.rotate(-.18 + Math.sin(t * 1.7) * .012);
        ret(c, -190, -110, 380, 220, "#d9d3c4");
        ret(c, -190, -110, 380, 220, "rgba(120,130,140,.25)");
        linha(c, [-190, 0, 190, 0], "rgba(90,90,90,.35)", 3);
        for (let i = 0; i < 7; i++) {
            c.fillStyle = "rgba(80,90,100,.18)";
            c.beginPath();
            c.ellipse(-150 + hr(i + 9) * 300, -80 + hr(i + 3) * 160, 20 + hr(i) * 30, 12 + hr(i * 2) * 18, 0, 0, Math.PI * 2);
            c.fill();
        }
        c.restore();
        linha(c, [140, 900, 1500, 520], "#020304", 22);
        linha(c, [140, 900, 1500, 520], "#1a1d22", 6);
        brilho(c, 820, 600, 420, "rgba(255,255,255,A)", .06);
    },
});
/* ---- efeitos por cima do cenário, disparados pelas falas ---- */
function cenaFx(fx) {
    const cena = $("hsCena");
    cena.classList.toggle("pensando", fx.includes("pensando"));
    for (const f of fx) {
        if (f === "tiro") {
            if (!RM)
                FXC.flashT = performance.now();
            FXC.flashCor = "255,250,235";
            if (!RM) {
                cena.classList.remove("tremor");
                void cena.offsetWidth;
                cena.classList.add("tremor");
            }
        }
        if (f === "vidro") {
            const ox = 500 + Math.random() * 600, oy = 250 + Math.random() * 300, raios = [];
            for (let i = 0; i < 14; i++) {
                const a = i / 14 * Math.PI * 2 + Math.random() * .3;
                let x = ox, y = oy;
                const pts = [x, y];
                for (let k = 0; k < 4; k++) {
                    x += Math.cos(a + (Math.random() - .5) * .6) * (60 + Math.random() * 90);
                    y += Math.sin(a + (Math.random() - .5) * .6) * (60 + Math.random() * 90);
                    pts.push(x, y);
                }
                raios.push(pts);
            }
            for (let r = 1; r <= 3; r++) {
                const anel = [];
                for (let i = 0; i <= 14; i++) {
                    const a = i / 14 * Math.PI * 2;
                    anel.push(ox + Math.cos(a) * r * 55 * (0.8 + Math.random() * .4), oy + Math.sin(a) * r * 55 * (0.8 + Math.random() * .4));
                }
                raios.push(anel);
            }
            FXC.trincas.push(raios);
        }
        if (f === "sangue")
            FXC.sangueT = performance.now();
        if (f === "foco" || f === "corte")
            FXC.focoT = performance.now();
        if (f === "toque")
            FXC.calorT = performance.now();
        if (f === "raio" && !RM)
            FXC.raioT = performance.now();
        if (f === "janela")
            FXC.janela = true;
    }
    fxRedesenhar();
}
function desenharFx(c, t, dt) {
    /* relâmpago sozinho nas cenas de chuva */
    if (["chuva", "carro", "parabrisa"].includes(arteLugar) && !RM) {
        if (!FXC.proxRaio)
            FXC.proxRaio = t + 6 + Math.random() * 10;
        if (t > FXC.proxRaio) {
            FXC.raioT = performance.now();
            FXC.proxRaio = t + 12 + Math.random() * 16;
            if (typeof trilhaRaio === "function")
                trilhaRaio();
        }
    }
    const raio = fxIdade(FXC.raioT);
    if (raio < .7) {
        const a = raio < .18 ? .55 : raio < .28 ? 0 : .35 * (1 - raio / .7);
        ret(c, 0, 0, AW, AH, `rgba(220,230,255,${a})`);
    }
    for (const raios of FXC.trincas)
        for (const pts of raios) {
            linha(c, pts, "rgba(0,0,0,.5)", 4);
            linha(c, pts, "rgba(235,245,255,.75)", 1.6);
        }
    const calor = Math.max(0, 1 - fxIdade(FXC.calorT) / 8);
    if (calor > 0)
        brilho(c, 800, 500, 900, "rgba(255,170,90,A)", .22 * calor);
    const foco = Math.max(0, 1 - fxIdade(FXC.focoT) / 12);
    if (foco > 0) {
        const g = c.createRadialGradient(800, 470, 120, 800, 470, 900);
        g.addColorStop(0, "rgba(0,0,0,0)");
        g.addColorStop(1, `rgba(0,0,0,${.85 * foco})`);
        ret(c, 0, 0, AW, AH, g);
    }
    const sangue = Math.max(0, 1 - fxIdade(FXC.sangueT) / 16);
    if (sangue > 0) {
        const p = .7 + .3 * Math.sin(t * 3);
        const g = c.createRadialGradient(800, 450, 250, 800, 450, 950);
        g.addColorStop(0, "rgba(120,0,10,0)");
        g.addColorStop(1, `rgba(150,0,12,${.7 * sangue * p})`);
        ret(c, 0, 0, AW, AH, g);
        for (let i = 0; i < 9; i++) {
            const x = 40 + hr(i + 3) * 1520, h = (60 + hr(i) * 160) * Math.min(1, (1 - sangue) * 3 + .3);
            linha(c, [x, 0, x, h], `rgba(140,0,10,${.55 * sangue})`, 6 + hr(i * 2) * 8);
            circ(c, x, h, 6 + hr(i * 2) * 5, `rgba(140,0,10,${.55 * sangue})`);
        }
    }
    const flash = Math.max(0, 1 - fxIdade(FXC.flashT) / .45);
    if (flash > 0)
        ret(c, 0, 0, AW, AH, `rgba(${FXC.flashCor},${flash})`);
}
/* sem animação contínua (reduzir movimento), redesenha uma vez quando um efeito entra */
function fxRedesenhar() { if (RM && arteLugar && !$("hist").hidden)
    arteHistoria(arteLugar); }
/* ===== Estilo ilustrado (teste, só no modo prévia) =====
   Pintura com luz suave, sombra de persiana, grão de papel e legendas curtas com tracinho.
   Sem personagens: só cenários, objetos e mãos sem rosto. */
const PINTURA = () => typeof PREVIA !== "undefined" && PREVIA;
let pinturaGrao = null, pinturaMaosT = 0;
function graoPintura(c) {
    if (pinturaGrao)
        return pinturaGrao;
    const g = document.createElement("canvas");
    g.width = g.height = 160;
    const gc = g.getContext("2d"), d = gc.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) {
        const v = 110 + Math.random() * 145;
        d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
        d.data[i + 3] = 255;
    }
    gc.putImageData(d, 0, 0);
    pinturaGrao = c.createPattern(g, "repeat");
    return pinturaGrao;
}
/* luz da persiana atravessando a cena, grão e cantos escuros */
function acabamentoPintura(c, t) {
    c.save();
    c.globalCompositeOperation = "soft-light";
    c.globalAlpha = .22;
    for (let i = 0; i < 9; i++) {
        c.fillStyle = i % 2 ? "rgba(255,240,210,.0)" : "rgba(255,236,200,.55)";
        c.beginPath();
        const x = -200 + i * 95;
        c.moveTo(x, 0);
        c.lineTo(x + 60, 0);
        c.lineTo(x + 560, AH);
        c.lineTo(x + 500, AH);
        c.fill();
    }
    c.restore();
    const v = c.createRadialGradient(AW / 2, AH * .52, AH * .25, AW / 2, AH * .52, AW * .7);
    v.addColorStop(0, "rgba(10,8,14,0)");
    v.addColorStop(1, "rgba(10,8,14,.72)");
    ret(c, 0, 0, AW, AH, v);
    c.save();
    c.globalAlpha = .07;
    c.globalCompositeOperation = "overlay";
    c.translate((t * 37) % 160, (t * 53) % 160);
    c.fillStyle = graoPintura(c);
    c.fillRect(-160, -160, AW + 320, AH + 320);
    c.restore();
    if (pinturaMaosT && performance.now() - pinturaMaosT < 9000)
        maosPintadas(c, Math.min(1, (performance.now() - pinturaMaosT) / 1200));
}
/* duas mãos em silhueta, com contorno de luz quente, quase se tocando nas pontas dos dedos */
function maosPintadas(c, a) {
    const pulso = .85 + .15 * Math.sin(performance.now() / 500);
    c.save();
    c.globalAlpha = a;
    const fundo = c.createRadialGradient(800, 380, 10, 800, 380, 520);
    fundo.addColorStop(0, "rgba(20,14,18,.15)");
    fundo.addColorStop(1, "rgba(8,6,10,.7)");
    ret(c, 0, 0, AW, AH, fundo);
    brilho(c, 800, 380, 260, "rgba(255,206,140,A)", .55 * pulso);
    const mao = (dir, dy) => {
        c.save();
        c.translate(800 - dir * 22, 380 + dy);
        c.scale(dir, 1);
        c.rotate(-.24);
        c.beginPath();
        c.moveTo(-1500, 60);
        c.lineTo(-300, 30); /* antebraço de baixo */
        c.quadraticCurveTo(-210, 30, -170, 52); /* base da mão */
        c.quadraticCurveTo(-120, 70, -70, 46); /* dedinho dobrado */
        c.quadraticCurveTo(-40, 34, -66, 26);
        c.lineTo(-110, 24);
        c.quadraticCurveTo(-50, 22, -18, 8); /* indicador esticado */
        c.quadraticCurveTo(0, 0, -16, -8);
        c.quadraticCurveTo(-60, -14, -120, -10);
        c.quadraticCurveTo(-90, -30, -100, -44);
        c.quadraticCurveTo(-120, -50, -150, -30); /* polegar */
        c.quadraticCurveTo(-200, -46, -300, -40);
        c.lineTo(-1500, -70);
        c.closePath();
        c.fillStyle = "#1a1418";
        c.fill();
        c.shadowColor = "rgba(255,190,120,.9)";
        c.shadowBlur = 18;
        c.lineWidth = 3;
        c.strokeStyle = "rgba(255,206,150,.85)";
        c.stroke();
        c.restore();
    };
    mao(1, 0);
    mao(-1, 6);
    c.save();
    c.globalCompositeOperation = "lighter";
    circ(c, 800, 383, 5, `rgba(255,240,210,${.9 * pulso})`);
    brilho(c, 800, 383, 60, "rgba(255,230,190,A)", .6 * pulso);
    c.restore();
    c.restore();
}
Object.assign(LUGARES, {
    /* a mesa de Lisbon à noite, no estilo pintado (tudo acima da caixa de texto) */
    mesa(c, t) {
        const p = c.createLinearGradient(0, 0, AW, 400);
        p.addColorStop(0, "#1d2230");
        p.addColorStop(.55, "#262a38");
        p.addColorStop(1, "#1a1c26");
        ret(c, 0, 0, AW, AH, p);
        /* janela com persiana à esquerda, luz fria da rua */
        ret(c, 60, 40, 300, 360, "#0f1420");
        for (let k = 0; k < 14; k++)
            ret(c, 60, 46 + k * 25, 300, 13, "rgba(150,170,205,.32)");
        ret(c, 52, 32, 316, 10, "#2b2e3a");
        ret(c, 52, 400, 316, 12, "#2b2e3a");
        c.save();
        c.globalCompositeOperation = "lighter";
        for (let k = 0; k < 12; k++) {
            c.fillStyle = "rgba(120,140,190,.05)";
            c.beginPath();
            c.moveTo(360, 50 + k * 28);
            c.lineTo(360, 62 + k * 28);
            c.lineTo(1100, 200 + k * 40);
            c.lineTo(1100, 186 + k * 40);
            c.fill();
        }
        c.restore();
        /* mural de cortiça */
        ret(c, 560, 40, 640, 300, "#3a3029");
        ret(c, 572, 52, 616, 276, "#4a3d33");
        for (let i = 0; i < 18; i++) {
            const x = 585 + hr(i) * 520, y = 62 + hr(i * 3) * 190, w = 70 + hr(i * 5) * 50, h = 80 + hr(i * 7) * 40;
            c.save();
            c.translate(x + w / 2, y + h / 2);
            c.rotate((hr(i * 11) - .5) * .14);
            ret(c, -w / 2, -h / 2, w, h, `hsl(42,${14 + hr(i) * 14}%,${52 + hr(i * 2) * 12}%)`);
            for (let k = 0; k < 4; k++)
                ret(c, -w / 2 + 8, -h / 2 + 14 + k * 12, w * (.45 + hr(i + k) * .35), 2, "rgba(40,32,26,.35)");
            if (hr(i * 13) < .28)
                ret(c, -w / 2 + 8, -h / 2 + 7, w - 16, h * .42, "#4b4d57");
            circ(c, 0, -h / 2 + 5, 3, "#9a2b2b");
            c.restore();
        }
        for (const [x, y] of [[1260, 60], [1260, 220], [1430, 120]]) {
            ret(c, x, y, 130, 110, "#3a2b20");
            ret(c, x + 10, y + 10, 110, 90, "#8f897c");
        }
        /* mesa */
        const m = c.createLinearGradient(0, 420, 0, 900);
        m.addColorStop(0, "#3b2e25");
        m.addColorStop(1, "#1d1611");
        ret(c, 0, 420, AW, 480, m);
        ret(c, 0, 416, AW, 8, "#4a3a2e");
        for (let i = 0; i < 4; i++) {
            c.save();
            c.translate(980 + i * 26, 500 - i * 3);
            c.rotate(-.06 + i * .035);
            ret(c, -190, -50, 380, 100, `rgba(${200 - i * 8},${192 - i * 8},${176 - i * 8},.95)`);
            c.restore();
        }
        /* abajur com luz quente */
        linha(c, [470, 520, 488, 360], "#232326", 9);
        linha(c, [488, 360, 600, 330], "#232326", 7);
        ret(c, 420, 514, 120, 14, "#1c1c1f");
        c.fillStyle = "#77786f";
        c.beginPath();
        c.moveTo(560, 300);
        c.quadraticCurveTo(620, 276, 690, 316);
        c.lineTo(650, 372);
        c.lineTo(568, 356);
        c.closePath();
        c.fill();
        const f = .92 + .08 * Math.sin(t * 2.2);
        brilho(c, 640, 440, 430, "rgba(255,206,140,A)", .55 * f);
        c.save();
        c.globalCompositeOperation = "lighter";
        const cone = c.createLinearGradient(610, 360, 700, 560);
        cone.addColorStop(0, "rgba(255,214,150,.32)");
        cone.addColorStop(1, "rgba(255,214,150,0)");
        c.fillStyle = cone;
        c.beginPath();
        c.moveTo(570, 360);
        c.lineTo(650, 370);
        c.lineTo(880, 600);
        c.lineTo(420, 600);
        c.fill();
        c.restore();
        /* caneca, cubo de vidro e uma pedrinha */
        ret(c, 720, 430, 70, 86, "#cfcac0");
        c.strokeStyle = "#cfcac0";
        c.lineWidth = 10;
        c.beginPath();
        c.arc(796, 470, 20, -1.3, 1.3);
        c.stroke();
        circ(c, 755, 470, 13, "rgba(140,30,30,.55)");
        fumaca(c, 745, 410, t);
        c.save();
        c.globalAlpha = .6;
        ret(c, 1240, 450, 90, 80, "rgba(210,228,240,.3)");
        ret(c, 1254, 462, 62, 56, "rgba(255,255,255,.18)");
        c.restore();
        circ(c, 1180, 512, 20, "#5d4e40");
        circ(c, 1188, 506, 8, "#7d6b5a");
    },
});
/* legenda curta flutuando na cena, com um tracinho, como nos vídeos de fã */
let legLado = 0;
function legendaPintada(texto) {
    const cena = document.getElementById("hsCena");
    if (!cena)
        return;
    cena.querySelectorAll(".hleg").forEach(e => e.remove());
    const d = document.createElement("div");
    legLado = 1 - legLado;
    d.className = "hleg " + (legLado ? "esq" : "dir");
    d.textContent = texto.replace(/^["“]|["”]$/g, "");
    d.style.left = (legLado ? 14 + Math.random() * 10 : 46 + Math.random() * 8) + "%";
    d.style.top = (16 + Math.random() * 14) + "%";
    cena.appendChild(d);
    setTimeout(() => d.remove(), 3600);
}
function pinturaFala(quem, texto, fx) {
    if (!PINTURA())
        return;
    if (fx.includes("toque"))
        pinturaMaosT = performance.now();
    const palavras = texto.trim().split(/\s+/).length;
    if (!/^Narrador/.test(quem) && !/pensando/.test(quem) && palavras <= 6)
        legendaPintada(texto);
}
