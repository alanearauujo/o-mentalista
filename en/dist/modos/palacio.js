"use strict";
/* ===== Palácio da memória ===== */
const ROOMS = ["Lobby", "Library", "Kitchen", "Staircase", "Garden", "Basement", "Attic", "Porch", "Ballroom", "Greenhouse", "Wine cellar", "Study"];
const ITEMS = ["Teacup", "Leather couch", "Silver coin", "Pony", "Citroën DS", "Cross necklace", "CBI badge", "Deck of cards", "Blue saucer", "Airstream trailer", "Red face", "Hypnosis pendulum", "Blake book", "List of 7 names", "Wedding ring", "Paper origami", "Recorder", "Bottle of Napa wine", "Attic key", "Red John's note"];
let M, mt;
function startMem() { M = { r: 1, pts: 0 }; fresh = []; show("mem"); memRound(); }
function memRound() {
    const n = Math.min(3 + M.r, 12);
    M.rooms = shuf(ROOMS).slice(0, n);
    M.items = shuf(ITEMS).slice(0, n);
    M.order = shuf([...Array(n).keys()]);
    M.q = 0;
    $("mr").textContent = M.r;
    $("mp").textContent = M.pts;
    $("mphase").textContent = "Memorize";
    $("memMsg").textContent = "Remember where each piece of evidence is.";
    $("memOpts").innerHTML = "";
    $("rooms").innerHTML = M.rooms.map((r, i) => `<div class="room"><small>${esc(r)}</small><b>${esc(M.items[i])}</b></div>`).join("");
    const total = 2500 + n * 850;
    let left = total;
    clearInterval(mt);
    mt = setInterval(() => { left -= 100; $("mbar").style.width = Math.max(0, left / total * 100) + "%"; if (left <= 0) {
        clearInterval(mt);
        memAsk();
    } }, 100);
}
function memAsk() {
    $("mphase").textContent = "Recall";
    $("mbar").style.width = "0%";
    const i = M.order[M.q], cards = [...$("rooms").children];
    cards.forEach((d, k) => { d.classList.toggle("ask", k === i); if (!d.classList.contains("done"))
        d.children[1].textContent = "?"; });
    $("memMsg").textContent = `What was in: ${M.rooms[i]}?`;
    const others = shuf(M.items.filter(x => x !== M.items[i]));
    const opts = shuf([M.items[i], ...others.slice(0, 2), ...shuf(ITEMS.filter(x => !M.items.includes(x))).slice(0, 1)]);
    M.opts = opts;
    M.cur = i;
    $("memOpts").innerHTML = opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="key">${k + 1}</span><span>${esc(o)}</span></button>`).join("");
}
$("memOpts").onclick = e => {
    const b = e.target.closest(".opt");
    if (!b || b.disabled)
        return;
    const k = +b.dataset.k, ok = M.opts[k] === M.items[M.cur], btns = [...$("memOpts").children];
    btns.forEach(x => x.disabled = true);
    btns[M.opts.indexOf(M.items[M.cur])].classList.add("right");
    const card = $("rooms").children[M.cur];
    card.children[1].textContent = M.items[M.cur];
    card.classList.add("done");
    card.classList.remove("ask");
    if (!ok) {
        b.classList.add("wrong");
        SFX.bad();
        setTimeout(endMem, 1100);
        return;
    }
    SFX.ok();
    M.pts++;
    $("mp").textContent = M.pts;
    if (M.pts >= 20)
        unlock("palacio");
    M.q++;
    setTimeout(() => { if (M.q < M.order.length)
        memAsk();
    else {
        M.r++;
        SFX.win();
        $("memMsg").textContent = "Round complete. The mansion grows.";
        setTimeout(memRound, 1100);
    } }, 550);
};
function endMem() {
    clearInterval(mt);
    const rec = M.pts > P.mem;
    if (rec)
        P.mem = M.pts;
    unlock("primeiro");
    P.stats.games++;
    save();
    SFX.lose();
    $("eTitle").textContent = M.pts >= 30 ? "Master's palace" : M.pts >= 15 ? "A mentalist's memory" : M.pts >= 6 ? "Good detective memory" : "The palace collapsed";
    countUp($("eScore"), M.pts, " pieces of evidence");
    $("eText").textContent = (rec ? "New record. " : "") + `You reached round ${M.r}.`;
    stamp($("eStamp"), "PALACE CLOSED", M.pts >= 6);
    $("eStats").innerHTML = "";
    $("eAch").innerHTML = fresh.map(id => `<span class="badge on"><b>${esc(ACH.find(a => a[0] === id)[1])}</b></span>`).join("");
    G = { share: `The Mentalist · Memory palace: ${M.pts} pieces of evidence, round ${M.r}.` };
    $("eJL").innerHTML = "";
    setSmile("esmile", 0);
    last = "mem";
    show("end");
    track("palacio", M.pts, true);
    if (M.pts)
        setTimeout(() => gain(M.pts * 8, M.pts, $("eScore")), 700);
}
$("mquit").onclick = () => { clearInterval(mt); renderMenu(); show("menu"); };
