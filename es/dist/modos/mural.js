"use strict";
/* ===== Mural da dedução (Golden Idol + regra de três do Obra Dinn) ===== */
const MURAL = [
    { id: "a", t: "La noche que lo cambió todo", sp: 0, txt: "Antes de todo, {Patrick Jane} era un {falso médium} famoso. En un programa de {TV}, se burló del asesino {Red John}. Como venganza, el asesino mató a su esposa {Angela} y a su hija {Charlotte} y pintó una {cara sonriente} en la pared. Tras seis meses internado, Jane se hizo consultor del {CBI}, en el equipo de {Teresa Lisbon}.", dec: ["FBI", "radio", "Kristina", "Rosalind", "Sam Bosco", "detective privado", "estrella roja"] },
    { id: "b", t: "El equipo del CBI", sp: 0, txt: "{Kimball Cho} dejó una pandilla y sirvió en las {Fuerzas Especiales}. {Wayne Rigsby} es el experto en {incendios}. {Grace Van Pelt} empieza como la {novata} del equipo. El primer jefe de la unidad es {Virgil Minelli}, a quien después sustituye {Madeleine Hightower}.", dec: ["Marina", "explosivos", "Dennis Abbott", "veterana", "J.J. LaRoche", "Jason Wylie", "Kim Fischer"] },
    { id: "c", t: "La cacería", sp: 0, txt: "{Lorelei Martins} revela que Jane ya le {estrechó la mano} a Red John. Jane recuerda {2.164} nombres y recorta la lista hasta dejar {7} sospechosos. Los policías corruptos que sirven al asesino forman la {Asociación Blake}, y su contraseña es {Tyger, tyger}, versos de {William Blake}.", dec: ["Rosalind Harker", "cenó con", "408", "12", "Visualize", "Edgar Allan Poe", "Sonríe"] },
    { id: "d", t: "El rostro del asesino", sp: 1, txt: "Red John era {Thomas McAllister}, sheriff del condado de {Napa}. La revelación llega en la temporada {6}. Tras acabar con él, Jane huye a {Sudamérica} y se esconde durante {dos años}. Cuando vuelve, trabaja para el {FBI} en {Austin} y vive en una {caravana Airstream}.", dec: ["Gale Bertram", "Sacramento", "5ª", "Europa", "seis meses", "CIA", "Dallas", "hotel"] },
    { id: "e", t: "Traiciones", sp: 1, txt: "En el centro comercial, Jane mata a {Timothy Carter}, un falso Red John. El prometido de Van Pelt, {Craig O'Laughlin}, era espía del asesino. La asistente {Rebecca Anderson} mata a {Sam Bosco}, y {Lorelei Martins} acaba muerta a manos del propio Red John.", dec: ["Bret Stiles", "Marcus Pike", "Brenda Shettrick", "Virgil Minelli", "Kristina Frye"] },
    { id: "f", t: "Final feliz", sp: 1, txt: "Lisbon se compromete con {Marcus Pike}, interpretado por {Pedro Pascal}. Jane confiesa su amor dentro de un {avión}. En el último episodio, {White Orchids}, se casan y Lisbon cuenta que está {embarazada}. Quien ayudó a elegir el vestido fue {Cho}.", dec: ["Dennis Abbott", "Oscar Isaac", "trem", "Blue Bird", "promovida", "Rigsby"] }
];
let MU;
function openMural(id) {
    const m = MURAL.find(x => x.id === id), parts = m.txt.split(/\{([^}]+)\}/), ans = parts.filter((_, i) => i % 2);
    MU = { m, parts, ans, fill: ans.map(() => null), ok: ans.map(() => false), act: 0, hints: 0, moves: 0, bank: shuf([...new Set([...ans, ...m.dec])]) };
    fresh = [];
    $("muDone").hidden = true;
    $("muMsg").textContent = "Toca un hueco y después una palabra. Cada 3 aciertos, el mural los sella.";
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
        $("muMsg").textContent = `Sellado: ${good.length} certa${good.length > 1 ? "s" : ""}.`;
    }
    else if (rem.length && rem.every(i => MU.fill[i])) {
        const bad = rem.filter(i => MU.fill[i] !== MU.ans[i]).length;
        SFX.bad();
        $("muMsg").textContent = bad <= 2 ? "Todo relleno, pero una o dos palabras están mal." : "Todo relleno, pero más de dos palabras están mal.";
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
    $("muDoneTxt").textContent = `${MU.ans.length} huecos en ${MU.moves} jogadas${MU.hints ? `, con ${MU.hints} dica${MU.hints > 1 ? "s" : ""}` : ", sin ninguna pista"}.`;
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
    $("muMsg").textContent = `Pista: el hueco ${k + 1} es "${MU.ans[k]}".`;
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
