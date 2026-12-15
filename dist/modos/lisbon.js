"use strict";
/* ===== Lisbon no comando (cartas no estilo Reigns) ===== */
const MET = [["Chefia", "building"], ["Equipe", "people"], ["Imprensa", "mic"], ["Jane", "tea"]];
const WHO = { Jane: "tea", Minelli: "fish", Cho: "book", Rigsby: "flame", "Van Pelt": "laptop", Imprensa: "mic", Bertram: "building", LaRoche: "glass", Hightower: "clip", Bosco: "star", "Rigsby e Van Pelt": "people" };
const LC = [
    ["Jane", "Posso hipnotizar a testemunha? Prometo que é rapidinho.", ["Nem pensar", [5, 0, 0, -10]], ["Cinco minutos", [-10, 0, 0, 10]]],
    ["Minelli", "Mais uma reclamação do Jane. Ele disse ao vereador que a peruca dele é torta.", ["Ele resolve casos", [-10, 5, 0, 10]], ["Prometer uma bronca", [10, 0, 0, -10]]],
    ["Cho", "O suspeito pediu advogado. Espero?", ["Espere o advogado", [5, 5, 0, -5]], ["Jane fala com ele antes", [-10, 0, 0, 10]]],
    ["Rigsby", "Sobrou um donut na copa. Posso pegar?", ["É todo seu", [0, 5, 0, 0]], ["Foco no caso, Rigsby", [5, -5, 0, 0]]],
    ["Van Pelt", "Achei um padrão nos dados, mas preciso de horas extras.", ["Hora extra liberada", [-5, 10, 0, 0]], ["Sem orçamento", [5, -10, 0, 0]]],
    ["Imprensa", "Tem repórter na porta perguntando se Red John voltou.", ["Sem comentários", [5, 0, -10, 0]], ["Dar entrevista", [-5, 0, 15, -5]]],
    ["Jane", "Comprei um pônei para você. Ele está no estacionamento.", ["Devolva o pônei", [0, -5, 0, -10]], ["Aceitar o pônei", [-5, 10, 5, 10]]],
    ["Bertram", "O CBI precisa de boa imagem. Encerre o caso hoje, com ou sem o culpado certo.", ["Seguir investigando", [-15, 5, 0, 5]], ["Encerrar hoje", [15, -10, -5, -10]]],
    ["Jane", "Vou fingir que sou vidente na frente do suspeito. Confie em mim.", ["Não", [5, 0, 0, -10]], ["Confio", [-5, 0, 5, 10]]],
    ["LaRoche", "A corregedoria quer revisar os métodos da sua equipe.", ["Abrir os arquivos", [10, -10, 0, -5]], ["Proteger a equipe", [-10, 10, 0, 5]]],
    ["Rigsby e Van Pelt", "Chefe, precisamos contar uma coisa... estamos namorando.", ["Regras são regras", [10, -15, 0, 0]], ["Fingir que não ouviu", [-10, 10, 0, 0]]],
    ["Jane", "Dormi no sofá de novo. Você me traz um chá?", ["Não sou sua secretária", [0, 0, 0, -5]], ["Trazer o chá", [0, 5, 0, 10]]],
    ["Hightower", "Quero relatórios diários sobre o consultor.", ["Relatórios completos", [10, 0, 0, -10]], ["Relatórios criativos", [-5, 0, 0, 10]]],
    ["Cho", "O Jane trancou o suspeito na sala com uma abelha.", ["Soltar agora", [5, 0, 0, -5]], ["Esperar a confissão", [-10, 5, 0, 10]]],
    ["Imprensa", "Um vídeo do Jane fazendo truque de cartas na cena do crime viralizou.", ["Pedir desculpas em público", [10, 0, 5, -10]], ["Ignorar", [-5, 0, -10, 5]]],
    ["Bosco", "O caso Red John agora é meu. Fique fora disso.", ["Obedecer", [10, -5, 0, -15]], ["Investigar por fora", [-15, 5, 0, 10]]],
    ["Jane", "Preciso do seu distintivo emprestado. Não pergunte por quê.", ["Nunca", [5, 0, 0, -10]], ["Só desta vez", [-15, 0, 0, 15]]],
    ["Van Pelt", "Uma médium disse que pode ajudar no caso.", ["Deixar ela ajudar", [-5, 5, 10, -10]], ["Dispensar", [5, -5, 0, 10]]],
    ["Rigsby", "O suspeito fugiu pelo telhado. Vou atrás?", ["Vai!", [0, 5, 5, 0]], ["Espere o reforço", [5, -5, 0, 0]]],
    ["Minelli", "Estou cansado, Teresa. Acho que vou me aposentar.", ["Pedir para ficar", [5, 0, 0, 0]], ["Desejar boa pescaria", [-5, 5, 0, 0]]],
    ["Jane", "Sei quem é o assassino, mas preciso fazer uma cena no jantar de gala.", ["Sem cena", [10, 0, 0, -10]], ["Faça a cena", [-10, 0, 10, 15]]],
    ["Imprensa", "Querem um perfil seu: a mulher que controla o mentalista.", ["Recusar", [0, 0, -5, 0]], ["Aceitar", [-5, 0, 15, -5]]],
    ["Cho", "Posso ler um livro durante a vigilância?", ["Atenção total", [5, -5, 0, 0]], ["Pode ler", [0, 5, 0, 0]]],
    ["Jane", "O promotor é o culpado. Tenho quase certeza.", ["Precisa de prova", [5, 0, 0, -5]], ["Vamos atrás dele", [-15, 5, 10, 10]]],
    ["Bertram", "Corte de verbas. Ou sai o consultor, ou saem as horas extras.", ["Cortar o consultor", [15, 0, 0, -25]], ["Cortar as horas extras", [0, -15, 0, 5]]],
    ["Jane", "Você está com cara de quem não dorme. Quer que eu te hipnotize?", ["Não ouse", [0, 0, 0, -5]], ["Só um pouquinho", [-5, 0, 0, 10]]],
    ["Van Pelt", "O FBI quer me recrutar.", ["Te desejo sorte", [0, -10, 0, 0]], ["Fica, por favor", [0, 10, 0, 0]]],
    ["Imprensa", "Um blog jura que Jane é médium de verdade.", ["Desmentir", [0, 0, 5, -5]], ["Deixar quieto", [0, 0, -5, 5]]],
    ["Jane", "Vou me infiltrar na seita Visualize.", ["Arriscado demais", [5, 0, 0, -10]], ["Vá com escuta", [-5, 5, 5, 10]]],
    ["Hightower", "Você confia no Jane?", ["Não", [10, 0, 0, -15]], ["Confio", [-10, 5, 0, 15]]],
    ["Rigsby", "Bati o carro da frota perseguindo o suspeito.", ["Desconte do salário", [10, -10, 0, 0]], ["Assumir a culpa", [-10, 15, 0, 0]]],
    ["Jane", "Red John deixou uma mensagem para mim.", ["Isso fica com a equipe", [5, 5, 0, -10]], ["Me conte tudo", [-5, 0, 0, 15]]],
    ["Imprensa", "A TV quer filmar um dia inteiro na unidade.", ["Nem pensar", [5, 0, -10, 0]], ["Pode filmar", [-10, -5, 15, 5]]],
    ["Cho", "O Jane apostou o carro da frota num jogo de pôquer. E ganhou outro carro.", ["Devolva tudo", [10, 0, 0, -10]], ["Fingir que não sabe", [-10, 5, 0, 10]]]
];
const ENDS = [
    ["Fora do comando", "Bertram tira você da unidade. Na saída, Jane deixa um chá na sua mesa vazia."],
    ["Promovida para longe", "Você ganha um gabinete em Sacramento. Sem Jane e sem casos, os dias ficam muito longos."],
    ["A equipe se desfaz", "Cho, Rigsby e Van Pelt pedem transferência. Até o sofá de couro parece vazio."],
    ["Família demais", "A equipe virou família e esqueceu os protocolos. A corregedoria fecha a unidade."],
    ["Escândalo", "Uma manchete destrói a reputação da unidade. Ninguém atende mais seus telefonemas."],
    ["Famosa demais", "Você vira celebridade. Na manhã seguinte, há um rosto vermelho pintado na sua porta."],
    ["Jane vai embora", "Jane cansa das regras e some sem se despedir. A xícara fica na sua mesa."],
    ["Jane sem freio", "Jane faz tudo o que quer. Hoje ele derrubou o governador no meio de um jantar de gala."]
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
    stamp($("lStamp"), "FIM DO TURNO", false);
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
