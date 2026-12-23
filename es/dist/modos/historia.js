"use strict";
/* ===== Modo história =====
   Capítulos curtos em formato de romance visual: falas com efeito de máquina
   de escrever, escolhas que mudam a confiança de Lisbon e as pistas anotadas,
   e finais diferentes conforme o que o jogador fez. Um dos capítulos é contado
   do ponto de vista de Teresa Lisbon.
   Os personagens aparecem pelos emblemas, sem retratos. */
const CAPITULOS = [
    {
        id: "safra", n: 1, titulo: "Cosecha amarga", ponto: "Jane y Lisbon",
        resumo: "El dueño de una bodega aparece muerto entre los barriles en Napa.",
        pistas: { movido: "El cuerpo fue movido", venda: "La bodega iba a venderse", barril: "El barril 12 se abrió de noche" },
        nos: {
            inicio: { l: "vinha", f: [["Narrador", "Napa, seis de la mañana. Paul Castellan, dueño de la bodega Castellan, apareció muerto entre los barriles."], ["Lisbon", "Jane, hoy sin trucos. El sheriff de aquí ya se levantó de mal humor."], ["Jane", "¿Trucos? Vine por las uvas. Dicen que aquí el desayuno es líquido."]], ir: "adega" },
            adega: { l: "adega", f: [["Narrador", "La bodega huele a roble y a vino derramado."], ["Lisbon", "¿Por dónde quieres empezar?"]], e: [{ t: "Examinar el cuerpo con Cho", ir: "corpo" }, { t: "Hablar con la viuda, Elena", ir: "viuva" }, { t: "Probar el vino de los barriles", ir: "vinho", c: -1, p: "barril" }] },
            corpo: { l: "adega", f: [["Cho", "Golpe en la nuca. Ninguna señal de pelea aquí."], ["Jane", "Porque no fue aquí. Mira sus zapatos: barro rojo. El suelo de esta bodega es gris."], ["Lisbon", "Entonces lo trajeron aquí después."]], e: [{ t: "Anotar y seguir", ir: "escritorio", p: "movido" }] },
            viuva: { l: "casa", f: [["Elena", "Paul era un buen hombre. ¿Quién haría algo así?"], ["Jane (pensando)", "Llora con la cara, pero tiene los hombros relajados."]], e: [{ t: "Lisbon presiona a Elena", ir: "viuvaDura" }, { t: "Dejar que Jane haga una lectura en frío", ir: "viuvaLeitura", c: 1, p: "venda" }] },
            viuvaDura: { l: "casa", f: [["Lisbon", "¿Dónde estaba usted anoche, entre las diez y la medianoche?"], ["Elena", "De aquí en adelante, solo hablo con mi abogado."]], ir: "escritorio" },
            viuvaLeitura: { l: "casa", f: [["Jane", "Usted sabía que iba a vender la bodega, ¿verdad? Y que el comprador traería a su propio equipo."], ["Elena", "Lo contó anoche, en la cena. Tom, nuestro enólogo, se fue dando un portazo."]], ir: "escritorio" },
            vinho: { l: "adega", f: [["Lisbon", "¿En serio, Jane? ¿En una escena del crimen?"], ["Jane", "El barril 12 se abrió anoche. El precinto sigue húmedo, y alguien intentó limpiar el grifo."], ["Lisbon", "...Anota isso, Cho."]], ir: "escritorio" },
            escritorio: { l: "escritorio", f: [["Rigsby", "Jefa, el enólogo, Tom Ruiz, dice que pasó la noche en casa."], ["Van Pelt", "Pero su móvil se conectó a la antena de la bodega a las 23:10."], ["Lisbon", "Eso basta para traerlo."], ["Jane", "Basta para que llame a un abogado."]], e: [{ t: "Detener a Tom ya", ir: "pressa" }, { t: "Dejar que Jane tienda una trampa", ir: "cilada", c: 1 }] },
            pressa: { l: "escritorio", f: [["Narrador", "Se llevan a Tom esposado. En la sala de interrogatorios, solo repite que estaba en casa."]], se: { pistas: 3, sim: "fimMedio", nao: "fimRuim" } },
            cilada: { l: "adega", f: [["Jane", "Mañana temprano los forenses abrirán el barril 12. Dicen que hay algo raro dentro."], ["Lisbon", "Si sale mal, eres tú quien se lo explica al sheriff."]], e: [{ t: "Esperar escondidos en la bodega", ir: "espera" }, { t: "Dejar a Cho de guardia e irse a dormir", ir: "cho", c: -1 }] },
            espera: { l: "noite", f: [["Narrador", "Las dos de la mañana. Pasos. El haz de una linterna."], ["Narrador", "Tom Ruiz abre el grifo del barril 12 y empieza a vaciarlo por el desagüe."], ["Jane", "Nadie vacía un barril a las dos de la mañana por amor al vino."], ["Lisbon", "Tom Ruiz, las manos donde pueda verlas."]], se: { pistas: 2, conf: 1, sim: "fimBom", nao: "fimMedio" } },
            cho: { l: "escritorio", f: [["Cho", "Apareció a las dos. Lo detuve. Os perdisteis lo mejor."], ["Lisbon", "La próxima vez me quedo."]], se: { pistas: 2, sim: "fimMedio", nao: "fimRuim" } },
            fimBom: { l: "vinha", fim: { tipo: "bom", t: "Caso cerrado", x: "Tom confesó. Dentro del barril 12 estaba la botella usada en el crimen. Paul iba a vender la bodega, y Tom perdería todo lo que había construido allí." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", t: "Confesión a medias", x: "Tom fue detenido, pero sin todas las piezas el fiscal solo consiguió una acusación menor. Lisbon no dijo nada en el coche. Jane tampoco." } },
            fimRuim: { l: "escritorio", fim: { tipo: "ruim", t: "Ganó el abogado", x: "Sin pruebas, Tom salió por la puerta principal antes de comer. Jane le ofreció un té a Lisbon. Ella lo rechazó." } },
        },
    },
    {
        id: "medium", n: 2, titulo: "La médium de Sacramento", ponto: "Jane y Lisbon",
        resumo: "Una médium famosa sabe dónde está el cuerpo de un empresario. Jane no cree en visiones.",
        pistas: { truque: "Odile usa lectura en frío", dinheiro: "Odile recibió 20 mil dólares", panico: "Gary entró en pánico" },
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "CBI, lunes. La médium Madame Odile dice que vio en un sueño dónde estaba el cuerpo de un empresario desaparecido."], ["Lisbon", "Y acertó. El cuerpo estaba exactamente donde dijo."], ["Jane", "Entonces tenemos una sospechosa, no una vidente."]], ir: "salao" },
            salao: { l: "salao", f: [["Odile", "Siento un dolor antiguo en usted, señor Jane. Una pérdida."], ["Jane", "Eso funciona con casi cualquiera de más de treinta. Inténtelo otra vez."], ["Odile", "Veo la letra J."]], e: [{ t: "Devolverle la lectura en frío", ir: "leitura", p: "truque", c: 1 }, { t: "Fingir que la crees", ir: "finge" }] },
            leitura: { l: "salao", f: [["Jane", "Usted miró mi reloj, mi alianza y mis zapatos antes de hablar. Yo hago lo mismo: duerme mal, le tiene miedo a alguien y recibió dinero hace poco."], ["Narrador", "Odile palidece y tira la taza."]], ir: "cbi" },
            finge: { l: "salao", f: [["Lisbon (en voz baja)", "Te estás divirtiendo."], ["Jane", "Sí. Y ella también, lo cual es útil. La gente vanidosa habla demasiado."]], ir: "cbi" },
            cbi: { l: "escritorio", f: [["Van Pelt", "La cuenta de Odile recibió veinte mil dólares de una empresa fantasma."], ["Rigsby", "Y la empresa es del socio de la víctima, Gary Lund."]], e: [{ t: "Confrontar a Odile con el extracto", ir: "confronto", p: "dinheiro" }, { t: "Jane organiza una sesión espiritista para Gary", ir: "sessao", p: "dinheiro", c: 1 }] },
            confronto: { l: "salao", f: [["Odile", "Las donaciones ocurren. Los espíritus lo agradecen."], ["Lisbon", "Eso no colará en el juicio."]], se: { pistas: 3, sim: "fimMedio", nao: "fimRuim" } },
            sessao: { l: "velas", f: [["Narrador", "Velas encendidas, manos unidas. Gary Lund está sudando frío."], ["Jane", "Gary... el espíritu de tu socio quiere saber por qué le pagaste a la médium."]], e: [{ t: "Golpear la mesa en el momento justo", ir: "panico", p: "panico" }, { t: "Dejar que el silencio trabaje", ir: "silencio" }] },
            panico: { l: "velas", f: [["Gary", "¡Solo le pagué para que dijera dónde estaba el cuerpo! Yo no..."], ["Lisbon", "¿Y cómo sabías dónde estaba el cuerpo, Gary?"]], se: { pistas: 3, conf: 1, sim: "fimBom", nao: "fimMedio" } },
            silencio: { l: "velas", f: [["Narrador", "Treinta segundos de silencio. Gary aguanta firme."], ["Jane", "Paciencia. Los espíritus son lentos."]], ir: "fimMedio" },
            fimBom: { l: "escritorio", fim: { tipo: "bom", t: "Los muertos no hablan, pero Gary sí", x: "Gary confesó. Le pagó a Odile para que \"encontrara\" el cuerpo y alejar las sospechas de él. Odile fue acusada de complicidad." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", t: "Media verdad", x: "Odile perdió su clientela, pero Gary aún no ha sido acusado. Jane anotó su nombre en un cuaderno. Lisbon lo vio." } },
            fimRuim: { l: "salao", fim: { tipo: "ruim", t: "La médium sale sonriendo", x: "Sin pruebas, Odile dio una entrevista agradeciendo a los espíritus. Jane apagó la tele antes del final." } },
        },
    },
    {
        id: "lisbon", n: 3, titulo: "A través de los ojos de Lisbon", ponto: "Teresa Lisbon",
        resumo: "Jane lleva seis horas desaparecido. Esta vez decides tú, como Lisbon.",
        pistas: { bilhete: "Nota de Jane", placa: "Matrícula parcial del coche" },
        nos: {
            inicio: { l: "chuva", f: [["Narrador", "Eres Teresa Lisbon. Son las once de la noche y Jane lleva seis horas sin coger el teléfono."], ["Cho", "Su coche está aparcado delante de un motel en la carretera 80."]], e: [{ t: "Ir sola", ir: "sozinha", c: 1 }, { t: "Llevar a Cho y a Rigsby", ir: "equipe" }] },
            sozinha: { l: "motel", f: [["Narrador", "Habitación 12. La puerta está entreabierta. En la mesa, una taza de té todavía tibia."], ["Lisbon (pensando)", "Estuvo aquí hace poco."]], e: [{ t: "Registrar la habitación", ir: "bilhete", p: "bilhete" }, { t: "Pedir refuerzos por radio", ir: "ponte" }] },
            bilhete: { l: "motel", f: [["Narrador", "Debajo del platillo, una servilleta doblada: \"Confía en mí. Río Rojo, 6:00.\""], ["Lisbon (pensando)", "Típico. Pide confianza cuando ya ha desaparecido."]], ir: "ponte" },
            equipe: { l: "motel", f: [["Rigsby", "Jefa, el recepcionista vio a Jane salir con un hombre de traje."], ["Cho", "Matrícula parcial: 7C. Van Pelt la está buscando."]], e: [{ t: "Seguir la pista de la matrícula", ir: "ponte", p: "placa" }] },
            ponte: { l: "madrugada", f: [["Van Pelt", "Encontré el coche. Va hacia el puente del Río Rojo."], ["Lisbon (pensando)", "Si llego haciendo ruido, pierdo al testigo. Si espero demasiado, puedo perder a Jane."]], e: [{ t: "Llegar con la sirena puesta", ir: "sirene", c: -1 }, { t: "Llegar en silencio y observar", ir: "observa" }] },
            sirene: { l: "madrugada", f: [["Narrador", "El hombre de traje huye por la orilla. Jane aparece solo, mojado y molesto."], ["Jane", "Estaba a tres frases de una confesión, Lisbon."]], ir: "fimMedio" },
            observa: { l: "madrugada", f: [["Narrador", "Desde lo alto del puente, ves a Jane hablando con el hombre. El hombre habla. Jane escucha."]], e: [{ t: "Esperar la señal de Jane", ir: "sinal" }, { t: "Bajar ya", ir: "fimMedio" }] },
            sinal: { l: "madrugada", f: [["Narrador", "Jane se rasca la oreja. Es la señal que acordasteis hace años, y que creías que había olvidado."], ["Lisbon", "Ahora."]], se: { conf: 1, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", t: "Compañeros", x: "El hombre era un ex miembro de Visualize, dispuesto a delatar a la secta, y exigía que Jane fuera solo. En el coche, Jane te preguntó cómo sabías que había que esperar. No respondiste. Él sonrió de todos modos." } },
            fimMedio: { l: "amanhecer", fim: { tipo: "medio", t: "Casi", x: "El testigo huyó, pero dejó un nombre. Jane pasó el viaje de vuelta callado, hasta que dijo: \"Gracias por venir.\"" } },
        },
    },
];
const FALANTE = { "Jane": "tea", "Lisbon": "cross", "Cho": "book", "Rigsby": "flame", "Van Pelt": "laptop", "Narrador": "clip", "Patrick": "eye", "Teresa": "cross", "Tommy": "people", "Annie": "smile", "Alex": "star", "Hightower": "shield", "Minelli": "building", "Carta": "clip", "Tú": "eye" };
let HS = null;
const todosCapitulos = () => [...CAPITULOS, ...(typeof ARCO !== "undefined" ? ARCO : []), ...(typeof EXTRAS !== "undefined" ? EXTRAS : [])];
function abrirCapitulo(id) {
    const cap = todosCapitulos().find(c => c.id === id);
    if (!liberado(cap.libera)) {
        toast(`Este capítulo llega el <b>${dataBonita(cap.libera)}</b>`);
        return;
    }
    const falta = cap.requer?.();
    if (falta) {
        toast(`Archivo bloqueado: ${esc(falta)}`);
        return;
    }
    if (typeof statCap === "function" && !emPrevia(cap.libera))
        statCap(cap.id);
    const anterior = cap.arco ? (P.arco || {})[cap.id] || 0 : 0;
    HS = { cap, no: "inicio", conf: 0, vinc: vinculoTotal() - anterior, ganho: 0, pistas: [], fila: [], digitando: false, timer: 0, texto: "" };
    fresh = [];
    show("hist");
    $("hsCap").textContent = cap.arco ? `Jane & Lisbon · ${cap.n}. ${cap.titulo}` : cap.extra ? `Archivo no emitido · ${cap.titulo}` : `Capítulo ${cap.n} · ${cap.titulo}`;
    $("hsConfL").textContent = cap.arco ? "Vínculo" : cap.medidor || "Confianza de Lisbon";
    irPara("inicio");
    if (cap.arco)
        anteriormente(cap);
}
function irPara(id) {
    if (!HS)
        return;
    HS.no = id;
    const no = HS.cap.nos[id];
    $("hsCena").className = "hcena l-" + no.l + (PINTURA() ? " pintura" : "");
    arteHistoria(no.l);
    if (typeof trilhaLugar === "function")
        trilhaLugar(no.l);
    $("hsEsc").innerHTML = "";
    $("hsFim").hidden = true;
    $("hsCaixa").hidden = false;
    const av = $("hsAv");
    av.hidden = !HS.cap.avatar;
    if (HS.cap.avatar) {
        const nova = HS.avLugar !== no.l;
        HS.avLugar = no.l;
        av.innerHTML = avatarCorpo(avatarCodigo(), no.ex);
        if (nova) {
            av.classList.remove("entra");
            void av.offsetWidth;
            av.classList.add("entra");
        }
    }
    if (no.fim)
        return fimCapitulo(no);
    HS.fila = [...(no.f || [])];
    proxFala();
    hudHist();
}
function hudHist() {
    if (!HS)
        return;
    $("hsPis").textContent = String(HS.pistas.length);
    if (HS.cap.arco) {
        $("hsConf").textContent = String(HS.vinc);
        $("hsConfBar").style.width = Math.max(0, Math.min(100, HS.vinc / VINCULO_MAX * 100)) + "%";
    }
    else {
        $("hsConf").textContent = (HS.conf > 0 ? "+" : "") + HS.conf;
        $("hsConfBar").style.width = Math.max(0, Math.min(100, 50 + HS.conf * 20)) + "%";
    }
}
function proxFala() {
    if (!HS)
        return;
    const no = HS.cap.nos[HS.no];
    if (HS.digitando) {
        clearInterval(HS.timer);
        HS.digitando = false;
        $("hsTexto").textContent = HS.texto;
        $("hsTexto").classList.remove("cursor");
        return;
    }
    const fala = HS.fila.shift();
    if (!fala)
        return depoisDasFalas(no);
    const [quem, texto] = fala, base = quem.split(" (")[0];
    /* a trilha e a cena reagem ao que está sendo dito (tiro, bilhete, toque, pensamento...) */
    if (typeof trilhaFala === "function") {
        const fx = trilhaFala(quem, texto);
        cenaFx(fx);
        pinturaFala(quem, texto, fx);
    }
    $("hsNome").textContent = quem;
    $("hsEmb").innerHTML = base === "Tú" ? avatarSVG(avatarCodigo()) : ico(FALANTE[base] || "people");
    if (HS.cap.avatar)
        $("hsAv").classList.toggle("falando", base === "Tú");
    $("hsCaixa").dataset.quem = base === "Narrador" ? "narr" : "fala";
    const caixa = $("hsCaixa");
    caixa.classList.remove("hentra");
    void caixa.offsetWidth;
    caixa.classList.add("hentra");
    HS.texto = texto;
    if (RM) {
        $("hsTexto").textContent = texto;
        return;
    }
    let i = 0;
    HS.digitando = true;
    $("hsTexto").textContent = "";
    $("hsTexto").classList.add("cursor");
    HS.timer = setInterval(() => {
        i += 2;
        $("hsTexto").textContent = texto.slice(0, i);
        if (i % 6 === 0)
            tone(1000 + Math.random() * 300, .015, "square", .01);
        if (i >= texto.length) {
            clearInterval(HS.timer);
            HS.digitando = false;
            $("hsTexto").classList.remove("cursor");
        }
    }, 22);
    $("hsMais").textContent = HS.fila.length || no.ir || no.se ? "Continuar ▸" : no.e ? "Decidir ▸" : "Continuar ▸";
}
function depoisDasFalas(no) {
    if (!HS)
        return;
    if (no.e) {
        $("hsMais").hidden = true;
        $("hsEsc").innerHTML = no.e.map((e, i) => `<button class="hesc" data-i="${i}" style="animation-delay:${i * 90}ms">${esc(e.t)}</button>`).join("");
        $("hsEsc").querySelector("button")?.focus();
        return;
    }
    if (no.se) {
        const s = no.se, ok = (s.pistas === undefined || HS.pistas.length >= s.pistas) && (s.conf === undefined || HS.conf >= s.conf) && (s.vinc === undefined || HS.vinc >= s.vinc);
        return irPara(ok ? s.sim : s.nao);
    }
    if (no.ir)
        irPara(no.ir);
}
function escolher(i) {
    if (!HS)
        return;
    const e = HS.cap.nos[HS.no].e[i];
    if (e.v) {
        HS.vinc += e.v;
        HS.ganho += e.v;
        if (e.v > 0)
            track("vinculo", e.v);
        const fv = $("hsVinc");
        fv.textContent = e.v > 0 ? "♥" : "·";
        fv.className = "hvinc " + (e.v > 0 ? "sobe" : "desce");
        void fv.offsetWidth;
        fv.classList.add("go");
        tone(e.v > 0 ? 880 : 300, .3, "sine", .05);
    }
    if (e.c) {
        HS.conf += e.c;
        const m = HS.cap.medidor;
        toast(m ? `${esc(m)} ${e.c > 0 ? "▲" : "▼"}` : e.c > 0 ? "Lisbon confía más en ti." : "A Lisbon no le gustó eso.");
        (e.c > 0 ? SFX.ok : SFX.bad)();
    }
    if (e.p && !HS.pistas.includes(e.p)) {
        HS.pistas.push(e.p);
        setTimeout(() => toast(`Pista anotada: <b>${esc(HS.cap.pistas[e.p])}</b>`), e.c ? 900 : 0);
        SFX.click();
    }
    $("hsMais").hidden = false;
    if (HS.cap.avatar) {
        const av = $("hsAv");
        av.classList.remove("pula");
        void av.offsetWidth;
        av.classList.add("pula");
    }
    irPara(e.ir);
}
function fimCapitulo(no) {
    if (!HS)
        return;
    const f = no.fim, cap = HS.cap;
    $("hsCaixa").hidden = true;
    $("hsEsc").innerHTML = "";
    $("hsFim").hidden = false;
    if (typeof trilhaFim === "function")
        trilhaFim(f.tipo, f.selo === "CONTINUARÁ");
    if (emPrevia(cap.libera)) {
        /* prévia: mostra o final e não grava nada (nem vínculo, nem conquista, nem XP) */
        $("hsFimT").textContent = f.t;
        $("hsFimX").textContent = f.x;
        $("hsFimInfo").textContent = `Vista previa: nada de este capítulo se guardó. Vínculo que tendrías: ${HS.vinc} (${HS.ganho >= 0 ? "+" : ""}${HS.ganho} en este capítulo).`;
        stamp($("hsStamp"), f.selo || "VISTA PREVIA", f.tipo === "bom");
        $("hsProx").hidden = true;
        return;
    }
    P.historia = P.historia || {};
    const reg = P.historia[cap.id] = P.historia[cap.id] || { fins: {} };
    reg.fins[HS.no] = 1;
    reg.ult = HS.no;
    P.stats.games++;
    if (cap.arco) {
        P.arco = P.arco || {};
        P.arco[cap.id] = HS.ganho;
        unlock("arco1");
        if (ARCO.filter(c => c.nos.inicio).every(c => P.arco[c.id] !== undefined))
            unlock("arcoall");
        if (vinculoTotal() >= VINC_INEVITAVEL)
            unlock("vinc12");
    }
    if (cap.extra) {
        unlock("lado1");
        if (EXTRAS.every(c => P.historia[c.id]))
            unlock("lados");
    }
    save();
    const finsTotal = Object.values(cap.nos).filter(n => n.fim).length, vistos = Object.keys(reg.fins).length;
    $("hsFimT").textContent = f.t;
    $("hsFimX").textContent = f.x;
    $("hsFimInfo").textContent = cap.arco ? `Vínculo: ${HS.vinc} (${HS.ganho >= 0 ? "+" : ""}${HS.ganho} en este capítulo) · ${nivelVinculo(HS.vinc)} · Finales vistos: ${vistos}/${finsTotal}` : `${cap.medidor || "Confianza de Lisbon"}: ${HS.conf > 0 ? "+" : ""}${HS.conf}${Object.keys(cap.pistas).length ? ` · Pistas: ${HS.pistas.length}/${Object.keys(cap.pistas).length}` : ""} · Finales vistos: ${vistos}/${finsTotal}`;
    stamp($("hsStamp"), f.selo || (f.tipo === "bom" ? "FINAL BUENO" : f.tipo === "medio" ? "FINAL INCIERTO" : "FINAL MALO"), f.tipo === "bom");
    unlock("primeiro");
    unlock("hist1");
    track("historia", 1);
    if (CAPITULOS.every(c => P.historia[c.id]))
        unlock("histall");
    if (vistos === finsTotal)
        unlock("histfins");
    if (f.tipo === "bom") {
        SFX.win();
        confetti();
    }
    else
        SFX.lose();
    setTimeout(() => gain(f.tipo === "bom" ? 120 : 70, f.tipo === "bom" ? 30 : 15, $("hsFim")), 500);
    const prox = (cap.arco ? ARCO : cap.extra ? [] : CAPITULOS).find(c => c.n === cap.n + 1 && c.nos.inicio && !(c.libera && c.libera > agora()));
    $("hsProx").hidden = !prox;
    if (prox)
        $("hsProx").dataset.c = prox.id;
    if (cap.arco) {
        const seguinte = ARCO.find(c => c.n === cap.n + 1);
        if (seguinte && !prox)
            $("hsFimInfo").textContent += ` · Siguiente capítulo: ${dataBonita(seguinte.libera)}`;
    }
}
function renderHistMenu() {
    $("histLista").innerHTML = CAPITULOS.map(c => {
        const reg = (P.historia || {})[c.id], fins = Object.values(c.nos).filter(n => n.fim).length, v = reg ? Object.keys(reg.fins).length : 0;
        return `<button class="file cap" data-cap="${c.id}"><b>${c.n}. ${esc(c.titulo)}<small>${esc(c.resumo)} Punto de vista: ${esc(c.ponto)}.</small></b><span class="${v ? "ok" : ""}">${v ? `${v}/${fins} finais` : "Nuevo"}</span></button>`;
    }).join("");
}
$("hsMais").onclick = () => proxFala();
$("hsCaixa").addEventListener("click", (e) => { if (e.target.id !== "hsMais")
    proxFala(); });
$("hsEsc").onclick = (e) => { const b = e.target.closest(".hesc"); if (b)
    escolher(+b.dataset.i); };
$("hsDenovo").onclick = () => { if (HS)
    abrirCapitulo(HS.cap.id); };
$("hsProx").onclick = () => abrirCapitulo($("hsProx").dataset.c);
$("hsSair").onclick = $("hsMenu").onclick = () => { if (HS)
    clearInterval(HS.timer); if (typeof trilhaParar === "function")
    trilhaParar(); renderMenu(); show("menu"); };
$("hsMus").onclick = () => setMusica(P.musica === false);
$("histLista").onclick = (e) => { const b = e.target.closest(".file"); if (b)
    abrirCapitulo(b.dataset.cap); };
document.addEventListener("keydown", e => {
    if ($("hist").hidden || !HS)
        return;
    if ((e.key === "Enter" || e.key === " ") && !$("hsCaixa").hidden && !$("hsMais").hidden && document.activeElement?.tagName !== "BUTTON") {
        e.preventDefault();
        proxFala();
    }
    const n = +e.key;
    if (n >= 1 && n <= 4) {
        const b = $("hsEsc").children[n - 1];
        if (b)
            b.click();
    }
});
ACH.push(["hist1", "Primer capítulo", "Termina un capítulo del modo historia"], ["histall", "Temporada completa", "Termina todos los capítulos"], ["histfins", "Todos los caminos", "Ve todos los finales de un capítulo"]);
$("hsAv").addEventListener("animationend", (e) => { if (e.target === $("hsAv"))
    $("hsAv").classList.remove("entra", "pula"); });
