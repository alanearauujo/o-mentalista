"use strict";
/* ===== Gerador de casos aleatórios ===== */
const NM = [["Adam Holt", "m"], ["Brenda Shaw", "f"], ["Caleb Ross", "m"], ["Diane Mercer", "f"], ["Ethan Ward", "m"], ["Fiona Lake", "f"], ["Gavin Price", "m"], ["Helen Ortega", "f"], ["Ivan Cole", "m"], ["Julia Banks", "f"], ["Kevin Doyle", "m"], ["Laura Quinn", "f"], ["Miles Grant", "m"], ["Nora Pike", "f"], ["Oscar Lane", "m"], ["Paula Reyes", "f"], ["Ryan Stone", "m"], ["Sofia Marsh", "f"], ["Trent Hale", "m"], ["Vera Knox", "f"]];
const RL = [["socio de la víctima", "socia de la víctima"], ["sobrino de la víctima", "sobrina de la víctima"], ["chófer particular", "chófer particular"], ["chef de la casa", "chef de la casa"], ["asistente personal", "asistente personal"], ["ex marido de la víctima", "ex mujer de la víctima"], ["vecino de la víctima", "vecina de la víctima"], ["contable de la familia", "contable de la familia"], ["entrenador personal", "entrenador personal"], ["jardinero de la finca", "jardinera de la finca"]];
const PL = ["una mansión en Napa", "un hotel en Lake Tahoe", "una granja de almendros en el valle", "un yate en San Diego", "una galería de arte en Sacramento", "un rancho cerca de Fresno", "un casino en Reno", "una casa de playa en Malibú"];
const RMS = ["biblioteca", "bodega", "invernadero", "despacho", "garaje", "cocina", "sala de música"];
const MT = [["Con un candelabro", "golpe en la cabeza con un objeto metálico. Falta el candelabro del salón."], ["Con veneno en el té", "envenenamiento. La taza de la víctima tenía restos de cianuro."], ["Con una cuerda", "estrangulamiento. Hay marcas de cuerda en el cuello."], ["De un disparo", "disparo a quemarropa. El arma no apareció."], ["Empujado por la escalera", "caída por la escalera, con marcas de empujón en la espalda."], ["Con un cuchillo de cocina", "herida de cuchillo. Falta un cuchillo en el taco."]];
const MV = [["Herencia", "Testamento nuevo: {c} se queda con casi todo."], ["Deuda", "Pagarés: {c} le debía una fortuna a la víctima."], ["Chantaje", "Cartas de la víctima amenazando con contar un secreto de {c}."], ["Celos", "Fotos de {c} siguiendo a la víctima y a su nueva pareja."], ["Venganza", "Juicio antiguo: la víctima llevó a {c} a la quiebra."], ["Despido", "Correo de la víctima: {c} iba a ser despedido el lunes."]];
const ELS = ["en un bar del centro", "en casa de mi madre", "en el cine", "en el gimnasio", "en una cena de negocios"];
const TR = ["un pelo", "una huella de zapato", "una huella dactilar", "un botón del abrigo"];
const TL = { m: ["Responde demasiado rápido, como quien ensayó.", "Cruza los brazos y desvía la mirada hacia la puerta.", "Repite la pregunta antes de responder, ganando tiempo.", "Se toca el cuello sin darse cuenta.", "Sonríe en el momento equivocado."], d: ["Hace una pausa larga antes de hablar.", "Cambia de tema demasiado rápido.", "Mira a otro sospechoso antes de responder.", "No deja de tocar el reloj."], v: ["Recuerda detalles pequeños sin esfuerzo.", "Hombros relajados, mirada firme.", "La voz falla de cansancio, no de miedo.", "Responde y espera la siguiente pregunta, tranquilo."] };
function genCase() {
    const r = a => a[Math.random() * a.length | 0], [v, c, a, b] = shuf(NM).slice(0, 4), roles = shuf(RL).slice(0, 4).map((x, i) => x[[v, c, a, b][i][1] === "f" ? 1 : 0]);
    const place = r(PL), room = r(RMS), h = 19 + (Math.random() * 4 | 0), mt = shuf(MT), mv = shuf(MV), meth = mt[0], mot = mv[0];
    const fn = p => p[0].split(" ")[0], cn = c[0], an = a[0], bn = b[0], tl = k => r(TL[k]);
    const ev = [["laudo", "Informe forense", `Muerte entre ${h}h y ${h + 1}h: ${meth[1]}`], ["cam", "Cámara de la entrada", `${cn} entra a las ${h}h05 y sale a las ${h}h50.`], ["trace", `Forense en la ${room}`, `${(t => t[0].toUpperCase() + t.slice(1))(r(TR))} de ${cn}.`], ["motivo", "Documento hallado", mot[1].replace("{c}", cn)], ["recibo", "Recibo", `${an} pagó una cuenta ${r(["en un restaurante", "en una farmacia", "en una gasolinera"])} de la ciudad a las ${h}h30.`], ["janela", `Ventana de la ${room}`, "Abierta, sin ninguna marca de forzamiento."]];
    const cst = shuf([
        { s: `Pasé toda la noche ${r(ELS)}. Nem apareci aqui.`, k: "m", e: "cam", x: `La cámara muestra ${fn(c)} entrando a las ${h}h05.` },
        { s: `Nunca entré en la ${room}.`, k: "m", e: "trace", x: `Forense encontró restos de ${fn(c)} na ${room}.` },
        { s: `Yo no ganaba nada con la muerte de ${fn(v)}.`, k: "m", e: "motivo", x: "El documento muestra exactamente lo que ganaba." },
        { s: `${fn(a)} siempre se peleaba con ${fn(v)}.`, k: "d", x: "Acusación suelta, sin nada que la confirme o la desmienta." }
    ]).slice(0, 3);
    if (!cst.some(s => s.k === "m"))
        cst[0] = { s: `Nunca entré en la ${room}.`, k: "m", e: "trace", x: `Forense encontró restos de ${fn(c)} na ${room}.` };
    const people = shuf([
        { n: cn, r: roles[1], st: cst },
        { n: an, r: roles[2], st: shuf([{ s: `A las ${h}h30 estaba haciendo unos recados en la ciudad.`, k: "v", x: "El recibo confirma dónde estaba." }, { s: `${fn(v)} y yo éramos muy cercanos.`, k: "d", x: "Puede ser verdad, puede ser teatro. No hay prueba." }]) },
        { n: bn, r: roles[3], st: [{ s: "Llegué cuando la policía ya estaba aquí.", k: "v", x: "Los policías confirman la llegada." }, { s: `Oí una discusión que venía de la ${room}.`, k: "v", x: `Coincide con la hora y el lugar del crimen.` }] }
    ]);
    people.forEach(p => p.st.forEach(s => s.tell = tl(s.k)));
    return { id: "rand", rand: true, t: `Caso aleatorio · ${place.replace(/^uma? /, "")}`,
        intro: `La víctima es ${v[0]}, ${roles[0]}. O corpo foi encontrado na ${room} de ${place}. Três pessoas estavam por perto.`,
        ev: shuf(ev), people,
        acc: [["Quién", [cn, an, bn]], ["Cómo", [meth[0], mt[1][0], mt[2][0]]], ["Por qué", [mot[0], mv[1][0], mv[2][0]]]],
        out: `${cn} cometió el crimen. Móvil: ${mot[0].toLowerCase()}. ${fn(a)} y ${fn(b)} solo estaban en el lugar equivocado.` };
}
$("goRand").onclick = () => openCase(casoAleatorio());
$("goSurv").onclick = () => { last = "surv"; newGame("surv"); };
