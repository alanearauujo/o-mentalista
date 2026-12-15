"use strict";
/* ===== Partida ===== */
const SUS = ["Brett Partridge", "Bob Kirkland", "Reede Smith", "Ray Haffner", "Bret Stiles", "Gale Bertram", "Thomas McAllister"];
let G, tick, lastSec;
function newGame(mode, lv) {
    const avoid = new Set();
    let list = [];
    if (mode === "quiz")
        list = pick(lv, 10, avoid);
    if (mode === "surv")
        list = pick("f", 5, avoid);
    if (mode === "camp")
        ["f", "f", "m", "m", "d", "d", "l"].forEach(l => list.push(...pick(l, 3, avoid)));
    if (mode === "daily") {
        let s = 0;
        for (const c of today())
            s = (s * 31 + c.charCodeAt(0)) >>> 0;
        const rnd = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
        ["f", "f", "m", "m", "m", "d", "d", "l"].forEach(l => { const p = shuf(Q.filter(q => q.lv === l && !q.sp && !avoid.has(q.id)), rnd); avoid.add(p[0].id); list.push(p[0]); });
        G = { rnd };
    }
    G = { ...(G && mode === "daily" ? G : {}), mode, lv, list, i: 0, pts: 0, stk: 0, max: 0, err: 0, ok: 0, help: 0, fast: 99,
        cold: mode === "camp" ? 3 : 2, tea: mode === "camp" ? 3 : 2, skip: mode === "camp" ? 2 : 1, lock: false, ord: [], avoid };
    fresh = [];
    setSmile("qsmile", 0);
    $("sus").hidden = mode !== "camp";
    $("qt").textContent = mode === "surv" ? "∞" : list.length;
    show("play");
    $("inter").hidden = true;
    $("qbox").hidden = false;
    if (mode === "camp")
        interlude(0);
    else
        ask();
}
function lvOf(q) { return LV[G.mode === "quiz" ? G.lv : q.lv]; }
function renderSus() {
    const st = Math.floor(G.i / 3);
    $("sus").innerHTML = SUS.map((s, k) => { const rj = k === 6 && st >= 7; const name = k === 6 && P.nosp ? "Último sospechoso" : s; return `<li class="${k < st ? "out" : ""} ${k === st ? "now" : ""} ${rj ? "rj" : ""}"><span>${esc(rj && !P.nosp ? s : name)}</span><span>${k < st ? "fora" : k === st ? "ahora" : ""}</span></li>`; }).join("");
}
function interlude(st) {
    renderSus();
    const LVN = ["Recluta", "Recluta", "Agente", "Agente", "Consultor", "Consultor", "Mentalista"];
    $("qbox").hidden = true;
    $("inter").hidden = false;
    $("lvTag").textContent = `Sospechoso ${st + 1} de 7`;
    $("iTitle").textContent = st === 0 ? "La lista tiene siete nombres" : st === 6 ? "Solo queda un nombre" : `${SUS[st - 1]} está fuera`;
    $("iText").textContent = st === 0 ? "Acierta las preguntas para tachar a cada sospechoso. Son 3 preguntas por nombre, cada ronda más difíciles. Tienes 3 errores antes de que la sonrisa quede completa." : st === 6 ? "Tres preguntas en nivel Mentalista. Aciértalas y Red John no tendrá adónde huir." : `Siguiente de la lista: ${SUS[st]}. Nível ${LVN[st]}.`;
    $("tbar").style.width = "100%";
    clearInterval(tick);
    $("iGo").focus();
}
$("iGo").onclick = () => { $("inter").hidden = true; $("qbox").hidden = false; ask(); };
function ask() {
    const q = G.list[G.i], L = lvOf(q);
    const tt = G.mode === "surv" ? Math.max(8, LV[q.lv].t - Math.floor(G.i / 10) * 2) : L.t;
    G.lock = false;
    G.t = tt;
    G.tmax = tt;
    G.ord = [];
    lastSec = 99;
    G.start = performance.now();
    const cd = $("card");
    cd.classList.remove("in");
    void cd.offsetWidth;
    cd.classList.add("in");
    $("lvTag").textContent = G.mode === "camp" ? `Sospechoso ${Math.floor(G.i / 3) + 1} · ${LV[q.lv].n}` : G.mode === "daily" ? `Caso del día · ${LV[q.lv].n}` : G.mode === "surv" ? `Supervivencia · ${LV[q.lv].n}` : L.n;
    $("qn").textContent = G.i + 1;
    $("qtag").textContent = "Prueba n.º " + (G.i + 1);
    $("qtype").textContent = q.t === "v" ? "Verdadero o falso" : q.t === "o" ? "Orden de los hechos" : "";
    $("qtext").textContent = q.q;
    $("qhint").textContent = q.t === "o" ? "Toca en el orden correcto, del primero al último. Toca de nuevo para deshacer." : "";
    $("why").textContent = "";
    $("next").hidden = true;
    $("card").classList.remove("shake");
    if (q.t === "m")
        G.opts = shuf(q.a);
    else if (q.t === "v")
        G.opts = ["Verdadero", "Falso"];
    else
        G.opts = shuf(q.a);
    $("opts").innerHTML = G.opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="key">${k + 1}</span><span>${esc(o)}</span></button>`).join("");
    if (G.mode === "camp")
        renderSus();
    tools();
    clearInterval(tick);
    tick = setInterval(step, 100);
    hud();
}
function step() {
    G.t -= .1;
    const s = Math.ceil(G.t);
    if (s <= 5 && s > 0 && s !== lastSec) {
        lastSec = s;
        SFX.tick();
    }
    hud();
    if (G.t <= 0)
        answer(-1);
}
function hud() {
    $("pts").textContent = G.pts;
    $("stk").textContent = "x" + mult().toFixed(2).replace(/\.?0+$/, "");
    $("tm").textContent = Math.max(0, Math.ceil(G.t));
    $("tbar").style.width = Math.max(0, Math.min(100, G.t / G.tmax * 100)) + "%";
    $("tbar").classList.toggle("low", G.t < 5);
}
const mult = () => 1 + Math.min(Math.max(G.stk - 1, 0), 8) * .125;
function tools() {
    const q = G.list[G.i];
    $("coldN").textContent = G.cold;
    $("teaN").textContent = G.tea;
    $("skipN").textContent = G.skip;
    $("cold").disabled = G.lock || !G.cold || q.t !== "m";
    $("tea").disabled = G.lock || !G.tea;
    $("skip").disabled = G.lock || !G.skip;
}
function correctIdx(q) { return q.t === "m" ? G.opts.indexOf(q.a[0]) : q.t === "v" ? (q.a ? 0 : 1) : -1; }
function pick4(k) {
    if (G.lock)
        return;
    const q = G.list[G.i];
    if (q.t !== "o")
        return answer(k);
    const at = G.ord.indexOf(k);
    if (at >= 0)
        G.ord = G.ord.slice(0, at);
    else
        G.ord.push(k);
    SFX.click();
    [...$("opts").children].forEach((b, j) => { const p = G.ord.indexOf(j); b.classList.toggle("sel", p >= 0); b.querySelector(".key").textContent = p >= 0 ? p + 1 + "º" : "·"; });
    if (G.ord.length === G.opts.length)
        answer(0);
}
function answer(k) {
    if (G.lock)
        return;
    G.lock = true;
    clearInterval(tick);
    const q = G.list[G.i], btns = [...$("opts").children];
    let ok;
    btns.forEach(b => b.disabled = true);
    if (q.t === "o") {
        ok = k >= 0 && G.ord.every((j, p) => G.opts[j] === q.a[p]);
        btns.forEach(b => b.classList.remove("sel"));
        btns.forEach((b, j) => { const p = q.a.indexOf(G.opts[j]); b.querySelector(".key").textContent = p + 1 + "º"; b.classList.add(ok || G.ord[p] === j ? "right" : "wrong"); });
    }
    else {
        const ci = correctIdx(q);
        ok = k === ci;
        btns[ci].classList.add("right");
        if (!ok && k >= 0)
            btns[k].classList.add("wrong");
    }
    P.seen[q.id] = 1;
    P.stats.answered++;
    const took = (performance.now() - G.start) / 1000;
    if (ok) {
        G.ok++;
        G.stk++;
        G.max = Math.max(G.max, G.stk);
        P.stats.correct++;
        const L = LV[q.lv], ganho = Math.round((100 * L.m + Math.ceil(G.t) * 5) * mult());
        G.pts += ganho;
        const pop = document.createElement("span");
        pop.className = "pop";
        pop.textContent = "+" + ganho;
        $("card").appendChild(pop);
        setTimeout(() => pop.remove(), 1000);
        $("why").innerHTML = "<b>Correcto.</b> " + esc(q.x);
        SFX.ok();
        if (took < 3)
            unlock("raio");
        if (G.stk >= 10)
            unlock("combo10");
        track("aciertos", 1);
        track("seq", G.stk, true);
        gain(10 * L.m, 1, btns[q.t === "o" ? 0 : correctIdx(q)]);
    }
    else {
        G.err++;
        G.stk = 0;
        setSmile("qsmile", G.err, true);
        SFX.bad();
        $("card").classList.add("shake");
        const f = $("flash");
        f.classList.remove("go");
        void f.offsetWidth;
        f.classList.add("go");
        $("why").innerHTML = (k < 0 ? "<b>Se acabó el tiempo.</b> " : "<b>Esta vez no.</b> ") + esc(q.x);
    }
    save();
    hud();
    tools();
    const over = G.err >= 3 || (G.mode !== "surv" && G.i === G.list.length - 1);
    $("next").textContent = over ? "Ver resultado" : "Siguiente";
    $("next").hidden = false;
    $("next").focus();
}
function nextQ() {
    if (G.err >= 3 || (G.mode !== "surv" && G.i === G.list.length - 1))
        return endGame();
    if (G.mode === "surv" && G.i + 2 >= G.list.length) {
        const n = G.list.length, lv = n < 5 ? "f" : n < 15 ? "m" : n < 30 ? "d" : "l";
        let more = pick(lv, 5, G.avoid);
        if (!more.length) {
            G.avoid = new Set();
            more = pick(lv, 5, G.avoid);
        }
        G.list.push(...more);
    }
    G.i++;
    if (G.mode === "camp" && G.i % 3 === 0) {
        SFX.win();
        interlude(G.i / 3);
    }
    else
        ask();
}
$("opts").onclick = e => { const b = e.target.closest(".opt"); if (b && !b.disabled)
    pick4(+b.dataset.k); };
$("next").onclick = nextQ;
$("cold").onclick = () => {
    const q = G.list[G.i];
    if (G.lock || !G.cold || q.t !== "m")
        return;
    G.cold--;
    G.help++;
    shuf([...$("opts").children].filter((b, k) => G.opts[k] !== q.a[0])).slice(0, 2).forEach(b => { b.classList.add("gone"); b.disabled = true; });
    tools();
    SFX.click();
};
$("tea").onclick = () => { if (G.lock || !G.tea)
    return; G.tea--; G.help++; G.t += 10; G.tmax = Math.max(G.tmax, G.t); P.stats.tea++; save(); if (P.stats.tea >= 10)
    unlock("cha"); tools(); hud(); SFX.click(); };
$("skip").onclick = () => {
    if (G.lock || !G.skip)
        return;
    G.skip--;
    G.help++;
    const q = G.list[G.i], lv = q.lv, avoid = new Set(G.list.map(x => x.id));
    const r = pool(lv).filter(x => !avoid.has(x.id));
    if (!r.length) {
        G.skip++;
        G.help--;
        toast("No hay otra pregunta de este nivel");
        return;
    }
    G.list[G.i] = shuf(r.filter(x => !P.seen[x.id]).length ? r.filter(x => !P.seen[x.id]) : r)[0];
    ask();
};
$("quit").onclick = () => { clearInterval(tick); renderMenu(); show("menu"); };
document.addEventListener("keydown", e => {
    if (!$("play").hidden && !$("qbox").hidden) {
        const n = +e.key;
        if (n >= 1 && n <= 4 && !G.lock) {
            const b = $("opts").children[n - 1];
            if (b && !b.disabled)
                pick4(n - 1);
        }
        if (e.key === "Enter" && G.lock && document.activeElement !== $("next")) {
            e.preventDefault();
            nextQ();
        }
    }
    else if (!$("mem").hidden) {
        const n = +e.key;
        const b = $("memOpts").children[n - 1];
        if (n >= 1 && b && !b.disabled)
            b.click();
    }
});
function endGame() {
    clearInterval(tick);
    P.stats.games++;
    const n = G.i + 1, lost = G.err >= 3, acc = Math.round(G.ok / n * 100);
    let t, x, key;
    if (G.mode === "quiz") {
        key = "q" + G.lv;
        P.best["done" + G.lv] = 1;
        if (lost) {
            t = "Red John llegó primero";
            x = "La sonrisa quedó completa en la pared.";
        }
        else if (G.ok === 10) {
            t = "Eres Patrick Jane";
            x = "Lectura perfecta. Coge el té y túmbate en el sofá.";
            unlock("perfeito");
        }
        else if (G.ok >= 8) {
            t = "Nivel Teresa Lisbon";
            x = "Firme y certera, solo faltó el teatro de Jane.";
        }
        else if (G.ok >= 5) {
            t = "Agente Rigsby";
            x = "Buen trabajo de campo, pero se escaparon algunos detalles.";
        }
        else {
            t = "Entraste en la lista de sospechosos";
            x = "Hora de volver a ver la serie con más atención.";
        }
        if (G.lv === "l" && G.ok >= 7)
            unlock("lendario");
        if (!G.help && G.ok >= 8)
            unlock("purista");
        if (["f", "m", "d", "l"].every(l => P.best["done" + l]))
            unlock("todos");
    }
    else if (G.mode === "camp") {
        key = "camp";
        if (lost) {
            t = "Red John escapó";
            x = `Tachaste ${Math.floor(G.i / 3)} de 7 sospechosos antes de que la sonrisa quedara completa.`;
        }
        else {
            t = P.nosp ? "Red John está acorralado" : "Tyger, tyger";
            x = P.nosp ? "Los siete nombres están resueltos. El caso está cerrado." : "Thomas McAllister, el sheriff de Napa, era el último nombre de la lista. Caso cerrado.";
            unlock("redjohn");
            if (!G.err)
                unlock("intacto");
        }
    }
    else if (G.mode === "surv") {
        key = "surv";
        t = G.ok >= 40 ? "Leyenda del CBI" : G.ok >= 25 ? "Resistencia de Cho" : G.ok >= 12 ? "Aguante de agente" : "La sonrisa ganó pronto";
        x = `Aguantaste ${n} preguntas y llegaste al nivel ${LV[G.list[G.i].lv].n}.`;
        if (G.ok >= 25)
            unlock("surv25");
    }
    else {
        key = "daily";
        const D = P.daily;
        if (D.last !== today()) {
            D.streak = D.last === yesterday() ? (D.streak || 0) + 1 : 1;
            D.last = today();
            D.score = G.pts;
            unlock("diario");
            if (D.streak >= 3)
                unlock("sequencia");
        }
        t = lost ? "El caso del día quedó abierto" : "Caso del día cerrado";
        x = `Racha actual: ${D.streak} dia${D.streak > 1 ? "s" : ""}. Amanhã tem outro caso.`;
    }
    unlock("primeiro");
    const all = Q.filter(q => !(P.nosp && q.sp));
    if (all.filter(q => P.seen[q.id]).length >= all.length * .9)
        unlock("arquivo");
    const rec = G.pts > (P.best[key] || 0);
    if (rec)
        P.best[key] = G.pts;
    save();
    (lost ? SFX.lose : SFX.win)();
    $("eTitle").textContent = t;
    countUp($("eScore"), G.pts, " pts");
    $("eText").textContent = (rec ? "Nuevo récord. " : "") + x;
    stamp($("eStamp"), G.mode === "surv" ? "FIN DE LA LÍNEA" : lost ? "ARCHIVADO" : "CASO CERRADO", !lost || G.ok >= 12);
    if (!lost)
        setTimeout(confetti, 350);
    $("eStats").innerHTML = [[`${G.ok}/${n}`, "aciertos"], [acc + "%", "precisión"], [G.max, "mejor racha"], [G.err, "erros"]].map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("");
    $("eAch").innerHTML = fresh.map(id => `<span class="badge on"><b>${esc(ACH.find(a => a[0] === id)[1])}</b></span>`).join("");
    G.share = `El Mentalista · ${G.mode === "quiz" ? "Interrogatorio " + LV[G.lv].n : G.mode === "camp" ? "Caza de Red John" : G.mode === "surv" ? "Supervivencia" : "Caso del día " + today()}: ${G.ok}/${n} acertos, ${G.pts} pts. ${lost ? "Red John ganó." : "Caso cerrado."}`;
    setSmile("esmile", G.err);
    last = G.mode;
    show("end");
    if (G.mode === "surv" || G.mode === "camp")
        enviarPlacar(G.mode, G.pts);
    $("eJL").innerHTML = !lost && (G.mode === "camp" || G.ok >= 7) ? falaJL() : "";
    if (G.pts > 0)
        setTimeout(() => gain(G.pts / 25, Math.round(G.pts / 150), $("eScore")), 700);
}
