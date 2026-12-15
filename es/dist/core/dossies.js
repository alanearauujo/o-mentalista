"use strict";
/* ===== Dossiês ===== */
const DOS = [
    ["jane", "Patrick Jane", "Consultor del CBI y del FBI", "tea", ["Ex médium de televisión, creció en una feria ambulante con su padre.", "Vive a base de té y duerme en el sofá de cuero.", "Lo guarda todo en un palacio de la memoria."], "Juega cualquier partida", () => P.stats.games >= 1],
    ["lisbon", "Teresa Lisbon", "Jefa de la unidad de crímenes graves", "cross", ["Crió a sus hermanos menores tras la muerte de su madre.", "Defiende a Jane diciendo que resuelve casos.", "Casi siempre lleva un pequeño crucifijo."], "Juega Lisbon al mando", () => P.lis.best > 0],
    ["cho", "Kimball Cho", "Agente y después supervisor", "book", ["Pasó por una pandilla y por las Fuerzas Especiales.", "Famoso por su cara seria y sus respuestas secas.", "Interpretado por Tim Kang."], "Resuelve un caso en la sala de interrogatorios", () => Object.keys(P.inv).length > 0 || P.rand > 0],
    ["rigsby", "Wayne Rigsby", "Especialista en incendios", "flame", ["Es el experto en incendios provocados del equipo.", "Padre de Ben, su hijo con Sarah Harrigan.", "Interpretado por Owain Yeoman."], "Recuerda 6 pruebas en el palacio de la memoria", () => P.mem >= 6],
    ["vanpelt", "Grace Van Pelt", "La novata del equipo", "laptop", ["Llega al equipo como la novata.", "Sale con Rigsby a escondidas de los jefes.", "Interpretada por Amanda Righetti."], "Resuelve un archivo del mural", () => Object.keys(P.mural).length > 0],
    ["minelli", "Virgil Minelli", "Primer jefe de la unidad", "fish", ["Dirige el CBI en la 1.ª temporada.", "Jane lo hipnotizó para dejar de fumar.", "Se jubila, cansado de la política."], "Termina el nivel Recluta", () => !!P.best.donef],
    ["hightower", "Madeleine Hightower", "Jefa desde la 2.ª temporada", "clip", ["Sustituye a Minelli al mando.", "Le exige disciplina a Jane.", "Interpretada por Aunjanue Ellis."], "Termina el nivel Agente", () => !!P.best.donem],
    ["bosco", "Sam Bosco", "Ex mentor de Lisbon", "star", ["Le quita a Jane el caso Red John.", "Rival de Jane, hasta que se respetan.", "Jane le promete que atrapará a Red John."], "Termina el nivel Consultor", () => !!P.best.doned],
    ["lorelei", "Lorelei Martins", "Seguidora de Red John", "rose", ["Se acerca a Jane en la 5.ª temporada.", "Revela que Jane ya le estrechó la mano a Red John.", "Interpretada por Emmanuelle Chriqui."], "Termina el nivel Mentalista", () => !!P.best.donel],
    ["stiles", "Bret Stiles", "Líder de Visualize", "eye", ["Dirige la secta Visualize.", "Siempre insinúa saber algo sobre Red John.", "Interpretado por Malcolm McDowell."], "Haz el caso del día", () => !!P.daily.last],
    ["abbott", "Dennis Abbott", "Jefe del FBI en Austin", "shield", ["Dirige el equipo del FBI en Texas.", "Tiene un pasado en el grupo especial Rio Bravo.", "Interpretado por Rockmond Dunbar."], "Juega Supervivencia", () => (P.best.surv || 0) > 0],
    ["redjohn", "Red John", "Asesino en serie", "smile", ["Deja una cara sonriente pintada con sangre.", "Recita El tigre, de William Blake.", "SPOILER"], "Completa la caza de Red John", () => !!P.ach.redjohn]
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
        const facts = d[4].map(f => f === "SPOILER" ? (P.nosp ? "Identidad oculta en el modo sin spoilers." : "Era el sheriff Thomas McAllister, de Napa.") : f);
        return on ? `<button class="dc ${newOnes.includes(d[0]) ? "new" : ""}" aria-label="Expediente de ${esc(d[1])}"><div class="in"><div class="f">${ico(d[3])}<div><b>${esc(d[1])}</b><br><span>${esc(d[2])}</span></div></div><div class="b"><b>${esc(d[1])}</b>${facts.map(f => `<p>${esc(f)}</p>`).join("")}</div></div></button>`
            : `<button class="dc lock" disabled aria-label="Expediente bloqueado"><div class="in"><div class="f">${ico("lock")}<div><b>Confidencial</b><br><span>${esc(d[5])}</span></div></div></div></button>`;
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
