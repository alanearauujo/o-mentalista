"use strict";
/* ===== Mural da dedução (Golden Idol + regra de três do Obra Dinn) ===== */
const MURAL = [
    { id: "a", t: "The night that changed everything", sp: 0, txt: "Before all this, {Patrick Jane} was a famous {fake psychic}. On a {TV} show, he mocked the killer {Red John}. In revenge, the killer murdered his wife {Angela} and daughter {Charlotte} and painted a {smiley face} on the wall. After six months in a psychiatric hospital, Jane became a consultant for the {CBI}, on {Teresa Lisbon}'s team.", dec: ["FBI", "radio", "Kristina", "Rosalind", "Sam Bosco", "private detective", "red star"] },
    { id: "b", t: "The CBI team", sp: 0, txt: "{Kimball Cho} left a gang and served in the {Special Forces}. {Wayne Rigsby} is the {arson} expert. {Grace Van Pelt} starts out as the team's {rookie}. The unit's first boss is {Virgil Minelli}, later replaced by {Madeleine Hightower}.", dec: ["Navy", "explosivos", "Dennis Abbott", "veterana", "J.J. LaRoche", "Jason Wylie", "Kim Fischer"] },
    { id: "c", t: "The hunt", sp: 0, txt: "{Lorelei Martins} reveals that Jane has already {shaken hands} with Red John. Jane recalls {2,164} names and cuts the list down to {7} suspects. The corrupt cops who serve the killer form the {Blake Association}, and their password is {Tyger, tyger}, lines by {William Blake}.", dec: ["Rosalind Harker", "had dinner with", "408", "12", "Visualize", "Edgar Allan Poe", "Smile"] },
    { id: "d", t: "The killer's face", sp: 1, txt: "Red John was {Thomas McAllister}, sheriff of {Napa} County. The reveal comes in season {6}. After finishing him off, Jane flees to {South America} and hides for {two years}. When he comes back, he works for the {FBI} in {Austin} and lives in an {Airstream trailer}.", dec: ["Gale Bertram", "Sacramento", "5ª", "Europe", "six months", "CIA", "Dallas", "hotel"] },
    { id: "e", t: "Betrayals", sp: 1, txt: "At the mall, Jane kills {Timothy Carter}, a fake Red John. Van Pelt's fiancé, {Craig O'Laughlin}, was the killer's spy. The assistant {Rebecca Anderson} kills {Sam Bosco}, and {Lorelei Martins} ends up killed by Red John himself.", dec: ["Bret Stiles", "Marcus Pike", "Brenda Shettrick", "Virgil Minelli", "Kristina Frye"] },
    { id: "f", t: "Happy ending", sp: 1, txt: "Lisbon gets engaged to {Marcus Pike}, played by {Pedro Pascal}. Jane confesses his love on a {plane}. In the last episode, {White Orchids}, they get married and Lisbon reveals she's {pregnant}. The one who helped pick the dress was {Cho}.", dec: ["Dennis Abbott", "Oscar Isaac", "trem", "Blue Bird", "promovida", "Rigsby"] }
];
let MU;
function openMural(id) {
    const m = MURAL.find(x => x.id === id), parts = m.txt.split(/\{([^}]+)\}/), ans = parts.filter((_, i) => i % 2);
    MU = { m, parts, ans, fill: ans.map(() => null), ok: ans.map(() => false), act: 0, hints: 0, moves: 0, bank: shuf([...new Set([...ans, ...m.dec])]) };
    fresh = [];
    $("muDone").hidden = true;
    $("muMsg").textContent = "Tap a blank and then a word. Every 3 right answers, the wall stamps them.";
    show("mural");
    drawMural();
}
function drawMural() {
    let b = 0;
    $("muT").textContent = MU.m.t;
    $("muTxt").innerHTML = MU.parts.map((p, i) => { if (!(i % 2))
        return esc(p); const k = b++; return `<button class="blank ${MU.ok[k] ? "ok" : ""} ${MU.act === k && !MU.ok[k] ? "act" : ""}" data-b="${k}" ${MU.ok[k] ? "disabled" : ""} aria-label="Lacuna ${k + 1}">${MU.fill[k] ? esc(MU.fill[k]) : "&nbsp;"}</button>`; }).join("");
    $("muBank").innerHTML = MU.bank.map((w, i) => `<button class="word" data-w="${i}">${esc(w)}</button>`).join("");
    $("muOk").textContent = MU.ok.filter(Boolean).length;
    $("muN").textContent = MU.ans.length;
    $("muH").textContent = MU.hints;
}
const openIdx = () => MU.ok.map((o, i) => o ? -1 : i).filter(i => i >= 0);
function muCheck() {
    const rem = openIdx(), good = rem.filter(i => MU.fill[i] === MU.ans[i]);
    if (good.length && (good.length >= 3 || good.length === rem.length)) {
        good.forEach(i => MU.ok[i] = true);
        SFX.ok();
        $("muMsg").textContent = `Stamped: ${good.length} certa${good.length > 1 ? "s" : ""}.`;
    }
    else if (rem.length && rem.every(i => MU.fill[i])) {
        const bad = rem.filter(i => MU.fill[i] !== MU.ans[i]).length;
        SFX.bad();
        $("muMsg").textContent = bad <= 2 ? "All filled in, but one or two words are wrong." : "All filled in, but more than two words are wrong.";
    }
    if (MU.ok.every(Boolean))
        muFinish();
}
function muFinish() {
    const id = MU.m.id, prev = P.mural[id];
    if (!prev || prev.h > MU.hints)
        P.mural[id] = { h: MU.hints };
    save();
    unlock("mural1");
    if (!MU.hints)
        unlock("semdica");
    if (MURAL.every(m => P.mural[m.id]))
        unlock("muralall");
    SFX.win();
    $("muMsg").textContent = "";
    track("mural", 1);
    setTimeout(() => gain(60, 15, $("muDone")), 400);
    $("muDoneTxt").textContent = `${MU.ans.length} blanks in ${MU.moves} jogadas${MU.hints ? `, with ${MU.hints} dica${MU.hints > 1 ? "s" : ""}` : ", without any hints"}.`;
    const next = MURAL.find(m => !P.mural[m.id] && !(P.nosp && m.sp));
    $("muNext").hidden = !next;
    $("muNext").dataset.m = next ? next.id : "";
    $("muDone").hidden = false;
    drawMural();
}
$("muTxt").onclick = e => {
    const b = e.target.closest(".blank");
    if (!b || b.disabled)
        return;
    const k = +b.dataset.b;
    if (MU.act === k && MU.fill[k])
        MU.fill[k] = null;
    MU.act = k;
    SFX.click();
    drawMural();
};
$("muBank").onclick = e => {
    const w = e.target.closest(".word");
    if (!w || MU.ok.every(Boolean))
        return;
    const rem = openIdx();
    let k = rem.includes(MU.act) ? MU.act : rem.find(i => !MU.fill[i]);
    if (k === undefined)
        k = rem[0];
    MU.fill[k] = MU.bank[+w.dataset.w];
    MU.moves++;
    SFX.click();
    const after = openIdx().filter(i => !MU.fill[i]);
    MU.act = after.find(i => i > k) ?? after[0] ?? k;
    muCheck();
    drawMural();
};
$("muHint").onclick = () => {
    const rem = openIdx().filter(i => MU.fill[i] !== MU.ans[i]);
    if (!rem.length)
        return;
    const k = rem[Math.random() * rem.length | 0];
    MU.fill[k] = MU.ans[k];
    MU.ok[k] = true;
    MU.hints++;
    $("muMsg").textContent = `Hint: blank ${k + 1} is "${MU.ans[k]}".`;
    if (MU.ok.every(Boolean))
        muFinish();
    else {
        muCheck();
        drawMural();
    }
};
$("muClr").onclick = () => { openIdx().forEach(i => MU.fill[i] = null); MU.act = openIdx()[0]; drawMural(); };
$("muQuit").onclick = $("muBack").onclick = () => { renderMenu(); show("menu"); };
$("muNext").onclick = () => openMural($("muNext").dataset.m);
$("murals").onclick = e => { const b = e.target.closest(".file"); if (b)
    openMural(b.dataset.m); };
