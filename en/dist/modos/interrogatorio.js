"use strict";
/* ===== Sala de interrogatório (L.A. Noire + Ace Attorney + Disco Elysium) ===== */
const CASES = [
    { id: "vinho", t: "Case 1 · Red vintage",
        intro: "Gordon Hale, owner of a Napa winery, was found dead in his own cellar. Lisbon wants to know who was there. Jane just wants to pay attention.",
        ev: [["laudo", "Coroner's report", "Death between 10 and 11 p.m., from a blow with a bottle."], ["cam", "Gate camera", "Marco's car leaves at 9:40 p.m. and comes back at 10:30."], ["recibo", "Bella Vista receipt", "Claire pays for dinner at 10:15 p.m., 40 minutes from the winery."], ["botas", "Marco's boots", "Red mud, same as the cellar floor."], ["contrato", "Sale contract", "Gordon sold the winery yesterday. The buyer is bringing his own winemaker."]],
        people: [
            { n: "Claire Hale", r: "The victim's widow", st: [
                    { s: "I was having dinner with a friend at Bella Vista.", k: "v", tell: "She remembers the dish, the wine and the waiter's name. Too much detail to be made up.", x: "The receipt confirms dinner at 10:15 p.m., far from the winery." },
                    { s: "Gordon and I were doing great.", k: "d", tell: "She twists her ring and takes a while to answer.", x: "Something in the marriage was unresolved, but nothing proves a lie." },
                    { s: "I got home after midnight and the police were already there.", k: "v", tell: "Tired voice, steady gaze. She's just exhausted.", x: "It matches the dinner time and the distance." }
                ] },
            { n: "Marco Ruiz", r: "The winery's winemaker", st: [
                    { s: "I've worked for Gordon for ten years. He was like a father to me.", k: "v", tell: "His shoulders relax when he talks about his boss. The grief seems real.", x: "The affection was real, which makes the rest sadder." },
                    { s: "I left at nine-forty and went straight home.", k: "m", e: "cam", tell: "He answers too fast, like he rehearsed the time.", x: "The camera shows he came back at 10:30 p.m., within the time of death." },
                    { s: "I never go down to the cellar at night.", k: "m", e: "botas", tell: "He tucks his feet under the chair.", x: "The red mud on the boots comes from the cellar floor." },
                    { s: "If you want someone to blame, look at Claire. She hated her husband.", k: "d", tell: "He points at Claire before anyone asks. He wants to change the subject.", x: "It's an accusation with no proof, made to divert attention." }
                ] }
        ],
        acc: [["Who", ["Marco Ruiz", "Claire Hale", "A wine thief"]], ["How", ["With a bottle", "With poison in the wine", "Pushed down the stairs"]], ["Why", ["He was going to lose his job in the sale", "Jealousy over the wife", "Gambling debt"]]],
        out: "Marco came back to beg for his job. Gordon said the new owner would bring another winemaker, and the argument ended with a bottle." },
    { id: "medium", t: "Case 2 · The final show",
        intro: "Lionel Price, Sacramento's most famous psychic, died in his dressing room half an hour before the show. Jane knows this kind of trick well.",
        ev: [["copo", "Glass in the dressing room", "It had poison in it, and the rim is stained with red lipstick."], ["msg", "The victim's phone", "At 7:50 p.m., from Dana: \"We need to talk about the will. Now.\""], ["ingresso", "Victor's ticket", "Entry logged at 8:30 p.m. The death was around 8 p.m."], ["ponto", "Earpiece", "A tiny earpiece in Lionel's ear, connected to the sound desk."], ["foto", "Rehearsal photo", "Dana backstage, wearing red lipstick."]],
        people: [
            { n: "Victor Kane", r: "A skeptic who debunked psychics", st: [
                    { s: "That man was a fraud, and I was going to prove it tonight.", k: "v", tell: "A skeptic's anger, not a killer's. He hides nothing.", x: "He wanted to expose Lionel, not kill him." },
                    { s: "I didn't get to the theater until eight-thirty.", k: "v", tell: "He shows his ticket before anyone asks.", x: "The entry log confirms it: 8:30 p.m." }
                ] },
            { n: "Pete Lowe", r: "Sound technician", st: [
                    { s: "Lionel had a real gift. I saw it with my own eyes.", k: "m", e: "ponto", tell: "He touches his own ear without noticing, right where an earpiece would go.", x: "Pete was the one feeding information through the earpiece." },
                    { s: "I didn't see anyone go into the dressing room.", k: "d", tell: "He looks at Dana before answering.", x: "He's protecting someone, but it can't be proven yet." }
                ] },
            { n: "Dana Price", r: "The victim's sister and assistant", st: [
                    { s: "I hadn't spoken to my brother since the morning.", k: "m", e: "msg", tell: "She clutches her phone to her chest.", x: "She sent an urgent message at 7:50 p.m." },
                    { s: "I don't even wear lipstick.", k: "m", e: "foto", tell: "She wipes her hand across her mouth, as if cleaning something off.", x: "The rehearsal photo shows Dana wearing red lipstick." },
                    { s: "The will already left everything to me anyway.", k: "d", tell: "If the money was already hers, why the urgent message?", x: "Suspicious, but the police don't have the will yet." }
                ] }
        ],
        acc: [["Who", ["Dana Price", "Pete Lowe", "Victor Kane"]], ["How", ["Poison in the glass", "Strangled", "Shot during the show"]], ["Why", ["Her brother's inheritance", "Revenge for being exposed", "Unpaid wages"]]],
        out: "Lionel was going to change his will and leave everything to a charity. Dana found out, took a glass to the dressing room and forgot about the lipstick." },
    { id: "joia", t: "Case 3 · Blind spot",
        intro: "The Lumen jewelry store was robbed overnight and the guard, Hank Moss, was found dead. The display case is in pieces. For Jane, it's too pretty a scene.",
        ev: [["alarme", "Alarm log", "Turned off at 1:55 a.m. with the manager's code."], ["memo", "Memo", "The code was changed the day before. Only the manager and the owner know the new one."], ["vidro", "Display case forensics", "The glass was broken from the inside out."], ["extrato", "Bank statement", "Nina owes a casino 80,000 dollars."], ["bar", "Tab from Sal's bar", "Theo paid his tab at 1:40 a.m. and called a cab."]],
        people: [
            { n: "Theo Vance", r: "Fired former employee", st: [
                    { s: "I was fired unfairly, but I'm no thief.", k: "v", tell: "Resentful, but his anger is about the firing, not the guard.", x: "The hurt is real, and he didn't have the code." },
                    { s: "I was at Sal's bar at the time. Everybody saw me.", k: "v", tell: "He names the waiter and the score of the game on TV.", x: "The tab shows he was there until 1:40 a.m." }
                ] },
            { n: "Nina Cole", r: "Jewelry store manager", st: [
                    { s: "Someone must have figured out the alarm code.", k: "m", e: "memo", tell: "She talks about the code like it's an unimportant detail.", x: "The code had changed the day before, and only she and the owner knew it." },
                    { s: "The thieves broke the display case to get in.", k: "m", e: "vidro", tell: "She describes the scene like someone who memorized a script.", x: "The glass broke from the inside out. Someone was already inside." },
                    { s: "My finances are just fine.", k: "m", e: "extrato", tell: "She laughs too loudly and changes the subject.", x: "She owes a casino 80,000." },
                    { s: "I adored Hank. He was family.", k: "d", tell: "The sadness shows, but only when someone's watching.", x: "Could be true or an act. Without proof, the doubt remains." }
                ] }
        ],
        acc: [["Who", ["Nina Cole", "Theo Vance", "An unknown robber"]], ["How", ["Used her own code and faked the break-in", "Came in through the roof", "Forced the back door"]], ["Why", ["Gambling debt", "Revenge for the firing", "Jealousy"]]],
        out: "Nina turned off the alarm with her own code and broke the case from the inside to make it look like a robbery. Hank showed up at the wrong moment." }
];
const LBL = { v: "Truth", d: "Doubt", m: "Lie" };
let IV;
function openCase(id) {
    const c = typeof id === "object" ? id : CASES.find(x => x.id === id), q = [];
    c.people.forEach((p, pi) => p.st.forEach((s, si) => q.push([pi, si])));
    IV = { c, q, i: -1, err: 0, obs: 3, lie: false, tries: 2, sel: [null, null, null], accOpts: c.acc.map(a => shuf(a[1])), phase: "intro" };
    fresh = [];
    show("inv");
    ivDraw();
}
function ivEvs() {
    $("evs").className = "evs" + (IV.lie ? " pick" : "");
    $("evs").innerHTML = `<h3>Evidence</h3>${IV.c.ev.map(e => `<button class="ev" data-e="${e[0]}" ${IV.lie ? "" : "tabindex=-1"}><b>${esc(e[1])}</b><span>${esc(e[2])}</span></button>`).join("")}`;
}
function ivDraw() {
    const c = IV.c;
    $("ivT").textContent = c.t;
    $("ivObs").textContent = IV.obs;
    ivEvs();
    const sm = `<svg class="smile" id="ismile" viewBox="0 0 200 200" aria-label="Mistakes">${[["7", "M100 22c44 0 77 32 77 76s-35 79-79 79S22 143 22 99 56 22 100 22z"], ["9", "M73 70v22M128 68v22"], ["7", "M58 118c12 26 70 30 86-2"]].map((g, i) => `<g class="g ${i < IV.err ? "on" : ""}"><path stroke-width="${g[0]}" d="${g[1]}"/></g>`).join("")}</svg>`;
    if (IV.phase === "intro") {
        $("ivStep").textContent = "Briefing";
        $("ivMain").innerHTML = `<div class="who">${sm}<div><b>Briefing</b><span>${c.people.map(p => esc(p.n)).join(", ")}</span></div></div><div class="quote" style="font-weight:400">${esc(c.intro)}</div><p class="ifb">Three mistakes and the case is shelved. The evidence is on the side.</p><button class="next" id="ivGo" style="margin:0">Call the first statement</button>`;
        return;
    }
    if (IV.phase === "q") {
        const [pi, si] = IV.q[IV.i], p = c.people[pi], s = p.st[si];
        $("ivStep").textContent = `Statement ${IV.i + 1}/${IV.q.length}`;
        $("ivMain").innerHTML = `<div class="who">${sm}<div><b>${esc(p.n)}</b><span>${esc(p.r)}</span></div></div><div class="quote">${esc(s.s)}</div><div class="voice" id="voice">${IV.read ? IV.read : ""}</div><div class="tdl"><button class="t" data-k="v">Truth</button><button class="d" data-k="d">Doubt</button><button class="l ${IV.lie ? "on" : ""}" data-k="m">Mentira</button></div><div class="tools" style="margin-top:10px"><button class="tool" id="ivObsB" ${IV.obs && !IV.read ? "" : "disabled"}>Cold reading · 2 dice, needs 7+</button></div><p class="ifb" id="ifb">${IV.lie ? "Pick the evidence that disproves the statement." : ""}</p>`;
        return;
    }
    if (IV.phase === "acc") {
        $("ivStep").textContent = "Accusation";
        $("ivMain").innerHTML = `<div class="who">${sm}<div><b>Time to name names</b><span>You have ${IV.tries} tentativa${IV.tries > 1 ? "s" : ""}. O mural só diz quantas estão certas.</span></div></div><div class="acc">${c.acc.map((a, g) => `<div><h4>${a[0]}</h4><div class="bank" data-g="${g}">${IV.accOpts[g].map(o => `<button class="word ${IV.sel[g] === o ? "sel" : ""}" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div></div>`).join("")}</div><div class="tools"><button class="next" id="ivAcc" style="margin:0" ${IV.sel.every(Boolean) ? "" : "disabled"}>Acusar</button></div><p class="ifb" id="ifb">${IV.accMsg || ""}</p>`;
        return;
    }
    const s = IV.stars;
    $("ivMain").innerHTML = `<div class="who">${sm}<div><b>${s ? "Case closed" : "Case shelved"}</b><span class="stars">${s ? "★".repeat(s) + "☆".repeat(3 - s) : ""}</span></div></div><div class="quote" style="font-weight:400">${esc(s ? c.out : "The culprit got away this time. What really happened: " + c.out)}</div><div class="row" style="justify-content:flex-start"><button class="again" id="ivNext">${c.rand ? "Another random case" : CASES.find(x => !P.inv[x.id]) ? "Next case" : "Play again"}</button><button class="home" id="ivBack">Menu</button></div>`;
}
function ivAnswer(k, ev) {
    const [pi, si] = IV.q[IV.i], s = IV.c.people[pi].st[si], ok = k === s.k && (k !== "m" || ev === s.e);
    IV.lie = false;
    ivEvs();
    document.querySelectorAll(".tdl button").forEach(b => { b.disabled = true; b.classList.remove("on"); });
    $("ivObsB").disabled = true;
    if (ok) {
        SFX.ok();
        $("ifb").innerHTML = `<b>Certo, ${LBL[s.k].toLowerCase()}.</b> ${esc(s.x)}`;
    }
    else {
        IV.err++;
        SFX.bad();
        const f = $("flash");
        f.classList.remove("go");
        void f.offsetWidth;
        f.classList.add("go");
        setSmile("ismile", IV.err, true);
        const why = k === "m" && s.k === "m" ? "The lie is there, but this evidence doesn't disprove it." : `It was ${LBL[s.k].toLowerCase()}.`;
        $("ifb").innerHTML = `<b>No.</b> ${why} ${esc(s.x)}`;
    }
    const end = IV.err >= 3;
    $("ifb").insertAdjacentHTML("afterend", `<button class="next" id="ivNxt" style="margin:8px 0 0">${end ? "See how it ended" : IV.i === IV.q.length - 1 ? "Go to the accusation" : "Next statement"}</button>`);
    $("ivNxt").focus();
}
function ivFinish(stars) {
    IV.stars = stars;
    IV.phase = "end";
    P.stats.games++;
    if (stars) {
        if (IV.c.rand) {
            P.rand++;
            if (P.rand >= 5)
                unlock("rand5");
        }
        else
            P.inv[IV.c.id] = Math.max(P.inv[IV.c.id] || 0, stars);
        track("caso", 1);
        setTimeout(() => gain(50 + stars * 20, 10 + stars * 5, $("ivMain")), 500);
        unlock("caso1");
        if (!IV.err)
            unlock("olho");
        if (CASES.every(c => P.inv[c.id]))
            unlock("casos");
        SFX.win();
        setTimeout(confetti, 300);
    }
    else
        SFX.lose();
    unlock("primeiro");
    save();
    ivDraw();
    if (stars)
        $("ivMain").insertAdjacentHTML("beforeend", falaJL());
    const st = document.createElement("span");
    $("ivMain").prepend(st);
    stamp(st, stars ? "CASE CLOSED" : "FILED", !!stars);
    st.style.marginBottom = "12px";
}
$("ivMain").onclick = e => {
    const t = e.target.closest("button");
    if (!t || t.disabled)
        return;
    if (t.id === "ivGo") {
        IV.phase = "q";
        IV.i = 0;
        IV.read = "";
        SFX.click();
        return ivDraw();
    }
    if (t.dataset.k) {
        if (t.dataset.k === "m") {
            IV.lie = !IV.lie;
            ivDraw();
            return;
        }
        return ivAnswer(t.dataset.k);
    }
    if (t.id === "ivObsB") {
        const a = 1 + Math.random() * 6 | 0, b = 1 + Math.random() * 6 | 0, [pi, si] = IV.q[IV.i], s = IV.c.people[pi].st[si];
        IV.obs--;
        track("leitura", 1);
        IV.read = a + b >= 7 ? `<i>Cold reading [${a}+${b}=${a + b}, success]:</i> ${esc(s.tell)}` : `<i>Cold reading [${a}+${b}=${a + b}, failed]:</i> The face gives nothing away this time.`;
        (a + b >= 7 ? SFX.ok : SFX.click)();
        return ivDraw();
    }
    if (t.id === "ivNxt") {
        if (IV.err >= 3)
            return ivFinish(0);
        IV.i++;
        IV.read = "";
        if (IV.i >= IV.q.length)
            IV.phase = "acc";
        return ivDraw();
    }
    if (t.dataset.o !== undefined) {
        const g = +t.closest(".bank").dataset.g;
        IV.sel[g] = t.dataset.o;
        SFX.click();
        return ivDraw();
    }
    if (t.id === "ivAcc") {
        const n = IV.c.acc.reduce((s, a, g) => s + (IV.sel[g] === a[1][0]), 0);
        if (n === 3) {
            if (IV.tries === 2)
                unlock("veredito");
            return ivFinish(Math.max(1, 3 - IV.err - (2 - IV.tries)));
        }
        IV.tries--;
        SFX.bad();
        if (!IV.tries)
            return ivFinish(0);
        IV.accMsg = `${n} of 3 are right. Think again.`;
        return ivDraw();
    }
    if (t.id === "ivNext") {
        if (IV.c.rand)
            return openCase(casoAleatorio());
        const n = CASES.find(x => !P.inv[x.id]) || IV.c;
        return openCase(n.id);
    }
    if (t.id === "ivBack") {
        renderMenu();
        show("menu");
    }
};
$("evs").onclick = e => { const b = e.target.closest(".ev"); if (b && IV.lie && IV.phase === "q")
    ivAnswer("m", b.dataset.e); };
$("ivQuit").onclick = () => { renderMenu(); show("menu"); };
$("cases").onclick = e => { const b = e.target.closest(".file"); if (b)
    openCase(b.dataset.c); };
