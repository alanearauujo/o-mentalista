"use strict";
/* ===== Menu ===== */
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
/* modo prévia: só no aparelho de quem cuida do jogo (ligado pela página de estatísticas).
   Mostra os capítulos antes da data, sem salvar nada deles. */
const PREVIA = (() => { try {
    return localStorage.getItem("mentalista-previa") === "1";
}
catch (e) {
    return false;
} })();
/* "libera" pode ser só a data (AAAA-MM-DD, abre à meia-noite) ou data e hora (AAAA-MM-DDTHH:MM, horário do aparelho).
   Comparar o texto funciona nos dois casos: "2026-12-17" <= "2026-12-17T00:00". */
const agora = () => { const d = new Date(); return `${today()}T${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
const liberado = (d) => !d || d <= agora() || PREVIA;
const emPrevia = (d) => !!d && d > agora() && PREVIA;
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
function renderMenu() {
    $("levels").innerHTML = Object.entries(LV).map(([k, v], i) => {
        const n = pool(k).length, seen = pool(k).filter(q => P.seen[q.id]).length, b = P.best["q" + k] || 0;
        return `<button class="lvc ${k}" data-lv="${k}"><span class="k">${[0, 1, 2, 3].map(j => `<i class="${j > i ? "o" : ""}"></i>`).join("")}</span><span class="n">${v.n}</span><span class="d">${v.d}. ${v.t} s por pergunta, pontos x${v.m}.</span><span class="s">Recorde ${b} pts · ${seen}/${n} vistas</span></button>`;
    }).join("");
    const all = Q.filter(q => !(P.nosp && q.sp)), seen = all.filter(q => P.seen[q.id]).length;
    $("seenTxt").textContent = `Arquivo: ${seen}/${all.length} perguntas`;
    const D = P.daily;
    $("dailyTxt").textContent = D.last === today() ? `Feito hoje: ${D.score} pts · sequência de ${D.streak} dia${D.streak > 1 ? "s" : ""}` : `8 perguntas, as mesmas para todo mundo hoje${D.streak && D.last === yesterday() ? ` · sequência de ${D.streak}` : ""}`;
    $("memBest").textContent = `Recorde: ${P.mem} evidências`;
    $("ach").innerHTML = ACH.map(a => `<div class="badge ${P.ach[a[0]] ? "on" : ""}"><b>${a[1]}</b>${a[2]}</div>`).join("");
    $("achN").textContent = `${ACH.filter(a => P.ach[a[0]]).length}/${ACH.length}`;
    $("nosp").checked = P.nosp;
    $("murals").innerHTML = MURAL.filter(m => !(P.nosp && m.sp)).map(m => { const d = P.mural[m.id]; return `<button class="file ${m.sp ? "sp" : ""}" data-m="${m.id}"><b>${esc(m.t)}</b><span class="${d ? "ok" : ""}">${d ? (d.h ? "Resolvido" : "Resolvido sem dica") : "Aberto"}</span></button>`; }).join("");
    $("lisTxt").textContent = `Recorde: ${P.lis.best} dia${P.lis.best === 1 ? "" : "s"} · ${Object.keys(P.lis.ends).length}/8 finais`;
    $("survTxt").textContent = `Recorde: ${P.best.surv || 0} pts`;
    $("randTxt").textContent = `Resolvidos: ${P.rand}`;
    renderDos();
    renderPct();
    renderMissions();
    renderShop();
    hudTop();
    renderHistMenu();
    renderCenasMenu();
    renderArco();
    renderMotor();
    if (typeof renderAvatar === "function")
        renderAvatar();
    if (typeof marcarAbas === "function") {
        marcarAbas();
        if (abaAtual === "ranking")
            renderPlacar();
    }
    $("shellTxt").textContent = `Recorde: ${P.best.shell || 0} rodadas`;
    $("pendTxt").textContent = `Recorde: ${P.best.pend || 0} pontos`;
    $("honor").hidden = !P.honor;
    $("cases").innerHTML = CASES.map(c => { const s = P.inv[c.id]; return `<button class="file" data-c="${c.id}"><b>${esc(c.t)}</b><span class="${s ? "ok" : ""}">${s ? "★".repeat(s) + "☆".repeat(3 - s) : "Em aberto"}</span></button>`; }).join("");
}
const show = id => { if (typeof statModo === "function")
    statModo(id); for (const s of ["menu", "play", "mem", "end", "mural", "inv", "lis", "shell", "pend", "cena", "hist"]) {
    const el = $(s);
    el.hidden = s !== id;
    if (s === id) {
        el.classList.remove("enter");
        void el.offsetWidth;
        el.classList.add("enter");
    }
} scrollTo(0, 0); };
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
function confetti() {
    if (RM)
        return;
    const c = $("confetti"), x = c.getContext("2d");
    c.width = innerWidth;
    c.height = innerHeight;
    const cs = getComputedStyle(document.documentElement), cols = ["--red", "--manila", "--gold", "--paper"].map(v => cs.getPropertyValue(v).trim() || "#c8161d"), ps = Array.from({ length: 140 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6.28, vr: (Math.random() - .5) * .3, w: 6 + Math.random() * 8, h: 4 + Math.random() * 6, c: cols[Math.random() * 4 | 0] }));
    const t0 = performance.now();
    (function f(t) {
        x.clearRect(0, 0, c.width, c.height);
        const k = (t - t0) / 2400;
        ps.forEach(p => { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.globalAlpha = Math.max(0, 1 - k); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
        if (k < 1)
            requestAnimationFrame(f);
        else
            x.clearRect(0, 0, c.width, c.height);
    })(t0);
}
function countUp(el, to, suf) { if (RM) {
    el.textContent = to + suf;
    return;
} const t0 = performance.now(); (function f(t) { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(to * (1 - (1 - k) ** 3)) + suf; if (k < 1)
    requestAnimationFrame(f); })(t0); }
function stamp(el, txt, ok) { el.textContent = txt; el.className = "stamp" + (ok ? " ok" : ""); void el.offsetWidth; el.classList.add("go"); }
function setSmile(svg, n, anim) { [...$(svg).querySelectorAll(".g")].forEach((g, i) => { const on = i < n; if (on && !g.classList.contains("on") && anim)
    g.querySelectorAll("path").forEach(p => { p.classList.remove("draw"); void p.getBBox(); p.classList.add("draw"); }); g.classList.toggle("on", on); }); }
