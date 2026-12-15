"use strict";
/* ===== Gerador de casos aleatórios ===== */
const NM = [["Adam Holt", "m"], ["Brenda Shaw", "f"], ["Caleb Ross", "m"], ["Diane Mercer", "f"], ["Ethan Ward", "m"], ["Fiona Lake", "f"], ["Gavin Price", "m"], ["Helen Ortega", "f"], ["Ivan Cole", "m"], ["Julia Banks", "f"], ["Kevin Doyle", "m"], ["Laura Quinn", "f"], ["Miles Grant", "m"], ["Nora Pike", "f"], ["Oscar Lane", "m"], ["Paula Reyes", "f"], ["Ryan Stone", "m"], ["Sofia Marsh", "f"], ["Trent Hale", "m"], ["Vera Knox", "f"]];
const RL = [["the victim's business partner", "the victim's business partner"], ["the victim's nephew", "the victim's niece"], ["private chauffeur", "private chauffeur"], ["house chef", "house chef"], ["personal assistant", "personal assistant"], ["the victim's ex-husband", "the victim's ex-wife"], ["the victim's neighbor", "the victim's neighbor"], ["the family accountant", "the family accountant"], ["personal trainer", "personal trainer"], ["estate gardener", "estate gardener"]];
const PL = ["a mansion in Napa", "a hotel in Lake Tahoe", "an almond farm in the valley", "a yacht in San Diego", "an art gallery in Sacramento", "a ranch near Fresno", "a casino in Reno", "a beach house in Malibu"];
const RMS = ["library", "wine cellar", "greenhouse", "study", "garage", "kitchen", "music room"];
const MT = [["With a candlestick", "a blow to the head with a metal object. The candlestick from the hall is missing."], ["With poison in the tea", "poisoning. The victim's cup had cyanide residue."], ["With a rope", "strangulation. There are rope marks on the neck."], ["With a gunshot", "a point-blank shot. The gun wasn't found."], ["Pushed down the stairs", "a fall down the stairs, with push marks on the back."], ["With a kitchen knife", "a stab wound. A knife is missing from the block."]];
const MV = [["Inheritance", "New will: {c} gets almost everything."], ["Debt", "IOUs: {c} owed the victim a fortune."], ["Blackmail", "Letters from the victim threatening to reveal a secret of {c}'s."], ["Jealousy", "Photos of {c} following the victim and their new partner."], ["Revenge", "Old lawsuit: the victim bankrupted {c}."], ["Firing", "Email from the victim: {c} was going to be fired on Monday."]];
const ELS = ["at a bar downtown", "at my mother's house", "at the movies", "at the gym", "at a business dinner"];
const TR = ["a strand of hair", "a shoe print", "a fingerprint", "a coat button"];
const TL = { m: ["Answers too fast, like someone who rehearsed.", "Crosses their arms and glances at the door.", "Repeats the question before answering, buying time.", "Touches their neck without noticing.", "Smiles at the wrong moment."], d: ["Takes a long pause before speaking.", "Changes the subject too quickly.", "Looks at another suspect before answering.", "Keeps fiddling with their watch."], v: ["Recalls small details effortlessly.", "Relaxed shoulders, steady gaze.", "The voice cracks from tiredness, not fear.", "Answers and calmly waits for the next question."] };
function genCase() {
    const r = a => a[Math.random() * a.length | 0], [v, c, a, b] = shuf(NM).slice(0, 4), roles = shuf(RL).slice(0, 4).map((x, i) => x[[v, c, a, b][i][1] === "f" ? 1 : 0]);
    const place = r(PL), room = r(RMS), h = 19 + (Math.random() * 4 | 0), mt = shuf(MT), mv = shuf(MV), meth = mt[0], mot = mv[0];
    const fn = p => p[0].split(" ")[0], cn = c[0], an = a[0], bn = b[0], tl = k => r(TL[k]);
    const ev = [["laudo", "Coroner's report", `Death between ${h}h and ${h + 1}h: ${meth[1]}`], ["cam", "Entrance camera", `${cn} comes in at ${h}:05 and leaves at ${h}h50.`], ["trace", `Forensics in the ${room}`, `${(t => t[0].toUpperCase() + t.slice(1))(r(TR))} of ${cn}.`], ["motivo", "Document found", mot[1].replace("{c}", cn)], ["recibo", "Receipt", `${an} paid a bill ${r(["at a restaurant", "at a pharmacy", "at a gas station"])} in town at ${h}h30.`], ["janela", `Window of the ${room}`, "Open, with no sign of forced entry."]];
    const cst = shuf([
        { s: `I spent the whole night ${r(ELS)}. Nem apareci aqui.`, k: "m", e: "cam", x: `The camera shows ${fn(c)} coming in at ${h}h05.` },
        { s: `I never went into the ${room}.`, k: "m", e: "trace", x: `Forensics found traces of ${fn(c)} na ${room}.` },
        { s: `I had nothing to gain from the death of ${fn(v)}.`, k: "m", e: "motivo", x: "The document shows exactly what they stood to gain." },
        { s: `${fn(a)} was always fighting with ${fn(v)}.`, k: "d", x: "A loose accusation, with nothing to confirm or deny it." }
    ]).slice(0, 3);
    if (!cst.some(s => s.k === "m"))
        cst[0] = { s: `I never went into the ${room}.`, k: "m", e: "trace", x: `Forensics found traces of ${fn(c)} na ${room}.` };
    const people = shuf([
        { n: cn, r: roles[1], st: cst },
        { n: an, r: roles[2], st: shuf([{ s: `At ${h}:30 I was running some errands in town.`, k: "v", x: "The receipt confirms where they were." }, { s: `${fn(v)} and I were very close.`, k: "d", x: "Could be true, could be an act. There's no proof." }]) },
        { n: bn, r: roles[3], st: [{ s: "I got here after the police were already here.", k: "v", x: "The officers confirm when they arrived." }, { s: `I heard an argument coming from the ${room}.`, k: "v", x: `It matches the time and place of the crime.` }] }
    ]);
    people.forEach(p => p.st.forEach(s => s.tell = tl(s.k)));
    return { id: "rand", rand: true, t: `Random case · ${place.replace(/^uma? /, "")}`,
        intro: `The victim is ${v[0]}, ${roles[0]}. O corpo foi encontrado na ${room} of ${place}. Três pessoas estavam por perto.`,
        ev: shuf(ev), people,
        acc: [["Who", [cn, an, bn]], ["How", [meth[0], mt[1][0], mt[2][0]]], ["Why", [mot[0], mv[1][0], mv[2][0]]]],
        out: `${cn} committed the crime. Motive: ${mot[0].toLowerCase()}. ${fn(a)} and ${fn(b)} were just in the wrong place.` };
}
$("goRand").onclick = () => openCase(casoAleatorio());
$("goSurv").onclick = () => { last = "surv"; newGame("surv"); };
