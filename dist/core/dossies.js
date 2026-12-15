"use strict";
/* ===== Dossiês ===== */
const DOS = [
    ["jane", "Patrick Jane", "Consultor do CBI e do FBI", "tea", ["Ex-médium de TV, cresceu num parque itinerante com o pai.", "Vive com uma xícara de chá e dorme no sofá de couro.", "Guarda tudo num palácio da memória."], "Jogue qualquer partida", () => P.stats.games >= 1],
    ["lisbon", "Teresa Lisbon", "Chefe da unidade de crimes graves", "cross", ["Criou os irmãos mais novos depois que a mãe morreu.", "Defende Jane dizendo que ele resolve casos.", "Quase sempre usa um pequeno crucifixo."], "Jogue Lisbon no comando", () => P.lis.best > 0],
    ["cho", "Kimball Cho", "Agente e depois supervisor", "book", ["Passou por uma gangue e pelas Forças Especiais.", "Famoso pela cara séria e pelas respostas secas.", "Interpretado por Tim Kang."], "Resolva um caso na sala de interrogatório", () => Object.keys(P.inv).length > 0 || P.rand > 0],
    ["rigsby", "Wayne Rigsby", "Especialista em incêndios", "flame", ["É o especialista em incêndios criminosos do time.", "Pai de Ben, filho dele com Sarah Harrigan.", "Interpretado por Owain Yeoman."], "Lembre 6 evidências no palácio da memória", () => P.mem >= 6],
    ["vanpelt", "Grace Van Pelt", "A novata da equipe", "laptop", ["Chega à equipe como a novata.", "Namora Rigsby escondido da chefia.", "Interpretada por Amanda Righetti."], "Resolva um arquivo do mural", () => Object.keys(P.mural).length > 0],
    ["minelli", "Virgil Minelli", "Primeiro chefe da unidade", "fish", ["Comanda o CBI na 1ª temporada.", "Jane o hipnotizou para largar o cigarro.", "Aposenta-se cansado da política."], "Termine o nível Recruta", () => !!P.best.donef],
    ["hightower", "Madeleine Hightower", "Chefe a partir da 2ª temporada", "clip", ["Substitui Minelli no comando.", "Cobra disciplina de Jane.", "Interpretada por Aunjanue Ellis."], "Termine o nível Agente", () => !!P.best.donem],
    ["bosco", "Sam Bosco", "Ex-mentor de Lisbon", "star", ["Toma de Jane o caso Red John.", "Rival de Jane, até os dois se respeitarem.", "Jane promete a ele que vai pegar Red John."], "Termine o nível Consultor", () => !!P.best.doned],
    ["lorelei", "Lorelei Martins", "Seguidora do Red John", "rose", ["Aproxima-se de Jane na 5ª temporada.", "Revela que Jane já apertou a mão do Red John.", "Interpretada por Emmanuelle Chriqui."], "Termine o nível Mentalista", () => !!P.best.donel],
    ["stiles", "Bret Stiles", "Líder do Visualize", "eye", ["Comanda a seita Visualize.", "Sempre insinua saber algo sobre Red John.", "Interpretado por Malcolm McDowell."], "Faça o caso do dia", () => !!P.daily.last],
    ["abbott", "Dennis Abbott", "Chefe do FBI em Austin", "shield", ["Comanda a equipe do FBI no Texas.", "Tem um passado na força-tarefa Rio Bravo.", "Interpretado por Rockmond Dunbar."], "Jogue a sobrevivência", () => (P.best.surv || 0) > 0],
    ["redjohn", "Red John", "Assassino em série", "smile", ["Deixa um rosto sorridente pintado com sangue.", "Recita O Tigre, de William Blake.", "SPOILER"], "Complete a caça ao Red John", () => !!P.ach.redjohn]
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
        const facts = d[4].map(f => f === "SPOILER" ? (P.nosp ? "Identidade escondida no modo sem spoilers." : "Era o xerife Thomas McAllister, de Napa.") : f);
        return on ? `<button class="dc ${newOnes.includes(d[0]) ? "new" : ""}" aria-label="Dossiê de ${esc(d[1])}"><div class="in"><div class="f">${ico(d[3])}<div><b>${esc(d[1])}</b><br><span>${esc(d[2])}</span></div></div><div class="b"><b>${esc(d[1])}</b>${facts.map(f => `<p>${esc(f)}</p>`).join("")}</div></div></button>`
            : `<button class="dc lock" disabled aria-label="Dossiê bloqueado"><div class="in"><div class="f">${ico("lock")}<div><b>Confidencial</b><br><span>${esc(d[5])}</span></div></div></div></button>`;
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
