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
function arteHistoria(lugar) {
    if (lugar !== arteLugar) {
        arteLugar = lugar;
        arteT0 = performance.now();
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
        (LUGARES[arteLugar] || LUGARES.escritorio)(c, RM ? 30 : (now - arteT0) / 1000);
        if (!RM)
            arteRaf = requestAnimationFrame(desenhar);
    };
    arteRaf = requestAnimationFrame(desenhar);
}
addEventListener("resize", () => { if (arteLugar && !$("hist").hidden)
    arteHistoria(arteLugar); });
