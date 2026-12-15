"use strict";
/* ===== Lisbon no comando (cartas no estilo Reigns) ===== */
const MET = [["Jefes", "building"], ["Equipo", "people"], ["Prensa", "mic"], ["Jane", "tea"]];
const WHO = { Jane: "tea", Minelli: "fish", Cho: "book", Rigsby: "flame", "Van Pelt": "laptop", Imprensa: "mic", Bertram: "building", LaRoche: "glass", Hightower: "clip", Bosco: "star", "Rigsby y Van Pelt": "people" };
const LC = [
    ["Jane", "¿Puedo hipnotizar al testigo? Prometo que será rapidito.", ["Ni hablar", [5, 0, 0, -10]], ["Cinco minutos", [-10, 0, 0, 10]]],
    ["Minelli", "Otra queja sobre Jane. Le dijo al concejal que su peluquín está torcido.", ["Él resuelve casos", [-10, 5, 0, 10]], ["Prometer una bronca", [10, 0, 0, -10]]],
    ["Cho", "El sospechoso pidió abogado. ¿Espero?", ["Espera al abogado", [5, 5, 0, -5]], ["Jane habla con él antes", [-10, 0, 0, 10]]],
    ["Rigsby", "Sobró un dónut en la cocina. ¿Puedo cogerlo?", ["Todo tuyo", [0, 5, 0, 0]], ["Céntrate en el caso, Rigsby", [5, -5, 0, 0]]],
    ["Van Pelt", "Encontré un patrón en los datos, pero necesito horas extra.", ["Horas extra aprobadas", [-5, 10, 0, 0]], ["Sin presupuesto", [5, -10, 0, 0]]],
    ["Prensa", "Hay un periodista en la puerta preguntando si Red John ha vuelto.", ["Sin comentarios", [5, 0, -10, 0]], ["Dar una entrevista", [-5, 0, 15, -5]]],
    ["Jane", "Te compré un poni. Está en el aparcamiento.", ["Devuelve el poni", [0, -5, 0, -10]], ["Aceptar el poni", [-5, 10, 5, 10]]],
    ["Bertram", "El CBI necesita buena imagen. Cierra el caso hoy, con o sin el culpable correcto.", ["Seguir investigando", [-15, 5, 0, 5]], ["Cerrarlo hoy", [15, -10, -5, -10]]],
    ["Jane", "Voy a fingir que soy vidente delante del sospechoso. Confía en mí.", ["No", [5, 0, 0, -10]], ["Confío", [-5, 0, 5, 10]]],
    ["LaRoche", "Asuntos Internos quiere revisar los métodos de tu equipo.", ["Abrir los archivos", [10, -10, 0, -5]], ["Proteger al equipo", [-10, 10, 0, 5]]],
    ["Rigsby y Van Pelt", "Jefa, tenemos que contarte algo... estamos saliendo.", ["Las reglas son las reglas", [10, -15, 0, 0]], ["Fingir que no lo oíste", [-10, 10, 0, 0]]],
    ["Jane", "Dormí en el sofá otra vez. ¿Me traes un té?", ["No soy tu secretaria", [0, 0, 0, -5]], ["Traer el té", [0, 5, 0, 10]]],
    ["Hightower", "Quiero informes diarios sobre el consultor.", ["Informes completos", [10, 0, 0, -10]], ["Informes creativos", [-5, 0, 0, 10]]],
    ["Cho", "Jane encerró al sospechoso en la sala con una abeja.", ["Soltarlo ya", [5, 0, 0, -5]], ["Esperar la confesión", [-10, 5, 0, 10]]],
    ["Prensa", "Un vídeo de Jane haciendo trucos de cartas en la escena del crimen se hizo viral.", ["Pedir disculpas en público", [10, 0, 5, -10]], ["Ignorarlo", [-5, 0, -10, 5]]],
    ["Bosco", "El caso Red John ahora es mío. Mantente al margen.", ["Obedecer", [10, -5, 0, -15]], ["Investigar por tu cuenta", [-15, 5, 0, 10]]],
    ["Jane", "Necesito tu placa prestada. No preguntes por qué.", ["Nunca", [5, 0, 0, -10]], ["Solo esta vez", [-15, 0, 0, 15]]],
    ["Van Pelt", "Una médium dice que puede ayudar con el caso.", ["Dejar que ayude", [-5, 5, 10, -10]], ["Despedirla", [5, -5, 0, 10]]],
    ["Rigsby", "El sospechoso huyó por el tejado. ¿Voy tras él?", ["¡Ve!", [0, 5, 5, 0]], ["Espera los refuerzos", [5, -5, 0, 0]]],
    ["Minelli", "Estoy cansado, Teresa. Creo que voy a jubilarme.", ["Pedirle que se quede", [5, 0, 0, 0]], ["Desearle buena pesca", [-5, 5, 0, 0]]],
    ["Jane", "Sé quién es el asesino, pero tengo que montar una escena en la cena de gala.", ["Nada de escenas", [10, 0, 0, -10]], ["Monta la escena", [-10, 0, 10, 15]]],
    ["Prensa", "Quieren un perfil tuyo: la mujer que controla al mentalista.", ["Rechazar", [0, 0, -5, 0]], ["Aceptar", [-5, 0, 15, -5]]],
    ["Cho", "¿Puedo leer un libro durante la vigilancia?", ["Atención total", [5, -5, 0, 0]], ["Puedes leer", [0, 5, 0, 0]]],
    ["Jane", "El fiscal es el culpable. Estoy casi seguro.", ["Necesitas pruebas", [5, 0, 0, -5]], ["Vamos a por él", [-15, 5, 10, 10]]],
    ["Bertram", "Recorte de fondos. O se va el consultor, o se van las horas extra.", ["Recortar al consultor", [15, 0, 0, -25]], ["Recortar las horas extra", [0, -15, 0, 5]]],
    ["Jane", "Tienes cara de no dormir. ¿Quieres que te hipnotice?", ["Ni se te ocurra", [0, 0, 0, -5]], ["Solo un poquito", [-5, 0, 0, 10]]],
    ["Van Pelt", "El FBI quiere reclutarme.", ["Te deseo suerte", [0, -10, 0, 0]], ["Quédate, por favor", [0, 10, 0, 0]]],
    ["Prensa", "Un blog jura que Jane es médium de verdad.", ["Desmentirlo", [0, 0, 5, -5]], ["Dejarlo estar", [0, 0, -5, 5]]],
    ["Jane", "Voy a infiltrarme en la secta Visualize.", ["Demasiado arriesgado", [5, 0, 0, -10]], ["Ve con micrófono", [-5, 5, 5, 10]]],
    ["Hightower", "¿Confías en Jane?", ["No", [10, 0, 0, -15]], ["Confío", [-10, 5, 0, 15]]],
    ["Rigsby", "Choqué el coche oficial persiguiendo al sospechoso.", ["Te lo descuento del sueldo", [10, -10, 0, 0]], ["Asumir la culpa", [-10, 15, 0, 0]]],
    ["Jane", "Red John me dejó un mensaje.", ["Eso se queda en el equipo", [5, 5, 0, -10]], ["Cuéntamelo todo", [-5, 0, 0, 15]]],
    ["Prensa", "La televisión quiere grabar un día entero en la unidad.", ["Ni hablar", [5, 0, -10, 0]], ["Pueden grabar", [-10, -5, 15, 5]]],
    ["Cho", "Jane apostó el coche oficial en una partida de póquer. Y ganó otro coche.", ["Devuélvelo todo", [10, 0, 0, -10]], ["Fingir que no sabes", [-10, 5, 0, 10]]]
];
const ENDS = [
    ["Fuera del mando", "Bertram te saca de la unidad. Al salir, Jane deja un té en tu escritorio vacío."],
    ["Ascendida lejos", "Te dan un despacho en Sacramento. Sin Jane y sin casos, los días se hacen muy largos."],
    ["El equipo se deshace", "Cho, Rigsby y Van Pelt piden el traslado. Hasta el sofá de cuero parece vacío."],
    ["Demasiada familia", "El equipo se volvió familia y olvidó los protocolos. Asuntos Internos cierra la unidad."],
    ["Escándalo", "Un titular destroza la reputación de la unidad. Ya nadie te coge el teléfono."],
    ["Demasiado famosa", "Te conviertes en celebridad. A la mañana siguiente, hay una cara roja pintada en tu puerta."],
    ["Jane se va", "Jane se cansa de las reglas y desaparece sin despedirse. La taza se queda en tu mesa."],
    ["Jane sin freno", "Jane hace lo que quiere. Hoy tumbó al gobernador en mitad de una cena de gala."]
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
    stamp($("lStamp"), "FIN DEL TURNO", false);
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
