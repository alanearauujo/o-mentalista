"use strict";
/* ===== Conquistas ===== */
const ACH = [
    ["primeiro", "First case", "Finish any game"],
    ["perfeito", "He solves cases", "Get 10 out of 10 in an interrogation"],
    ["lendario", "A real mentalist", "Get 7 or more right on Mentalist level"],
    ["purista", "No tricks", "Get 8+ right without any help"],
    ["combo10", "Cold reading", "Get 10 in a row"],
    ["raio", "X-ray eyes", "Answer right in under 3 seconds"],
    ["redjohn", "Tyger, tyger", "Complete the hunt for Red John"],
    ["intacto", "Clean wall", "Complete the hunt without a single mistake"],
    ["palacio", "Master's palace", "Remember 20 pieces of evidence in the palace"],
    ["diario", "Day shift", "Finish the daily case"],
    ["sequencia", "Three shifts", "Do the daily case 3 days in a row"],
    ["arquivo", "Complete archive", "See 90% of the game's questions"],
    ["cha", "Full teapot", "Use Jane's tea 10 times"],
    ["todos", "Every level", "Finish an interrogation on every level"],
    ["mural1", "First stamp", "Solve a file on the wall"],
    ["muralall", "Full wall", "Solve every file on the wall"],
    ["semdica", "Pure deduction", "Solve a file without asking for a hint"],
    ["caso1", "Confession", "Solve a case in the interrogation room"],
    ["olho", "Sharp eye", "Solve a case without a single mistake"],
    ["veredito", "First-try verdict", "Get who, how and why right on the first try"],
    ["casos", "Clean precinct", "Solve every case in the room"],
    ["lis30", "Steady hand", "Stay 30 days in charge as Lisbon"],
    ["finais", "Seen this movie before", "See 4 different endings in Lisbon mode"],
    ["surv25", "Cho's stamina", "Get 25 right in Survival"],
    ["rand5", "Endless shift", "Solve 5 random cases"],
    ["dossies", "Full file cabinet", "Unlock every dossier"],
    ["epilogo", "Case closed", "See the epilogue"]
];
let fresh = [];
function unlock(id) {
    if (P.ach[id])
        return;
    P.ach[id] = Date.now();
    save();
    fresh.push(id);
    const a = ACH.find(x => x[0] === id);
    toast(`Achievement: <b>${a[1]}</b>`);
    SFX.ach();
}
let toastT;
function toast(h) { const t = $("toast"); t.innerHTML = h; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600); }
