"use strict";
/* ===== Dossiês ===== */
const DOS = [
    ["jane", "Patrick Jane", "CBI and FBI consultant", "tea", ["Former TV psychic, raised in a traveling carnival by his father.", "Lives on cups of tea and sleeps on the leather couch.", "Keeps everything in a memory palace."], "Play any game", () => P.stats.games >= 1],
    ["lisbon", "Teresa Lisbon", "Head of the Serious Crimes Unit", "cross", ["Raised her younger brothers after her mother died.", "Defends Jane by saying he solves cases.", "Almost always wears a small cross."], "Play Lisbon in charge", () => P.lis.best > 0],
    ["cho", "Kimball Cho", "Agent, later supervisor", "book", ["Went through a gang and the Special Forces.", "Famous for his poker face and dry answers.", "Played by Tim Kang."], "Solve a case in the interrogation room", () => Object.keys(P.inv).length > 0 || P.rand > 0],
    ["rigsby", "Wayne Rigsby", "Arson specialist", "flame", ["The team's arson expert.", "Father of Ben, his son with Sarah Harrigan.", "Played by Owain Yeoman."], "Remember 6 pieces of evidence in the memory palace", () => P.mem >= 6],
    ["vanpelt", "Grace Van Pelt", "The team's rookie", "laptop", ["Joins the team as the rookie.", "Dates Rigsby behind the bosses' backs.", "Played by Amanda Righetti."], "Solve a file on the wall", () => Object.keys(P.mural).length > 0],
    ["minelli", "Virgil Minelli", "The unit's first boss", "fish", ["Runs the CBI in season 1.", "Jane hypnotized him to quit smoking.", "Retires, tired of the politics."], "Finish Recruit level", () => !!P.best.donef],
    ["hightower", "Madeleine Hightower", "Boss from season 2", "clip", ["Takes over from Minelli.", "Demands discipline from Jane.", "Played by Aunjanue Ellis."], "Finish Agent level", () => !!P.best.donem],
    ["bosco", "Sam Bosco", "Lisbon's former mentor", "star", ["Takes the Red John case away from Jane.", "Jane's rival, until they come to respect each other.", "Jane promises him he'll catch Red John."], "Finish Consultant level", () => !!P.best.doned],
    ["lorelei", "Lorelei Martins", "Red John's follower", "rose", ["Gets close to Jane in season 5.", "Reveals that Jane has shaken Red John's hand.", "Played by Emmanuelle Chriqui."], "Finish Mentalist level", () => !!P.best.donel],
    ["stiles", "Bret Stiles", "Leader of Visualize", "eye", ["Runs the Visualize cult.", "Always hints he knows something about Red John.", "Played by Malcolm McDowell."], "Do the daily case", () => !!P.daily.last],
    ["abbott", "Dennis Abbott", "FBI boss in Austin", "shield", ["Runs the FBI team in Texas.", "Has a past with the Rio Bravo task force.", "Played by Rockmond Dunbar."], "Play Survival", () => (P.best.surv || 0) > 0],
    ["redjohn", "Red John", "Serial killer", "smile", ["Leaves a smiley face painted in blood.", "Recites William Blake's The Tyger.", "SPOILER"], "Complete the hunt for Red John", () => !!P.ach.redjohn]
];
function renderDos() {
    let n = 0, newOnes = [];
    $("dos").innerHTML = DOS.map(d => {
        const on = d[6]();
        if (on) {
            n++;
            if (!P.dos[d[0]]) {
                P.dos[d[0]] = 1;
                newOnes.push(d[0]);
            }
        }
        const facts = d[4].map(f => f === "SPOILER" ? (P.nosp ? "Identity hidden in no-spoiler mode." : "He was Napa sheriff Thomas McAllister.") : f);
        return on ? `<button class="dc ${newOnes.includes(d[0]) ? "new" : ""}" aria-label="Dossier: ${esc(d[1])}"><div class="in"><div class="f">${ico(d[3])}<div><b>${esc(d[1])}</b><br><span>${esc(d[2])}</span></div></div><div class="b"><b>${esc(d[1])}</b>${facts.map(f => `<p>${esc(f)}</p>`).join("")}</div></div></button>`
            : `<button class="dc lock" disabled aria-label="Dossier locked"><div class="in"><div class="f">${ico("lock")}<div><b>Confidential</b><br><span>${esc(d[5])}</span></div></div></div></button>`;
    }).join("");
    $("dosN").textContent = `${n}/${DOS.length}`;
    if (newOnes.length) {
        save();
        if (n === DOS.length)
            unlock("dossies");
    }
}
$("dos").onclick = e => { const b = e.target.closest(".dc"); if (b && !b.disabled) {
    b.classList.toggle("flip");
    SFX.click();
} };
