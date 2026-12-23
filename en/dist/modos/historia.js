"use strict";
/* ===== Modo história =====
   Capítulos curtos em formato de romance visual: falas com efeito de máquina
   de escrever, escolhas que mudam a confiança de Lisbon e as pistas anotadas,
   e finais diferentes conforme o que o jogador fez. Um dos capítulos é contado
   do ponto de vista de Teresa Lisbon.
   Os personagens aparecem pelos emblemas, sem retratos. */
const CAPITULOS = [
    {
        id: "safra", n: 1, titulo: "Bitter vintage", ponto: "Jane and Lisbon",
        resumo: "A winery owner turns up dead among the barrels in Napa.",
        pistas: { movido: "The body was moved", venda: "The winery was going to be sold", barril: "Barrel 12 was opened at night" },
        nos: {
            inicio: { l: "vinha", f: [["Narrator", "Napa, six a.m. Paul Castellan, owner of the Castellan winery, was found dead among the barrels."], ["Lisbon", "Jane, no tricks today. The sheriff here already woke up in a bad mood."], ["Jane", "Tricks? I came for the grapes. I hear breakfast here is liquid."]], ir: "adega" },
            adega: { l: "adega", f: [["Narrator", "The cellar smells of oak and spilled wine."], ["Lisbon", "Where do you want to start?"]], e: [{ t: "Examine the body with Cho", ir: "corpo" }, { t: "Talk to the widow, Elena", ir: "viuva" }, { t: "Taste the wine from the barrels", ir: "vinho", c: -1, p: "barril" }] },
            corpo: { l: "adega", f: [["Cho", "A blow to the back of the head. No sign of a struggle here."], ["Jane", "Because it didn't happen here. Look at his shoes: red mud. This cellar's floor is gray."], ["Lisbon", "So he was brought here afterward."]], e: [{ t: "Note it and move on", ir: "escritorio", p: "movido" }] },
            viuva: { l: "casa", f: [["Elena", "Paul was a good man. Who would do something like this?"], ["Jane (thinking)", "She cries with her face, but her shoulders are relaxed."]], e: [{ t: "Lisbon presses Elena", ir: "viuvaDura" }, { t: "Let Jane do a cold reading", ir: "viuvaLeitura", c: 1, p: "venda" }] },
            viuvaDura: { l: "casa", f: [["Lisbon", "Where were you last night, ma'am, between ten and midnight?"], ["Elena", "From here on, I only talk to my lawyer."]], ir: "escritorio" },
            viuvaLeitura: { l: "casa", f: [["Jane", "You knew he was going to sell the winery, didn't you? And that the buyer would bring his own people."], ["Elena", "He told us last night at dinner. Tom, our winemaker, stormed out slamming the door."]], ir: "escritorio" },
            vinho: { l: "adega", f: [["Lisbon", "Seriously, Jane? At a crime scene?"], ["Jane", "Barrel 12 was opened last night. The seal is still damp, and someone tried to wipe the tap."], ["Lisbon", "...Anota isso, Cho."]], ir: "escritorio" },
            escritorio: { l: "escritorio", f: [["Rigsby", "Boss, the winemaker, Tom Ruiz, says he spent the night at home."], ["Van Pelt", "But his phone pinged the winery's cell tower at 11:10 p.m."], ["Lisbon", "That's enough to bring him in."], ["Jane", "Enough for him to call a lawyer."]], e: [{ t: "Arrest Tom now", ir: "pressa" }, { t: "Let Jane set a trap", ir: "cilada", c: 1 }] },
            pressa: { l: "escritorio", f: [["Narrator", "Tom is taken away in cuffs. In the interrogation room, he just keeps saying he was at home."]], se: { pistas: 3, sim: "fimMedio", nao: "fimRuim" } },
            cilada: { l: "adega", f: [["Jane", "Tomorrow morning forensics will open barrel 12. They say there's something strange inside."], ["Lisbon", "If this goes wrong, you're the one explaining it to the sheriff."]], e: [{ t: "Wait hidden in the cellar", ir: "espera" }, { t: "Leave Cho on watch and go to sleep", ir: "cho", c: -1 }] },
            espera: { l: "noite", f: [["Narrator", "Two a.m. Footsteps. A flashlight beam."], ["Narrator", "Tom Ruiz opens barrel 12's tap and starts draining it into the gutter."], ["Jane", "Nobody drains a barrel at two in the morning out of love for wine."], ["Lisbon", "Tom Ruiz, hands where I can see them."]], se: { pistas: 2, conf: 1, sim: "fimBom", nao: "fimMedio" } },
            cho: { l: "escritorio", f: [["Cho", "He showed up at two. I arrested him. You missed the good part."], ["Lisbon", "Next time I'll stay."]], se: { pistas: 2, sim: "fimMedio", nao: "fimRuim" } },
            fimBom: { l: "vinha", fim: { tipo: "bom", t: "Case closed", x: "Tom confessed. Inside barrel 12 was the bottle used in the crime. Paul was going to sell the winery, and Tom would lose everything he'd built there." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", t: "Half a confession", x: "Tom was arrested, but without all the pieces the DA only got a lesser charge. Lisbon said nothing in the car. Neither did Jane." } },
            fimRuim: { l: "escritorio", fim: { tipo: "ruim", t: "The lawyer won", x: "With no evidence, Tom walked out the front door before lunch. Jane offered Lisbon some tea. She said no." } },
        },
    },
    {
        id: "medium", n: 2, titulo: "The Sacramento psychic", ponto: "Jane and Lisbon",
        resumo: "A famous psychic knows where a businessman's body is. Jane doesn't believe in visions.",
        pistas: { truque: "Odile uses cold reading", dinheiro: "Odile received 20,000 dollars", panico: "Gary panicked" },
        nos: {
            inicio: { l: "escritorio", f: [["Narrator", "CBI, Monday. The psychic Madame Odile says she saw in a dream where a missing businessman's body was."], ["Lisbon", "And she was right. The body was exactly where she said."], ["Jane", "So we have a suspect, not a seer."]], ir: "salao" },
            salao: { l: "salao", f: [["Odile", "I sense an old pain in you, Mr. Jane. A loss."], ["Jane", "That works on almost anyone over thirty. Try again."], ["Odile", "I see the letter J."]], e: [{ t: "Turn the cold reading back on her", ir: "leitura", p: "truque", c: 1 }, { t: "Pretend to believe", ir: "finge" }] },
            leitura: { l: "salao", f: [["Jane", "You looked at my watch, my ring and my shoes before you spoke. I'll do the same: you sleep badly, you're afraid of someone, and you came into money recently."], ["Narrator", "Odile goes pale and knocks over her cup."]], ir: "cbi" },
            finge: { l: "salao", f: [["Lisbon (quietly)", "You're enjoying this."], ["Jane", "I am. So is she, which is useful. Vain people talk too much."]], ir: "cbi" },
            cbi: { l: "escritorio", f: [["Van Pelt", "Odile's account received twenty thousand dollars from a shell company."], ["Rigsby", "And the company belongs to the victim's partner, Gary Lund."]], e: [{ t: "Confront Odile with the bank statement", ir: "confronto", p: "dinheiro" }, { t: "Jane holds a séance for Gary", ir: "sessao", p: "dinheiro", c: 1 }] },
            confronto: { l: "salao", f: [["Odile", "Donations happen. The spirits are grateful."], ["Lisbon", "That won't hold up in court."]], se: { pistas: 3, sim: "fimMedio", nao: "fimRuim" } },
            sessao: { l: "velas", f: [["Narrator", "Candles lit, hands joined. Gary Lund is in a cold sweat."], ["Jane", "Gary... your partner's spirit wants to know why you paid the psychic."]], e: [{ t: "Knock on the table at the right moment", ir: "panico", p: "panico" }, { t: "Let the silence do the work", ir: "silencio" }] },
            panico: { l: "velas", f: [["Gary", "I only paid her to say where the body was! I didn't..."], ["Lisbon", "And how did you know where the body was, Gary?"]], se: { pistas: 3, conf: 1, sim: "fimBom", nao: "fimMedio" } },
            silencio: { l: "velas", f: [["Narrator", "Thirty seconds of silence. Gary holds steady."], ["Jane", "Patience. The spirits are slow."]], ir: "fimMedio" },
            fimBom: { l: "escritorio", fim: { tipo: "bom", t: "The dead don't talk, but Gary did", x: "Gary confessed. He paid Odile to \"find\" the body and steer suspicion away from himself. Odile was charged as an accomplice." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", t: "Half the truth", x: "Odile lost her clients, but Gary still hasn't been charged. Jane wrote his name in a notebook. Lisbon saw." } },
            fimRuim: { l: "salao", fim: { tipo: "ruim", t: "The psychic walks out smiling", x: "With no evidence, Odile gave an interview thanking the spirits. Jane turned off the TV before it ended." } },
        },
    },
    {
        id: "lisbon", n: 3, titulo: "Through Lisbon's eyes", ponto: "Teresa Lisbon",
        resumo: "Jane has been missing for six hours. This time, you decide, as Lisbon.",
        pistas: { bilhete: "Jane's note", placa: "Partial license plate" },
        nos: {
            inicio: { l: "chuva", f: [["Narrator", "You're Teresa Lisbon. It's eleven at night and Jane hasn't answered his phone in six hours."], ["Cho", "His car is parked in front of a motel on Highway 80."]], e: [{ t: "Go alone", ir: "sozinha", c: 1 }, { t: "Take Cho and Rigsby", ir: "equipe" }] },
            sozinha: { l: "motel", f: [["Narrator", "Room 12. The door is ajar. On the table, a cup of tea, still warm."], ["Lisbon (thinking)", "He was here not long ago."]], e: [{ t: "Search the room", ir: "bilhete", p: "bilhete" }, { t: "Radio for backup", ir: "ponte" }] },
            bilhete: { l: "motel", f: [["Narrator", "Under the saucer, a folded napkin: \"Trust me. Red River, 6 a.m.\""], ["Lisbon (thinking)", "Typical. He asks for trust once he's already gone."]], ir: "ponte" },
            equipe: { l: "motel", f: [["Rigsby", "Boss, the desk clerk saw Jane leave with a man in a suit."], ["Cho", "Partial plate: 7C. Van Pelt is running it."]], e: [{ t: "Follow the plate lead", ir: "ponte", p: "placa" }] },
            ponte: { l: "madrugada", f: [["Van Pelt", "Found the car. It's heading for the Red River bridge."], ["Lisbon (thinking)", "If I go in loud, I lose the witness. If I wait too long, I might lose Jane."]], e: [{ t: "Go in with the siren on", ir: "sirene", c: -1 }, { t: "Arrive quietly and watch", ir: "observa" }] },
            sirene: { l: "madrugada", f: [["Narrator", "The man in the suit flees along the riverbank. Jane appears alone, wet and annoyed."], ["Jane", "I was three sentences away from a confession, Lisbon."]], ir: "fimMedio" },
            observa: { l: "madrugada", f: [["Narrator", "From the top of the bridge, you see Jane talking to the man. The man talks. Jane listens."]], e: [{ t: "Wait for Jane's signal", ir: "sinal" }, { t: "Go down now", ir: "fimMedio" }] },
            sinal: { l: "madrugada", f: [["Narrator", "Jane scratches his ear. It's the signal you two agreed on years ago, the one you thought he'd forgotten."], ["Lisbon", "Now."]], se: { conf: 1, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", t: "Partners", x: "The man was a former Visualize member, ready to give up the cult, and he'd demanded Jane come alone. In the car, Jane asked how you knew to wait. You didn't answer. He smiled anyway." } },
            fimMedio: { l: "amanhecer", fim: { tipo: "medio", t: "Almost", x: "The witness ran, but left a name. Jane was quiet the whole drive back, until he said: \"Thank you for coming.\"" } },
        },
    },
];
const FALANTE = { "Jane": "tea", "Lisbon": "cross", "Cho": "book", "Rigsby": "flame", "Van Pelt": "laptop", "Narrator": "clip", "Patrick": "eye", "Teresa": "cross", "Tommy": "people", "Annie": "smile", "Alex": "star", "Hightower": "shield", "Minelli": "building", "Letter": "clip", "You": "eye" };
let HS = null;
const todosCapitulos = () => [...CAPITULOS, ...(typeof ARCO !== "undefined" ? ARCO : []), ...(typeof EXTRAS !== "undefined" ? EXTRAS : [])];
function abrirCapitulo(id) {
    const cap = todosCapitulos().find(c => c.id === id);
    if (!liberado(cap.libera)) {
        toast(`This chapter arrives on <b>${dataBonita(cap.libera)}</b>`);
        return;
    }
    const falta = cap.requer?.();
    if (falta) {
        toast(`File locked: ${esc(falta)}`);
        return;
    }
    if (typeof statCap === "function" && !emPrevia(cap.libera))
        statCap(cap.id);
    const anterior = cap.arco ? (P.arco || {})[cap.id] || 0 : 0;
    HS = { cap, no: "inicio", conf: 0, vinc: vinculoTotal() - anterior, ganho: 0, pistas: [], fila: [], digitando: false, timer: 0, texto: "" };
    fresh = [];
    show("hist");
    $("hsCap").textContent = cap.arco ? `Jane & Lisbon · ${cap.n}. ${cap.titulo}` : cap.extra ? `Unaired file · ${cap.titulo}` : `Chapter ${cap.n} · ${cap.titulo}`;
    $("hsConfL").textContent = cap.arco ? "Bond" : cap.medidor || "Lisbon's trust";
    irPara("inicio");
    if (cap.arco)
        anteriormente(cap);
}
function irPara(id) {
    if (!HS)
        return;
    HS.no = id;
    const no = HS.cap.nos[id];
    $("hsCena").className = "hcena l-" + no.l + (PINTURA() ? " pintura" : "");
    arteHistoria(no.l);
    if (typeof trilhaLugar === "function")
        trilhaLugar(no.l);
    $("hsEsc").innerHTML = "";
    $("hsFim").hidden = true;
    $("hsCaixa").hidden = false;
    const av = $("hsAv");
    av.hidden = !HS.cap.avatar;
    if (HS.cap.avatar) {
        const nova = HS.avLugar !== no.l;
        HS.avLugar = no.l;
        av.innerHTML = avatarCorpo(avatarCodigo(), no.ex);
        if (nova) {
            av.classList.remove("entra");
            void av.offsetWidth;
            av.classList.add("entra");
        }
    }
    if (no.fim)
        return fimCapitulo(no);
    HS.fila = [...(no.f || [])];
    proxFala();
    hudHist();
}
function hudHist() {
    if (!HS)
        return;
    $("hsPis").textContent = String(HS.pistas.length);
    if (HS.cap.arco) {
        $("hsConf").textContent = String(HS.vinc);
        $("hsConfBar").style.width = Math.max(0, Math.min(100, HS.vinc / VINCULO_MAX * 100)) + "%";
    }
    else {
        $("hsConf").textContent = (HS.conf > 0 ? "+" : "") + HS.conf;
        $("hsConfBar").style.width = Math.max(0, Math.min(100, 50 + HS.conf * 20)) + "%";
    }
}
function proxFala() {
    if (!HS)
        return;
    const no = HS.cap.nos[HS.no];
    if (HS.digitando) {
        clearInterval(HS.timer);
        HS.digitando = false;
        $("hsTexto").textContent = HS.texto;
        $("hsTexto").classList.remove("cursor");
        return;
    }
    const fala = HS.fila.shift();
    if (!fala)
        return depoisDasFalas(no);
    const [quem, texto] = fala, base = quem.split(" (")[0];
    /* a trilha e a cena reagem ao que está sendo dito (tiro, bilhete, toque, pensamento...) */
    if (typeof trilhaFala === "function") {
        const fx = trilhaFala(quem, texto);
        cenaFx(fx);
        pinturaFala(quem, texto, fx);
    }
    $("hsNome").textContent = quem;
    $("hsEmb").innerHTML = base === "You" ? avatarSVG(avatarCodigo()) : ico(FALANTE[base] || "people");
    if (HS.cap.avatar)
        $("hsAv").classList.toggle("falando", base === "You");
    $("hsCaixa").dataset.quem = base === "Narrator" ? "narr" : "fala";
    const caixa = $("hsCaixa");
    caixa.classList.remove("hentra");
    void caixa.offsetWidth;
    caixa.classList.add("hentra");
    HS.texto = texto;
    if (RM) {
        $("hsTexto").textContent = texto;
        return;
    }
    let i = 0;
    HS.digitando = true;
    $("hsTexto").textContent = "";
    $("hsTexto").classList.add("cursor");
    HS.timer = setInterval(() => {
        i += 2;
        $("hsTexto").textContent = texto.slice(0, i);
        if (i % 6 === 0)
            tone(1000 + Math.random() * 300, .015, "square", .01);
        if (i >= texto.length) {
            clearInterval(HS.timer);
            HS.digitando = false;
            $("hsTexto").classList.remove("cursor");
        }
    }, 22);
    $("hsMais").textContent = HS.fila.length || no.ir || no.se ? "Continue ▸" : no.e ? "Decide ▸" : "Continue ▸";
}
function depoisDasFalas(no) {
    if (!HS)
        return;
    if (no.e) {
        $("hsMais").hidden = true;
        $("hsEsc").innerHTML = no.e.map((e, i) => `<button class="hesc" data-i="${i}" style="animation-delay:${i * 90}ms">${esc(e.t)}</button>`).join("");
        $("hsEsc").querySelector("button")?.focus();
        return;
    }
    if (no.se) {
        const s = no.se, ok = (s.pistas === undefined || HS.pistas.length >= s.pistas) && (s.conf === undefined || HS.conf >= s.conf) && (s.vinc === undefined || HS.vinc >= s.vinc);
        return irPara(ok ? s.sim : s.nao);
    }
    if (no.ir)
        irPara(no.ir);
}
function escolher(i) {
    if (!HS)
        return;
    const e = HS.cap.nos[HS.no].e[i];
    if (e.v) {
        HS.vinc += e.v;
        HS.ganho += e.v;
        if (e.v > 0)
            track("vinculo", e.v);
        const fv = $("hsVinc");
        fv.textContent = e.v > 0 ? "♥" : "·";
        fv.className = "hvinc " + (e.v > 0 ? "sobe" : "desce");
        void fv.offsetWidth;
        fv.classList.add("go");
        tone(e.v > 0 ? 880 : 300, .3, "sine", .05);
    }
    if (e.c) {
        HS.conf += e.c;
        const m = HS.cap.medidor;
        toast(m ? `${esc(m)} ${e.c > 0 ? "▲" : "▼"}` : e.c > 0 ? "Lisbon trusts you more." : "Lisbon didn't like that.");
        (e.c > 0 ? SFX.ok : SFX.bad)();
    }
    if (e.p && !HS.pistas.includes(e.p)) {
        HS.pistas.push(e.p);
        setTimeout(() => toast(`Clue noted: <b>${esc(HS.cap.pistas[e.p])}</b>`), e.c ? 900 : 0);
        SFX.click();
    }
    $("hsMais").hidden = false;
    if (HS.cap.avatar) {
        const av = $("hsAv");
        av.classList.remove("pula");
        void av.offsetWidth;
        av.classList.add("pula");
    }
    irPara(e.ir);
}
function fimCapitulo(no) {
    if (!HS)
        return;
    const f = no.fim, cap = HS.cap;
    $("hsCaixa").hidden = true;
    $("hsEsc").innerHTML = "";
    $("hsFim").hidden = false;
    if (typeof trilhaFim === "function")
        trilhaFim(f.tipo, f.selo === "TO BE CONTINUED");
    if (emPrevia(cap.libera)) {
        /* prévia: mostra o final e não grava nada (nem vínculo, nem conquista, nem XP) */
        $("hsFimT").textContent = f.t;
        $("hsFimX").textContent = f.x;
        $("hsFimInfo").textContent = `Preview: nothing from this chapter was saved. Bond you would have: ${HS.vinc} (${HS.ganho >= 0 ? "+" : ""}${HS.ganho} this chapter).`;
        stamp($("hsStamp"), f.selo || "PREVIEW", f.tipo === "bom");
        $("hsProx").hidden = true;
        return;
    }
    P.historia = P.historia || {};
    const reg = P.historia[cap.id] = P.historia[cap.id] || { fins: {} };
    reg.fins[HS.no] = 1;
    reg.ult = HS.no;
    P.stats.games++;
    if (cap.arco) {
        P.arco = P.arco || {};
        P.arco[cap.id] = HS.ganho;
        unlock("arco1");
        if (ARCO.filter(c => c.nos.inicio).every(c => P.arco[c.id] !== undefined))
            unlock("arcoall");
        if (vinculoTotal() >= VINC_INEVITAVEL)
            unlock("vinc12");
    }
    if (cap.extra) {
        unlock("lado1");
        if (EXTRAS.every(c => P.historia[c.id]))
            unlock("lados");
    }
    save();
    const finsTotal = Object.values(cap.nos).filter(n => n.fim).length, vistos = Object.keys(reg.fins).length;
    $("hsFimT").textContent = f.t;
    $("hsFimX").textContent = f.x;
    $("hsFimInfo").textContent = cap.arco ? `Bond: ${HS.vinc} (${HS.ganho >= 0 ? "+" : ""}${HS.ganho} this chapter) · ${nivelVinculo(HS.vinc)} · Endings seen: ${vistos}/${finsTotal}` : `${cap.medidor || "Lisbon's trust"}: ${HS.conf > 0 ? "+" : ""}${HS.conf}${Object.keys(cap.pistas).length ? ` · Clues: ${HS.pistas.length}/${Object.keys(cap.pistas).length}` : ""} · Endings seen: ${vistos}/${finsTotal}`;
    stamp($("hsStamp"), f.selo || (f.tipo === "bom" ? "GOOD ENDING" : f.tipo === "medio" ? "UNCERTAIN ENDING" : "BAD ENDING"), f.tipo === "bom");
    unlock("primeiro");
    unlock("hist1");
    track("historia", 1);
    if (CAPITULOS.every(c => P.historia[c.id]))
        unlock("histall");
    if (vistos === finsTotal)
        unlock("histfins");
    if (f.tipo === "bom") {
        SFX.win();
        confetti();
    }
    else
        SFX.lose();
    setTimeout(() => gain(f.tipo === "bom" ? 120 : 70, f.tipo === "bom" ? 30 : 15, $("hsFim")), 500);
    const prox = (cap.arco ? ARCO : cap.extra ? [] : CAPITULOS).find(c => c.n === cap.n + 1 && c.nos.inicio && !(c.libera && c.libera > agora()));
    $("hsProx").hidden = !prox;
    if (prox)
        $("hsProx").dataset.c = prox.id;
    if (cap.arco) {
        const seguinte = ARCO.find(c => c.n === cap.n + 1);
        if (seguinte && !prox)
            $("hsFimInfo").textContent += ` · Next chapter: ${dataBonita(seguinte.libera)}`;
    }
}
function renderHistMenu() {
    $("histLista").innerHTML = CAPITULOS.map(c => {
        const reg = (P.historia || {})[c.id], fins = Object.values(c.nos).filter(n => n.fim).length, v = reg ? Object.keys(reg.fins).length : 0;
        return `<button class="file cap" data-cap="${c.id}"><b>${c.n}. ${esc(c.titulo)}<small>${esc(c.resumo)} Point of view: ${esc(c.ponto)}.</small></b><span class="${v ? "ok" : ""}">${v ? `${v}/${fins} finais` : "New"}</span></button>`;
    }).join("");
}
$("hsMais").onclick = () => proxFala();
$("hsCaixa").addEventListener("click", (e) => { if (e.target.id !== "hsMais")
    proxFala(); });
$("hsEsc").onclick = (e) => { const b = e.target.closest(".hesc"); if (b)
    escolher(+b.dataset.i); };
$("hsDenovo").onclick = () => { if (HS)
    abrirCapitulo(HS.cap.id); };
$("hsProx").onclick = () => abrirCapitulo($("hsProx").dataset.c);
$("hsSair").onclick = $("hsMenu").onclick = () => { if (HS)
    clearInterval(HS.timer); if (typeof trilhaParar === "function")
    trilhaParar(); renderMenu(); show("menu"); };
$("hsMus").onclick = () => setMusica(P.musica === false);
$("histLista").onclick = (e) => { const b = e.target.closest(".file"); if (b)
    abrirCapitulo(b.dataset.cap); };
document.addEventListener("keydown", e => {
    if ($("hist").hidden || !HS)
        return;
    if ((e.key === "Enter" || e.key === " ") && !$("hsCaixa").hidden && !$("hsMais").hidden && document.activeElement?.tagName !== "BUTTON") {
        e.preventDefault();
        proxFala();
    }
    const n = +e.key;
    if (n >= 1 && n <= 4) {
        const b = $("hsEsc").children[n - 1];
        if (b)
            b.click();
    }
});
ACH.push(["hist1", "First chapter", "Finish a story mode chapter"], ["histall", "Full season", "Finish every chapter"], ["histfins", "Every path", "See every ending of a chapter"]);
$("hsAv").addEventListener("animationend", (e) => { if (e.target === $("hsAv"))
    $("hsAv").classList.remove("entra", "pula"); });
