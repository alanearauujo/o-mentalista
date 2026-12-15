"use strict";
/* ===== Mural da dedução (Golden Idol + regra de três do Obra Dinn) ===== */
const MURAL = [
    { id: "a", t: "A noite que mudou tudo", sp: 0, txt: "Antes de tudo, {Patrick Jane} era um {médium falso} famoso. Num programa de {TV}, ele zombou do assassino {Red John}. Como vingança, o assassino matou a esposa {Angela} e a filha {Charlotte} e pintou um {rosto sorridente} na parede. Depois de seis meses internado, Jane virou consultor do {CBI}, na equipe de {Teresa Lisbon}.", dec: ["FBI", "rádio", "Kristina", "Rosalind", "Sam Bosco", "detetive particular", "estrela vermelha"] },
    { id: "b", t: "A equipe do CBI", sp: 0, txt: "{Kimball Cho} largou uma gangue e serviu nas {Forças Especiais}. {Wayne Rigsby} é o especialista em {incêndios}. {Grace Van Pelt} começa como a {novata} do time. O primeiro chefe da unidade é {Virgil Minelli}, que depois dá lugar a {Madeleine Hightower}.", dec: ["Marinha", "explosivos", "Dennis Abbott", "veterana", "J.J. LaRoche", "Jason Wylie", "Kim Fischer"] },
    { id: "c", t: "A caçada", sp: 0, txt: "{Lorelei Martins} revela que Jane já {apertou a mão} do Red John. Jane lembra de {2.164} nomes e corta a lista até sobrarem {7} suspeitos. Os policiais corruptos que servem ao assassino formam a {Associação Blake}, e a senha deles é {Tyger, tyger}, versos de {William Blake}.", dec: ["Rosalind Harker", "jantou com", "408", "12", "Visualize", "Edgar Allan Poe", "Sorria"] },
    { id: "d", t: "O rosto do assassino", sp: 1, txt: "Red John era {Thomas McAllister}, xerife do condado de {Napa}. A revelação acontece na {6ª} temporada. Depois de acabar com ele, Jane foge para a {América do Sul} e fica escondido por {dois anos}. Quando volta, trabalha para o {FBI} em {Austin} e mora num {trailer Airstream}.", dec: ["Gale Bertram", "Sacramento", "5ª", "Europa", "seis meses", "CIA", "Dallas", "hotel"] },
    { id: "e", t: "Traições", sp: 1, txt: "No shopping, Jane mata {Timothy Carter}, um falso Red John. O noivo de Van Pelt, {Craig O'Laughlin}, era espião do assassino. A assistente {Rebecca Anderson} mata {Sam Bosco}, e {Lorelei Martins} acaba morta pelo próprio Red John.", dec: ["Bret Stiles", "Marcus Pike", "Brenda Shettrick", "Virgil Minelli", "Kristina Frye"] },
    { id: "f", t: "Final feliz", sp: 1, txt: "Lisbon fica noiva de {Marcus Pike}, vivido por {Pedro Pascal}. Jane confessa o amor dentro de um {avião}. No último episódio, {White Orchids}, os dois se casam e Lisbon conta que está {grávida}. Quem ajudou a escolher o vestido foi {Cho}.", dec: ["Dennis Abbott", "Oscar Isaac", "trem", "Blue Bird", "promovida", "Rigsby"] }
];
let MU;
function openMural(id) {
    const m = MURAL.find(x => x.id === id), parts = m.txt.split(/\{([^}]+)\}/), ans = parts.filter((_, i) => i % 2);
    MU = { m, parts, ans, fill: ans.map(() => null), ok: ans.map(() => false), act: 0, hints: 0, moves: 0, bank: shuf([...new Set([...ans, ...m.dec])]) };
    fresh = [];
    $("muDone").hidden = true;
    $("muMsg").textContent = "Toque numa lacuna e depois numa palavra. A cada 3 certas, o mural carimba.";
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
        $("muMsg").textContent = `Carimbado: ${good.length} certa${good.length > 1 ? "s" : ""}.`;
    }
    else if (rem.length && rem.every(i => MU.fill[i])) {
        const bad = rem.filter(i => MU.fill[i] !== MU.ans[i]).length;
        SFX.bad();
        $("muMsg").textContent = bad <= 2 ? "Tudo preenchido, mas uma ou duas palavras estão erradas." : "Tudo preenchido, mas mais de duas palavras estão erradas.";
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
    $("muDoneTxt").textContent = `${MU.ans.length} lacunas em ${MU.moves} jogadas${MU.hints ? `, com ${MU.hints} dica${MU.hints > 1 ? "s" : ""}` : ", sem nenhuma dica"}.`;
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
    $("muMsg").textContent = `Dica: a lacuna ${k + 1} é "${MU.ans[k]}".`;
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
