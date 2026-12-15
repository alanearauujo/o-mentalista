"use strict";
/* ===== Arquivos não exibidos =====
   Side quests curtas sobre o que a série deixou fora da tela: a infância de Jane
   no parque, Lisbon aos 12 anos, o sofá, o namoro escondido de Rigsby e Van Pelt,
   as cartas da ilha. Usam o mesmo motor do modo história; cada uma tem o próprio
   medidor no lugar de "Confiança de Lisbon". */
const arcoFeitos = () => Object.keys(P.arco || {}).length;
const EXTRAS = [
    {
        id: "x_menino", n: 1, extra: true, titulo: "El niño prodigio", ponto: "Patrick, 11 años", medidor: "Conciencia",
        resumo: "Una feria ambulante, un padre listo y un niño que ve demasiado.", pistas: {},
        nos: {
            inicio: { l: "carnaval", f: [["Narrador", "En algún lugar del interior de Estados Unidos, años ochenta. Bombillas de colores, olor a palomitas y a grasa."], ["Alex", "Hoy eres el Niño Prodigio, Patrick. Ojos vendados, el público sostiene un objeto, tú lo adivinas. Yo digo el código, tú respondes. Sencillo."], ["Patrick (pensando)", "El código es \"Ahora, Patrick\" para un reloj, \"Concéntrate\" para una cartera. Pero ni siquiera me hace falta el código. La gente lo cuenta todo sin hablar."]], e: [{ t: "Seguir el código de tu padre", ir: "codigo" }, { t: "Ignorar el código y leer al público tú solo", ir: "sozinho", c: 1 }] },
            codigo: { l: "carnaval", f: [["Narrador", "Reloj. Cartera. Pintalabios. Aciertas todo. El público aplaude. Tu padre sonríe como solo sonríe cuando la lata del dinero pesa."]], ir: "mulher" },
            sozinho: { l: "carnaval", f: [["Patrick", "El señor de la camisa a cuadros sostiene... una foto. De un perro. Que ya murió. Todavía lo echa de menos."], ["Narrador", "Silencio. Después un aplauso enorme. El hombre se seca los ojos."], ["Alex (después, en voz baja)", "Te saliste del guion. No vuelvas a hacerlo. Un buen truco es un truco que se repite."]], ir: "mulher" },
            mulher: { l: "carnaval", f: [["Narrador", "Después del espectáculo, una mujer entra en la carpa. Abrigo gastado, bolso apretado contra el pecho."], ["Señora Dolan", "Mi hijo se escapó de casa hace dos años. ¿Está vivo? ¿Puedes verlo?"], ["Alex (al oído)", "Dile que los espíritus necesitan tres sesiones más. Veinte dólares cada una."], ["Patrick (pensando)", "Hay una postal en su bolso. Sello de Florida. La toca sin darse cuenta cada vez que habla de su hijo. Ya sabe dónde está. Solo quiere que alguien le diga que puede ir."]], e: [{ t: "Hacer lo que dijo tu padre", ir: "mente", c: -1 }, { t: "Decirle lo que ves de verdad", ir: "verdade", c: 2 }] },
            mente: { l: "carnaval", f: [["Patrick", "Los espíritus están cansados, señora. Vuelva mañana. Y pasado mañana."], ["Narrador", "Paga. Se va dando las gracias. No eres capaz de mirar el dinero."]], ir: "trailer" },
            verdade: { l: "carnaval", f: [["Patrick", "Usted ya sabe dónde está. Lo tiene en el bolso. Le mandó la postal porque quiere que vaya."], ["Narrador", "Se queda quieta. Después te abraza con tanta fuerza que se te cae la venda. Y se va sin pagar."]], ir: "trailer" },
            trailer: { l: "noite", f: [["Narrador", "En la caravana, por la noche. Tu padre cuenta el dinero en silencio. Poco, hoy."], ["Alex", "La compasión no paga la gasolina, chaval."]], e: [{ t: "Pedirle perdón a tu padre", ir: "desculpa" }, { t: "Decirle que un día usarás esto para ayudar a alguien", ir: "promessa", c: 1 }] },
            desculpa: { l: "noite", f: [["Patrick", "Perdona, papá. Mañana sigo el código."], ["Alex", "Buen chico."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            promessa: { l: "noite", f: [["Patrick", "Un día voy a usar esto para ayudar a alguien. De verdad."], ["Alex (riendo)", "¿Ayudar? Chaval, nadie paga para que le ayuden. Pagan para que les engañen con estilo."], ["Patrick (pensando)", "Se equivoca. Todavía no sé cómo demostrarlo. Pero se equivoca."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "carnaval", fim: { tipo: "bom", selo: "NIÑO PRODIGIO", t: "La postal", x: "Fue la primera vez que leyó a alguien para devolver algo, y no para quitar. Lo olvidaría durante veinte años. Hasta que una agente bajita y con carácter, en un despacho de Sacramento, le preguntó por qué hacía lo que hacía." } },
            fimMedio: { l: "noite", fim: { tipo: "medio", selo: "VEINTE DÓLARES", t: "La lección del padre", x: "Aprendió la lección que quería su padre. Tardaría veinte años, una fortuna y una tragedia en empezar a desaprenderla." } },
        },
    },
    {
        id: "x_teresa", n: 2, extra: true, titulo: "La mayor", ponto: "Teresa, 12 años", medidor: "Fuerza",
        resumo: "Chicago. Su madre se fue hace una semana. Tres hermanos, una nevera casi vacía y una niña que se despierta antes que el despertador.", pistas: {},
        nos: {
            inicio: { l: "cozinha", f: [["Narrador", "Chicago, seis de la mañana. Hace una semana del entierro. Papá volvió tarde otra vez y sigue durmiendo."], ["Teresa (pensando)", "Tres niños. Huevos, harina, medio litro de leche. Mamá sabía hacer que llegara. Voy a aprender."]], e: [{ t: "Hacer tortitas, como hacía mamá", ir: "panqueca", c: 1 }, { t: "Cereales y listo", ir: "cereal" }] },
            panqueca: { l: "cozinha", f: [["Narrador", "La primera tanda se quema. La segunda queda cruda por dentro. La tercera sale bien, más o menos."], ["Tommy", "Están mejor que las de mamá."], ["Teresa (pensando)", "Es mentira. Tiene siete años y miente fatal. Nunca voy a olvidar que me mintió así."]], ir: "escola" },
            cereal: { l: "cozinha", f: [["Narrador", "Cuatro cuencos, el resto de la leche repartida a partes iguales, y el tuyo con menos. Nadie se fija. Lo prefieres así."]], ir: "escola" },
            escola: { l: "casa", f: [["Narrador", "En la puerta, Tommy se planta. No quiere ir al colegio. Empieza a llorar, ese llanto de quien se ha aguantado toda la semana."], ["Tommy", "Quiero a mamá."]], e: [{ t: "Ser firme: \"Mochila. Ya.\"", ir: "firme" }, { t: "Sentarte en el suelo con él", ir: "chao", c: 1 }] },
            firme: { l: "casa", f: [["Teresa", "Mochila. Ya. Vamos a llegar tarde."], ["Narrador", "Funciona. Va. Pero no te habla en todo el camino, y eso pesa más que su mochila, que acabas llevando tú."]], ir: "bilhete" },
            chao: { l: "casa", f: [["Narrador", "Te sientas en el suelo de la entrada, con uniforme y todo."], ["Teresa", "Yo también. Mira: te llevo hasta la puerta del colegio todos los días. Y te recojo. ¿Trato?"], ["Tommy", "¿Todos los días?"], ["Teresa", "Todos los días. Te lo prometo."]], ir: "bilhete" },
            bilhete: { l: "cozinha", f: [["Narrador", "Por la noche, una nota del colegio: excursión, hace falta la firma del responsable. Papá está dormido en el sofá, con la botella en el suelo al lado."]], e: [{ t: "Imitar la firma de tu padre", ir: "imita" }, { t: "Firmar con tu propio nombre, como responsable", ir: "propria", c: 1 }] },
            imita: { l: "cozinha", f: [["Narrador", "Practicas su firma en un papel en sucio, diez veces. A la undécima queda perfecta. Te vuelves buena en eso. Demasiado buena."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            propria: { l: "cozinha", f: [["Narrador", "Escribes con tu mejor letra: \"Responsable: Teresa Lisbon.\" Te quedas mirándolo un buen rato. Parece correcto e incorrecto a la vez."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "RESPONSABLE", t: "Pedir ayuda", x: "La maestra te llama al final de la clase. No te riñe. Te pregunta cómo estás, y espera la respuesta. Así descubres que pedir ayuda no es debilidad. Lo olvidarás durante veinticinco años, hasta que un consultor rubio e irritante te lo recuerde." } },
            fimMedio: { l: "casa", fim: { tipo: "medio", selo: "SOLA", t: "Nadie se dio cuenta", x: "Te encargas de todo. Sola. Nadie se da cuenta de nada. Ahí aprendiste a no dejar que nadie se diera cuenta. Pasaría mucho tiempo hasta que alguien se diera cuenta de todos modos." } },
        },
    },
    {
        id: "x_regra", n: 3, extra: true, titulo: "Regla número doce", ponto: "Cho", medidor: "Paciencia de Cho",
        resumo: "En el CBI está prohibido salir con alguien de la misma unidad. Rigsby y Van Pelt creen que nadie lo sabe. Cho lo sabe. Cho siempre lo sabe.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Lunes, ocho y media. Estás leyendo en tu mesa. Llega Rigsby. Treinta segundos después, Van Pelt. Los dos con vasos de la misma cafetería, que está a veinte minutos de casa de cualquiera de ellos."], ["Jane (pasando)", "Buenos días, Cho. Bonito día para observar la naturaleza, ¿no crees?"]], e: [{ t: "Ignorarlo y pasar la página", ir: "ignora", c: 1 }, { t: "Comentar lo de los vasos", ir: "copos" }] },
            ignora: { l: "escritorio", f: [["Narrador", "Pasas la página. Jane parece decepcionado. No te importa. Rara vez te importa lo que decepciona a Jane."]], ir: "tocaia" },
            copos: { l: "escritorio", f: [["Cho", "Misma cafetería."], ["Rigsby", "Coincidencia."], ["Cho", "Dos veces por semana. Desde hace tres meses."], ["Narrador", "Rigsby se pone del color del vaso de café. Van Pelt de repente necesita ir al baño urgentemente."]], ir: "tocaia" },
            tocaia: { l: "lanchonete", f: [["Narrador", "Vigilancia en una cafetería. Lisbon mandó a Rigsby y Van Pelt hacerse pasar por pareja en una mesa. Resultan demasiado convincentes."], ["Jane (en el coche, a tu lado)", "Veinte dólares a que se besan antes de que llegue el sospechoso."]], e: [{ t: "Apostar en contra", ir: "aposta" }, { t: "\"Yo no apuesto sobre compañeros.\"", ir: "recusa", c: 1 }] },
            aposta: { l: "lanchonete", f: [["Cho", "Hecho."], ["Narrador", "Diez minutos después, Van Pelt le arregla el cuello a Rigsby. Se toma su tiempo. Jane tiende la mano. Pagas sin apartar los ojos de la puerta."], ["Cho", "No ha sido un beso."], ["Jane", "Ha sido peor. Ha sido cariño."]], ir: "chefe" },
            recusa: { l: "lanchonete", f: [["Cho", "Yo no apuesto sobre compañeros."], ["Jane", "Qué noble. Sabes que iba a ganar."], ["Cho", "Por eso también."]], ir: "chefe" },
            chefe: { l: "escritorio", f: [["Narrador", "Al día siguiente, la jefa de la división te llama a su despacho. Puerta cerrada."], ["Hightower", "Agente Cho. ¿Hay alguna relación en su equipo de la que yo debería estar al tanto?"]], e: [{ t: "Mentir con cara de piedra", ir: "pedra", c: 1 }, { t: "Responder con otra pregunta", ir: "pergunta" }] },
            pedra: { l: "escritorio", f: [["Cho", "No, señora."], ["Hightower", "Interesante. No ha parpadeado."], ["Cho", "Rara vez parpadeo, señora."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            pergunta: { l: "escritorio", f: [["Cho", "¿Por qué quiere saberlo, señora?"], ["Hightower", "Porque medio edificio ya lo sabe, agente. Solo estoy viendo quién me va a mentir."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "ICEMAN", t: "No sé de qué me hablas", x: "Más tarde, Rigsby intenta darte las gracias. \"No sé de qué me hablas\", dices, sin levantar la vista. Al día siguiente aparece un libro nuevo en tu mesa, con una nota de Van Pelt: \"Para las vigilancias.\" Es un buen libro. No se lo dices a nadie." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "SECRETO A VOCES", t: "Medio edificio", x: "La jefa ya lo sabía. Todo el mundo lo sabía. El único secreto bien guardado del CBI sigue siendo el que Lisbon y Jane fingen que no existe. Por ese, ni Hightower pregunta." } },
        },
    },
    {
        id: "x_sofa", n: 4, extra: true, titulo: "Cómo llegó el sofá", ponto: "Jane", medidor: "Encanto",
        resumo: "Las primeras semanas de Jane en el CBI. No hay mesa para él. Decide resolverlo a su manera.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Primeras semanas en el CBI. No tienes mesa, apenas tienes credencial y te pasas el día sentado en el borde de la mesa de Lisbon."], ["Minelli", "Teresa, búscale a este hombre un sitio que no sea tu mesa."], ["Jane (pensando)", "En el almacén de pruebas hay un sofá de cuero incautado a un abogado corrupto. Sale a subasta el mes que viene. Es perfecto. Cruje en el sitio justo."]], e: [{ t: "Pedirle el sofá a Lisbon", ir: "pede" }, { t: "Convencer directamente a Minelli", ir: "minelli", c: 1 }] },
            pede: { l: "escritorio", f: [["Lisbon", "No."], ["Jane", "Has dicho que no con la boca. El resto de ti ha dicho quizá."], ["Lisbon", "El resto de mí también ha dicho que no. Más alto."]], ir: "deposito" },
            minelli: { l: "escritorio", f: [["Jane", "Trucha arcoíris. El fin de semana. Y se le escapó una grande, por la cara que pone cuando mira por la ventana."], ["Minelli", "¿Cómo lo sabe?"], ["Jane", "Tiene una revista de pesca en el cajón y un anzuelo en la chaqueta. El resto fue la cara."], ["Narrador", "Minelli firma la solicitud solo para que dejes de hablar de truchas."]], ir: "deposito" },
            deposito: { l: "noite", f: [["Narrador", "Almacén de pruebas, al final de la tarde. El encargado, un hombre llamado Gus, se cruza de brazos delante del sofá."], ["Gus", "Eso es una prueba de un caso. No sale de aquí sin papeles."]], e: [{ t: "Un truco con una moneda", ir: "moeda", c: 1 }, { t: "Decir la verdad", ir: "verdade", c: 2 }] },
            moeda: { l: "noite", f: [["Narrador", "La moneda desaparece de tu mano y aparece detrás de la oreja de Gus. Después en su bolsillo. Después en su café."], ["Gus (riendo)", "Vale, vale. El caso se cerró la semana pasada de todos modos. Llévatelo."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            verdade: { l: "noite", f: [["Jane", "No duermo, Gus. Desde hace tiempo. Necesito un sitio donde pueda cerrar los ojos y oír a gente trabajando cerca."], ["Narrador", "Gus te mira un buen rato. Después coge una carretilla."], ["Gus", "Mi mujer murió hace tres años. Duermo con la tele encendida. Llévatelo."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "SOFÁ", t: "La primera siesta", x: "El sofá llega a la planta un lunes por la mañana. Lisbon grita durante diez minutos. Por la noche, pasa por la sala y te ve dormido en él, por primera vez desde que llegaste. Apaga la luz y deja la puerta entornada. Nunca vuelve a sacar el tema." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "SILLA", t: "Una silla de plástico", x: "Te dan una silla de plástico y un rincón junto a la fotocopiadora. Un año después el sofá aparece de todos modos. Nadie sabe cómo. Lisbon deja de preguntar." } },
        },
    },
    {
        id: "x_leitura", n: 5, extra: true, titulo: "Clase de lectura en frío", ponto: "Van Pelt", medidor: "Lectura",
        resumo: "Jane promete enseñar a Van Pelt a leer a la gente. La clase es en una cafetería. El examen final es la jefa.", pistas: {},
        nos: {
            inicio: { l: "lanchonete", f: [["Jane", "La lectura en frío, Grace, es solo prestar atención a lo que la gente grita sin abrir la boca. Elige a alguien."], ["Van Pelt", "La camarera."], ["Narrador", "Una marca blanca en el dedo anular. Zapatillas nuevas. Un número de teléfono escrito con bolígrafo en la mano."]], e: [{ t: "Rompió un compromiso hace poco", ir: "certo1", c: 1 }, { t: "Lleva muchos años casada", ir: "errado1" }] },
            certo1: { l: "lanchonete", f: [["Jane", "Muy bien. La marca sigue blanca, así que el anillo salió hace poco. Zapatillas nuevas: está cambiando de vida. El número en la mano es de un agente inmobiliario, no de un novio. Está buscando piso."], ["Van Pelt", "¿Cómo sabes que es un agente inmobiliario?"], ["Jane", "Escribió \"2 habitaciones\" debajo."]], ir: "q2" },
            errado1: { l: "lanchonete", f: [["Jane", "Casi. Tras años casada el anillo no sale, y la marca se hace profunda. La suya es reciente. Alguien devolvió un anillo hace poco."], ["Van Pelt", "Qué triste."], ["Jane", "O qué alivio. Fíjate en las zapatillas nuevas."]], ir: "q2" },
            q2: { l: "lanchonete", f: [["Jane", "Ahora el hombre de traje en la barra."], ["Narrador", "Traje nuevo, todavía con la etiqueta del sastre en el forro. Zapatos gastados en el talón. Mira el reloj cada dos minutos."]], e: [{ t: "Va a una entrevista de trabajo y está nervioso", ir: "certo2", c: 1 }, { t: "Es un abogado de éxito", ir: "errado2" }] },
            certo2: { l: "lanchonete", f: [["Jane", "¡Eso! Traje comprado para hoy, zapatos de diario. Y el reloj: no llega tarde, llega pronto y con miedo."], ["Narrador", "Jane se levanta, va hasta el hombre y le endereza la corbata sin decir nada. El hombre se va sonriendo."]], ir: "prova" },
            errado2: { l: "lanchonete", f: [["Jane", "Un abogado de éxito no lleva traje con etiqueta y zapatos gastados. Compró el traje para hoy. Es una entrevista."], ["Van Pelt", "Vale, lo pillo. El detalle que no encaja cuenta una historia."]], ir: "prova" },
            prova: { l: "escritorio", f: [["Jane", "Examen final: la jefa. Hoy está de buen humor. ¿Por qué?"], ["Narrador", "Lisbon en su despacho, firmando papeles y tarareando. En la mesa, una taza de té que no es suya, todavía humeante."]], e: [{ t: "Resolvió un caso difícil", ir: "e3" }, { t: "Alguien le dejó té en la mesa", ir: "c3", c: 1 }, { t: "Ganó algo", ir: "e3" }] },
            e3: { l: "escritorio", f: [["Jane", "Mmm. No. Mira la mesa. Mira lo que hay en la mesa que no suele haber."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            c3: { l: "escritorio", f: [["Van Pelt", "Alguien le dejó té. Odia el té. Pero se lo está bebiendo."], ["Jane", "Excelente. Lectura perfecta."], ["Van Pelt", "Espera. ¿Quién dejó el té?"], ["Jane", "Ni idea."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "APROBADA", t: "Algunos secretos no son míos", x: "\"Fuiste tú quien dejó el té\", dice Van Pelt. Jane sonríe. \"La lectura en frío tiene límites, Grace. Algunos secretos no son míos para contarlos.\" \"Ese es tuyo.\" \"Por eso mismo.\"" } },
            fimMedio: { l: "lanchonete", fim: { tipo: "medio", selo: "RECUPERACIÓN", t: "Deberes", x: "Jane le pone deberes: observar a tres desconocidos al día y apuntar lo que no encaja. Van Pelt lo hace a rajatabla durante una semana. La segunda semana, se da cuenta de que Rigsby compra dos cafés. Ya sabía por qué." } },
        },
    },
    {
        id: "x_ilha", n: 6, extra: true, titulo: "Dos años de arena", ponto: "Jane y Lisbon", medidor: "Valor",
        resumo: "Una isla sin extradición, un té malo y una carta a la semana para Washington. Spoiler de la 6.ª temporada.",
        aviso: "Spoiler de la 6.ª temporada", requer: () => arcoFeitos() >= 3 ? "" : `termina 3 capítulos de Jane & Lisbon (${arcoFeitos()}/3)`, pistas: {},
        nos: {
            inicio: { l: "praia", f: [["Narrador", "Una isla pequeña en Sudamérica, sin tratado de extradición. Llevas año y medio aquí. Tu español sigue siendo pésimo, y el té de aquí también."], ["Jane (pensando)", "Carta número setenta y dos. Nunca sé cómo empezar. Siempre empiezo con el tiempo, como un viejo."]], e: [{ t: "Escribir sobre el tiempo, la pesca, los vecinos", ir: "tempo" }, { t: "Escribir lo que sientes", ir: "sente", c: 2 }] },
            tempo: { l: "praia", f: [["Carta", "Querida Lisbon, ha vuelto a llover. El pescador de la casa de al lado cree que soy espía. Le dejo creerlo. El pescado es bueno. El té es un crimen contra la humanidad."], ["Jane (pensando)", "Seguro. Ligero. Cobarde."]], ir: "envia" },
            sente: { l: "praia", f: [["Carta", "Querida Lisbon, echo de menos tu voz diciéndome que pare. Aquí nadie me dice que pare. No sabía que lo necesitaba."], ["Narrador", "Arrugas el papel. Lo alisas. Lo vuelves a leer. No cambias nada."]], ir: "envia" },
            envia: { l: "praia", f: [["Narrador", "La carta no va por correo. Va de mano en mano, por viejos amigos de la feria ambulante, que saben hacer llegar cosas sin dejar rastro."], ["Amigo de la feria", "¿Esta va así, Patrick? ¿O la quieres cambiar por una más ligera, como la otra vez?"]], e: [{ t: "Mandarla tal cual", ir: "manda", c: 1 }, { t: "Cambiarla por una más ligera", ir: "troca" }] },
            manda: { l: "praia", f: [["Jane", "Mándala así."], ["Narrador", "Se guarda la carta en el bolsillo interior. Te quedas mirando cómo desaparece el barco. Por primera vez en año y medio, quieres estar en el barco."]], ir: "lisbon" },
            troca: { l: "praia", f: [["Narrador", "Le das otra, sobre el tiempo. La de verdad se queda en una lata de galletas debajo de la cama, junto a las otras que nunca enviaste."]], ir: "lisbon" },
            lisbon: { l: "casa", f: [["Narrador", "Washington. Un pueblo donde el mayor delito es el robo de bicicletas. Lisbon, jefa de policía, llega a casa y encuentra un sobre sin remitente bajo la puerta."], ["Lisbon (pensando)", "No deja dirección. No puedo contestar. Él lo sabe. Es a propósito, para que no pueda pedirle que vuelva."]], e: [{ t: "Leerla otra vez, despacio", ir: "rele", c: 1 }, { t: "Guardarla en la caja de zapatos sin releerla", ir: "caixa" }] },
            rele: { l: "casa", f: [["Narrador", "La vuelves a leer, sentada en el sofá, despacio. Después la guardas en la caja de zapatos, con las demás. Ya son muchas. La caja ya no cierra bien."]], se: { conf: 3, sim: "fimBom", nao: "fimMedio" } },
            caixa: { l: "casa", f: [["Narrador", "La guardas sin releerla. Si la relees, querrás contestar. Y no hay adónde."]], se: { conf: 3, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "praia", fim: { tipo: "bom", selo: "CORREO", t: "Adónde", x: "La carta termina así: \"Todavía no sé volver. Pero sé adónde.\" Meses después, cuando por fin vuelve, lo primero que ella le da no es un abrazo. Es un par de calcetines. Él lo entiende todo." } },
            fimMedio: { l: "casa", fim: { tipo: "medio", selo: "SIN REMITENTE", t: "La caja", x: "La caja de zapatos está en el estante de arriba del armario, donde no tiene que mirarla. La mira de todos modos. Cada noche." } },
        },
    },
    {
        id: "x_academia", n: 7, extra: true, titulo: "La más bajita de la clase", ponto: "Teresa, 22 años", medidor: "Determinación",
        resumo: "Academia de policía. El instructor dice delante de todos que es demasiado pequeña para el trabajo.", pistas: {},
        nos: {
            inicio: { l: "academia", f: [["Narrador", "Academia de policía, primera semana. Cuarenta reclutas en fila. Eres la más bajita, por unos quince centímetros."], ["Instructor Briggs", "Lisbon. Sabe que ahí fuera nadie va a esperar a que crezca, ¿verdad?"], ["Teresa (pensando)", "Crié a tres hermanos. Sé exactamente cuánto espacio ocupo. Y sé cuánto aguanto."]], e: [{ t: "Responder a la altura", ir: "responde" }, { t: "Callarte y demostrarlo en el entrenamiento", ir: "calada", c: 1 }] },
            responde: { l: "academia", f: [["Teresa", "Con todo respeto, señor, usted tampoco está esperando. Ya ha empezado a subestimarme."], ["Narrador", "Alguien se ríe al fondo de la fila. Briggs no."], ["Instructor Briggs", "Veinte vueltas. Ya. Toda la clase mira."]], ir: "pista" },
            calada: { l: "academia", f: [["Teresa", "Sí, señor."], ["Narrador", "Te tragas la respuesta. Se convertirá en combustible."]], ir: "pista" },
            pista: { l: "academia", f: [["Narrador", "Prueba de carrera de obstáculos. El muro de dos metros tumba a media clase. No tienes altura para llegar arriba de una vez."]], e: [{ t: "Tomar carrerilla y usar la pared lateral como escalón", ir: "parede", c: 1 }, { t: "Intentarlo a la fuerza, una y otra vez", ir: "forca" }] },
            parede: { l: "academia", f: [["Narrador", "Corres en diagonal, pisas la pared lateral y usas el impulso para llegar al borde. Pasas. No fue bonito. Fue rápido."], ["Instructor Briggs (tomando notas)", "Eso aquí no lo ha enseñado nadie."], ["Teresa", "A mí no me ha enseñado nadie nada, señor. Solo presto atención."]], ir: "cola" },
            forca: { l: "academia", f: [["Narrador", "Al quinto intento, con las manos despellejadas, pasas. La clase ya se había ido a comer. Briggs se quedó a mirar."]], ir: "cola" },
            cola: { l: "academia", f: [["Narrador", "La víspera del examen escrito. El compañero de cuarto del recluta Danvers aparece con las respuestas robadas del despacho de los instructores."], ["Danvers", "Todo el mundo las va a usar, Lisbon. Si no las usas, te quedas atrás."]], e: [{ t: "Negarte y estudiar toda la noche", ir: "recusa", c: 1 }, { t: "Contárselo al instructor", ir: "conta" }] },
            recusa: { l: "academia", f: [["Narrador", "Estudias hasta las cuatro de la mañana. En el examen, Briggs cambia todas las preguntas en el último momento. Suspende media clase. Tú no."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            conta: { l: "academia", f: [["Narrador", "Llamas a la puerta de Briggs. Lo escucha todo, sin ninguna expresión."], ["Instructor Briggs", "Ya lo sabía. Quería ver quién llamaba a esta puerta."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "academia", fim: { tipo: "bom", selo: "PRIMERA DE LA PROMOCIÓN", t: "Quince centímetros", x: "En la graduación, eres la primera de la promoción. Briggs te estrecha la mano y dice en voz baja: \"Quince centímetros, Lisbon. Era lo único que me faltaba para equivocarme.\" Años después, un consultor rubio descubrirá esta historia y la usará contra ti en cada discusión. Le dejarás." } },
            fimMedio: { l: "academia", fim: { tipo: "medio", selo: "APROBADA", t: "Aprobada", x: "Apruebas. A mitad de la clase, sin hacer ruido. Pero apruebas. Y aprendes la regla que seguirás el resto de tu carrera: nadie necesita que le caigas bien. Necesitan confiar en ti." } },
        },
    },
    {
        id: "x_chefia", n: 8, extra: true, titulo: "El primer equipo", ponto: "Lisbon", medidor: "Mando",
        resumo: "El primer día de Lisbon como jefa de equipo en el CBI. Antes de Jane. Antes de que todo se complicara.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "CBI, lunes, siete de la mañana. Un despacho vacío, una placa nueva en la puerta: Agente Sénior Teresa Lisbon."], ["Minelli", "Tienes tres plazas y una semana, Teresa. Elige bien. Un mal equipo acaba con carreras."], ["Lisbon (pensando)", "Tres carpetas en la mesa. Solo necesito una cosa de cada uno: que no me mienta."]], ir: "cho" },
            cho: { l: "escritorio", f: [["Narrador", "Primera entrevista: un exmilitar con cara impasible. En su ficha, una nota sobre una banda en la adolescencia."], ["Lisbon", "¿Por qué debería contratar a alguien con ese pasado?"], ["Cho", "Porque nunca he ocultado ese pasado. Está en la ficha porque lo puse yo."]], e: [{ t: "Contratarlo en el acto", ir: "chosim", c: 1 }, { t: "Pedir más referencias", ir: "chotalvez" }] },
            chosim: { l: "escritorio", f: [["Lisbon", "Empiezas mañana."], ["Cho", "Vale."], ["Narrador", "Se va. Te das cuenta de que no ha sonreído ni una vez. Te das cuenta también de que confías en él por completo. Ninguna de las dos cosas cambiará nunca."]], ir: "caso" },
            chotalvez: { l: "escritorio", f: [["Narrador", "Las referencias llegan en dos días, todas iguales: el hombre más fiable que han conocido. Lo contratas. Nunca te pregunta por qué tardaste."]], ir: "caso" },
            caso: { l: "noite", f: [["Narrador", "Primer caso del nuevo equipo: un atraco que acabó en muerte. El fiscal quiere un culpable para el viernes. Hay un sospechoso fácil: un chico con antecedentes que estaba cerca."], ["Fiscal", "Firma el informe, Lisbon. Todos contentos."]], e: [{ t: "Firmar y seguir adelante", ir: "assina", c: -1 }, { t: "Pedir una semana más", ir: "semana", c: 2 }] },
            assina: { l: "noite", f: [["Narrador", "Firmas. El jueves siguiente, Cho te pone una carpeta en la mesa: la coartada del chico era cierta. Tenéis que deshacerlo todo."], ["Lisbon (pensando)", "Nunca más. Nunca más firmo con prisas."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            semana: { l: "noite", f: [["Lisbon", "Una semana. Si me equivoco, se lo explico yo misma al fiscal general."], ["Narrador", "El viernes, Cho encuentra al verdadero culpable: el socio de la víctima. El fiscal nunca da las gracias. Minelli sí."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "EQUIPO", t: "La regla", x: "Esa noche escribes en un pósit y lo pegas debajo del cajón: \"Nadie es culpable porque convenga.\" Diez años después, un consultor encuentra el pósit buscando azúcar en tu mesa. No dice nada. Pero pega otro al lado: \"De acuerdo. J.\"" } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "APRENDIZAJE", t: "Por las malas", x: "El equipo sobrevive a su primer caso, pero aprendes por las malas. Cho nunca menciona el error. Solo empieza a traer las carpetas de coartadas antes de que se las pidas." } },
        },
    },
    {
        id: "x_folga", n: 9, extra: true, titulo: "Día libre", ponto: "Lisbon", medidor: "Paciencia",
        resumo: "Por primera vez en ocho meses, Lisbon se ha cogido un sábado libre. Tiene planes. Jane también.", pistas: {},
        nos: {
            inicio: { l: "casa", f: [["Narrador", "Sábado, nueve de la mañana. Te has despertado sin despertador. Ropa vieja, café, un libro que te espera desde hace un año."], ["Narrador", "Suena el timbre."], ["Jane (al otro lado de la puerta)", "¡Lisbon! He traído cruasanes. Y un problema."]], e: [{ t: "Fingir que no estás en casa", ir: "finge" }, { t: "Abrir la puerta", ir: "abre", c: 1 }] },
            finge: { l: "casa", f: [["Jane", "He oído la cafetera. Y respiras más fuerte cuando estás molesta."], ["Narrador", "Abres la puerta solo para fulminarlo con la mirada. Entra antes de que puedas cerrar."]], ir: "problema" },
            abre: { l: "casa", f: [["Lisbon", "Tienes cinco minutos y me quedo con los cruasanes."], ["Jane", "Justo."]], ir: "problema" },
            problema: { l: "casa", f: [["Jane", "El problema es que no sabes tomarte un día libre. He venido a enseñarte. Primera lección: nada de trabajo."], ["Lisbon", "Estás aquí. Tú eres trabajo."], ["Jane", "Yo soy ocio, Lisbon. Solo que aún no lo has aceptado."]], e: [{ t: "Echarlo con educación", ir: "expulsa" }, { t: "Dejar que se quede, con reglas", ir: "fica", c: 1 }] },
            expulsa: { l: "casa", f: [["Narrador", "Lo empujas fuera, con cruasanes y todo. Cierras la puerta. Abres el libro. Lees la misma línea seis veces."], ["Lisbon (pensando)", "Genial. Ahora estoy pensando adónde ha ido."]], ir: "tarde" },
            fica: { l: "casa", f: [["Lisbon", "Puedes quedarte si no hablas de ningún caso y no lees mi estantería."], ["Jane", "Tienes tres novelas de misterio y todas tienen el final marcado con bolígrafo. Lees el final primero."], ["Lisbon", "¡Te he dicho que no leas la estantería!"], ["Jane", "Perdona. Ya apago."]], ir: "tarde" },
            tarde: { l: "chuva", f: [["Narrador", "La tarde se vuelve lluvia. Suena tu teléfono: Cho. Un cadáver en Davis. Miras el teléfono. Miras la ventana."]], e: [{ t: "Contestar, claro", ir: "atende" }, { t: "Dejar que suene una vez, solo una", ir: "deixa", c: 1 }] },
            atende: { l: "chuva", f: [["Lisbon", "Lisbon. Voy para allá."], ["Narrador", "En la escena del crimen, Jane ya está allí, apoyado en el coche patrulla, con un cruasán guardado en una servilleta para ti."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            deixa: { l: "chuva", f: [["Narrador", "Suena una vez. Dos. Contestas al tercer tono. Pero durante dos tonos enteros tuviste un sábado libre."], ["Narrador", "En la escena del crimen, Jane ya está allí, con un cruasán guardado en una servilleta para ti."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "chuva", fim: { tipo: "bom", selo: "DÍA LIBRE", t: "Lección dos", x: "\"Segunda lección del día libre\", dice, dándote el cruasán. \"Cuando no puedas tener el día, ten el momento.\" Te comes el cruasán de pie bajo la lluvia, junto a un cadáver, y es lo mejor de tu sábado." } },
            fimMedio: { l: "chuva", fim: { tipo: "medio", selo: "DE GUARDIA", t: "El próximo sábado", x: "El caso dura todo el fin de semana. El lunes aparece en tu mesa un vale por un día libre dibujado a mano, firmado \"Departamento de Ocio, Patrick Jane, director\". Lo guardas en el cajón. Todavía no lo has usado." } },
        },
    },
    {
        id: "x_tv", n: 10, extra: true, titulo: "El vidente de la tele", ponto: "Jane, antes de todo", medidor: "Humildad",
        resumo: "Los Ángeles, años antes del CBI. Patrick Jane es el médium más famoso de la televisión. Y cree que lo puede todo.", pistas: {},
        nos: {
            inicio: { l: "estudio", f: [["Narrador", "Un plató de televisión, focos calientes, público lleno. Eres el médium del momento. Trajes caros, sonrisa perfecta, una casa en Malibú."], ["Presentadora", "Patrick, la señora de la tercera fila perdió a su marido. ¿Tiene él un mensaje para ella?"], ["Jane (pensando)", "Alianza en el dedo equivocado, foto arrugada en el bolso, perfume de hombre en la bufanda. Quiere oír que él la perdona. Puedo darle eso. Con una pizca de drama, da para una sección entera."]], e: [{ t: "Hacer el espectáculo completo", ir: "show", c: -1 }, { t: "Decirle solo lo que necesita, sin drama", ir: "simples", c: 1 }] },
            show: { l: "estudio", f: [["Narrador", "Cierras los ojos, haces temblar la mano, bajas la voz. El público contiene la respiración. La señora llora. La audiencia sube dos puntos."], ["Productor (al oído)", "Perfecto. Repítelo la semana que viene."]], ir: "casa" },
            simples: { l: "estudio", f: [["Jane", "Él diría que no hay nada que perdonar. Y que es hora de volver a llevar la alianza en la mano correcta."], ["Narrador", "Sonríe entre lágrimas. El público aplaude educadamente. El productor hace una mueca."]], ir: "casa" },
            casa: { l: "casa", f: [["Narrador", "Malibú, tarde por la noche. Tu mujer, Angela, espera en la cocina. Tu hija duerme arriba."], ["Angela", "Podrías parar, Patrick. Tenemos suficiente. Eres bueno de verdad entendiendo a la gente. Podrías hacer algo honesto con eso."]], e: [{ t: "Reírte y decir que nadie paga por la honestidad", ir: "ri" }, { t: "Prometer pensarlo", ir: "pensa", c: 1 }] },
            ri: { l: "casa", f: [["Jane", "Nadie paga por la honestidad, cariño. Pagan por la esperanza."], ["Angela", "¿Y quién paga por la tuya?"], ["Narrador", "Sube a dormir. Te quedas en la cocina, con su frase suspendida en el aire."]], ir: "convite" },
            pensa: { l: "casa", f: [["Jane", "Lo voy a pensar. De verdad."], ["Angela", "Llevas dos años diciendo eso."], ["Jane", "Esta vez he dicho \"de verdad\"."], ["Narrador", "Se ríe y te besa la frente. Casi te crees a ti mismo."]], ir: "convite" },
            convite: { l: "estudio", f: [["Narrador", "Días después, el productor tiene una propuesta: un especial en directo sobre un asesino en serie que la policía no consigue atrapar. Harías un perfil de él en la tele."], ["Productor", "Audiencia récord. Solo tienes que parecer seguro."]], e: [{ t: "Aceptar", ir: "aceita" }, { t: "Rechazarlo e irte a casa pronto", ir: "recusa", c: 2 }] },
            aceita: { l: "estudio", fim: { tipo: "ruim", selo: "EN DIRECTO", t: "Una frase de más", x: "Aceptas. Hablas demasiado, demasiado seguro, delante de millones de personas. Todavía no lo sabes, pero esa noche te costará todo lo que amas. Es la única historia de esta carpeta que no tiene un final feliz posible, porque la serie ya contó cómo termina." } },
            recusa: { l: "casa", se: { conf: 3, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "casa", fim: { tipo: "bom", selo: "UNA NOCHE MÁS", t: "Lo que pudo haber sido", x: "En este archivo, dices que no. Llegas pronto a casa, haces tortitas para cenar solo para ver reír a tu hija, y duermes con la ventana abierta. No es lo que pasó. Es lo que él imagina, a las tres de la mañana, en el sofá del CBI, cuando no puede dormir." } },
            fimMedio: { l: "casa", fim: { tipo: "medio", selo: "CASI", t: "Casi", x: "Dices que no, pero solo esta vez. El productor vuelve a llamar la semana siguiente. Sabes que acabarás diciendo que sí. Él también lo sabe." } },
        },
    },
    {
        id: "x_primeira", n: 11, extra: true, titulo: "La primera vez que la vio", ponto: "Jane", medidor: "Curiosidad",
        resumo: "El día en que Patrick Jane entró en el CBI, contado desde dentro de su cabeza.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Sacramento. Sigues siendo un hombre que no duerme, apenas come y solo piensa en una cosa: encontrar a quien destruyó a tu familia. El CBI investiga el caso. Necesitas entrar."], ["Jane (pensando)", "No necesito amigos aquí. Necesito acceso."]], ir: "ela" },
            ela: { l: "escritorio", f: [["Narrador", "La agente al mando cruza la sala hacia ti. Bajita, rápida, pelo recogido, crucifijo al cuello, placa en el cinturón."], ["Lisbon", "Tú eres Jane. El vidente de la tele."], ["Jane (pensando)", "Ya ha decidido que soy un fraude. Tiene razón. Es la primera persona en meses que me mira sin lástima."]], e: [{ t: "Leer su vida en voz alta, para impresionarla", ir: "le", c: -1 }, { t: "Admitir que no eres vidente", ir: "admite", c: 2 }] },
            le: { l: "escritorio", f: [["Jane", "Hermana mayor. Crio a sus hermanos. Católica, no practicante. Toma el café solo porque cree que el azúcar es debilidad."], ["Lisbon", "¿Has terminado?"], ["Jane", "No. También estás harta de hombres que hacen exactamente lo que acabo de hacer."], ["Narrador", "No sonríe. Pero no se va. Tomas nota."]], ir: "caso" },
            admite: { l: "escritorio", f: [["Jane", "Los videntes no existen. Solo presto atención a la gente. Mucha."], ["Lisbon", "Entonces, ¿por qué lo fingiste en la tele durante años?"], ["Jane", "Porque pagaban bien. Y porque era peor persona."], ["Narrador", "Te mira un buen rato. Después te tiende la mano."]], ir: "caso" },
            caso: { l: "noite", f: [["Narrador", "Primer caso juntos. Lo resuelves en una tarde, a tu manera: rompiendo tres reglas e irritando a dos sospechosos."], ["Lisbon", "No puedes hacer eso aquí. Hay procedimientos."]], e: [{ t: "Prometer seguir los procedimientos", ir: "promete" }, { t: "Decir la verdad: no los vas a seguir", ir: "verdade", c: 1 }] },
            promete: { l: "noite", f: [["Jane", "Lo prometo."], ["Lisbon", "Estás mintiendo."], ["Jane", "Sí. Pero ha sido una mentira educada."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            verdade: { l: "noite", f: [["Jane", "No los voy a seguir. Pero prometo avisarte antes de romper algo. Casi siempre."], ["Lisbon", "Casi siempre."], ["Jane", "Es la promesa más sincera que hago en años."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "PRIMER DÍA", t: "Acceso", x: "Esa noche, en el motel, escribes en el cuaderno: \"CBI: acceso conseguido.\" Y debajo, con una letra más pequeña que negarás haber escrito: \"Lisbon: impredecible. Investigar.\" Esa investigación te llevará diez años." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "TOLERADO", t: "Una semana de prueba", x: "Te da una semana de prueba. Pasas por los pelos. Dice que es por los resultados. Los dos fingís creerlo." } },
        },
    },
    {
        id: "x_natal", n: 12, extra: true, titulo: "Trucos de Navidad", ponto: "Jane", medidor: "Generosidad",
        resumo: "Nochebuena en el CBI vacío. Jane decide hacerle un regalo a cada miembro del equipo, usando lo único que sabe hacer.",
        requer: () => today() >= "2026-12-24" ? "" : `llega en ${dataBonita("2026-12-24")}`, pistas: {},
        nos: {
            inicio: { l: "festa", f: [["Narrador", "Veinticuatro de diciembre, seis de la tarde. La fiesta ha terminado. La planta está vacía, con restos de adornos y un árbol torcido."], ["Jane (pensando)", "Todos los años paso la noche aquí. Este año, al menos, les dejaré algo para que lo encuentren mañana."]], ir: "cho" },
            cho: { l: "escritorio", f: [["Narrador", "La mesa de Cho. Una pila de libros, todos de tapa dura, todos con el lomo intacto. Excepto uno, gastado de tanto releerlo."]], e: [{ t: "Un libro nuevo del mismo autor", ir: "cholivro", c: 1 }, { t: "Un marcapáginas con su frase favorita", ir: "chomarca", c: 1 }] },
            cholivro: { l: "escritorio", f: [["Narrador", "Dejas el libro nuevo encima de la pila, sin nota. Sabrá que fuiste tú. Fingirá que no lo sabe."]], ir: "rv" },
            chomarca: { l: "escritorio", f: [["Narrador", "Copias a mano la frase subrayada tres veces en el libro gastado y la dejas como marcapáginas. La guardará durante años."]], ir: "rv" },
            rv: { l: "escritorio", f: [["Narrador", "Las mesas de Rigsby y Van Pelt, una al lado de la otra. Una taza de café con pintalabios en el borde en la de él. Un envoltorio de caramelo de menta en la de ella."]], e: [{ t: "Dos entradas de cine en el mismo sobre", ir: "ingressos", c: 1 }, { t: "Regalos separados, para no delatar el secreto", ir: "separados" }] },
            ingressos: { l: "escritorio", f: [["Narrador", "Un sobre, dos entradas, sesión del domingo. Escrito delante: \"Para quien sepa usarlas.\" Discutirán sobre quién las dejó. Irán al cine juntos de todos modos."]], ir: "lisbon" },
            separados: { l: "escritorio", f: [["Narrador", "Una caja de dónuts para él, un libro de recetas vegetarianas para ella. Discreto. Educado. Un poco soso. A veces la discreción es el regalo."]], ir: "lisbon" },
            lisbon: { l: "noite", f: [["Narrador", "El despacho de Lisbon. Te paras en la puerta. Llevas un año pensando qué regalarle y nada parece adecuado."], ["Jane (pensando)", "No quiere cosas. Quiere que la gente se quede."]], e: [{ t: "Dejar una nota: \"Sigo aquí.\"", ir: "bilhete", c: 2 }, { t: "Dejar una bola de nieve cara", ir: "globo" }] },
            bilhete: { l: "noite", f: [["Narrador", "Un papel doblado, debajo de su teclado, donde solo ella lo encontrará: \"Un año más y sigo aquí. Feliz Navidad, Teresa.\""]], se: { conf: 4, sim: "fimBom", nao: "fimMedio" } },
            globo: { l: "noite", f: [["Narrador", "Una bola de nieve con una iglesita dentro. Es bonita. Le gustará. Pero sabes que no era eso."]], se: { conf: 4, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "FELIZ NAVIDAD", t: "Mañana de Navidad", x: "Por la mañana te despiertas en el sofá con una manta que no estaba ahí y una taza de té todavía caliente. En el platillo, una nota con su letra: \"Lo sé. Quédate.\"" } },
            fimMedio: { l: "amanhecer", fim: { tipo: "medio", selo: "REGALOS", t: "Nadie firmó", x: "Todos encuentran los regalos. Nadie comenta quién los dejó. Lisbon se pasa la mañana sonriéndole al ordenador y discutiendo contigo por cualquier cosa, que es su manera de dar las gracias." } },
        },
    },
    {
        id: "x_novato", n: 13, extra: true, avatar: true, titulo: "El primer día del novato", ponto: "Tú", medidor: "Instinto",
        resumo: "Eres el nuevo agente del equipo de Lisbon. Tu muñeco del Perfil entra en escena. Jane ya te está leyendo antes de que digas buenos días.", pistas: {},
        nos: {
            inicio: { l: "escritorio", ex: 0, f: [["Narrador", "CBI, ocho de la mañana. Tu primer día. Credencial nueva, zapatos apretados, un café que no te atreves a beber."], ["Lisbon", "Bienvenido al equipo. Regla número uno: si Jane te manda hacer algo, me preguntas a mí antes."], ["Jane (desde el sofá)", "Regla número dos: ella dirá que no. Hazlo igualmente."]], e: [{ t: "Reírte del chiste", ir: "ri" }, { t: "\"Sí, jefa. Pregunto antes.\"", ir: "chefe", c: 1 }] },
            ri: { l: "escritorio", ex: 0, f: [["Narrador", "Te ríes. Lisbon no. Jane te sonríe como quien acaba de ganar un aliado."], ["Lisbon", "Genial. Otro más."]], ir: "leitura" },
            chefe: { l: "escritorio", ex: 1, f: [["Tú", "Sí, jefa. Pregunto antes."], ["Lisbon", "¿Ves, Jane? Así se habla."], ["Jane", "Dale una semana."]], ir: "leitura" },
            leitura: { l: "escritorio", ex: 3, f: [["Jane", "Déjame adivinar. Llegaste media hora antes, te quedaste en el coche ensayando qué ibas a decir y te cambiaste de camisa dos veces."], ["Tú", "¿Cómo has...?"], ["Jane", "Todavía llevas la etiqueta de la segunda camisa en el cuello."]], e: [{ t: "Arrancar la etiqueta, torpemente", ir: "etiqueta" }, { t: "Leer a Jane a tu vez", ir: "devolve", c: 1 }] },
            etiqueta: { l: "escritorio", ex: 3, f: [["Narrador", "Arrancas la etiqueta. Cho, desde la mesa de al lado, te pasa unas tijeras sin apartar los ojos del libro."], ["Cho", "Le pasa a todo el mundo."], ["Jane", "A mí nunca me ha pasado."], ["Cho", "Tú no llevas etiquetas. No llevas ni calcetines."]], ir: "cena" },
            devolve: { l: "escritorio", ex: 2, f: [["Tú", "Y tú has dormido en ese sofá, te has tomado un té frío a las seis y ya has enfadado a la jefa antes de las ocho. Tienes azúcar en la manga y te está mirando torcido."], ["Narrador", "Silencio. Van Pelt casi se atraganta con el café. Rigsby da un golpe en la mesa."], ["Jane", "Ah, este me gusta."], ["Lisbon", "Genial. Ahora son dos."]], ir: "cena" },
            cena: { l: "vinha", ex: 1, f: [["Narrador", "Una hora después, tu primer caso: un hombre muerto entre las vides de un viñedo. Lisbon te manda examinar la escena antes que nadie."], ["Lisbon", "¿Qué ves?"]], e: [{ t: "\"Tiene los zapatos limpios. No vino andando hasta aquí.\"", ir: "sapatos", c: 2 }, { t: "\"Fue un atraco. La cartera ha desaparecido.\"", ir: "carteira" }] },
            sapatos: { l: "vinha", ex: 0, f: [["Lisbon", "Bien. ¿Y?"], ["Tú", "Entonces lo trajeron cargado. Alguien quiso que pareciera que murió aquí."], ["Jane (en voz baja, solo para ti)", "Y quien lo cargó cojeaba a la vuelta. Mira la huella derecha, más profunda. Pero no lo digas todavía. Deja que lo encuentre ella."]], ir: "final" },
            carteira: { l: "vinha", ex: 3, f: [["Lisbon", "La cartera está en el bolsillo de atrás. ¿Has mirado el bolsillo de atrás?"], ["Tú", "...Não, chefe."], ["Jane", "Nadie mira el primer día. Mira ahora los zapatos. Están limpios. ¿Qué te dice eso?"]], ir: "final" },
            final: { l: "amanhecer", ex: 0, se: { conf: 3, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "NOVATO PROMETEDOR", t: "Un sitio en el equipo", x: "Al final del día hay una taza en tu mesa con tu nombre escrito a mano, con la letra de Lisbon. Al lado, una taza de té, con la letra de Jane en el platillo: \"Bienvenido. Le caes bien. No le digas que te lo he dicho.\"" } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "EN FORMACIÓN", t: "Mañana otra vez", x: "Fallas más de lo que aciertas, pero el caso se cierra. A la salida, Lisbon dice: \"Mañana, a las ocho. Sin etiqueta en la camisa.\" Volverás. Todo el mundo vuelve." } },
        },
    },
];
function renderExtras() {
    const box = $("xLista");
    if (!box)
        return;
    const feitos = EXTRAS.filter(c => P.historia?.[c.id]).length;
    $("xN").textContent = `${feitos}/${EXTRAS.length}`;
    box.innerHTML = EXTRAS.map(c => {
        const reg = P.historia?.[c.id], fins = Object.values(c.nos).filter(n => n.fim).length, vistos = reg ? Object.keys(reg.fins).length : 0, falta = c.requer?.() || "";
        if (falta)
            return `<div class="xcard tranc">${ico("lock")}<div><b>${esc(c.titulo)}</b><small>${esc(c.ponto)}${c.aviso ? " · " + esc(c.aviso) : ""}</small><small class="xfalta">Para abrir: ${esc(falta)}</small></div></div>`;
        return `<button class="xcard ${reg ? "feito" : "novo"}" data-cap="${c.id}">${ico("clip")}<div><b>${esc(c.titulo)}</b><small>${esc(c.resumo)}</small><span class="xinfo">${esc(c.ponto)} · ${reg ? `${vistos}/${fins} finais` : "Nuevo"}</span></div></button>`;
    }).join("");
}
$("xLista").onclick = (e) => { const b = e.target.closest("button.xcard"); if (b)
    abrirCapitulo(b.dataset.cap); };
ACH.push(["lado1", "Fuera de pantalla", "Abre tu primer archivo no emitido"], ["lados", "Archivista", "Termina todos los archivos no emitidos"]);
/* ----- cenários novos (mesmo estilo dos outros: formas simples, luz e um pouco de movimento) ----- */
Object.assign(LUGARES, {
    academia(c, t) {
        ceu(c, ["#6a8ab0", "#c8d8e0", "#f0e8d0"], 560);
        for (let i = 0; i < 5; i++) {
            const x = ((i * 380 + t * 12) % (AW + 300)) - 150;
            c.fillStyle = "rgba(255,255,255,.7)";
            c.beginPath();
            c.ellipse(x, 120 + (i % 3) * 50, 90, 26, 0, 0, Math.PI * 2);
            c.fill();
        }
        ret(c, 0, 380, AW, 200, "#8a7a6a");
        for (let i = 0; i < 12; i++)
            ret(c, i * 140, 400, 120, 60, "rgba(255,240,200,.25)");
        ret(c, 0, 560, AW, 340, "#6a7a4a");
        c.strokeStyle = "rgba(255,255,255,.7)";
        c.lineWidth = 5;
        for (let k = 0; k < 3; k++) {
            c.beginPath();
            c.ellipse(800, 760, 760 - k * 70, 150 - k * 22, 0, Math.PI, Math.PI * 2);
            c.stroke();
        }
        ret(c, 980, 470, 260, 200, "#a89a86");
        for (let y = 470; y < 670; y += 25)
            ret(c, 980, y, 260, 2, "#8a7c68");
        ret(c, 970, 460, 280, 14, "#7a6c58");
        linha(c, [300, 560, 300, 330], "#5a5a5a", 8);
        const ond = Math.sin(t * 2) * 10;
        c.fillStyle = "#2a3a6a";
        c.beginPath();
        c.moveTo(304, 340);
        c.quadraticCurveTo(360, 340 + ond, 420, 350);
        c.lineTo(420, 410);
        c.quadraticCurveTo(360, 400 + ond, 304, 400);
        c.fill();
        for (let i = 0; i < 5; i++)
            ret(c, 560 + i * 60, 640, 30, 8, "#e8762a");
    },
    estudio(c, t) {
        ret(c, 0, 0, AW, AH, "#0c0a14");
        for (let i = 0; i < 5; i++) {
            const x = 200 + i * 300, a = Math.sin(t * .8 + i) * .08;
            c.save();
            c.translate(x, 0);
            c.rotate(a);
            c.fillStyle = "rgba(255,230,170,.07)";
            c.beginPath();
            c.moveTo(-20, 40);
            c.lineTo(20, 40);
            c.lineTo(160, 720);
            c.lineTo(-160, 720);
            c.fill();
            c.restore();
            ret(c, x - 24, 10, 48, 34, "#2a2a32");
        }
        ret(c, 0, 620, AW, 280, "#1a1420");
        c.fillStyle = "rgba(200,22,29,.25)";
        c.beginPath();
        c.ellipse(800, 640, 520, 60, 0, 0, Math.PI * 2);
        c.fill();
        ret(c, 560, 470, 480, 160, "#2a1a2a");
        ret(c, 540, 450, 520, 24, "#c9a35a");
        c.font = "bold 46px Georgia, serif";
        c.textAlign = "center";
        c.fillStyle = "#e8d8b0";
        c.fillText("EL MÉDIUM", 800, 560);
        const on = Math.sin(t * 3) > 0;
        circ(c, 1400, 120, 16, on ? "#ff3a3a" : "#5a1a1a");
        if (on)
            brilho(c, 1400, 120, 70, "rgba(255,60,60,A)", .5);
        c.font = "bold 22px Arial";
        c.fillStyle = on ? "#ff6a6a" : "#6a2a2a";
        c.fillText("EN EL AIRE", 1470, 128);
        for (let i = 0; i < 28; i++) {
            const x = 40 + i * 58, y = 760 + (i % 2) * 40;
            c.fillStyle = "#07060a";
            c.beginPath();
            c.arc(x, y, 22, 0, Math.PI * 2);
            c.fill();
            ret(c, x - 28, y + 18, 56, 90, "#07060a");
        }
    },
    retiro(c, t) {
        ret(c, 0, 0, AW, AH, "#2a1a12");
        for (let i = 0; i < 9; i++)
            ret(c, 0, i * 100, AW, 6, "#20140e");
        janelaLuz(c, 1100, 140, 360, 300, ["#1a2a4a", "#4a6a8a"]);
        for (let i = 0; i < 4; i++)
            poli(c, [1130 + i * 90, 440, 1160 + i * 90, 300 + (i % 2) * 40, 1190 + i * 90, 440], "#0e1a2a");
        ret(c, 160, 360, 420, 360, "#3a2a20");
        ret(c, 200, 420, 340, 260, "#120a06");
        ret(c, 140, 330, 460, 40, "#4a3628");
        const f = Math.sin(t * 9) * 6, g = Math.sin(t * 7 + 1) * 5;
        poli(c, [270, 680, 300 + g, 560 + f, 330, 640, 370 + f, 520 + g, 410, 640, 440 - g, 580, 470, 680], "#e8762a");
        poli(c, [310, 680, 340, 600 + g, 370, 650, 400 - f, 590, 430, 680], "#ffd05a");
        brilho(c, 370, 620, 420, "rgba(255,150,60,A)", .35 + .05 * Math.sin(t * 6));
        ret(c, 680, 600, 520, 120, "#5a3a2a");
        ret(c, 680, 540, 520, 70, "#6a4634");
        ret(c, 660, 560, 40, 170, "#6a4634");
        ret(c, 1180, 560, 40, 170, "#6a4634");
        ret(c, 760, 560, 90, 50, "#b04a3a");
        ret(c, 1040, 560, 90, 50, "#3a6a5a");
        ret(c, 0, 730, AW, 170, "#1a0f0a");
    },
    lanchonete(c, t) {
        ret(c, 0, 0, AW, AH, "#1e1420");
        for (let x = 0; x < AW; x += 80)
            for (let y = 640; y < AH; y += 80)
                ret(c, x + ((y / 80) % 2) * 40, y, 40, 40, "#2a2030");
        ret(c, 0, 640, AW, 6, "#3a3040");
        janelaLuz(c, 120, 120, 520, 300, ["#0a0a1e", "#1a1a3a"]);
        const on = Math.sin(t * 3) > -.6;
        c.font = "bold 64px Georgia, serif";
        c.textAlign = "center";
        c.fillStyle = on ? "#ff5a8a" : "#5a2a3a";
        c.fillText("ABIERTO", 380, 300);
        if (on)
            brilho(c, 380, 280, 220, "rgba(255,90,140,A)", .3);
        ret(c, 760, 430, 760, 40, "#c8c0b0");
        ret(c, 760, 470, 760, 170, "#b03a3a");
        for (let i = 0; i < 5; i++) {
            ret(c, 820 + i * 140, 560, 14, 80, "#8a8a8a");
            c.fillStyle = "#d84a4a";
            c.beginPath();
            c.ellipse(827 + i * 140, 556, 44, 14, 0, 0, Math.PI * 2);
            c.fill();
        }
        for (let i = 0; i < 3; i++) {
            const x = 900 + i * 220;
            ret(c, x, 380, 40, 50, "#f2ede6");
            ret(c, x + 40, 392, 12, 24, "#f2ede6");
            const s = (t * 30 + i * 20) % 60;
            c.globalAlpha = 1 - s / 60;
            linha(c, [x + 20, 375 - s, x + 14, 360 - s], "#ffffff", 3);
            c.globalAlpha = 1;
        }
        ret(c, 160, 520, 420, 24, "#d0c8b8");
        ret(c, 120, 470, 60, 170, "#b03a3a");
        ret(c, 560, 470, 60, 170, "#b03a3a");
        ret(c, 1400, 160, 140, 260, "#3a2a40");
        for (let i = 0; i < 4; i++)
            circ(c, 1470, 200 + i * 55, 16, ["#ff5a8a", "#5ad0ff", "#ffd05a", "#8aff8a"][i]);
        brilho(c, 1470, 290, 160, "rgba(140,200,255,A)", .15 + .05 * Math.sin(t * 2));
    },
    baile(c, t) {
        ret(c, 0, 0, AW, AH, "#120e1a");
        for (let i = 0; i < 6; i++) {
            const x = 140 + i * 264;
            ret(c, x, 0, 50, 640, "#1c1626");
            ret(c, x - 10, 0, 70, 30, "#2a2236");
        }
        for (const [x, y, r] of [[500, 90, 120], [1100, 90, 120]]) {
            linha(c, [x, 0, x, y - 40], "#c9a35a", 3);
            brilho(c, x, y + 20, 320, "rgba(255,220,150,A)", .3 + .05 * Math.sin(t * 2 + x));
            for (let k = 0; k < 14; k++) {
                const a = k / 14 * Math.PI * 2 + t * .2;
                circ(c, x + Math.cos(a) * r * .8, y + 20 + Math.sin(a) * 26, 7, `rgba(255,240,200,${.5 + .4 * Math.sin(t * 4 + k)})`);
            }
            c.fillStyle = "#c9a35a";
            c.beginPath();
            c.ellipse(x, y, r * .5, 20, 0, 0, Math.PI * 2);
            c.fill();
        }
        ret(c, 0, 620, AW, 280, "#2a2016");
        for (let x = 0; x < AW; x += 120)
            ret(c, x, 620, 2, 280, "#3a2c1e");
        c.fillStyle = "rgba(255,220,150,.08)";
        c.beginPath();
        c.ellipse(800, 760, 620, 110, 0, 0, Math.PI * 2);
        c.fill();
        const sw = Math.sin(t * 1.4) * 14;
        for (const [x, cor] of [[740 + sw, "#0a0a0e"], [860 + sw, "#1a3a2a"]]) {
            c.fillStyle = "#08070c";
            c.beginPath();
            c.arc(x, 470, 30, 0, Math.PI * 2);
            c.fill();
            poli(c, [x - 46, 510, x + 46, 510, x + 64, 760, x - 64, 760], cor);
        }
        linha(c, [770 + sw, 560, 830 + sw, 560], "#08070c", 14);
        for (let i = 0; i < 4; i++) {
            const x = 1250 + i * 60;
            ret(c, x, 520, 30, 160, "#1a1626");
            linha(c, [x + 15, 520, x + 40, 470], "#c9a35a", 3);
        }
    },
    carnaval(c, t) {
        ret(c, 0, 0, AW, AH, "#1a1210");
        ceu(c, ["#0a0616", "#2a1040", "#5a2050"], 620);
        for (let i = 0; i < 50; i++)
            circ(c, (i * 131) % AW, (i * 47) % 300, 1.3, `rgba(255,230,255,${.3 + .3 * Math.sin(t * 2 + i)})`);
        const rx = 1180, ry = 360, R = 220, giro = t * .25;
        for (let k = 0; k < 12; k++) {
            const a = giro + k / 12 * Math.PI * 2;
            linha(c, [rx, ry, rx + Math.cos(a) * R, ry + Math.sin(a) * R], "#c9a35a", 3);
            ret(c, rx + Math.cos(a) * R - 16, ry + Math.sin(a) * R, 32, 26, ["#d84a4a", "#ffd05a", "#4ac8ff"][k % 3]);
        }
        c.strokeStyle = "#c9a35a";
        c.lineWidth = 5;
        c.beginPath();
        c.arc(rx, ry, R, 0, Math.PI * 2);
        c.stroke();
        for (let k = 0; k < 24; k++) {
            const a = giro + k / 24 * Math.PI * 2;
            circ(c, rx + Math.cos(a) * R, ry + Math.sin(a) * R, 5, Math.sin(t * 5 + k) > 0 ? "#fff3c0" : "#6a5a3a");
        }
        poli(c, [rx - 120, 720, rx, ry, rx + 120, 720], "#3a2a40");
        poli(c, [180, 640, 480, 300, 780, 640], "#b03a3a");
        for (let i = 0; i < 6; i++)
            poli(c, [180 + i * 100, 640, 480, 300, 230 + i * 100, 640], i % 2 ? "#f2e6d2" : "#b03a3a");
        circ(c, 480, 296, 10, "#ffd05a");
        for (let i = 0; i < 18; i++) {
            const x = 120 + i * 40, y = 650 + Math.sin(i * .9) * 10;
            circ(c, x, y, 6, Math.sin(t * 4 + i) > 0 ? ["#ff5a5a", "#ffd05a", "#5ad0ff"][i % 3] : "#333");
        }
        ret(c, 0, 720, AW, 180, "#1a1210");
        ret(c, 380, 640, 200, 90, "#2a1210");
        brilho(c, 480, 600, 260, "rgba(255,200,120,A)", .25);
    },
    cozinha(c, t) {
        ret(c, 0, 0, AW, AH, "#3a3226");
        for (let x = 0; x < AW; x += 60)
            for (let y = 0; y < 420; y += 60)
                ret(c, x + 2, y + 2, 56, 56, (x + y) % 120 ? "#d8ccb0" : "#c8bc9e");
        janelaLuz(c, 640, 80, 320, 260, ["#f0a868", "#ffd8a0"]);
        brilho(c, 800, 210, 320, "rgba(255,200,130,A)", .35);
        ret(c, 0, 420, AW, 40, "#6a5a42");
        ret(c, 0, 460, AW, 260, "#8a3a2a");
        for (let i = 0; i < 8; i++)
            ret(c, 20 + i * 200, 480, 180, 220, "#7a3424");
        ret(c, 1060, 300, 300, 120, "#2a2a2a");
        circ(c, 1130, 410, 30, "#1a1a1a");
        circ(c, 1280, 410, 30, "#1a1a1a");
        ret(c, 1100, 386, 120, 12, "#3a3a3a");
        c.fillStyle = "#e8d8a0";
        c.beginPath();
        c.ellipse(1160, 384, 46, 10, 0, 0, Math.PI * 2);
        c.fill();
        for (let i = 0; i < 3; i++) {
            const s = (t * 25 + i * 18) % 54;
            c.globalAlpha = .6 * (1 - s / 54);
            circ(c, 1150 + i * 12, 370 - s * 2, 10 + s / 4, "#ffffff");
            c.globalAlpha = 1;
        }
        for (let i = 0; i < 4; i++) {
            ret(c, 220 + i * 120, 380, 70, 40, "#f2ede6");
            ret(c, 230 + i * 120, 384, 50, 6, "#e0d0b0");
        }
        ret(c, 0, 720, AW, 180, "#2a2218");
        for (let x = 0; x < AW; x += 100)
            ret(c, x, 720, 4, 180, "#3a3024");
    },
    praia(c, t) {
        ceu(c, ["#1a2a5a", "#e87a5a", "#ffd08a"], 520);
        circ(c, 800, 470, 90, "#fff0c0");
        brilho(c, 800, 470, 420, "rgba(255,210,150,A)", .45);
        ret(c, 0, 500, AW, 170, "#2a5a7a");
        for (let i = 0; i < 9; i++) {
            const y = 510 + i * 18, o = Math.sin(t * 1.5 + i) * 30;
            ret(c, 700 + o - i * 10, y, 200 + i * 20, 3, `rgba(255,220,160,${.5 - i * .05})`);
        }
        c.fillStyle = "#e8c890";
        c.beginPath();
        c.moveTo(0, 690);
        for (let x = 0; x <= AW; x += 40)
            c.lineTo(x, 660 + Math.sin(x / 200 + t * .8) * 8);
        c.lineTo(AW, AH);
        c.lineTo(0, AH);
        c.fill();
        c.fillStyle = "#c8a870";
        c.beginPath();
        c.moveTo(0, 760);
        for (let x = 0; x <= AW; x += 40)
            c.lineTo(x, 750 + Math.sin(x / 300) * 12);
        c.lineTo(AW, AH);
        c.lineTo(0, AH);
        c.fill();
        const sw = Math.sin(t * 1.2) * .04;
        c.save();
        c.translate(260, 760);
        c.rotate(-.12 + sw);
        ret(c, -10, -380, 20, 380, "#4a3220");
        for (let k = 0; k < 6; k++) {
            c.save();
            c.translate(0, -380);
            c.rotate(-1.4 + k * .55 + sw * 2);
            poli(c, [0, 0, 150, -20, 180, 10, 150, 10], "#1a3a1a");
            c.restore();
        }
        c.restore();
        ret(c, 1180, 700, 200, 14, "#6a4a2a");
        ret(c, 1190, 714, 10, 60, "#5a3a20");
        ret(c, 1360, 714, 10, 60, "#5a3a20");
        ret(c, 1240, 660, 70, 40, "#f2ede6");
        ret(c, 1310, 672, 12, 20, "#f2ede6");
        c.save();
        c.translate(1220, 690);
        c.rotate(-.08);
        ret(c, 0, 0, 110, 70, "#f6f0e2");
        for (let i = 0; i < 5; i++)
            ret(c, 12, 12 + i * 11, 80 - (i % 2) * 20, 3, "#8a7a6a");
        c.restore();
    },
});
