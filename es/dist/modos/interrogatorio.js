"use strict";
/* ===== Sala de interrogatório (L.A. Noire + Ace Attorney + Disco Elysium) ===== */
const CASES = [
    { id: "vinho", t: "Caso 1 · Cosecha roja",
        intro: "Gordon Hale, dueño de una bodega en Napa, apareció muerto en su propia bodega. Lisbon quiere saber quién estaba allí. Jane solo quiere prestar atención.",
        ev: [["laudo", "Informe forense", "Muerte entre las 22:00 y las 23:00, por un golpe con una botella."], ["cam", "Cámara del portón", "El coche de Marco sale a las 21:40 y vuelve a las 22:30."], ["recibo", "Recibo del Bella Vista", "Claire paga la cena a las 22:15, a 40 minutos de la bodega."], ["botas", "Botas de Marco", "Barro rojo, igual que el del suelo de la bodega."], ["contrato", "Contrato de venta", "Gordon vendió la bodega ayer. El comprador trae a su propio enólogo."]],
        people: [
            { n: "Claire Hale", r: "Viuda de la víctima", st: [
                    { s: "Estaba cenando con una amiga en el Bella Vista.", k: "v", tell: "Recuerda el plato, el vino y el nombre del camarero. Demasiado detalle para ser inventado.", x: "El recibo confirma la cena a las 22:15, lejos de la bodega." },
                    { s: "Gordon y yo estábamos estupendamente.", k: "d", tell: "Gira la alianza y tarda en responder.", x: "Hay algo sin resolver en el matrimonio, pero nada que demuestre una mentira." },
                    { s: "Llegué a casa después de medianoche y ya estaba la policía.", k: "v", tell: "Voz cansada, mirada firme. Solo está agotada.", x: "Coincide con la hora de la cena y con la distancia." }
                ] },
            { n: "Marco Ruiz", r: "Enólogo de la bodega", st: [
                    { s: "Trabajo para Gordon desde hace diez años. Era como un padre para mí.", k: "v", tell: "Los hombros se relajan cuando habla del jefe. La nostalgia parece real.", x: "El cariño era verdadero, lo que hace el resto más triste." },
                    { s: "Salí a las nueve y cuarenta y fui directo a casa.", k: "m", e: "cam", tell: "Responde demasiado rápido, como quien ensayó la hora.", x: "La cámara muestra que volvió a las 22:30, dentro de la hora de la muerte." },
                    { s: "Nunca bajo a la bodega de noche.", k: "m", e: "botas", tell: "Esconde los pies debajo de la silla.", x: "El barro rojo de las botas es del suelo de la bodega." },
                    { s: "Si quieren un culpable, miren a Claire. Odiaba a su marido.", k: "d", tell: "Señala a Claire antes de cualquier pregunta. Quiere cambiar de tema.", x: "Es una acusación sin pruebas, hecha para desviar la atención." }
                ] }
        ],
        acc: [["Quién", ["Marco Ruiz", "Claire Hale", "Un ladrón de vinos"]], ["Cómo", ["Con una botella", "Con veneno en el vino", "Empujado por la escalera"]], ["Por qué", ["Iba a perder el trabajo con la venta", "Celos de la esposa", "Deuda de juego"]]],
        out: "Marco volvió a suplicar por su trabajo. Gordon dijo que el nuevo dueño traería otro enólogo, y la discusión terminó con una botella." },
    { id: "medium", t: "Caso 2 · El último espectáculo",
        intro: "Lionel Price, el médium más famoso de Sacramento, murió en su camerino media hora antes del espectáculo. Jane conoce bien este tipo de truco.",
        ev: [["copo", "Vaso en el camerino", "Tenía veneno, y el borde está manchado de pintalabios rojo."], ["msg", "Móvil de la víctima", "A las 19:50, de Dana: \"Tenemos que hablar del testamento. Ya.\""], ["ingresso", "Entrada de Victor", "Entrada registrada a las 20:30. La muerte fue hacia las 20:00."], ["ponto", "Pinganillo", "Un auricular minúsculo en el oído de Lionel, conectado a la mesa de sonido."], ["foto", "Foto del ensayo", "Dana entre bastidores, con pintalabios rojo."]],
        people: [
            { n: "Victor Kane", r: "Escéptico que desenmascaraba médiums", st: [
                    { s: "Ese hombre era un fraude, e iba a demostrarlo hoy.", k: "v", tell: "Rabia de escéptico, no de asesino. No esconde nada.", x: "Quería desenmascarar a Lionel, no matarlo." },
                    { s: "No llegué al teatro hasta las ocho y media.", k: "v", tell: "Enseña la entrada antes de que nadie la pida.", x: "El registro de entrada lo confirma: 20:30." }
                ] },
            { n: "Pete Lowe", r: "Técnico de sonido", st: [
                    { s: "Lionel tenía un don de verdad. Lo vi con mis propios ojos.", k: "m", e: "ponto", tell: "Se toca la oreja sin darse cuenta, justo donde iría un auricular.", x: "Era Pete quien soplaba la información por el pinganillo." },
                    { s: "No vi a nadie entrar en el camerino.", k: "d", tell: "Mira a Dana antes de responder.", x: "Está protegiendo a alguien, pero todavía no se puede demostrar." }
                ] },
            { n: "Dana Price", r: "Hermana y asistente de la víctima", st: [
                    { s: "No hablaba con mi hermano desde la mañana.", k: "m", e: "msg", tell: "Aprieta el móvil contra el pecho.", x: "Mandó un mensaje urgente a las 19:50." },
                    { s: "Ni siquiera uso pintalabios.", k: "m", e: "foto", tell: "Se pasa la mano por la boca, como si limpiara algo.", x: "La foto del ensayo muestra a Dana con pintalabios rojo." },
                    { s: "El testamento ya me lo dejaba todo de todos modos.", k: "d", tell: "Si el dinero ya era suyo, ¿por qué el mensaje urgente?", x: "Sospechoso, pero el testamento todavía no está en manos de la policía." }
                ] }
        ],
        acc: [["Quién", ["Dana Price", "Pete Lowe", "Victor Kane"]], ["Cómo", ["Veneno en el vaso", "Estrangulado", "Disparo durante el espectáculo"]], ["Por qué", ["La herencia del hermano", "Venganza por ser desenmascarado", "Sueldo atrasado"]]],
        out: "Lionel iba a cambiar el testamento y dejarlo todo a una fundación. Dana lo descubrió, llevó un vaso al camerino y se olvidó del pintalabios." },
    { id: "joia", t: "Caso 3 · Punto ciego",
        intro: "La joyería Lumen fue robada de madrugada y el vigilante Hank Moss apareció muerto. La vitrina está hecha pedazos. Para Jane, una escena demasiado bonita.",
        ev: [["alarme", "Registro de la alarma", "Desactivada a la 1:55 con el código de gerencia."], ["memo", "Memorando", "El código se cambió la víspera. Solo la gerente y el dueño saben el nuevo."], ["vidro", "Peritaje de la vitrina", "El cristal se rompió de dentro hacia fuera."], ["extrato", "Extracto bancario", "Nina le debe 80 mil dólares a un casino."], ["bar", "Cuenta del bar de Sal", "Theo pagó la cuenta a la 1:40 y pidió un taxi."]],
        people: [
            { n: "Theo Vance", r: "Ex empleado despedido", st: [
                    { s: "Me despidieron injustamente, pero no soy ladrón.", k: "v", tell: "Resentido, pero la rabia es por el despido, no por el vigilante.", x: "El resentimiento es real, y él no tenía el código." },
                    { s: "A esa hora estaba en el bar de Sal. Todo el mundo me vio.", k: "v", tell: "Cita el nombre del camarero y el resultado del partido en la tele.", x: "La cuenta muestra que estuvo allí hasta la 1:40." }
                ] },
            { n: "Nina Cole", r: "Gerente de la joyería", st: [
                    { s: "Alguien debió de descubrir el código de la alarma.", k: "m", e: "memo", tell: "Habla del código como de un detalle sin importancia.", x: "El código había cambiado la víspera, y solo ella y el dueño lo sabían." },
                    { s: "Los ladrones rompieron la vitrina para entrar.", k: "m", e: "vidro", tell: "Describe la escena como quien se aprendió un guion.", x: "El cristal se rompió de dentro hacia fuera. Alguien ya estaba dentro." },
                    { s: "Mis finanzas están perfectamente.", k: "m", e: "extrato", tell: "Se ríe demasiado alto y cambia de tema.", x: "Le debe 80 mil a un casino." },
                    { s: "Adoraba a Hank. Era de la familia.", k: "d", tell: "La tristeza aparece, pero solo cuando alguien mira.", x: "Puede ser verdad o teatro. Sin pruebas, queda la duda." }
                ] }
        ],
        acc: [["Quién", ["Nina Cole", "Theo Vance", "Un atracador desconocido"]], ["Cómo", ["Usó su propio código y simuló el robo", "Entró por el tejado", "Forzó la puerta trasera"]], ["Por qué", ["Deuda de juego", "Venganza por el despido", "Celos"]]],
        out: "Nina desactivó la alarma con su propio código y rompió la vitrina por dentro para que pareciera un robo. Hank llegó en mal momento." }
];
const LBL = { v: "Verdad", d: "Duda", m: "Mentira" };
let IV;
function openCase(id) {
    const c = typeof id === "object" ? id : CASES.find(x => x.id === id), q = [];
    c.people.forEach((p, pi) => p.st.forEach((s, si) => q.push([pi, si])));
    IV = { c, q, i: -1, err: 0, obs: 3, lie: false, tries: 2, sel: [null, null, null], accOpts: c.acc.map(a => shuf(a[1])), phase: "intro" };
    fresh = [];
    show("inv");
    ivDraw();
}
function ivEvs() {
    $("evs").className = "evs" + (IV.lie ? " pick" : "");
    $("evs").innerHTML = `<h3>Pruebas</h3>${IV.c.ev.map(e => `<button class="ev" data-e="${e[0]}" ${IV.lie ? "" : "tabindex=-1"}><b>${esc(e[1])}</b><span>${esc(e[2])}</span></button>`).join("")}`;
}
function ivDraw() {
    const c = IV.c;
    $("ivT").textContent = c.t;
    $("ivObs").textContent = IV.obs;
    ivEvs();
    const sm = `<svg class="smile" id="ismile" viewBox="0 0 200 200" aria-label="Errores">${[["7", "M100 22c44 0 77 32 77 76s-35 79-79 79S22 143 22 99 56 22 100 22z"], ["9", "M73 70v22M128 68v22"], ["7", "M58 118c12 26 70 30 86-2"]].map((g, i) => `<g class="g ${i < IV.err ? "on" : ""}"><path stroke-width="${g[0]}" d="${g[1]}"/></g>`).join("")}</svg>`;
    if (IV.phase === "intro") {
        $("ivStep").textContent = "Informe";
        $("ivMain").innerHTML = `<div class="who">${sm}<div><b>Informe</b><span>${c.people.map(p => esc(p.n)).join(", ")}</span></div></div><div class="quote" style="font-weight:400">${esc(c.intro)}</div><p class="ifb">Tres errores y el caso se archiva. Las pruebas están al lado.</p><button class="next" id="ivGo" style="margin:0">Llamar la primera declaración</button>`;
        return;
    }
    if (IV.phase === "q") {
        const [pi, si] = IV.q[IV.i], p = c.people[pi], s = p.st[si];
        $("ivStep").textContent = `Declaración ${IV.i + 1}/${IV.q.length}`;
        $("ivMain").innerHTML = `<div class="who">${sm}<div><b>${esc(p.n)}</b><span>${esc(p.r)}</span></div></div><div class="quote">${esc(s.s)}</div><div class="voice" id="voice">${IV.read ? IV.read : ""}</div><div class="tdl"><button class="t" data-k="v">Verdad</button><button class="d" data-k="d">Duda</button><button class="l ${IV.lie ? "on" : ""}" data-k="m">Mentira</button></div><div class="tools" style="margin-top:10px"><button class="tool" id="ivObsB" ${IV.obs && !IV.read ? "" : "disabled"}>Lectura en frío · 2 dados, necesita 7+</button></div><p class="ifb" id="ifb">${IV.lie ? "Elige en la lista la prueba que desmiente la declaración." : ""}</p>`;
        return;
    }
    if (IV.phase === "acc") {
        $("ivStep").textContent = "Acusación";
        $("ivMain").innerHTML = `<div class="who">${sm}<div><b>Hora de señalar</b><span>Tienes ${IV.tries} tentativa${IV.tries > 1 ? "s" : ""}. O mural só diz quantas estão certas.</span></div></div><div class="acc">${c.acc.map((a, g) => `<div><h4>${a[0]}</h4><div class="bank" data-g="${g}">${IV.accOpts[g].map(o => `<button class="word ${IV.sel[g] === o ? "sel" : ""}" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div></div>`).join("")}</div><div class="tools"><button class="next" id="ivAcc" style="margin:0" ${IV.sel.every(Boolean) ? "" : "disabled"}>Acusar</button></div><p class="ifb" id="ifb">${IV.accMsg || ""}</p>`;
        return;
    }
    const s = IV.stars;
    $("ivMain").innerHTML = `<div class="who">${sm}<div><b>${s ? "Caso cerrado" : "Caso archivado"}</b><span class="stars">${s ? "★".repeat(s) + "☆".repeat(3 - s) : ""}</span></div></div><div class="quote" style="font-weight:400">${esc(s ? c.out : "El culpable escapó esta vez. Lo que pasó de verdad: " + c.out)}</div><div class="row" style="justify-content:flex-start"><button class="again" id="ivNext">${c.rand ? "Otro caso aleatorio" : CASES.find(x => !P.inv[x.id]) ? "Siguiente caso" : "Jugar de nuevo"}</button><button class="home" id="ivBack">Menú</button></div>`;
}
function ivAnswer(k, ev) {
    const [pi, si] = IV.q[IV.i], s = IV.c.people[pi].st[si], ok = k === s.k && (k !== "m" || ev === s.e);
    IV.lie = false;
    ivEvs();
    document.querySelectorAll(".tdl button").forEach(b => { b.disabled = true; b.classList.remove("on"); });
    $("ivObsB").disabled = true;
    if (ok) {
        SFX.ok();
        $("ifb").innerHTML = `<b>Certo, ${LBL[s.k].toLowerCase()}.</b> ${esc(s.x)}`;
    }
    else {
        IV.err++;
        SFX.bad();
        const f = $("flash");
        f.classList.remove("go");
        void f.offsetWidth;
        f.classList.add("go");
        setSmile("ismile", IV.err, true);
        const why = k === "m" && s.k === "m" ? "La mentira existe, pero esta prueba no la desmiente." : `Era ${LBL[s.k].toLowerCase()}.`;
        $("ifb").innerHTML = `<b>No.</b> ${why} ${esc(s.x)}`;
    }
    const end = IV.err >= 3;
    $("ifb").insertAdjacentHTML("afterend", `<button class="next" id="ivNxt" style="margin:8px 0 0">${end ? "Ver el desenlace" : IV.i === IV.q.length - 1 ? "Ir a la acusación" : "Siguiente declaración"}</button>`);
    $("ivNxt").focus();
}
function ivFinish(stars) {
    IV.stars = stars;
    IV.phase = "end";
    P.stats.games++;
    if (stars) {
        if (IV.c.rand) {
            P.rand++;
            if (P.rand >= 5)
                unlock("rand5");
        }
        else
            P.inv[IV.c.id] = Math.max(P.inv[IV.c.id] || 0, stars);
        track("caso", 1);
        setTimeout(() => gain(50 + stars * 20, 10 + stars * 5, $("ivMain")), 500);
        unlock("caso1");
        if (!IV.err)
            unlock("olho");
        if (CASES.every(c => P.inv[c.id]))
            unlock("casos");
        SFX.win();
        setTimeout(confetti, 300);
    }
    else
        SFX.lose();
    unlock("primeiro");
    save();
    ivDraw();
    if (stars)
        $("ivMain").insertAdjacentHTML("beforeend", falaJL());
    const st = document.createElement("span");
    $("ivMain").prepend(st);
    stamp(st, stars ? "CASO CERRADO" : "ARCHIVADO", !!stars);
    st.style.marginBottom = "12px";
}
$("ivMain").onclick = e => {
    const t = e.target.closest("button");
    if (!t || t.disabled)
        return;
    if (t.id === "ivGo") {
        IV.phase = "q";
        IV.i = 0;
        IV.read = "";
        SFX.click();
        return ivDraw();
    }
    if (t.dataset.k) {
        if (t.dataset.k === "m") {
            IV.lie = !IV.lie;
            ivDraw();
            return;
        }
        return ivAnswer(t.dataset.k);
    }
    if (t.id === "ivObsB") {
        const a = 1 + Math.random() * 6 | 0, b = 1 + Math.random() * 6 | 0, [pi, si] = IV.q[IV.i], s = IV.c.people[pi].st[si];
        IV.obs--;
        track("leitura", 1);
        IV.read = a + b >= 7 ? `<i>Lectura en frío [${a}+${b}=${a + b}, éxito]:</i> ${esc(s.tell)}` : `<i>Lectura en frío [${a}+${b}=${a + b}, falló]:</i> La cara no delata nada esta vez.`;
        (a + b >= 7 ? SFX.ok : SFX.click)();
        return ivDraw();
    }
    if (t.id === "ivNxt") {
        if (IV.err >= 3)
            return ivFinish(0);
        IV.i++;
        IV.read = "";
        if (IV.i >= IV.q.length)
            IV.phase = "acc";
        return ivDraw();
    }
    if (t.dataset.o !== undefined) {
        const g = +t.closest(".bank").dataset.g;
        IV.sel[g] = t.dataset.o;
        SFX.click();
        return ivDraw();
    }
    if (t.id === "ivAcc") {
        const n = IV.c.acc.reduce((s, a, g) => s + (IV.sel[g] === a[1][0]), 0);
        if (n === 3) {
            if (IV.tries === 2)
                unlock("veredito");
            return ivFinish(Math.max(1, 3 - IV.err - (2 - IV.tries)));
        }
        IV.tries--;
        SFX.bad();
        if (!IV.tries)
            return ivFinish(0);
        IV.accMsg = `${n} de 3 están bien. Piénsalo de nuevo.`;
        return ivDraw();
    }
    if (t.id === "ivNext") {
        if (IV.c.rand)
            return openCase(casoAleatorio());
        const n = CASES.find(x => !P.inv[x.id]) || IV.c;
        return openCase(n.id);
    }
    if (t.id === "ivBack") {
        renderMenu();
        show("menu");
    }
};
$("evs").onclick = e => { const b = e.target.closest(".ev"); if (b && IV.lie && IV.phase === "q")
    ivAnswer("m", b.dataset.e); };
$("ivQuit").onclick = () => { renderMenu(); show("menu"); };
$("cases").onclick = e => { const b = e.target.closest(".file"); if (b)
    openCase(b.dataset.c); };
