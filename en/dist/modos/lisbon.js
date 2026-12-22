"use strict";
/* ===== Lisbon no comando (cartas no estilo Reigns) ===== */
const MET = [["Brass", "building"], ["Team", "people"], ["Press", "mic"], ["Jane", "tea"]];
const WHO = { Jane: "tea", Minelli: "fish", Cho: "book", Rigsby: "flame", "Van Pelt": "laptop", Imprensa: "mic", Bertram: "building", LaRoche: "glass", Hightower: "clip", Bosco: "star", "Rigsby and Van Pelt": "people" };
const LC = [
    ["Jane", "Can I hypnotize the witness? I promise it'll be quick.", ["No way", [5, 0, 0, -10]], ["Five minutes", [-10, 0, 0, 10]]],
    ["Minelli", "Another complaint about Jane. He told the councilman his toupee is crooked.", ["He solves cases", [-10, 5, 0, 10]], ["Promise a scolding", [10, 0, 0, -10]]],
    ["Cho", "The suspect asked for a lawyer. Should I wait?", ["Wait for the lawyer", [5, 5, 0, -5]], ["Jane talks to him first", [-10, 0, 0, 10]]],
    ["Rigsby", "There's one donut left in the break room. Can I have it?", ["It's all yours", [0, 5, 0, 0]], ["Focus on the case, Rigsby", [5, -5, 0, 0]]],
    ["Van Pelt", "I found a pattern in the data, but I need overtime.", ["Overtime approved", [-5, 10, 0, 0]], ["No budget", [5, -10, 0, 0]]],
    ["Press", "There's a reporter at the door asking if Red John is back.", ["No comment", [5, 0, -10, 0]], ["Give an interview", [-5, 0, 15, -5]]],
    ["Jane", "I bought you a pony. It's in the parking lot.", ["Return the pony", [0, -5, 0, -10]], ["Keep the pony", [-5, 10, 5, 10]]],
    ["Bertram", "The CBI needs good press. Close the case today, with or without the right culprit.", ["Keep investigating", [-15, 5, 0, 5]], ["Close it today", [15, -10, -5, -10]]],
    ["Jane", "I'm going to pretend to be psychic in front of the suspect. Trust me.", ["No", [5, 0, 0, -10]], ["I trust you", [-5, 0, 5, 10]]],
    ["LaRoche", "Internal Affairs wants to review your team's methods.", ["Open the files", [10, -10, 0, -5]], ["Protect the team", [-10, 10, 0, 5]]],
    ["Rigsby and Van Pelt", "Boss, we need to tell you something... we're dating.", ["Rules are rules", [10, -15, 0, 0]], ["Pretend you didn't hear", [-10, 10, 0, 0]]],
    ["Jane", "I slept on the couch again. Will you bring me some tea?", ["I'm not your secretary", [0, 0, 0, -5]], ["Bring the tea", [0, 5, 0, 10]]],
    ["Hightower", "I want daily reports on the consultant.", ["Full reports", [10, 0, 0, -10]], ["Creative reports", [-5, 0, 0, 10]]],
    ["Cho", "Jane locked the suspect in the room with a bee.", ["Let him out now", [5, 0, 0, -5]], ["Wait for the confession", [-10, 5, 0, 10]]],
    ["Press", "A video of Jane doing card tricks at a crime scene went viral.", ["Apologize publicly", [10, 0, 5, -10]], ["Ignore it", [-5, 0, -10, 5]]],
    ["Bosco", "The Red John case is mine now. Stay out of it.", ["Obey", [10, -5, 0, -15]], ["Investigate on the side", [-15, 5, 0, 10]]],
    ["Jane", "I need to borrow your badge. Don't ask why.", ["Never", [5, 0, 0, -10]], ["Just this once", [-15, 0, 0, 15]]],
    ["Van Pelt", "A psychic says she can help with the case.", ["Let her help", [-5, 5, 10, -10]], ["Turn her away", [5, -5, 0, 10]]],
    ["Rigsby", "The suspect ran across the roof. Should I go after him?", ["Go!", [0, 5, 5, 0]], ["Wait for backup", [5, -5, 0, 0]]],
    ["Minelli", "I'm tired, Teresa. I think I'm going to retire.", ["Ask him to stay", [5, 0, 0, 0]], ["Wish him good fishing", [-5, 5, 0, 0]]],
    ["Jane", "I know who the killer is, but I need to make a scene at the gala dinner.", ["No scene", [10, 0, 0, -10]], ["Make the scene", [-10, 0, 10, 15]]],
    ["Press", "They want a profile on you: the woman who handles the mentalist.", ["Decline", [0, 0, -5, 0]], ["Say yes", [-5, 0, 15, -5]]],
    ["Cho", "Can I read a book during the stakeout?", ["Full attention", [5, -5, 0, 0]], ["Go ahead and read", [0, 5, 0, 0]]],
    ["Jane", "The DA is the culprit. I'm almost sure.", ["You need proof", [5, 0, 0, -5]], ["Let's go after him", [-15, 5, 10, 10]]],
    ["Bertram", "Budget cuts. Either the consultant goes, or the overtime does.", ["Cut the consultant", [15, 0, 0, -25]], ["Cut the overtime", [0, -15, 0, 5]]],
    ["Jane", "You look like you haven't slept. Want me to hypnotize you?", ["Don't you dare", [0, 0, 0, -5]], ["Just a little", [-5, 0, 0, 10]]],
    ["Van Pelt", "The FBI wants to recruit me.", ["Good luck to you", [0, -10, 0, 0]], ["Stay, please", [0, 10, 0, 0]]],
    ["Press", "A blog swears Jane is a real psychic.", ["Deny it", [0, 0, 5, -5]], ["Let it be", [0, 0, -5, 5]]],
    ["Jane", "I'm going undercover in the Visualize cult.", ["Too risky", [5, 0, 0, -10]], ["Go wired", [-5, 5, 5, 10]]],
    ["Hightower", "Do you trust Jane?", ["No", [10, 0, 0, -15]], ["I trust you", [-10, 5, 0, 15]]],
    ["Rigsby", "I crashed the fleet car chasing the suspect.", ["It comes out of your pay", [10, -10, 0, 0]], ["Take the blame", [-10, 15, 0, 0]]],
    ["Jane", "Red John left a message for me.", ["That stays with the team", [5, 5, 0, -10]], ["Tell me everything", [-5, 0, 0, 15]]],
    ["Press", "TV wants to film a whole day in the unit.", ["No way", [5, 0, -10, 0]], ["Go ahead and film", [-10, -5, 15, 5]]],
    ["Cho", "Jane bet the fleet car in a poker game. And won another car.", ["Give it all back", [10, 0, 0, -10]], ["Pretend you don't know", [-10, 5, 0, 10]]]
];
const ENDS = [
    ["Removed from command", "Bertram takes you off the unit. On your way out, Jane leaves a cup of tea on your empty desk."],
    ["Promoted away", "You get an office in Sacramento. Without Jane and without cases, the days get very long."],
    ["The team falls apart", "Cho, Rigsby and Van Pelt ask for transfers. Even the leather couch looks empty."],
    ["Too much family", "The team became family and forgot the protocols. Internal Affairs shuts the unit down."],
    ["Scandal", "One headline destroys the unit's reputation. Nobody takes your calls anymore."],
    ["Too famous", "You become a celebrity. The next morning, there's a red face painted on your door."],
    ["Jane leaves", "Jane gets tired of the rules and vanishes without saying goodbye. The cup stays on your desk."],
    ["Jane unleashed", "Jane does whatever he wants. Today he took down the governor in the middle of a gala dinner."]
];
let LS, drag;
function startLis() { LS = { m: [50, 50, 50, 50], day: 0, deck: [], over: false }; $("lEnd").hidden = true; $("lPlay").hidden = false; fresh = []; show("lis"); drawMeters(); lisNext(); }
function drawMeters(prev) {
    $("meters").innerHTML = MET.map((m, i) => `<div class="mt ${LS.m[i] <= 15 ? "lo" : ""} ${LS.m[i] >= 85 ? "hi" : ""}" id="mt${i}"><span class="dot" id="dt${i}"></span>${ico(m[1])}<div class="tk"><i style="width:${prev ? prev[i] : LS.m[i]}%"></i></div>${m[0]}</div>`).join("");
    if (prev)
        requestAnimationFrame(() => MET.forEach((_, i) => { $("mt" + i).querySelector("i").style.width = LS.m[i] + "%"; if (prev[i] !== LS.m[i])
            $("mt" + i).classList.add("bump"); }));
}
function cardHTML(c, cls) { return `<div class="lcard ${cls}"><span class="lab l">${esc(c[2][0])}</span><span class="lab r">${esc(c[3][0])}</span><div class="por">${ico(WHO[c[0]] || "people")}</div><div class="wh">${esc(c[0])}</div><div class="tx">${esc(c[1])}</div></div>`; }
function lisNext() {
    if (LS.deck.length < 2)
        LS.deck = [...shuf(LC.map((_, i) => i).filter(i => !LS.deck.includes(i))), ...LS.deck];
    LS.cur = LC[LS.deck.pop()];
    LS.day++;
    $("lDay").textContent = LS.day;
    const nxt = LC[LS.deck[LS.deck.length - 1]];
    $("lStage").innerHTML = cardHTML(nxt, "under") + cardHTML(LS.cur, "top enter");
    $("lL").textContent = "← " + LS.cur[2][0];
    $("lR").textContent = LS.cur[3][0] + " →";
    bindDrag($("lStage").querySelector(".top"));
}
function preview(side) {
    MET.forEach((_, i) => { const d = side == null ? 0 : LS.cur[side ? 3 : 2][1][i], dt = $("dt" + i); dt.className = "dot" + (d ? Math.abs(d) >= 15 ? " b" : " s" : ""); });
}
function bindDrag(el) {
    const labs = el.querySelectorAll(".lab");
    el.onpointerdown = e => { drag = { x: e.clientX, el }; el.setPointerCapture(e.pointerId); el.classList.remove("snap", "enter"); };
    el.onpointermove = e => { if (!drag)
        return; const dx = e.clientX - drag.x; el.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; labs[0].style.opacity = dx < -20 ? Math.min(1, -dx / 90) : 0; labs[1].style.opacity = dx > 20 ? Math.min(1, dx / 90) : 0; preview(dx < -30 ? 0 : dx > 30 ? 1 : null); };
    el.onpointerup = el.onpointercancel = e => { if (!drag)
        return; const dx = e.clientX - drag.x; drag = null; if (Math.abs(dx) > 90)
        lisChoose(dx > 0 ? 1 : 0);
    else {
        el.classList.add("snap");
        el.style.transform = "";
        labs.forEach(l => l.style.opacity = 0);
        preview(null);
    } };
}
function lisChoose(side) {
    if (LS.over || LS.busy)
        return;
    LS.busy = true;
    const el = $("lStage").querySelector(".top"), o = LS.cur[side ? 3 : 2];
    el.classList.add("fly");
    el.style.transform = `translateX(${side ? "" : "-"}120vw) rotate(${side ? 30 : -30}deg)`;
    el.style.opacity = 0;
    const prev = [...LS.m];
    LS.m = LS.m.map((v, i) => Math.max(0, Math.min(100, v + o[1][i])));
    SFX.click();
    preview(null);
    drawMeters(prev);
    setTimeout(() => {
        LS.busy = false;
        const i = LS.m.findIndex(v => v <= 0 || v >= 100);
        if (i >= 0)
            return lisEnd(i * 2 + (LS.m[i] >= 100 ? 1 : 0));
        if (LS.day >= 30)
            unlock("lis30");
        lisNext();
    }, 420);
}
function lisEnd(k) {
    LS.over = true;
    const e = ENDS[k], d = LS.day;
    P.lis.ends[k] = 1;
    if (d > P.lis.best)
        P.lis.best = d;
    P.stats.games++;
    if (Object.keys(P.lis.ends).length >= 4)
        unlock("finais");
    if (d >= 30)
        unlock("lis30");
    unlock("primeiro");
    save();
    SFX.lose();
    $("lPlay").hidden = true;
    $("lEnd").hidden = false;
    $("lEndT").textContent = e[0];
    $("lEndX").textContent = e[1];
    countUp($("lEndD"), d, "");
    stamp($("lStamp"), "END OF SHIFT", false);
    track("lisdias", d, true);
    enviarPlacar("lis", d);
    setTimeout(() => gain(d * 4, Math.floor(d / 2), $("lEndD")), 600);
}
$("lL").onclick = () => lisChoose(0);
$("lR").onclick = () => lisChoose(1);
$("lAgain").onclick = startLis;
$("lQuit").onclick = $("lHome").onclick = () => { renderMenu(); show("menu"); };
document.addEventListener("keydown", e => { if ($("lis").hidden || LS.over)
    return; if (e.key === "ArrowLeft")
    lisChoose(0); if (e.key === "ArrowRight")
    lisChoose(1); });
$("goLis").onclick = startLis;
