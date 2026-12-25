"use strict";
/* ===== Arco Jane & Lisbon: slow burn em capítulos liberados por data =====
   Cada escolha pode mudar o VÍNCULO entre os dois, que vale de um capítulo para o
   outro. Os finais de cada capítulo dependem do vínculo acumulado.
   Para publicar uma atualização: escreva um capítulo novo em ARCO com a data em
   "libera". Antes da data, ele aparece trancado, com contagem regressiva e teaser. */
const VINCULO_MAX = 39;
const VINC_INEVITAVEL = 26;
const ARCO = [
    {
        id: "jl1", n: 1, arco: true, libera: "2026-12-15", titulo: "Un poni en el aparcamiento", ponto: "Lisbon",
        resumo: "Es el cumpleaños de Lisbon. Se lo ocultó a todo el mundo. A casi todo el mundo.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "CBI, siete de la tarde. La planta casi vacía. Hoy cumples años y no se lo has dicho a nadie. Como a ti te gusta."], ["Lisbon (pensando)", "Un año más. Otra pila de informes. Está bien. Está todo bien."], ["Jane", "Lisbon. ¿Tienes un segundito? Hay algo en el aparcamiento que te necesita muchísimo."], ["Lisbon", "Si es otro sospechoso encerrado en el maletero de mi coche, te lo juro, Jane..."], ["Jane", "No lo es. Esta vez es mucho peor. Ven."]], e: [{ t: "Ir tras él", ir: "estac" }, { t: "\"Estoy ocupada.\"", ir: "ocupada" }] },
            ocupada: { l: "escritorio", f: [["Lisbon", "Estoy ocupada."], ["Jane", "Estás fingiendo que estás ocupada. Llevas diez minutos pasando la misma página. Y mordiendo el capuchón del boli, que es lo que haces cuando estás triste y no lo quieres admitir."], ["Lisbon (pensando)", "Odio cuando hace eso. Lo odio todavía más cuando acierta."], ["Lisbon", "...Cinco minutos. E tira esse sorriso da cara."]], ir: "estac" },
            estac: { l: "estacionamento", f: [["Narrador", "Bajo la única farola que funciona, atado a un cono naranja, un poni blanco mordisquea el césped del parterre. Lleva un lazo rojo torcido al cuello."], ["Lisbon", "Jane. Eso es un caballo."], ["Jane", "Es un poni. Feliz cumpleaños, Teresa."], ["Lisbon (pensando)", "Teresa. Casi nunca dice mi nombre. ¿Y cómo sabe que es hoy?"], ["Jane", "Una vez, en una vigilancia a las dos de la mañana, me contaste que pedías un poni en cada cumpleaños. Cada año. Y cada año no llegaba."]], e: [{ t: "Reír. Reír de verdad.", ir: "riso", v: 1 }, { t: "\"Los animales en el aparcamiento están prohibidos, Jane.\"", ir: "regra" }, { t: "\"¿Te acordaste de eso?\"", ir: "sabia", v: 2 }] },
            riso: { l: "estacionamento", f: [["Narrador", "Te ríes. No con la risa educada de la oficina. Con la otra. La que se escapa, la que te dobla por la mitad, la que nadie en el CBI ha oído todavía."], ["Jane", "Ya está. Eso. Solo quería ver eso."], ["Narrador", "No está mirando al poni. Te está mirando a ti. Como si el regalo fuera para él."]], ir: "fim" },
            regra: { l: "estacionamento", f: [["Lisbon", "Eso infringe unas cuatro normas, Jane."], ["Jane", "Cinco. Las conté por el camino. Una ni sabía que existía."], ["Narrador", "El poni te empuja el hombro con el hocico. Intentas mantener la cara de jefa. No dura ni tres segundos."], ["Lisbon (pensando)", "Se acordó. De algo que dije una vez, medio dormida, hace años."]], ir: "fim" },
            sabia: { l: "estacionamento", f: [["Lisbon", "Lo dije UNA vez. En un coche. A las dos de la mañana. Estaba prácticamente dormida."], ["Jane", "Lo sé. Roncas un poco, por cierto."], ["Lisbon", "Jane."], ["Jane", "Presto atención, Lisbon. A todo. Pero a ti, más."], ["Narrador", "Lo dice mirando al poni, como quien comenta el tiempo. Vas a pasarte toda la noche repitiendo la frase en la cabeza."]], ir: "fim" },
            fim: { l: "estacionamento", se: { vinc: 2, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "estacionamento", fim: { tipo: "bom", selo: "GUARDADO", t: "La foto en el monitor", x: "El poni volvió con su dueño al día siguiente, con una nota de disculpa para el conserje. Su foto, no. Se quedó pegada en la esquina de tu monitor, junto al crucifijo. Jane la vio. No dijo nada. Solo le sonrió a su té el resto de la semana." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "ARCHIVADO", t: "Normas y ponis", x: "El poni fue devuelto y escribiste un informe de dos páginas sobre animales en dependencias oficiales. Jane lo leyó entero en voz alta, imitando tu voz. Le tiraste una grapadora. Después, a solas, lo releíste y te reíste." } },
        },
    },
    {
        id: "jlcasados", n: 2, arco: true, libera: "2026-12-16", titulo: "Casados por un fin de semana", ponto: "Lisbon",
        resumo: "Un retiro solo para parejas. Un muerto en el lago. Y una alianza falsa que pesa más de lo que debería.", teaser: "Un retiro para parejas, una alianza falsa y una terapeuta que pregunta demasiado.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Lago Tahoe. Un hombre apareció flotando en el Retiro Armonía, un sitio carísimo adonde van las parejas en crisis a intentar salvarse."], ["Lisbon", "El retiro solo acepta parejas. Rigsby y Van Pelt están... ocupados."], ["Cho", "Yo no me caso con él, jefa."], ["Jane", "Nadie te lo ha pedido, Cho. Bueno, Lisbon. Parece que quedamos nosotros."], ["Lisbon (pensando)", "Está demasiado contento con esto. ¿Por qué está demasiado contento con esto?"]], e: [{ t: "Aceptar, pero con reglas", ir: "regras", v: 1 }, { t: "\"Es trabajo. Solo trabajo.\"", ir: "logo" }] },
            regras: { l: "escritorio", f: [["Lisbon", "Regla uno: nada de apodos cariñosos. Regla dos: solo me tocas si alguien está mirando. Regla tres: nada de hipnosis. A nadie."], ["Jane", "Trato hecho, querida."], ["Lisbon", "JANE."], ["Jane", "Estaba probando la regla uno. Funciona."]], ir: "chegada" },
            logo: { l: "escritorio", f: [["Lisbon", "Vale. Es trabajo. Solo trabajo."], ["Jane", "Claro. Trabajo. Voy a por las alianzas."], ["Lisbon", "¿Cómo que TIENES alianzas?"], ["Jane", "Tengo muchas cosas, Lisbon. Tú nunca preguntas."]], ir: "chegada" },
            chegada: { l: "retiro", f: [["Recepcionista", "Bienvenidos a Armonía. ¿Nombre de la pareja, para la ficha?"], ["Jane", "El señor y la señora Jane."], ["Lisbon (pensando)", "Ni lo dudó. Ni medio segundo. Como si lo hubiera ensayado."], ["Narrador", "En la ficha, con su letra cuidada: \"P. & T. Jane\". Te quedas mirando la \"T\" más tiempo del debido."], ["Narrador", "Cabaña de madera, chimenea encendida, olor a pino. La alianza en tu dedo es prestada y aun así parece caliente. La terapeuta, la doctora Hollis, sonríe demasiado."], ["Hollis", "Para empezar: ¿cómo os conocisteis?"]], e: [{ t: "Dejar que Jane se lo invente", ir: "inventa" }, { t: "Contar la verdad, disfrazada", ir: "verdade", v: 2 }] },
            inventa: { l: "retiro", f: [["Jane", "París. Primavera. Me detuvo por robar un cruasán. Fue amor a primera esposa."], ["Narrador", "Las otras parejas se ríen. La doctora anota algo. Le das una patada en el tobillo por debajo de la mesa. Ni parpadea."], ["Jane (en voz baja)", "¿Ves? Química."]], ir: "exercicio" },
            verdade: { l: "retiro", f: [["Lisbon", "Apareció en mi trabajo. Irritante, creído, sin ningún límite. Lo puso todo patas arriba. Y nunca más se fue."], ["Hollis", "¿Y querías que se fuera?"], ["Lisbon", "¿Al principio? Cada santo día. Ahora..."], ["Narrador", "No terminas. Toda la sala espera. A tu lado, por primera vez en todo el día, Jane ha dejado de sonreír. Él también espera."]], ir: "exercicio" },
            exercicio: { l: "retiro", f: [["Hollis", "Ejercicio de confianza. Ella cae hacia atrás, con los ojos cerrados. Él la sujeta."], ["Jane (en voz baja)", "Te sujeto, Lisbon. Siempre."]], e: [{ t: "Caer sin mirar", ir: "cai", v: 1 }, { t: "\"Yo no caigo.\"", ir: "recusa" }] },
            cai: { l: "retiro", f: [["Narrador", "Cierras los ojos y caes. Sus manos están ahí antes de que llegues a la mitad. Y se quedan. Un segundo más de lo que pedía el ejercicio. Dos."], ["Jane (al oído)", "La doctora no parpadeó al hablar del lago. Quien no parpadea ha ensayado."], ["Lisbon (pensando)", "Usó el ejercicio para pasarme una pista. Claro que sí. Entonces, ¿por qué el corazón me va así?"]], ir: "pier" },
            recusa: { l: "retiro", f: [["Lisbon", "Yo no caigo."], ["Jane", "Entonces caigo yo."], ["Narrador", "Se tira hacia atrás sin avisar. Lo sujetas por reflejo, los dos casi en el suelo, tú riéndote de pura rabia. La sala aplaude de pie."], ["Jane (riendo)", "Mira tú. Me has pillado. Y desde aquí abajo se ve que la alianza de la doctora dejó marca, pero ya no la lleva."]], ir: "pier" },
            pier: { l: "noite", f: [["Narrador", "Medianoche. Todos duermen. Bajáis los dos al muelle con una linterna, donde encontraron flotando el cuerpo de Richard Allen."], ["Lisbon", "El forense dijo que se golpeó la cabeza antes de caer al agua. La policía de Tahoe cree que fue la esposa. Discutieron en la cena, todos lo vieron."], ["Jane", "Todos lo vieron. Precisamente por eso no fue ella. Nadie que vaya a matar a alguien discute con él delante de veinte testigos tres horas antes."], ["Narrador", "Tu linterna se detiene en algo: la canoa del muelle está atada con un nudo marinero perfecto. Las otras tres, de cualquier manera."], ["Narrador", "En la proa, una mancha oscura. Y, enganchado en una astilla de la madera, un hilo de lana color vino."], ["Lisbon (pensando)", "Vino. La doctora Hollis llevaba una chaqueta de punto color vino en la cena. Y esta mañana iba con blazer azul, en un sitio donde hace cinco grados."]], e: [{ t: "Mirar el despacho de la doctora", ir: "agenda" }, { t: "Preguntar qué sabe ya Jane", ir: "sabe", v: 1 }] },
            agenda: { l: "retiro", f: [["Narrador", "El despacho de la doctora está cerrado con llave. Jane lo abre con una horquilla en cuatro segundos. Finges que no lo has visto. Siempre finges que no lo has visto."], ["Narrador", "En la agenda, la última línea de ayer, con su letra: \"22 h, R. Allen, muelle.\" Le dijo a la policía que se acostó a las nueve."], ["Narrador", "En el cajón de abajo, los recibos del retiro. Doce sesiones cobradas a los Allen. En la lista de asistencia, solo tres."], ["Lisbon", "Descubrió que cobraba sesiones que no existían. Y quedó con ella en el muelle para arreglarlo."]], ir: "confronto" },
            sabe: { l: "noite", f: [["Lisbon", "Ya sabes quién fue. Lo sabes desde la comida."], ["Jane", "Desde el desayuno, en realidad. Pero quería verte llegar. Estás preciosa cuando encuentras la pieza que falta."], ["Lisbon", "Jane. Concéntrate."], ["Jane", "La marca de la alianza en su dedo. El marido se fue y se llevó la mitad de todo. Este retiro es lo único que le queda. Y alguien amenazó con quitárselo."], ["Narrador", "En su agenda, que él \"tomó prestada\" en la cena: \"22 h, R. Allen, muelle.\" Le dijo a la policía que se acostó a las nueve."], ["Narrador", "Doblado dentro de la agenda, un recibo del retiro. Doce sesiones cobradas a los Allen. En la lista de asistencia, solo tres."]], ir: "confronto" },
            confronto: { l: "retiro", f: [["Narrador", "Mañana. Sesión de grupo. La doctora Hollis sonríe al círculo de parejas como si nada hubiera pasado. Hasta que ve el hilo de lana color vino en una bolsita de pruebas sobre la mesa."], ["Hollis", "¿Creen que no me di cuenta? Ustedes dos no están casados."], ["Hollis", "Pero tampoco están fingiendo. Eso es lo que me molesta."], ["Narrador", "Silencio en la sala. Nadie responde. Ni él. Sobre todo él. Intentó darle la vuelta. Casi lo consigue."]], e: [{ t: "Mostrar las pruebas, una por una", ir: "provas" }, { t: "Dejar que Jane lo haga a su manera", ir: "truque" }] },
            provas: { l: "retiro", f: [["Lisbon", "Doctora, usted se acostó a las nueve. Pero su agenda dice muelle, diez de la noche. Sus recibos dicen doce sesiones. La lista dice tres. Y su canoa tiene un nudo marinero y un hilo de su chaqueta."], ["Lisbon", "¿Dónde está la chaqueta, doctora?"], ["Narrador", "Mira al lago. No hace falta que responda. La chaqueta está allí al fondo, con una piedra dentro."]], ir: "confissao" },
            truque: { l: "retiro", f: [["Jane", "Doctora, deberíamos hacer el ejercicio de la silla vacía. Usted habla con alguien que ya no está. ¿Qué tal Richard?"], ["Narrador", "Pone una silla en medio del círculo. Encima, despacio, deja el hilo de lana color vino. La doctora no puede apartar los ojos de la silla."], ["Jane", "Háblele. Lleva esperando desde las diez de la noche. En el muelle."]], ir: "confissao" },
            confissao: { l: "retiro", f: [["Hollis", "Monté este lugar después de que mi marido se fuera. Enseño a la gente a salvar su matrimonio y no supe salvar el mío. Esto era todo lo que tenía."], ["Hollis", "El retiro se hundía. Cobré unas sesiones de más. Solo para cuadrar el mes. Richard lo vio. Quedó conmigo en el muelle y se rió en mi cara. Dijo: \"Vendes matrimonios y ni el tuyo funcionó.\""], ["Hollis", "Lo empujé. Solo una vez. Se golpeó la cabeza con la canoa. Me quedé mirando el agua... y no salté. Podría haber saltado."], ["Narrador", "Esposas a la doctora Hollis delante del círculo de parejas. Nadie dice nada. Una de las esposas le coge la mano a su marido. Fuerte."], ["Lisbon (pensando)", "Ella también tenía una alianza. Y lo que quedó fue una marca en el dedo y un lago."]], ir: "quarto" },
            quarto: { l: "retiro", f: [["Narrador", "Caso cerrado. Pero la carretera no reabre hasta mañana. Aún queda una noche en la cabaña. Una habitación. Una cama. Y un sofá demasiado corto para un hombre de ese tamaño."], ["Jane", "El sofá es mío. Tengo experiencia profesional con sofás."], ["Narrador", "Entras en la habitación. La cama es enorme, de madera oscura, con una colcha de retales y demasiadas almohadas. De las hechas para dos. De las que te recuerdan todo el tiempo que están hechas para dos."], ["Narrador", "Por la puerta entreabierta, lo ves intentando caber en el sofá. Los pies fuera. Un brazo colgando. Dobla la chaqueta como almohada, con el cuidado de quien lleva años haciéndolo."], ["Lisbon (pensando)", "Duerme en un sofá todas las noches. Incluso aquí. Incluso con una cama a cinco metros."]], e: [{ t: "Ofrecerle la mitad de la cama", ir: "oferece", v: 1 }, { t: "Tirarle una almohada y apagar la luz", ir: "travesseiro" }] },
            oferece: { l: "retiro", f: [["Lisbon", "Jane. La cama es grande. Puedes... Somos adultos."], ["Narrador", "Silencio al otro lado de la puerta. Tan largo que crees que se ha dormido."], ["Jane", "Si me acuesto ahí, Lisbon, no duermo. Y tú tampoco."], ["Narrador", "No lo dice en broma. Es la primera vez que dice algo así y no es una broma."], ["Lisbon", "...Boa noite, Jane."], ["Jane", "Buenas noches, Teresa."], ["Narrador", "Te acuestas ocupando solo la mitad de la cama. La otra mitad parece más grande que la habitación entera."]], ir: "deitada" },
            travesseiro: { l: "retiro", f: [["Narrador", "Coges la almohada más mullida del montón y la lanzas por la puerta. Le da de lleno, en plena cara."], ["Jane", "¿Eso ha sido una agresión o un cariño?"], ["Lisbon", "Una donación. Duérmete."], ["Narrador", "Apagas la luz. A oscuras, lo oyes abrazar la almohada y suspirar, satisfecho, como un gato. Le sonríes al techo, donde nadie puede verte."]], ir: "deitada" },
            deitada: { l: "noite", f: [["Narrador", "Te quitas la alianza prestada y la miras a la luz de la luna. Todavía está caliente. Tardas en dejarla en la mesilla. Cuando lo haces, echas de menos su peso."], ["Narrador", "La colcha huele a lavanda y a madera. Al otro lado de la pared, él se da la vuelta en el sofá. Cuentas. Una vez. Tres. Siete. Él tampoco está durmiendo."], ["Lisbon (pensando)", "Cinco metros. Una puerta entreabierta. Y nosotros fingiendo que es la distancia más segura del mundo."]], ir: "madrugada" },
            madrugada: { l: "retiro", f: [["Narrador", "Las tres de la mañana. Te despierta su voz desde el salón. Una sola palabra, muy bajito, casi un gemido. Un nombre."], ["Lisbon", "¿Jane? ¿Qué has dicho?"], ["Narrador", "Silencio. Vas al salón. A la luz de lo que queda de la chimenea, Jane está sentado en el sofá, despierto, como si nunca hubiera dormido. En pijama."], ["Lisbon (pensando)", "Pijama. Azul, de rayas, abotonado hasta el cuello. En todos estos años nunca he visto a Jane en pijama. Creía que dormía de traje. Con chaleco, incluso."], ["Narrador", "En la mesita junto al sofá, sobre una servilleta doblada, hay una alianza. No la falsa. La suya. La de verdad."], ["Lisbon (pensando)", "Se la quitó. Para llevar la falsa, conmigo, se quitó la suya. En todos estos años nunca he visto su mano sin esa alianza."], ["Jane", "¿Lisbon? ¿Por qué estás despierta?"], ["Narrador", "Te quedas quieta en medio del salón. Un segundo. Dos. Demasiado. Él se da cuenta. Claro que se da cuenta."], ["Lisbon", "No es asunto tuyo."], ["Narrador", "Te das la vuelta, vuelves al cuarto y cierras la puerta. Después te apoyas en ella, con los ojos cerrados, el corazón latiéndote en los oídos."], ["Lisbon (pensando)", "Esto es demasiado. Es solo mi consultor. Mi compañero. Nada más. Debo de estar en la crisis de los treinta, completamente loca, perdiendo la cabeza por un pijama de rayas a las tres de la mañana."], ["Narrador", "Al otro lado de la puerta, muy bajito, su voz: \"Buenas noches, Lisbon.\" Sabía que seguías ahí."]], se: { vinc: 4, sim: "manhaBoa", nao: "manhaLeve" } },
            manhaBoa: { l: "retiro", f: [["Narrador", "Por la mañana el sofá está vacío y hay té en la mesa. Al lado, una nota: \"El mejor matrimonio que he fingido. Lástima que se acabó. J.\""], ["Narrador", "La alianza de verdad ya ha vuelto a su dedo. Doblas la nota en cuatro y la guardas en la cartera."]], ir: "segunda" },
            manhaLeve: { l: "retiro", f: [["Narrador", "Por la mañana ya está en el coche, tocando el claxon, con la alianza de verdad de vuelta en el dedo. Nadie habla de la madrugada. Ninguno de los dos."]], ir: "segunda" },
            segunda: { l: "escritorio", f: [["Narrador", "Lunes, CBI. La alianza prestada no sale de tu dedo. Se te hinchó con el frío de la sierra. Pasas la mañana con la mano escondida en el bolsillo."], ["Rigsby", "Jefa... ¿eso es una alianza?"], ["Lisbon", "Es una investigación en curso, Rigsby."], ["Narrador", "En tu mesa, un sobre sin remitente. Dentro, una foto: el salón de la cabaña, de noche, tomada desde fuera, por la ventana. Tú quieta en medio del salón. Él en el sofá, en pijama. El reloj de la pared marca las tres de la mañana."], ["Narrador", "En el reverso, escrito a mano: \"Felicidades a los novios.\" Y debajo, dibujada en rojo, una sonrisa."], ["Lisbon (pensando)", "Alguien estaba ahí fuera. Mirando. Justo en ese momento. El único momento que era solo nuestro."]], se: { vinc: 4, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "CONTINUARÁ", t: "Felicidades a los novios", x: "No le enseñaste la foto a Jane. Todavía. La guardaste en la cartera, junto a su nota. Dos papeles juntos: uno que te hace sonreír, otro que no te deja dormir. Y la pregunta que nadie respondió: ¿qué nombre dijo a las tres de la mañana?" } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "CONTINUARÁ", t: "Se puso pálido", x: "Le enseñaste la foto a Jane. Se puso pálido. Por primera vez desde que lo conoces, Patrick Jane no tuvo ninguna broma que hacer. Solo dijo, bajito: \"No salgas sola esta noche.\"" } },
        },
    },
    {
        id: "jl2", n: 3, arco: true, libera: "2026-12-16T22:00", titulo: "Té a las tres de la mañana", ponto: "Lisbon",
        resumo: "Una vigilancia bajo la lluvia. El sospechoso no aparece. La conversación va adonde no debía.", teaser: "Una vigilancia, un coche estrecho y la pregunta que nunca te atreviste a hacer.", pistas: {},
        nos: {
            inicio: { l: "carro", f: [["Narrador", "Vigilancia en una calle vacía de Sacramento. Cuatro horas sin rastro del sospechoso. La lluvia no para y los cristales del coche están empañados por dentro."], ["Jane", "Tú trajiste café, yo traje té. Podríamos fingir que es una cita."], ["Lisbon", "No podríamos. Y no lo vamos a hacer."], ["Jane", "Ya estamos fingiendo que es una vigilancia."]], e: [{ t: "Reírte, aunque no quieras", ir: "piada", v: 1 }, { t: "\"Cállate y vigila la puerta.\"", ir: "quieto" }] },
            piada: { l: "carro", f: [["Lisbon", "Eres imposible."], ["Jane", "Llevas años diciéndome eso. Empiezo a pensar que es un cumplido."], ["Lisbon (pensando)", "Quizá. Nunca lo va a saber."], ["Lisbon", "¿Alguien te ha dicho alguna vez que eres muy engreído?"], ["Jane", "Tú. Cada semana. A veces dos veces el mismo día."]], ir: "conversa" },
            quieto: { l: "carro", f: [["Narrador", "Se ríe solo y mira por la ventana. Silencio. Solo la lluvia golpeando el techo. El olor de su té mezclado con el de tu café. Diez minutos después, eres tú quien rompe el silencio."]], ir: "conversa" },
            conversa: { l: "carro", f: [["Lisbon", "Jane. Te quitaste la alianza en Tahoe. ¿Por qué te la volviste a poner?"], ["Narrador", "Tarda. Gira el anillo en el dedo, despacio, como hace cuando cree que nadie lo ve. Tú siempre lo ves."]], e: [{ t: "Esperar. Sin ninguna prisa.", ir: "espera", v: 2 }, { t: "\"Perdona. Olvídalo.\"", ir: "desculpa", v: 1 }] },
            espera: { l: "carro", f: [["Jane", "Porque quitármela sería decir que se acabó. Que se fueron de verdad. Y todavía no sé si tengo permiso para eso."], ["Jane", "Todavía."], ["Lisbon (pensando)", "Todavía. Ha dicho todavía."], ["Narrador", "Gira la cara hacia ti. Tiene los ojos húmedos y no lo esconde. La distancia entre los asientos parece mucho menor que hace una hora."], ["Narrador", "No dices nada. Solo le apoyas la mano en el brazo. Él la cubre con la suya."]], ir: "luzA" },
            desculpa: { l: "carro", f: [["Lisbon", "Perdona. No es asunto mío. Olvídalo."], ["Jane", "No. No pasa nada. Un día te lo cuento, Lisbon. Te lo prometo. Sabes que serás la primera."], ["Narrador", "Te mira. No al anillo, no a la calle. A ti."], ["Jane", "Me importas mucho, Teresa. Pero todavía no consigo dejarlas ir. Todavía estoy roto."], ["Lisbon", "Sabes que somos compañeros. Puedes contar conmigo. Para eso están los compañeros."], ["Jane", "Sí. Compañeros."], ["Narrador", "Aparta la mirada hacia la ventana."], ["Lisbon (pensando)", "Quiero salir de este coche ahora mismo. Abrir la puerta y caminar bajo la lluvia hasta que esto pase."], ["Narrador", "Se gira de repente. Abre la boca. Duda. Lo miras a los ojos."], ["Jane", "Teresa..."]], ir: "luzB" },
            luzA: { l: "carro", f: [["Narrador", "Se enciende una luz en el edificio de enfrente. El sospechoso sale por la puerta lateral, con capucha."], ["Lisbon", "Es él. Vamos."], ["Jane", "Claro. Justo a tiempo."]], ir: "tiroA" },
            tiroA: { l: "chuva", f: [["Narrador", "Salís del coche. La lluvia helada te golpea la cara. Gritas \"¡CBI!\" y el sospechoso se gira."], ["Narrador", "No corre. Dispara."], ["Narrador", "Antes de que alcances el arma, Jane tira de tu abrigo y te arrastra detrás del coche. La luna trasera estalla sobre los dos."], ["Jane", "¡Lisbon! ¿Estás bien?"], ["Lisbon", "¡Quédate agachado!"], ["Narrador", "Rodeas el capó y derribas al sospechoso en la acera mojada. Su arma sale girando por el agua. Las sirenas de Cho y Rigsby doblan la esquina."], ["Narrador", "Al ir a esposarlo, te tiembla la mano. La esposa no cierra. Lo intentas otra vez. No cierra."], ["Narrador", "Jane se agacha a tu lado y te sujeta la muñeca. No dice nada. Solo la sujeta, hasta que la mano se te queda quieta."], ["Narrador", "Clic. La esposa se cierra."]], ir: "bilheteA" },
            bilheteA: { l: "parabrisa", f: [["Narrador", "Con el sospechoso ya en el patrullero, vuelves al coche a por la radio. Cristales rotos en el asiento de atrás. Y, sujeto bajo el limpiaparabrisas, empapado, un papel doblado."], ["Narrador", "La letra es la misma que la del reverso de la foto de Tahoe."], ["Narrador", "\"¿Todavía, Teresa?\""], ["Lisbon (pensando)", "Todavía. Su palabra. Dicha en voz baja, dentro del coche, con los cristales cerrados y la lluvia golpeando. Alguien estaba lo bastante cerca para oírla."], ["Narrador", "Miras la calle. Vacía. Solo la lluvia. Al otro lado, Jane habla con Cho y te busca con la mirada."], ["Narrador", "Arrugas el papel y te lo metes en el bolsillo antes de que él lo vea."]], se: { vinc: 5, sim: "fimBom", nao: "fimLeve" } },
            luzB: { l: "carro", f: [["Narrador", "Se enciende una luz en el edificio de enfrente. El sospechoso sale por la puerta lateral, con capucha."], ["Lisbon", "Es él. Vamos."], ["Jane", "Claro. Justo a tiempo."]], ir: "tiroB" },
            tiroB: { l: "chuva", f: [["Narrador", "Salís del coche. La lluvia helada te golpea la cara. Gritas \"¡CBI!\" y el sospechoso se gira."], ["Narrador", "No corre. Dispara."], ["Narrador", "Antes de que alcances el arma, Jane tira de tu abrigo y te arrastra detrás del coche. La luna trasera estalla sobre los dos."], ["Jane", "¡Lisbon! ¿Estás bien?"], ["Lisbon", "¡Quédate agachado!"], ["Narrador", "Rodeas el capó y derribas al sospechoso en la acera mojada. Su arma sale girando por el agua. Las sirenas de Cho y Rigsby doblan la esquina."], ["Narrador", "Al ir a esposarlo, te tiembla la mano. La esposa no cierra. Lo intentas otra vez. No cierra."], ["Narrador", "Jane se agacha a tu lado y te sujeta la muñeca. No dice nada. Solo la sujeta, hasta que la mano se te queda quieta."], ["Narrador", "Clic. La esposa se cierra."]], ir: "bilheteB" },
            bilheteB: { l: "parabrisa", f: [["Narrador", "Con el sospechoso ya en el patrullero, vuelves al coche a por la radio. Cristales rotos en el asiento de atrás. Y, sujeto bajo el limpiaparabrisas, empapado, un papel doblado."], ["Narrador", "La letra es la misma que la del reverso de la foto de Tahoe."], ["Narrador", "\"¿Qué iba a decir él, Teresa?\""], ["Lisbon (pensando)", "Dijo mi nombre dentro del coche. Con los cristales cerrados y la lluvia golpeando. Alguien estaba lo bastante cerca para oírlo."], ["Narrador", "Miras la calle. Vacía. Solo la lluvia. Al otro lado, Jane habla con Cho y te busca con la mirada."], ["Narrador", "Arrugas el papel y te lo metes en el bolsillo antes de que él lo vea."]], se: { vinc: 5, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "CASI", t: "Tres líneas en el informe", x: "El sospechoso fue detenido antes del amanecer. En el informe, la vigilancia ocupa tres líneas, y el disparo, una. En tu memoria, ocupa la noche entera: su mano en tu muñeca hasta que la esposa se cerró. Y un papel mojado en tu bolsillo que no le has enseñado a nadie. Ni siquiera a él." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "SOLO UNA VIGILANCIA", t: "Solo una vigilancia", x: "El sospechoso fue detenido. Jane durmió en el sofá del CBI, como siempre. Tú pasaste la noche despierta en tu despacho, con el papel secándose sobre la mesa, mirando la letra. No se lo contaste." } },
        },
    },
    {
        id: "jlcama", n: 4, arco: true, libera: "2026-12-19", titulo: "Una sola cama", ponto: "Jane",
        resumo: "Nevada en la sierra, carretera cortada, un motel con una habitación libre. Y una cama.", teaser: "Nieve, un motel en la sierra y una habitación con una sola cama.", pistas: {},
        nos: {
            inicio: { l: "motel", f: [["Narrador", "Sierra Nevada, las once de la noche. La nevada ha cerrado la carretera a Sacramento. El motel Pino Azul tiene una habitación libre, una luz que parpadea y un recepcionista con cara de haberlo visto todo."], ["Recepcionista", "Una habitación. Cama de matrimonio. Es la última. ¿La quieren o no?"], ["Lisbon", "Yo duermo en el coche."], ["Jane (pensando)", "Hace cuatro grados bajo cero y va a dormir en el coche por pura cabezonería. Y lo peor es que es capaz."], ["Narrador", "Por la ventana de la recepción ves el aparcamiento. Tres coches cubiertos de nieve. Y uno más, oscuro, con el parabrisas limpio. Alguien llegó hace poco. Nadie se ha bajado."]], e: [{ t: "Ofrecerte a dormir en el suelo", ir: "chao", v: 1 }, { t: "Bromear con compartir", ir: "piada" }, { t: "Ir tú al coche", ir: "carro", v: 1 }] },
            chao: { l: "motel", f: [["Jane", "Yo me quedo en el suelo. Tú te quedas la cama. Es mi regalo de Navidad adelantado."], ["Lisbon", "Te vas a quejar de la espalda toda la semana."], ["Jane", "Sí. Mucho. Con detalles. Es parte del regalo."], ["Narrador", "No contesta. Solo coge la almohada más blanda de la cama y la tira al suelo, a tu lado. Sin mirar."]], ir: "quarto" },
            piada: { l: "motel", f: [["Jane", "Podemos compartir. Prometo quedarme en mi lado. Ni me muevo dormido. De hecho, ni duermo."], ["Narrador", "Te tira la llave al pecho con fuerza suficiente para que duela."], ["Lisbon", "Tú duermes en el suelo."], ["Narrador", "Pero dos minutos después la manta extra aparece doblada en el suelo, a tu lado. Nadie lo comenta."]], ir: "quarto" },
            carro: { l: "motel", f: [["Narrador", "Te vas al coche. Aguantas veinte minutos. Entonces alguien golpea el cristal empañado."], ["Lisbon", "Entra, idiota. Estás azul."], ["Jane", "¿Al menos es un azul bonito?"], ["Lisbon", "Entra. Ya. Antes de que te detenga por idiota."], ["Narrador", "Se quita su bufanda y te la enrolla al cuello, con fuerza, como si estuviera esposando a alguien."], ["Lisbon", "Si te mueres congelado, ¿quién me va a fastidiar por las mañanas?"], ["Jane (pensando)", "Viniendo de ella, eso es casi una declaración de amor. Me guardo la frase junto con la bufanda."]], ir: "quarto" },
            quarto: { l: "motel", f: [["Narrador", "Nadie ha traído maleta. Tú tienes una camisa de vestir de repuesto en el coche, arrugada. Ella mira la camisa. Te mira a ti. La coge sin decir nada y desaparece en el baño."], ["Narrador", "Cuando vuelve, la camisa le llega a medio muslo, las mangas dobladas tres veces, el pelo suelto. Descalza sobre la alfombra."], ["Jane (pensando)", "Teresa Lisbon con mi camisa. Necesito un minuto. O una vida entera."], ["Lisbon", "Deja de mirar."], ["Jane", "No estoy mirando. Estoy observando. Es distinto. Es mi trabajo."]], e: [{ t: "Decirle que le queda mejor a ella", ir: "elogia", v: 1 }, { t: "Mirar al techo con mucha dedicación", ir: "teto" }, { t: "Tirarle tu chaleco de lana", ir: "colete", v: 1 }] },
            elogia: { l: "motel", f: [["Jane", "A ti te queda mejor."], ["Lisbon", "Jane."], ["Jane", "Solo constato un hecho. Soy un hombre de ciencia."], ["Narrador", "Se gira hacia la pared deprisa. Pero no lo bastante deprisa."], ["Jane (pensando)", "Roja hasta la punta de las orejas. Me acordaré de esto en mi lecho de muerte."]], ir: "maos" },
            teto: { l: "motel", f: [["Narrador", "Descubres un interés repentino y profundo por las manchas del techo."], ["Lisbon", "¿Estás contando las manchas?"], ["Jane", "Cuarenta y dos. Una se parece a Cho."], ["Narrador", "Se ríe. Esa risa corta, por la nariz, que intenta tragarse y nunca lo consigue."]], ir: "maos" },
            colete: { l: "motel", f: [["Narrador", "Te quitas el chaleco de lana y se lo lanzas. Lo atrapa en el aire, por reflejo de policía."], ["Jane", "Este motel tiene la calefacción de un iglú."], ["Narrador", "Se lo pone encima de la camisa. Está ridícula. Está perfecta. Se lo abrocha hasta el cuello y huele el cuello de la prenda cuando cree que no la ves."], ["Jane (pensando)", "Sí la veía."]], ir: "maos" },
            maos: { l: "motel", f: [["Narrador", "Se frota las manos, temblando. Están moradas de frío. Se sopla los dedos y finge que no tiene nada de frío."]], e: [{ t: "Cogerle las manos y calentárselas", ir: "sopra", v: 1 }, { t: "Prepararle un té caliente", ir: "cha", v: 1 }] },
            sopra: { l: "motel", f: [["Narrador", "Le coges las dos manos entre las tuyas y soplas, despacio, como quien enciende una hoguera."], ["Narrador", "Te deja. Durante cinco segundos enteros, te deja. Después retira las manos y se va a hacer la muralla."]], ir: "muralha" },
            cha: { l: "motel", f: [["Narrador", "El hervidor del motel es viejo y suena como un tren. Encuentras dos bolsitas de té en el cajón, de una marca que desapruebas profundamente."], ["Jane", "Esto es un crimen contra el té. Pero está caliente."], ["Narrador", "Coge la taza con las dos manos. Sus dedos cubren los tuyos un segundo más de lo necesario."], ["Lisbon", "Odias este té."], ["Jane", "Lo odio. Lo he hecho igual."], ["Lisbon", "¿Por qué?"], ["Jane", "Porque tenías frío."], ["Narrador", "Se queda mirando el té mucho rato, como si hubiera dicho algo importante."]], ir: "muralha" },
            muralha: { l: "motel", f: [["Narrador", "Al final, los dos en la cama, porque el suelo es puro cemento. Ella levanta una muralla de almohadas en el medio. Con ingeniería. Casi con regla."], ["Lisbon", "Esto es la frontera. Si la cruzas, te pego un tiro."], ["Narrador", "Se quita el abrigo para colgarlo en la silla. Un papel doblado se escurre del bolsillo y cae en la alfombra. Ella no lo ve. Tú sí."], ["Jane (pensando)", "Una letra que no conozco. Una frase que conozco demasiado bien. \"¿Qué iba a decir él, Teresa?\""], ["Jane (pensando)", "Alguien estaba cerca del coche aquella noche. Y ella lo ha llevado en el bolsillo dos días sin contármelo."]], e: [{ t: "Devolverle el papel", ir: "devolve", v: 1 }, { t: "Guardarlo y no decir nada", ir: "guarda" }] },
            devolve: { l: "motel", f: [["Jane", "Se te ha caído del abrigo."], ["Narrador", "Se pone blanca. Coge el papel demasiado rápido, como quien esconde un arma."], ["Lisbon", "No es nada."], ["Jane", "Lisbon."], ["Lisbon", "Mañana. Por favor. Esta noche no."], ["Narrador", "Le tiembla la voz en el \"por favor\". Se da la vuelta para guardar el papel, y ves cómo sus hombros suben y bajan demasiado deprisa."], ["Jane (pensando)", "No le tiene miedo al papel. Tiene miedo de que yo sepa lo que pregunta. Y de que lo responda."], ["Jane (pensando)", "Ha dicho por favor. Teresa Lisbon no dice por favor. Lo dejo para mañana."], ["Lisbon (en voz baja)", "Si alguien nos vigila, es por ti o por mí. No sé cuál de las dos cosas me asusta más."], ["Jane", "Nadie se te va a acercar."], ["Lisbon (en voz baja)", "No es por mí por quien tengo miedo, Jane."]], ir: "escuro" },
            guarda: { l: "motel", f: [["Narrador", "Te guardas el papel en el bolsillo del pantalón, despacio, sin hacer ruido."], ["Jane (pensando)", "Un secreto más entre los dos. Estamos haciendo colección."]], ir: "escuro" },
            escuro: { l: "motel", f: [["Narrador", "Luz apagada. La nieve golpeando el cristal. Mucho rato después, su voz en la oscuridad, muy bajito."], ["Lisbon", "Jane. ¿Tú duermes? De verdad, digo."]], e: [{ t: "Contarle la verdad", ir: "verdade", v: 2 }, { t: "Escaparte con una historia del circo", ir: "historia" }] },
            verdade: { l: "motel", f: [["Jane", "Poco. Desde que ellas no están... el silencio es demasiado fuerte. Me quedo escuchando. Esperando un ruido que no llega."], ["Jane", "Las únicas noches que duermo de verdad son en el sofá del CBI. Hay ruido de gente. Estás tú en tu despacho, insultando a la impresora."], ["Narrador", "Silencio. Largo. Entonces, al otro lado de la muralla, un roce de tela. Ha quitado una almohada. Solo una. Ha abierto una ventana en la frontera."], ["Lisbon", "No te acostumbres."], ["Narrador", "Su mano aparece en el hueco. Abierta. Esperando."], ["Jane (pensando)", "La cojo. Claro que la cojo. Y por primera vez en años, el silencio no grita."], ["Narrador", "Tu alianza roza sus dedos. Fría. Ella la nota. Tú notas que la nota."], ["Jane (pensando)", "Espero a que me suelte. Sería justo. No me suelta. Me coge la mano con alianza y todo. Con ellas y todo."], ["Lisbon (en voz baja)", "Yo tampoco duermo bien, ¿sabes? Desde aquella vigilancia."], ["Jane", "Lo sé."], ["Lisbon", "¿Cómo lo sabes?"], ["Jane", "Cuando no duermes, firmas los informes con tanta fuerza que el bolígrafo rompe el papel."], ["Lisbon", "Cállate, Jane."], ["Narrador", "Pero no te suelta la mano. Y su pulgar, muy despacio, dibuja un círculo en el dorso de la tuya."], ["Jane (pensando)", "Podría decirlo ahora. La frase entera que no dije en el coche. Está a una almohada de distancia."], ["Narrador", "No lo dices. Solo le aprietas la mano. Ella te la aprieta de vuelta. A veces, es lo mismo."]], e: [{ t: "Decir su nombre", ir: "nome", v: 2 }, { t: "Esperar a que ella decida", ir: "espera", v: 1 }] },
            nome: { l: "motel", f: [["Jane", "Teresa."], ["Narrador", "Solo eso. Bajito. Nunca dices su nombre así. Ella nota la diferencia. Sientes cómo su mano se queda inmóvil, como si se le hubiera olvidado respirar."], ["Narrador", "Entonces quita la segunda almohada. Y la tercera. La frontera entera acaba en el suelo, sin hacer ruido."]], ir: "quase" },
            espera: { l: "motel", f: [["Narrador", "Esperas. Un minuto. Dos. La nieve golpeando el cristal. Su pulgar quieto en el dorso de tu mano, pensando."], ["Narrador", "Entonces, almohada a almohada, como quien desactiva una bomba, desmonta la frontera entera."]], ir: "quase" },
            quase: { l: "motel", f: [["Narrador", "Se gira hacia ti. A oscuras, solo la luz de la nieve en su cara. A un palmo. Menos."], ["Lisbon (en voz baja)", "Jane..."], ["Narrador", "Su aliento te roza la boca. Nadie se mueve. Nadie se aparta."]], e: [{ t: "Apoyar tu frente en la suya", ir: "testa", v: 2 }, { t: "No moverte y dejar que ella se acerque", ir: "parado", v: 1 }] },
            testa: { l: "motel", f: [["Narrador", "Apoyas tu frente en la suya. Ella cierra los ojos. Su nariz roza la tuya, y su mano sube hasta tu nuca, los dedos en tu pelo."], ["Lisbon (en voz baja)", "No podemos."], ["Jane", "Lo sé."], ["Narrador", "Ninguno de los dos se aparta. Una lágrima le resbala por la nariz y cae en tu cara. No preguntas. Ella no lo explica."]], ir: "janela" },
            parado: { l: "motel", f: [["Narrador", "No te mueves. Es ella quien se acerca. Un centímetro. Otro. Sus dedos te tocan la cara como si leyeran algo escrito ahí."], ["Lisbon (en voz baja)", "Estás temblando."], ["Jane", "Tú también."], ["Lisbon (en voz baja)", "Me he pasado años fingiendo que eras solo un problema que tenía que gestionar."], ["Jane", "¿Y lo soy?"], ["Lisbon (en voz baja)", "Eres mi problema favorito."]], ir: "janela" },
            historia: { l: "motel", f: [["Jane", "En el circo había una mujer barbuda que roncaba tan fuerte que el león se quejaba. Una vez el león se escapó solo para poder dormir."], ["Narrador", "Se ríe en la oscuridad. Se ríe otra vez. Luego la respiración se vuelve lenta, pesada. Se ha dormido."], ["Narrador", "Hacia las dos, la muralla pierde la guerra. Ella se gira dormida, cruza la frontera entera y apoya la frente en tu hombro."], ["Jane (pensando)", "No me muevo. Apenas respiro. Cuatro bajo cero fuera y nunca en mi vida he tenido tanto calor."], ["Narrador", "Murmura algo dormida, con la boca pegada a tu pijama. Parece tu nombre. El de pila, no el apellido."], ["Jane (pensando)", "Patrick. Ella nunca me llama Patrick. Voy a fingir que no lo he oído el resto de mi vida."]], ir: "janela" },
            janela: { l: "motel", f: [["Narrador", "Las tres de la mañana. Un motor ruge fuera y un faro se enciende un segundo, partiendo la habitación por la mitad. El momento se rompe como un cristal. Te apartas de ella con todo el cuidado del mundo y vas a la ventana."], ["Narrador", "El coche oscuro sigue ahí. Faros apagados. Motor encendido. Aparcado frente a la puerta de vuestra habitación."], ["Jane (pensando)", "Nadie espera en una nevada a las tres de la mañana por casualidad. Alguien nos está esperando. O la está esperando a ella."]], e: [{ t: "Montar guardia en la ventana", ir: "vigia", v: 1 }, { t: "Despertar a Lisbon", ir: "acorda" }] },
            vigia: { l: "motel", f: [["Narrador", "Te quedas en la ventana hasta que clarea. A las cinco, el coche se marcha despacio, con los faros apagados, sin matrícula que leer."], ["Narrador", "Cuando te giras, está despierta. Sentada en la cama, con la manta sobre los hombros, mirándote."], ["Lisbon", "Has montado guardia. Toda la noche."], ["Jane", "Alguien tenía que hacerlo."], ["Lisbon", "Tienes los ojos rojos. ¿Has llorado?"], ["Jane", "Fue la nieve."], ["Narrador", "No te cree. Se levanta, se acerca descalza y te pasa el pulgar bajo el ojo, despacio, como quien borra una prueba."], ["Narrador", "Abre la manta por su lado, sin decir nada. Solo espera."], ["Lisbon", "Diez minutos. Estás helado. Y es una orden."], ["Narrador", "Te tumbas. Ella te sube la manta hasta la barbilla, como quien cuida a un niño testarudo. Y su mano se queda ahí, en tu pecho. Justo encima del corazón."], ["Lisbon (en voz baja)", "Tienes el corazón desbocado."], ["Jane", "Es el frío."], ["Lisbon (en voz baja)", "Mentiroso."]], ir: "manha" },
            acorda: { l: "motel", f: [["Narrador", "Se despierta con la mano ya en el arma. Señalas la ventana. Miráis los dos. El coche se aleja despacio, con los faros apagados."], ["Lisbon", "¿Has visto la matrícula?"], ["Jane", "No. Pero he visto que esperó a que apagáramos la luz."], ["Narrador", "No vuelve a la cama. Se sienta a tu lado en el alféizar, os echa la manta por los hombros a los dos y se queda."], ["Lisbon (en voz baja)", "Gracias por quedarte despierto."], ["Jane", "Siempre lo hago."], ["Lisbon (en voz baja)", "Lo sé. Es que nunca te lo había agradecido."], ["Narrador", "Su cabeza se apoya en tu hombro, despacio, hasta quedarse."]], ir: "manha" },
            manha: { l: "amanhecer", f: [["Narrador", "Mañana. Sol en la nieve. Te despiertas despacio, sin saber dónde estás. Luego lo sabes."], ["Narrador", "Ella está enroscada en ti. La cara en tu cuello. La mano agarrada a tu camisa, como si fueras a escaparte."], ["Narrador", "Abre los ojos. Os miráis. Tres segundos que duran un año. Nadie suelta."], ["Lisbon", "Esto no ha pasado."], ["Jane", "¿El qué?"], ["Lisbon", "Exacto."]], e: [{ t: "Pedirle que se quede un poco más", ir: "fica", v: 2 }, { t: "Abrir los brazos y dejarla ir", ir: "deixa" }] },
            fica: { l: "amanhecer", f: [["Jane", "Cinco minutos."], ["Lisbon", "...Três."], ["Narrador", "Se vuelve a tumbar, con la cara escondida en tu hombro para que no veas que sonríe. Se queda diez. Tú no te quejas de las matemáticas."]], ir: "cafe" },
            deixa: { l: "amanhecer", f: [["Narrador", "Abres los brazos. Ella tarda otros diez segundos en levantarse. Tú los cuentas. Ella sabe que los has contado."]], ir: "cafe" },
            cafe: { l: "amanhecer", f: [["Narrador", "El sol da en la nieve y entra en toda la habitación. Os vestís de espaldas el uno al otro, en silencio, sonriéndole a la pared."], ["Narrador", "La muralla de almohadas está entera en el suelo. Nadie sabe quién la tiró. Los dos lo saben."]], e: [{ t: "Fingir que no lo has visto", ir: "finge", v: 1 }, { t: "Comentar la caída de la muralla", ir: "comenta" }] },
            finge: { l: "amanhecer", f: [["Jane", "¿Café? Quiero decir... té para mí, café para ti. Voy a ver si la máquina de la recepción sigue viva."], ["Lisbon", "Vale."], ["Narrador", "No te mira. Pero le está sonriendo al techo."]], se: { vinc: 10, sim: "fimBom", nao: "fimLeve" } },
            comenta: { l: "amanhecer", f: [["Jane", "La frontera cayó durante la noche. Exijo una investigación completa."], ["Lisbon", "Una palabra más y vuelves andando. Por la nieve. Descalzo."], ["Narrador", "Pero la almohada que te tira a la cara viene con una risa que no consigue aguantar."]], se: { vinc: 10, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "SEIS HORAS", t: "Dormiste", x: "Seis horas seguidas. Hacía años. No se lo cuentas. A la vuelta, ella le sonríe a la carretera todo el camino y tampoco dice nada. Lo sabe. Fue su mano. La culpa llega a mitad de carretera, como siempre. Pero esta vez llega pequeña, del tamaño justo, porque su mano está en el asiento, cerca de la tuya. En el garaje del CBI, antes de bajarse, te da un beso en la mejilla. Rápido. Demasiado cerca de la boca para ser sin querer. En el retrovisor, ningún coche oscuro. Por ahora." } },
            fimLeve: { l: "serra", fim: { tipo: "medio", selo: "NIEVE", t: "Vuelta en silencio", x: "La carretera reabre al mediodía. Volvéis callados. En algún punto de la sierra, ella se quita la bufanda y te la enrolla al cuello sin decir palabra. Todavía huele a ella. Dices \"gracias\", bajito. Ella sube la radio para fingir que no lo ha oído. Lo ha oído. Muy atrás, un coche oscuro. Cuando vuelves a mirar, ha desaparecido." } },
        },
    },
    {
        id: "jl3", n: 5, arco: true, libera: "2026-12-20", titulo: "De guardia", ponto: "Jane",
        resumo: "Una redada sale mal y Lisbon acaba en el hospital. Esta vez, quien no sabe qué hacer es Jane.", teaser: "Un disparo de refilón. Un pasillo de hospital. Jane, sin ningún truco en la manga.", pistas: {},
        nos: {
            inicio: { l: "estacionamento", f: [["Narrador", "Redada en un almacén de West Sacramento, a las diez de la noche, tres días después de la nieve. Nadie ha sacado el tema del motel desde entonces."], ["Lisbon", "Tú te quedas en el coche, Jane."], ["Jane", "Yo nunca me quedo en el coche."], ["Lisbon", "Hoy sí. Por favor."], ["Jane (pensando)", "Segunda vez esta semana que me pide por favor. Algo está asustando a Lisbon que va mucho más allá de este traficante."]], e: [{ t: "Quedarte en el coche, como te pidió", ir: "obedece", v: 1 }, { t: "Ir tras ella de todos modos", ir: "segue" }] },
            obedece: { l: "estacionamento", f: [["Narrador", "Te quedas y la ves desaparecer por la puerta lateral, con chaleco y el arma en la mano. Sin darte cuenta, empiezas a contar los segundos."], ["Narrador", "Hacia el cuarenta, un coche oscuro pasa despacio por la calle, con los faros apagados, pegado al bordillo. Es el mismo coche del motel, estás seguro."], ["Narrador", "Tres segundos después, el disparo."], ["Jane (pensando)", "Justo hoy, que decidí obedecer."]], ir: "tiro" },
            segue: { l: "estacionamento", f: [["Narrador", "La sigues, claro. Te ve en el pasillo y la rabia de su cara se convierte en pánico en medio segundo."], ["Lisbon", "¡Jane, al suelo!"], ["Narrador", "Te empuja detrás de una columna con todo el cuerpo y acaba justo donde estabas tú."], ["Jane (pensando)", "Esa bala era para mí, y ella se dio cuenta antes que yo."]], ir: "tiro" },
            tiro: { l: "estacionamento", f: [["Rigsby", "¡Disparo! ¡Le han dado a la jefa!"], ["Jane (pensando)", "No recuerdo haber corrido. Recuerdo el suelo y buscar su cara entre el polvo."], ["Narrador", "Está sentada contra la pared, apretándose el brazo, con sangre entre los dedos. Pálida, furiosa y, gracias a Dios, viva."], ["Lisbon", "Estoy bien. Me ha rozado. Deja de mirarme así."]], e: [{ t: "Apretar la herida y hacer que te hable", ir: "aperta", v: 1 }, { t: "Gritar pidiendo una ambulancia", ir: "grita" }] },
            aperta: { l: "estacionamento", f: [["Narrador", "Te quitas el chaleco y se lo aprietas contra el brazo. Te tiemblan tanto las manos que ella tiene que sujetar el chaleco por encima de ellas."], ["Jane", "Mírame. Háblame, lo que sea."], ["Lisbon", "Se te va a manchar el chaleco."], ["Jane", "Tengo otro. Lo sabes, te lo pusiste."], ["Narrador", "Se ríe aunque le duela, y por un instante parece que habéis vuelto a la habitación del motel."]], ir: "cho" },
            grita: { l: "estacionamento", f: [["Narrador", "Gritas. Cho llega primero, se arrodilla y lo hace todo bien, rápido y tranquilo, mientras tú te quedas detrás con las manos manchadas de sangre, sin saber qué hacer con ellas."], ["Jane (pensando)", "¿De qué sirve leer a la gente si no sé parar una hemorragia?"]], ir: "cho" },
            cho: { l: "estacionamento", f: [["Cho", "El disparo vino del aparcamiento, y nadie dentro tenía un rifle."], ["Cho", "Y el tirador sabía que ella iba a entrar por la puerta lateral. Eso solo estaba en el plan de la operación."], ["Jane (pensando)", "El plan estaba en una carpeta sobre su mesa, en el CBI. Quien disparó esta noche leyó esa carpeta."]], e: [{ t: "Ir con ella en la ambulancia", ir: "ambulancia", v: 1 }, { t: "Quedarte a examinar el aparcamiento", ir: "examina" }] },
            ambulancia: { l: "estacionamento", f: [["Narrador", "En la ambulancia, te coge la mano con la sana y aprieta fuerte cada vez que pasáis por un bache."], ["Lisbon (en voz baja)", "Alguien leyó el plan, Jane. Alguien de dentro."], ["Jane", "Lo sé."], ["Lisbon (en voz baja)", "Entonces no le cuentes a nadie lo que descubras. Ni a Cho ni a Rigsby. Solo a mí."]], ir: "hosp" },
            examina: { l: "estacionamento", f: [["Narrador", "Dejas que Cho vaya con ella y te quedas en el aparcamiento con una linterna. Tardas diez minutos en encontrar desde dónde dispararon: detrás de un contenedor, con vista directa a la puerta lateral."], ["Narrador", "En el suelo, una colilla de cigarrillo mentolado, todavía tibia, y una tapa de objetivo de cámara, de una marca cara y antigua."], ["Jane (pensando)", "Quien hizo esa foto a las tres de la mañana en Tahoe estuvo aquí esta noche, con un rifle. Ha pasado de mirar a disparar."]], ir: "hosp" },
            hosp: { l: "hospital", f: [["Narrador", "Hospital Mercy, las once de la noche. Tiene el brazo vendado. El médico lo explicó todo y no te quedaste ni con la mitad. Todavía llevas la camisa sucia de polvo y de sangre."], ["Lisbon", "Deja de mirarme así. Solo me rozó."], ["Jane", "Entraste antes que llegaran los refuerzos."]], e: [{ t: "Discutir con ella", ir: "briga" }, { t: "Quedarte en silencio junto a la cama", ir: "silencio", v: 1 }, { t: "Admitir que tuviste miedo", ir: "medo", v: 2 }] },
            briga: { l: "hospital", f: [["Jane", "Podrías haber muerto por un traficante de tres al cuarto."], ["Lisbon", "Es mi trabajo, Jane. Tú no me mandas."], ["Narrador", "Sales dando un portazo. En el pasillo, apoyas la frente en la pared fría y te quedas respirando hasta que te dejan de temblar las manos."], ["Narrador", "Cinco minutos después vuelves con dos tazas de té y los ojos rojos. Ella coge la suya sin decir nada, y eso vale como disculpa para los dos."]], ir: "neve" },
            silencio: { l: "hospital", f: [["Narrador", "Te sientas en la silla junto a la cama y pasas mucho rato sin decir nada. Ella tampoco habla. Esta noche ese silencio parece un refugio."], ["Narrador", "En algún momento tus dedos rozan los suyos sobre la sábana y se quedan ahí."]], ir: "neve" },
            medo: { l: "hospital", f: [["Jane", "Tuve miedo, Teresa."], ["Narrador", "Es la segunda vez que dices su nombre así. La primera fue a oscuras, aquella noche de nieve, y por su cara ella también se acuerda. Se te quiebra la voz a mitad de frase."], ["Jane", "Ya he perdido a demasiada gente. No sobreviviría a perderte a ti."], ["Lisbon", "Eh, mírame. Estoy aquí y no me voy a ninguna parte."], ["Narrador", "Te coge la mano con el brazo sano y te la pone sobre su corazón, como hizo contigo en el motel. Late fuerte y testarudo, igual que ella."]], ir: "neve" },
            neve: { l: "hospital", f: [["Lisbon (en voz baja)", "Jane, sobre la nieve..."], ["Narrador", "Se detiene y mira al techo. Conoces esa mirada, es la misma que pone antes de firmar algo difícil."]], e: [{ t: "Decir que no hace falta hablar de eso", ir: "nada" }, { t: "Decir que recuerdas cada segundo", ir: "lembra", v: 2 }] },
            nada: { l: "hospital", f: [["Jane", "No hace falta. Fue una noche rara, la nieve vuelve un poco loco a cualquiera."], ["Lisbon", "Claro. La nieve."], ["Jane (pensando)", "Se le cerró la cara al momento, y la culpa fue toda mía."]], ir: "papel" },
            lembra: { l: "hospital", f: [["Jane", "Me acuerdo de cada segundo. De la camisa, del té horrible, de tu mano asomando por encima de la muralla."], ["Jane", "No sé en qué nos convierte eso. Solo no quiero que pienses que lo he olvidado."], ["Narrador", "Se le llenan los ojos de lágrimas. Ríe y llora a la vez y se seca la cara con el hombro, porque el brazo sano te está cogiendo a ti."], ["Lisbon", "Eres un idiota."], ["Jane", "Lo sé."], ["Lisbon", "Yo también me acuerdo."]], ir: "papel" },
            papel: { l: "hospital", f: [["Narrador", "Te pide el bolso y saca dos papeles doblados. El primero ya lo viste en el motel. El segundo es nuevo."], ["Lisbon", "Este apareció dentro de mi coche ayer, con las puertas cerradas. Nadie forzó la cerradura."], ["Narrador", "La misma letra de siempre: \"¿Todavía no te lo ha dicho, Teresa?\""], ["Lisbon", "Mandé los dos al laboratorio a escondidas. Ninguna huella. El papel es de un bloc de hotel, del resort de Tahoe."], ["Jane (pensando)", "Quien escribió esto estuvo en Tahoe con nosotros, leyó el plan de la operación y tiene la llave de su coche. Y ahora quiere que yo hable."], ["Lisbon", "¿Qué ibas a decir, Jane? En el coche, aquella noche."]], e: [{ t: "Contarle parte de la verdad", ir: "parte", v: 2 }, { t: "Prometer que descubrirás quién es", ir: "promete", v: 1 }] },
            parte: { l: "hospital", f: [["Jane", "Que si algún día te fueras, del CBI, de Sacramento, te echaría de menos de una forma que no sabría explicar."], ["Lisbon", "Eso no es todo."], ["Jane", "No."], ["Narrador", "Deja el resto para después y te aprieta la mano con más fuerza, como quien guarda una promesa."]], ir: "depois" },
            promete: { l: "hospital", f: [["Jane", "Voy a descubrir quién es. Y cuando lo haga, nadie volverá a escribir tu nombre en un papel."], ["Lisbon", "Eso no responde a mi pregunta."], ["Jane", "Lo sé."]], ir: "depois" },
            depois: { l: "hospital", f: [["Narrador", "Pasa de medianoche y la enfermera avisa de que el horario de visitas acabó hace rato."]], e: [{ t: "Irte", ir: "embora" }, { t: "Convencer a la enfermera de que te deje quedarte", ir: "fica", v: 1 }] },
            embora: { l: "hospital", f: [["Narrador", "Te vas. En la puerta, te detienes, miras atrás y dices bajito:"], ["Jane", "Buenas noches, Lisbon."], ["Lisbon (pensando)", "Aquel buenas noches llevaba mucho más que dos palabras."], ["Narrador", "Pasas la noche en el coche, en el aparcamiento del hospital, vigilando su ventana, con el arma de repuesto que Cho dejó en la guantera \"por si acaso\"."]], se: { vinc: 12, sim: "fimBom", nao: "fimLeve" } },
            fica: { l: "hospital", f: [["Narrador", "Hablas un poco con la enfermera, se va riendo y hasta vuelve con una manta extra."], ["Narrador", "Te duermes en el sillón, de traje, con la cabeza caída sobre el hombro. Hacia las tres de la mañana ella se despierta y se queda mirándote dormir."], ["Lisbon (pensando)", "Se va a despertar con tortícolis. Lo dejo dormir y me quedo mirando un poquito más."], ["Lisbon (pensando)", "Me dijo en la nieve que casi no duerme, y míralo, dormido a mi lado en el sillón más incómodo del hospital."], ["Narrador", "Estira el brazo sano, te arregla la manta sobre el hombro y deja los dedos en tu pelo más tiempo del necesario."]], se: { vinc: 12, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "DE GUARDIA", t: "Café para tres", x: "Por la mañana, Cho aparece con café y encuentra a Jane dormido con la mano estirada hacia la cama, mientras Lisbon finge leer un informe al revés. Cho esboza media sonrisa y deja el café en la mesilla. Al salir, le da a Jane un sobre que estaba sujeto a su parabrisas: una foto de los dos, tomada por la ventana del hospital durante la noche. Detrás, la misma letra de las notas: \"La próxima vez no fallo.\"" } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "RECADO", t: "Una nota en la mesa", x: "A Lisbon le dan el alta al día siguiente y encuentra en su mesa una caja de té con una nota: \"La próxima vez, espera a los refuerzos. Por favor. J.\" Lee el \"por favor\" unas diez veces. Solo después ve que debajo de la caja hay otro papel, con la letra que ya ha aprendido a temer: \"Tiene miedo de perderte, Teresa. Ayer fallé a propósito.\"" } },
        },
    },
    {
        id: "jlirmaos", n: 6, arco: true, libera: "2026-12-22", titulo: "El hermano pequeño", ponto: "Lisbon",
        resumo: "Tommy aparece en el CBI con su hija, días antes de Navidad. Lisbon está segura de que se ha metido en un lío.", teaser: "Un hermano, una sobrina curiosa y una respuesta que Jane da cuando cree que Lisbon no le oye.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Tres días para Navidad. Se abre el ascensor y sale Tommy Lisbon, con chaqueta de cuero y la sonrisa de quien ha hecho alguna. Detrás viene Annie, catorce años, con los auriculares colgados del cuello."], ["Tommy", "Hola, T. Sorpresa."], ["Lisbon (pensando)", "Cuando Tommy aparece sin avisar, es que se ha metido en algún lío. Y está mirando directamente el cabestrillo de mi brazo."], ["Tommy", "¿Qué te ha pasado en el brazo, Teresa?"]], e: [{ t: "Dejar que Jane responda por ti", ir: "jane_responde", v: 1 }, { t: "Mentir y decir que te caíste por la escalera", ir: "mente" }] },
            jane_responde: { l: "escritorio", f: [["Jane", "Atrapó a un sospechoso y se dio un buen golpe por el camino. Tú debes de ser el hermano."], ["Lisbon (pensando)", "Ha mentido por mí sin que se lo pidiera, y mejor de lo que lo habría hecho yo. Le debo una."]], ir: "apresenta" },
            mente: { l: "escritorio", f: [["Lisbon", "Me caí por la escalera. Una tontería."], ["Tommy", "Tú no te has caído por una escalera en tu vida. Te subías al tejado para bajarnos a nosotros."], ["Narrador", "Jane mira al techo y no dice nada, lo que en él es prácticamente un discurso."]], ir: "apresenta" },
            apresenta: { l: "escritorio", f: [["Jane", "Soy Jane. Habla mucho de ti."], ["Lisbon", "Yo nunca hablo de él."], ["Jane", "Exacto. Así es como sé que importa."]], e: [{ t: "Abrazar a tu hermano", ir: "abraco" }, { t: "\"¿Cuánto debes y a quién?\"", ir: "problema" }] },
            abraco: { l: "escritorio", f: [["Narrador", "Hace veinte años que es más alto que tú y, aun con un solo brazo, te las arreglas para abrazarlo como si todavía tuviera siete. Él se deja, y hasta cierra los ojos."]], ir: "conversa" },
            problema: { l: "escritorio", f: [["Lisbon", "¿Cuánto debes y a quién?"], ["Tommy", "¿Ves, Annie? Te dije que diría eso."], ["Annie", "Dijiste que lo diría antes de saludar. Ni siquiera ha saludado."]], ir: "conversa" },
            conversa: { l: "lanchonete", f: [["Narrador", "La cafetería de la esquina. Sales a atender el teléfono y, cuando vuelves, Tommy le está contando a Jane toda tu infancia."], ["Tommy", "Tenía doce años y hacía tortitas para tres críos antes del colegio. Nos cortaba el pelo y firmaba nuestras notas mejor que nuestro padre."], ["Jane", "¿Y las tortitas estaban buenas?"], ["Tommy", "Horribles. Nos las comíamos todas."]], e: [{ t: "Enfadarte porque lo cuenta", ir: "brava" }, { t: "Reírte con ellos", ir: "riso", v: 1 }] },
            brava: { l: "lanchonete", f: [["Lisbon", "Tommy, basta."], ["Jane", "Es culpa mía, yo pregunté. Siempre pregunto."], ["Lisbon (pensando)", "Casi no preguntó nada, solo dejó hablar a Tommy. Nadie había escuchado nunca tanto rato esa parte de mi vida."]], ir: "carta" },
            riso: { l: "lanchonete", f: [["Lisbon", "Las tortitas estaban buenísimas, desagradecido."], ["Tommy", "Eran cemento con sirope, T."], ["Narrador", "Te ríes. Hacía mucho que no te reías así con él. Jane te mira como quien encuentra una habitación nueva en una casa que creía conocer entera."]], ir: "carta" },
            carta: { l: "lanchonete", f: [["Annie", "Papá, enséñale la carta."], ["Narrador", "Tommy le da una patada a su hija por debajo de la mesa. Demasiado tarde. Ya has visto su mano ir al bolsillo de la chaqueta."], ["Tommy", "No es nada. Te lo iba a contar después de Navidad."]], e: [{ t: "Exigir ver la carta", ir: "exige" }, { t: "Mirar a Jane y dejar que lea a Tommy", ir: "le", v: 1 }] },
            exige: { l: "lanchonete", f: [["Lisbon", "Ahora, Tommy. Sobre la mesa."], ["Narrador", "Es la voz que usabas cuando él tenía diez años y rompía la ventana de los vecinos. Todavía funciona."]], ir: "envelope" },
            le: { l: "lanchonete", f: [["Jane", "Alguien le dijo que viniera. Y le da pánico que descubras quién."], ["Tommy", "¿Cómo hace eso?"], ["Lisbon", "Me lo pregunto todos los días."]], ir: "envelope" },
            envelope: { l: "lanchonete", f: [["Narrador", "Pone el sobre en la mesa. Sin remitente, matasellos de Sacramento, y dentro una hoja que reconoces antes de leerla, porque es del bloc del resort de Tahoe."], ["Narrador", "\"Tu hermana te va a necesitar esta Navidad, Tommy. Ve mientras todavía hay tiempo.\""], ["Lisbon (pensando)", "Ese desgraciado sabe dónde vive mi hermano y ahora le manda cartas a mi familia."], ["Narrador", "Por debajo de la mesa, la pierna de Jane se apoya en la tuya y se queda ahí, firme."]], e: [{ t: "Decirles a Tommy y a Annie que se vayan de la ciudad esta misma noche", ir: "manda" }, { t: "Coger la mano de Jane por debajo de la mesa", ir: "segura", v: 2 }] },
            manda: { l: "lanchonete", f: [["Lisbon", "Os vais esta noche. Yo compro los billetes."], ["Annie", "Pero es Navidad, tía."], ["Lisbon (pensando)", "Precisamente por eso."], ["Narrador", "Jane saca el móvil y le escribe a Cho pidiendo un coche patrulla en la puerta de su hotel."]], ir: "pistas" },
            segura: { l: "lanchonete", f: [["Narrador", "Buscas su mano por debajo de la mesa. Ya estaba ahí, abierta, esperando la tuya, como en el motel."], ["Jane", "Nadie va a tocar a tu familia, Teresa. Te lo prometo."], ["Narrador", "Annie mira a uno y a otro y sonríe un poco, y tú vas a fingir que no lo has visto el resto de la comida."]], ir: "pistas" },
            pistas: { l: "lanchonete", f: [["Narrador", "Mientras Tommy paga la comida, Jane levanta el sobre a la luz de la ventana y huele el papel."], ["Jane", "Matasellos del lunes, de la oficina de correos a dos manzanas del CBI. Y el papel huele a cigarrillo mentolado."], ["Lisbon (pensando)", "Mentolado. Jane me habló de la colilla que encontró detrás del contenedor la noche del disparo. Quien escribió esta carta pasó por delante de mi trabajo para echarla al correo."]], e: [{ t: "Llamar al resort de Tahoe y pedir la lista de huéspedes", ir: "resort" }, { t: "Pedirle a Cho que mire quién abrió la carpeta de la operación", ir: "pasta" }] },
            resort: { l: "lanchonete", f: [["Narrador", "Llamas ahí mismo, desde la mesa. El gerente protesta por la privacidad de los huéspedes y cambia de idea cuando dices la palabra \"homicidio\"."], ["Gerente", "El fin de semana que estuvieron aquí, un huésped lo pagó todo en efectivo. Habitación 12, justo enfrente de la suya. Dejó la habitación a las tres y diez de la mañana."], ["Jane", "Las tres y diez. Diez minutos después de la foto. ¿Qué nombre figura en la ficha?"], ["Gerente", "John Smith."], ["Jane", "Nadie se llama John Smith en un resort de ese precio. Pide las cintas del aparcamiento, Teresa. Vino en coche."]], ir: "carro" },
            pasta: { l: "lanchonete", f: [["Narrador", "Coges el móvil y te quedas un rato con el pulgar quieto sobre el nombre de Cho."], ["Lisbon (pensando)", "Fui yo quien le pidió a Jane que no le contara nada a nadie de dentro. Es Cho. Si no puedo confiar en Cho, no queda nadie."], ["Narrador", "Envías el mensaje. La respuesta llega antes que los batidos."], ["Cho (mensaje)", "Carpeta abierta seis veces. Cinco por el equipo. La sexta a las dos de la mañana del sábado, con la contraseña de Minelli."], ["Lisbon (pensando)", "Minelli se jubiló hace un año y vive en Florida. Alguien de dentro del CBI está usando su contraseña de madrugada."], ["Jane", "¿Quién tiene acceso al edificio a las dos de la mañana y conocía la contraseña de un jefe jubilado? La lista es corta, y no me gusta ningún nombre de ella."]], ir: "carro" },
            carro: { l: "lanchonete", f: [["Annie", "Tía, ese tipo con gorra del coche negro nos hizo una foto cuando entramos."], ["Narrador", "Jane y tú os giráis a la vez. Por la ventana, un coche oscuro sale despacio del aparcamiento, sin matrícula trasera."]], e: [{ t: "Correr detrás del coche", ir: "corre" }, { t: "Quedarte y proteger a Annie y a Tommy", ir: "protege", v: 1 }] },
            corre: { l: "estacionamento", f: [["Narrador", "Sales corriendo con la mano en el arma y solo te acuerdas del cabestrillo cuando el brazo protesta. El coche dobla la esquina antes de que llegues al bordillo. En el suelo, donde estaba aparcado, hay una colilla de cigarrillo mentolado todavía encendida."], ["Jane", "Teresa, solo tienes un brazo."], ["Lisbon", "Y él tiene los dos ojos puestos en mi sobrina."], ["Narrador", "Jane recoge la colilla con una servilleta y la guarda en el bolsillo de la chaqueta, junto a la tapa del objetivo de la noche del disparo."]], ir: "annie" },
            protege: { l: "lanchonete", f: [["Narrador", "Pones a Annie detrás de ti sin pensar, igual que hacías con los chicos cuando tu padre llegaba borracho a casa. Jane ya está en la puerta, viendo desaparecer el coche y memorizando cada detalle."], ["Jane", "Sedán oscuro, sin matrícula trasera, una abolladura en el parachoques izquierdo. Conduce con la ventanilla bajada con este frío porque no aguanta sin fumar."], ["Narrador", "Annie sigue agarrada a tu brazo sano. La dejas."]], ir: "annie" },
            annie: { l: "lanchonete", f: [["Narrador", "Cuando pasa el susto, vas a la barra a por batidos para todos, porque Annie todavía tiene catorce años y le tiemblan las manos. Desde la cola, la oyes preguntar, sin ningún filtro:"], ["Annie", "¿Tú y la tía Teresa estáis juntos?"]], e: [{ t: "Volver corriendo e interrumpir", ir: "interrompe" }, { t: "Esconderte detrás de la gramola y escuchar", ir: "escuta", v: 2 }] },
            interrompe: { l: "lanchonete", f: [["Lisbon", "¡Batidos! ¡De chocolate para todos!"], ["Narrador", "Jane te guiña un ojo, Annie pone los ojos en blanco y nunca sabrás qué iba a contestar. Te va a perseguir toda la noche."]], ir: "despedida" },
            escuta: { l: "lanchonete", f: [["Jane", "Tu tía es la persona más valiente que conozco. Lleva el mundo entero a la espalda y nadie nota el peso. Todavía no estoy a su altura."], ["Annie", "¿Todavía?"], ["Jane", "No le cuentes que he dicho \"todavía\"."], ["Narrador", "Detrás de la gramola, con tres batidos en la mano, se te olvida respirar. El chocolate te resbala por la muñeca y ni lo notas."]], ir: "despedida" },
            despedida: { l: "noite", f: [["Narrador", "Por la noche, en la puerta del hotel, el coche patrulla de Cho ya está aparcado. Annie saluda a los agentes. Tommy mira al suelo."], ["Tommy (a Jane)", "Cuida de ella, ¿vale?"]], e: [{ t: "\"Sé cuidarme sola.\"", ir: "sozinha" }, { t: "No decir nada, solo mirar a Jane", ir: "olha", v: 1 }] },
            sozinha: { l: "noite", f: [["Lisbon", "Sé cuidarme sola, Tommy."], ["Tommy", "Ya lo sé, T. Ese siempre ha sido el problema."]], ir: "estacionamento" },
            olha: { l: "noite", f: [["Narrador", "Miras a Jane. Él te devuelve la mirada y asiente, muy serio."]], ir: "estacionamento" },
            estacionamento: { l: "noite", f: [["Narrador", "En el aparcamiento, solo vosotros dos. Hace frío y el cabestrillo no te deja abrocharte bien el abrigo. Jane te lo abrocha, botón a botón."], ["Jane", "¿Quieres que me quede en tu casa esta noche? En el sofá. De guardia."]], e: [{ t: "Aceptar", ir: "aceita", v: 2 }, { t: "Decir que estarás bien sola", ir: "recusa" }] },
            aceita: { l: "noite", f: [["Lisbon", "El sofá es corto. Te vas a quejar."], ["Jane", "Mucho. Con detalles."], ["Narrador", "En tu casa, duerme encogido en el sofá con la chaqueta de manta. A las dos de la mañana te levantas, lo tapas con tu manta y te quedas un rato en la puerta del salón, mirando."]], se: { vinc: 14, sim: "fimBom", nao: "fimLeve" } },
            recusa: { l: "noite", f: [["Lisbon", "Estaré bien. Vete a casa, Jane."], ["Narrador", "Se va. A las dos de la mañana, cuando miras por la ventana, su coche está aparcado delante de tu edificio, con la luz del salpicadero encendida."]], se: { vinc: 14, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "FAMILIA", t: "Tía Teresa y Patrick", x: "Una semana después llega una felicitación de Navidad de Annie, dirigida a \"Tía Teresa y Patrick\". La dejas encima de la mesa, bien a la vista. Jane se fija en el orden de los nombres y sonríe. En el mismo montón de correo hay un sobre sin sello, de papel de Tahoe. Ese lo guardas en el cajón, cerrado." } },
            fimLeve: { l: "noite", fim: { tipo: "medio", selo: "VISITA", t: "Una llamada", x: "Cuando se van, llamas a tus otros dos hermanos por primera vez en un año, solo para oír su voz y saber que están bien. Jane espera fuera del despacho, de espaldas a la puerta, hasta que terminas." } },
        },
    },
    {
        id: "jl4", n: 7, arco: true, libera: "2026-12-25T20:00", titulo: "Bajo el muérdago", ponto: "Lisbon",
        resumo: "Fiesta de Navidad del CBI. Un vestido verde, un regalo escondido en el bolso y un fotógrafo que llegó demasiado pronto.", teaser: "Especial de Navidad. Alguien colgó muérdago en la puerta del salón antes de que llegara nadie.", pistas: {},
        nos: {
            inicio: { l: "casa", f: [["Narrador", "Veintitrés de diciembre, siete de la tarde. Estás frente al espejo con un vestido verde que compraste ayer y que todavía no te has atrevido a sacar de la percha."], ["Annie (mensaje)", "Tía T, papá dice que hoy hay fiesta en tu trabajo. Ponte el verde. El tío Patrick se va a quedar tonto."], ["Lisbon (pensando)", "Tiene catorce años y chantajea mejor que la mitad de mis sospechosos."], ["Narrador", "Sobre la cama, el traje negro de siempre, planchado y seguro."]], e: [{ t: "Ir con el vestido verde", ir: "vestido", v: 1 }, { t: "Ir de traje, como siempre", ir: "terninho" }] },
            vestido: { l: "festa", f: [["Narrador", "El salón de la cuarta planta se ha convertido en una fiesta: lucecitas en el techo, ponche color jarabe y Rigsby con la tercera porción de tarta."], ["Van Pelt", "¡Jefa! ¡Has venido con vestido!"], ["Lisbon", "Era lo único limpio que tenía."], ["Jane", "Miente, Grace. Lo compró ayer. Se le ve la etiqueta."], ["Narrador", "Te arrancas la etiqueta de la nuca, roja hasta las orejas. Jane llega con dos vasos de ponche y se queda mirándote un segundo de más antes de darte el tuyo."], ["Jane", "Estás preciosa, Lisbon. Hacía tiempo que quería decirlo, y hoy ha sido fácil."]], e: [{ t: "Aceptar el ponche y el cumplido", ir: "obrig", v: 1 }, { t: "Devolvérselo: él también se ha arreglado", ir: "elogio", v: 2 }, { t: "Preguntarle qué ha tramado", ir: "aprontou" }] },
            terninho: { l: "festa", f: [["Narrador", "El salón de la cuarta planta se ha convertido en una fiesta: lucecitas en el techo, ponche color jarabe y Rigsby con la tercera porción de tarta."], ["Van Pelt", "¡Jefa, has venido! Le aposté a Rigsby que no vendrías."], ["Lisbon", "Diez minutos. Luego me voy."], ["Narrador", "Jane llega con dos vasos de ponche, mira el traje de arriba abajo y sonríe como quien acaba de ganar una apuesta."], ["Jane", "Negro, otra vez. Eres la única persona que conozco que viene a una fiesta de Navidad disfrazada de sí misma. Y aun así estás preciosa."]], e: [{ t: "Aceptar el ponche y el cumplido", ir: "obrig", v: 1 }, { t: "Devolvérselo: él también se ha arreglado", ir: "elogio", v: 2 }, { t: "Preguntarle qué ha tramado", ir: "aprontou" }] },
            obrig: { l: "festa", f: [["Lisbon", "Gracias. Creo."], ["Jane", "¿Ves? No ha dolido nada."], ["Lisbon", "Ha dolido un poco."]], ir: "presente" },
            elogio: { l: "festa", f: [["Lisbon", "Tú también te has esmerado, Jane. Corbata nueva. Te combina con los ojos."], ["Narrador", "Abre la boca y la vuelve a cerrar. Patrick Jane, sin respuesta, en mitad de la fiesta del CBI. Se le ponen las orejas rosas."], ["Lisbon (pensando)", "Me voy a acordar de esto el resto de mi vida."]], ir: "presente" },
            aprontou: { l: "festa", f: [["Lisbon", "¿Qué has tramado?"], ["Jane", "He cambiado el ponche del director por zumo de uva. Lleva media hora emborrachándose de placebo. Es lo más bonito que he visto nunca."]], ir: "presente" },
            presente: { l: "festa", f: [["Narrador", "En tu bolso hay un paquete pequeño, envuelto en papel rojo. Te pasaste tres sábados buscándolo por las tiendas de segunda mano de Sacramento."], ["Jane", "Eso de tu bolso lleva mi nombre. Se ve el lazo."]], e: [{ t: "Dárselo ahora", ir: "entrega", v: 2 }, { t: "Decir que no es para él", ir: "esconde" }] },
            entrega: { l: "festa", f: [["Narrador", "Deshace el lazo con cuidado, como quien desactiva una bomba. Dentro hay una baraja de 1931 con un circo dibujado en el reverso de las cartas."], ["Jane", "¿Dónde has encontrado esto?"], ["Lisbon", "En una tienda de segunda mano de Folsom. El dueño dijo que era de una feria ambulante que pasaba por el valle."], ["Narrador", "Baraja una vez, despacio. Le tiemblan un poco los dedos. Luego se saca una cajita del bolsillo y te la pone en la mano."], ["Narrador", "Es una bola de nieve. Dentro hay un poni blanco, igual que el de tu cumpleaños."], ["Jane", "Este no come ni ensucia el aparcamiento."], ["Lisbon (pensando)", "Lo voy a dejar en mi mesa. Todo el mundo va a preguntar, y yo no voy a contestar."]], ir: "fotografo" },
            esconde: { l: "festa", f: [["Lisbon", "No es para ti. Es para Cho."], ["Jane", "Cho odia los regalos. Y el papel huele a tu perfume."], ["Narrador", "Cierras el bolso. Él se ríe y deja junto a tu vaso un bombón envuelto en papel dorado, sin decir nada."], ["Lisbon (pensando)", "Luego. Se lo daré cuando no mire nadie."]], ir: "fotografo" },
            fotografo: { l: "festa", f: [["Narrador", "Un flash te estalla en la cara. El fotógrafo contratado para la fiesta baja la cámara, se disculpa y desaparece entre la gente de Recursos Humanos."], ["Jane (en voz baja)", "Su objetivo no tiene tapa. Y huele a cigarrillo mentolado."], ["Lisbon (pensando)", "Una tapa de objetivo donde estaba el tirador. Una colilla mentolada en el aparcamiento. Tengo que mantener la calma. Soy la jefa de la unidad."]], e: [{ t: "Ir tras él ahora", ir: "corre" }, { t: "Pedirle a Cho que lo vigile, sin llamar la atención", ir: "discreto", v: 1 }] },
            corre: { l: "festa", f: [["Narrador", "Cruzas el salón abriéndote paso a codazos. Jane va detrás pidiendo perdón por ti."], ["Narrador", "En el pasillo, la puerta de la escalera de incendios todavía se balancea. Abajo, pasos bajando deprisa, y luego nada."], ["Lisbon", "Maldita sea."], ["Jane", "Ha huido porque no esperaba que lo reconocieran. Se equivoca cuando tiene prisa. Eso nos viene bien."]], ir: "cho" },
            discreto: { l: "festa", f: [["Narrador", "Cruzas la mirada con Cho al otro lado del salón y señalas al fotógrafo con la barbilla. Deja el plato de tarta y echa a andar sin prisa, pegado a la pared."], ["Jane", "Confías en él con los ojos cerrados."], ["Lisbon", "Desde el primer día."], ["Jane", "Me alegro. Yo confío en ti así también."]], ir: "cho" },
            cho: { l: "festa", f: [["Narrador", "Diez minutos después, Cho vuelve con cara seria y una cámara en la mano."], ["Cho", "Salió por la escalera de incendios y dejó esto en el guardarropa. Y hay más. Le pedí a Informática que revisara otra vez el acceso con la contraseña de Minelli."], ["Cho", "A las dos de la madrugada del sábado, la puerta del archivo se abrió con la tarjeta de un empleado temporal del catering."], ["Lisbon", "¿El catering de esta fiesta?"], ["Cho", "El mismo. Trabajan en el edificio desde noviembre."], ["Lisbon (pensando)", "Lleva un mes aquí dentro. Ha servido café en nuestra planta."]], e: [{ t: "Mirar las fotos de la cámara ahora, con Jane", ir: "fotos", v: 1 }, { t: "Mandar la cámara directamente a la científica", ir: "pericia" }] },
            pericia: { l: "festa", f: [["Lisbon", "Que nadie toque eso. Va directo a la científica."], ["Cho", "Jefa, la científica no vuelve hasta el 26."], ["Narrador", "Te quedas mirando la cámara en su mano. Jane no dice nada y espera."], ["Lisbon", "Dámela."]], ir: "fotos" },
            fotos: { l: "escritorio", f: [["Narrador", "Tu despacho, puerta cerrada. El ruido de la fiesta llega amortiguado. Jane se sienta en el brazo de tu silla y tú vas pasando las fotos una a una."], ["Narrador", "Vosotros dos en el aparcamiento del motel, con nieve. Vosotros dos en la cafetería con Tommy y Annie. Tú sola en la ventana de tu piso, en pijama, con una taza en la mano."], ["Narrador", "La última es de hoy, de hace media hora: la puerta del salón vacía, antes de que empezara la fiesta. Sobre el marco, una rama de muérdago que nadie había visto todavía."], ["Lisbon (pensando)", "Él colgó el muérdago. Quiere vernos debajo."], ["Narrador", "Te tiembla la mano sobre el botón de la cámara. Jane se da cuenta."]], e: [{ t: "Dejar que Jane te coja la mano", ir: "mao", v: 2 }, { t: "Dejar la cámara y dar órdenes", ir: "chefe" }] },
            mao: { l: "escritorio", f: [["Narrador", "Te cubre la mano con la suya y la deja ahí. Su mano está caliente, y la tuya deja de temblar poco a poco."], ["Jane", "Quiere que tengas miedo. Cada foto es un mensaje para ti."], ["Lisbon", "Está funcionando."], ["Jane", "Lo sé. Estoy aquí."]], ir: "visco" },
            chefe: { l: "escritorio", f: [["Narrador", "Te levantas y empiezas a dar órdenes con la voz de siempre: Cho al catering, Rigsby al aparcamiento, Van Pelt a las cámaras del edificio."], ["Jane", "Te enfadas cuando tienes miedo."], ["Lisbon", "Me enfado cuando alguien fotografía mi ventana."], ["Narrador", "No discute. Abre la puerta y espera a que pases."]], ir: "visco" },
            visco: { l: "festa", f: [["Narrador", "Cuando volvéis, Van Pelt señala el marco de la puerta, riendo. Os habéis parado justo debajo del muérdago."], ["Rigsby", "¡Las normas son las normas, jefa!"], ["Jane (en voz baja)", "Podemos irnos ahora mismo. O podemos no dejar que te estropee la Navidad."]], e: [{ t: "Darle un beso en la mejilla", ir: "rosto", v: 2 }, { t: "Salir de debajo del muérdago", ir: "sair" }, { t: "Dejar que él decida", ir: "decide", v: 1 }] },
            rosto: { l: "festa", f: [["Narrador", "Te pones de puntillas y le besas la mejilla, cerca de la boca. Dura medio segundo. La sala aplaude y Rigsby silba."], ["Narrador", "Jane se lleva la mano al sitio del beso y la deja ahí."], ["Jane", "¿Eso ha sido para que lo viera él?"], ["Lisbon", "Ha sido para ti."]], ir: "noite" },
            sair: { l: "festa", f: [["Lisbon", "Aquí no se besa nadie. Rigsby, una palabra más y te toca guardia el 25."], ["Jane (en voz baja)", "Cobarde."], ["Lisbon (en voz baja)", "Cállate, Jane."], ["Narrador", "En el pasillo oscuro, a la salida, tu mano busca la suya y la aprieta una vez. Él te la aprieta de vuelta."]], ir: "noite" },
            decide: { l: "festa", f: [["Narrador", "Jane mira el muérdago y luego a ti. Te coge la mano despacio, como quien pide permiso, y te besa los dedos, como en una película antigua."], ["Jane", "Feliz Navidad, Teresa."], ["Lisbon (pensando)", "Me sostuvo la mano hasta que acabó la canción. Nadie del equipo se atrevió a hacer un chiste."]], ir: "noite" },
            noite: { l: "estacionamento", f: [["Narrador", "Las once y media. El aparcamiento del CBI está cubierto de hielo. Rigsby y Van Pelt han registrado todo el edificio y no han encontrado a nadie."], ["Jane", "Esta noche no vas a dormir sola en ese piso. No después de esa foto de tu ventana."]], e: [{ t: "Aceptar a Jane en tu sofá", ir: "sofa", v: 2 }, { t: "Dormir en casa de Van Pelt", ir: "vanpelt" }, { t: "Pasar la noche trabajando en el CBI", ir: "trabalho", v: 1 }] },
            sofa: { l: "casa", f: [["Lisbon", "El sofá es corto. Te vas a quejar."], ["Jane", "Traigo mi almohada."], ["Lisbon", "¿Tú tienes almohada?"], ["Jane", "Desde hoy, sí."], ["Narrador", "En tu piso, revisa las ventanas una por una, corre las cortinas que dan a la calle y solo entonces se quita la chaqueta."], ["Narrador", "Medianoche. El reloj de la cocina marca la Navidad. Estás en pijama en el otro extremo del sofá, con los pies casi rozándole la rodilla."], ["Jane", "Feliz Navidad, Lisbon."], ["Lisbon", "Feliz Navidad, Patrick."], ["Narrador", "Gira la cara hacia ti muy despacio. Casi nunca usas ese nombre."]], ir: "fim" },
            vanpelt: { l: "estacionamento", f: [["Lisbon", "Me voy a casa de Grace. Ya me lo ha ofrecido dos veces."], ["Jane", "Buena idea. Va armada y su novio tiene el tamaño de una nevera."], ["Narrador", "Te abre la puerta del coche y se queda de pie en el hielo hasta que tus luces desaparecen en la esquina."], ["Narrador", "Medianoche. En el sofá de Van Pelt, vibra el móvil. Un mensaje suyo: \"Feliz Navidad. Acabo de pasar por tu calle. Todo tranquilo.\""]], ir: "fim" },
            trabalho: { l: "escritorio", f: [["Lisbon", "No voy a dormir. Voy a encontrar a ese hombre."], ["Jane", "Entonces preparo el té."], ["Narrador", "Pasáis la noche en tu despacho, con las fotos impresas sobre la mesa y la calefacción crujiendo. Él mira cada foto como quien lee la mano de alguien."], ["Jane", "Siempre fotografía desde la izquierda y nunca antes de las nueve de la noche. Tiene otro trabajo de día."], ["Narrador", "Medianoche. Fuera, alguien tira un petardo con retraso. Jane te deja una taza de té caliente junto al teclado."], ["Jane", "Feliz Navidad, Lisbon."]], ir: "fim" },
            fim: { l: "casa", se: { vinc: 15, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "BAJO EL MUÉRDAGO", t: "Once corazones", x: "La Navidad amaneció con nieve fina. El fotógrafo sigue suelto, y su cámara está guardada bajo llave en tu cajón, con la foto del muérdago dentro. Antes de levantarte, le escribiste a Annie: \"Se ha quedado tonto.\" Ella contestó con once corazones y un \"LO SABÍA\"." } },
            fimLeve: { l: "casa", fim: { tipo: "medio", selo: "PONCHE MALO", t: "Una foto de más", x: "Apenas dormiste. A las seis de la mañana borraste del móvil la foto que habías hecho a escondidas del equipo en la fiesta, con Jane en un rincón, riendo. Diez minutos después fuiste a la papelera y la recuperaste." } },
        },
    },
    {
        id: "jlxicara", n: 8, arco: true, libera: "2026-12-27", titulo: "Pedazos", ponto: "Lisbon",
        resumo: "Jane usó a Lisbon como cebo sin contárselo. El caso se resolvió. Ella no lo perdonó.", teaser: "Él resolvió el caso. Ella no lo perdonó. Y algo se rompe en la oficina.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "El falsificador de cuadros está detenido. Gracias a una información falsa que salió de tu móvil. Que tú no enviaste."], ["Cho", "Jefa. Fue Jane. Cogió tu móvil anoche."], ["Lisbon (pensando)", "Me usó de cebo. Otra vez. Y otra vez funcionó. Eso es lo que me vuelve loca: siempre tiene razón cuando hace lo incorrecto."]], e: [{ t: "Enfrentarte a Jane delante de todos", ir: "publico", v: -1 }, { t: "Llamarlo a tu despacho", ir: "sala" }] },
            publico: { l: "escritorio", f: [["Lisbon", "¡JANE! ¿Has tocado mi móvil?"], ["Narrador", "Toda la planta se congela. Rigsby descubre un interés repentino por una grapadora. Van Pelt mira al suelo."], ["Jane", "Lisbon, ¿podemos hablar de esto...?"], ["Lisbon", "Aquí. Ahora."]], ir: "cacos" },
            sala: { l: "escritorio", f: [["Lisbon", "A mi despacho. Ahora."], ["Narrador", "Entra sujetando la taza azul con las dos manos, como un escudo. Das un portazo. Las persianas tiemblan."]], ir: "cacos" },
            cacos: { l: "escritorio", f: [["Jane", "Si te lo hubiera contado, no me habrías dejado."], ["Lisbon", "¡CLARO que no te habría dejado! ¡Para eso sirve contármelo! ¡Para eso sirve confiar en alguien, Jane!"], ["Narrador", "Das un golpe en la mesa. Su taza azul, que estaba en el borde, sale volando. El ruido es pequeño. El silencio después es enorme."]], e: [{ t: "Pedir perdón por la taza", ir: "desculpa", v: 1 }, { t: "Salir sin decir nada", ir: "sai", v: -1 }] },
            desculpa: { l: "escritorio", f: [["Lisbon", "Jane, yo... perdona. La taza."], ["Jane", "Solo era una taza."], ["Lisbon (pensando)", "No lo era. Lleva años tomando té en ella. Yo lo sé. Él sabe que lo sé. Y aun así mintió para ahorrármelo."]], ir: "noite" },
            sai: { l: "escritorio", f: [["Narrador", "Sales del despacho y dejas a Jane arrodillado en el suelo, recogiendo los pedazos con cuidado, uno a uno. No levanta la cabeza."]], ir: "noite" },
            noite: { l: "escritorio", f: [["Narrador", "Las diez de la noche. La planta vacía. En la papelera junto a su sofá, envueltos en una servilleta, los pedazos azules. Los envolvió con cuidado. Como quien entierra algo."]], e: [{ t: "Guardar los pedazos en tu cajón", ir: "guarda", v: 2 }, { t: "Dejarlos donde están", ir: "lixo" }] },
            guarda: { l: "escritorio", f: [["Narrador", "Te llevas la servilleta a tu despacho y la guardas en el cajón de abajo, el que tiene llave. No sabes qué vas a hacer con eso. Todavía."]], se: { vinc: 16, sim: "fimBom", nao: "fimLeve" } },
            lixo: { l: "escritorio", f: [["Narrador", "Te vas. Por la mañana la papelera está vacía. No fue la limpieza. La limpieza solo viene los jueves."]], se: { vinc: 16, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "PEGAMENTO", t: "Sin trucos", x: "A la mañana siguiente pide perdón sin ningún truco. Por primera vez. \"Eres la única persona a la que no quiero ocultarle nada. Y a la que más le oculto.\" \"¿Por qué?\" \"Porque eres la única que, si lo descubre, me destruye.\"" } },
            fimLeve: { l: "chuva", fim: { tipo: "ruim", selo: "RAJADO", t: "Profesionales", x: "Trabajáis el siguiente caso en silencio. Educados. Profesionales. Duele más que si os hubierais gritado. Él empieza a tomar el té en vasos de papel. Y tú empiezas a odiar los vasos de papel." } },
        },
    },
    {
        id: "jldanca", n: 9, arco: true, libera: "2026-12-29", titulo: "Dos pasos para allá, dos para acá", ponto: "Jane",
        resumo: "Un baile benéfico, un sospechoso en la pista y una agente que jura que no baila.", teaser: "Un baile de gala. Ella jura que no baila. Él jura que le enseña.", pistas: {},
        nos: {
            inicio: { l: "baile", f: [["Narrador", "Baile benéfico en un hotel de Sacramento. Lámparas de araña, orquesta, champán. En algún lugar del salón, un hombre que quizá mató a su socio."], ["Narrador", "Lisbon baja la escalera con un vestido verde oscuro y tacones, con cara de ir a detener a los tacones por desacato."], ["Jane (pensando)", "Me olvido del sospechoso. Me olvido de mi nombre. Durante unos tres segundos, me olvido de que soy Patrick Jane."], ["Lisbon", "Ni una palabra."]], e: [{ t: "Elogiar el vestido", ir: "elogio", v: 1 }, { t: "Elogiar el arma escondida en el bolso", ir: "arma" }] },
            elogio: { l: "baile", f: [["Jane", "Estás deslumbrante. No es lectura en frío. Es una constatación. Es un hecho científico."], ["Lisbon", "He dicho ni una palabra."], ["Jane", "Han sido doce. Perdona. No he podido aguantarme."], ["Jane (pensando)", "Se ha puesto roja. Va a negar hasta la muerte que se puso roja. Yo lo recordaré hasta la mía."]], ir: "pista" },
            arma: { l: "baile", f: [["Jane", "Bonito bolso. Pesa unos ochocientos gramos más de lo que debería. ¿Glock?"], ["Lisbon", "Sig. Y está cargada, si sigues."]], ir: "pista" },
            pista: { l: "baile", f: [["Narrador", "El sospechoso, Gordon Ash, está en la pista bailando con la viuda de su socio. Para acercarse sin llamar la atención, solo bailando también."], ["Lisbon", "Yo no bailo."], ["Jane", "Todo el mundo baila. Algunos todavía no han descubierto con quién."]], e: [{ t: "Enseñarle despacio, contando los pasos", ir: "ensina", v: 2 }, { t: "\"Solo sígueme.\"", ir: "segue" }] },
            ensina: { l: "baile", f: [["Jane", "Un, dos, tres. Un, dos, tres. Mírame a mí, no a los pies. Los pies van solos."], ["Narrador", "Te pisa tres veces. En la cuarta canción, deja de contar. En la quinta, deja de mirarse los pies. En la sexta, apoya la cabeza en tu hombro durante medio compás."], ["Jane (pensando)", "Debería estar leyendo al sospechoso. La estoy leyendo a ella. Y lo que leo me asusta más que cualquier asesino."]], ir: "suspeito" },
            segue: { l: "baile", f: [["Lisbon", "Yo no sigo a nadie."], ["Narrador", "Ella lleva. Mal, con fuerza, a su manera. Y funciona. Te ríes tanto que casi te olvidas del sospechoso."]], ir: "suspeito" },
            suspeito: { l: "baile", f: [["Narrador", "Por encima de su hombro, lo ves: Ash sujeta a la viuda por el lado equivocado de la cintura, el de la cicatriz que ella esconde. Se conocen desde hace mucho más de lo que dicen."], ["Jane (en voz baja)", "Estaban juntos antes de que muriera el socio. El móvil es ella."], ["Narrador", "La canción termina. No os soltáis enseguida."]], e: [{ t: "Soltaros y volver al caso", ir: "caso" }, { t: "\"¿Otra?\"", ir: "outra", v: 1 }] },
            caso: { l: "baile", f: [["Lisbon", "Cho, adelante. Los dos."], ["Narrador", "Ash y la viuda salen esposados por la puerta lateral. Ella se quita los zapatos en la escalera y baja descalza, con los tacones en la mano. Te quedas mirándola hasta que desaparece."]], se: { vinc: 19, sim: "fimBom", nao: "fimLeve" } },
            outra: { l: "baile", f: [["Jane", "¿Otra?"], ["Narrador", "No responde. Solo no te suelta. Su frente se apoya en tu barbilla. Por la radio, la voz de Cho."], ["Cho", "Jefa, el sospechoso va hacia la salida."], ["Lisbon (en voz baja)", "Déjalo ir."], ["Lisbon", "¡Quiero decir, COGEDLO! ¡Cogedlo! ¡Ya voy!"]], se: { vinc: 19, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "baile", fim: { tipo: "bom", selo: "OTRA CANCIÓN", t: "Contando pasos", x: "El lunes pasas por su despacho y la oyes tararear bajito, golpeando el boli en la mesa: un, dos, tres. Para cuando te ve. Finges que no lo has oído. Los dos lo sabéis." } },
            fimLeve: { l: "baile", fim: { tipo: "medio", selo: "PIES DOLORIDOS", t: "Ampollas", x: "El caso se cierra antes de medianoche. Se queja de las ampollas toda la semana. Le haces llegar a su mesa unas zapatillas de hotel. Las lleva, a escondidas, debajo de la mesa. Lo sabes porque miras." } },
        },
    },
    {
        id: "jl5", n: 10, arco: true, libera: "2026-12-31", titulo: "Lo que no se dijo", ponto: "Lisbon",
        resumo: "Nochevieja. El CBI vacío, una azotea y una frase que Jane lleva años ensayando.", teaser: "Especial de Año Nuevo. Medianoche en la azotea del CBI. Va a sonar un teléfono.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "31 de diciembre, 23:40. El CBI vacío. Casi vacío. Hay una luz encendida junto al sofá."], ["Lisbon", "Creía que era la única sin ningún sitio adonde ir."], ["Jane", "Tienes sitios adonde ir. Solo has elegido venir aquí. Yo también."], ["Jane", "Arriba hay mejores vistas. ¿Confías en mí?"]], e: [{ t: "Subir a la azotea", ir: "telhado" }, { t: "\"Me voy a casa, Jane.\"", ir: "casa", v: -1 }] },
            casa: { l: "escritorio", f: [["Lisbon", "Me voy a casa, Jane. Feliz Año Nuevo."], ["Narrador", "Llegas hasta el ascensor. Las puertas se abren. Te quedas mirando dentro. No entras."], ["Lisbon (pensando)", "A quién quiero engañar."]], ir: "telhado" },
            telhado: { l: "telhado", f: [["Narrador", "En la azotea, toda la ciudad espera la medianoche. Jane ha traído una tetera y dos tazas en vez de champán. Una de ellas tiene una grieta pegada con cuidado."], ["Jane", "Tengo que decirte algo, Lisbon. Llevo mucho tiempo ensayándolo. Cada vez pierdo el valor."]], e: [{ t: "Dejarle hablar", ir: "fala", v: 2 }, { t: "\"Lo sé.\"", ir: "sabe", v: 1 }, { t: "Hacer una broma para escaparte", ir: "piada" }] },
            fala: { l: "telhado", f: [["Jane", "Durante mucho tiempo creí que lo que me mantenía en pie era la venganza. No lo era. Eras tú. Tirando de mí. Cada santo día. Sin darte cuenta siquiera."], ["Lisbon (pensando)", "Me daba cuenta, Jane. Siempre me di cuenta."]], ir: "fogos" },
            sabe: { l: "telhado", f: [["Lisbon", "Lo sé, Jane."], ["Jane", "¿Sabes qué?"], ["Lisbon", "Lo que vas a decir. No hace falta que lo digas todavía. Yo espero. Se me da bien."]], ir: "fogos" },
            piada: { l: "telhado", f: [["Lisbon", "Si es otra confesión sobre el ponche, ya lo sé."], ["Jane", "No era eso."], ["Narrador", "Se ríe. Sus ojos no. Te das cuenta de que acabas de huir de algo importante. Y te arrepientes antes de terminar de respirar."]], ir: "fogos" },
            fogos: { l: "telhado", f: [["Narrador", "Diez, nueve, ocho... La ciudad cuenta a la vez. Él se acerca. Hueles el té y el frío en su abrigo."]], e: [{ t: "Cerrar los ojos", ir: "olhos", v: 2 }, { t: "Cogerle la mano", ir: "mao", v: 1 }] },
            olhos: { l: "telhado", f: [["Narrador", "Cierras los ojos. Sientes su respiración a centímetros. Tres, dos... Suena el móvil de Jane. Número desconocido."]], ir: "telefone" },
            mao: { l: "telhado", f: [["Narrador", "Vuestros dedos se encuentran y se entrelazan, como si ya conocieran el camino. Tres, dos... Suena el móvil de Jane. Número desconocido."]], ir: "telefone" },
            telefone: { l: "telhado", f: [["Narrador", "Contesta. Escucha cinco segundos. La sonrisa se le borra de toda la cara de golpe. Los fuegos estallan sobre Sacramento y él ni levanta la vista."], ["Jane", "Era él. Sabe dónde estamos, Lisbon."]], se: { vinc: 21, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "telhado", fim: { tipo: "bom", selo: "CONTINUARÁ", t: "No te soltó la mano", x: "No llegasteis a decirlo. Pero mientras bajabais corriendo las escaleras, no te soltó la mano. Ni una vez. El próximo capítulo llega en enero." } },
            fimLeve: { l: "telhado", fim: { tipo: "medio", selo: "CONTINUARÁ", t: "Se quedó en la azotea", x: "Bajasteis corriendo, cada uno con el móvil en la mano. Lo que iba a decirse se quedó allí arriba, en el frío, esperando. El próximo capítulo llega en enero." } },
        },
    },
    {
        id: "jl6", n: 11, arco: true, libera: "2027-01-10", titulo: "Tyger, tyger", ponto: "Jane",
        resumo: "Quien llamó a medianoche conoce el pasado de Jane. Y sabe dónde vive Lisbon.", teaser: "¿Quién llamó a medianoche? ¿Y qué iba a decir Jane en la azotea?", pistas: {},
        nos: {
            inicio: { l: "noite", f: [["Narrador", "Uno de enero, tres de la mañana. Estás en el sofá del CBI repitiendo la llamada en tu cabeza, palabra por palabra."], ["Narrador", "La voz recitó un verso de William Blake: \"Tyger Tyger, burning bright, in the forests of the night.\" Y después dijo una sola cosa: \"Está guapa cuando se ríe.\""], ["Jane (pensando)", "Ella. Lisbon. Quiere que haga lo de siempre: apartarla, mentir, protegerla yo solo. Es mi peor costumbre. Y conoce mi peor costumbre."]], e: [{ t: "Contárselo todo a Lisbon", ir: "conta", v: 2 }, { t: "Ocultarlo y protegerla tú solo", ir: "esconde", v: -2 }] },
            conta: { l: "escritorio", f: [["Narrador", "Llamas a las tres y diez. Contesta al primer tono, como si también estuviera despierta. Como si estuviera esperando."], ["Lisbon", "Cuéntamelo todo. Despacio."], ["Narrador", "Se lo cuentas. Escucha sin interrumpir. Al final, solo una frase."], ["Lisbon", "Lo atrapamos juntos. Juntos, Jane. ¿Me oyes?"]], ir: "pista" },
            esconde: { l: "escritorio", f: [["Narrador", "Le pides a Cho que vigile su casa a escondidas. A las ocho de la mañana, entra en el CBI con el móvil en la mano y fuego en los ojos."], ["Lisbon", "¿Por qué ha pasado la noche el coche de Cho en mi calle?"], ["Lisbon", "¿Otra vez, Jane? ¿Después de todo? ¿OTRA VEZ?"]], ir: "pista" },
            pista: { l: "escritorio", f: [["Narrador", "La llamada salió de un teléfono público de la Biblioteca Lowell, en el centro. Cerrada por obras desde hace seis meses."], ["Jane", "Blake. Había un libro de Blake en la caravana de mi padre, en la feria. Y había un hombre que me leía ese libro. Años después, fue tramoyista de mi programa: Martin Greer. Lo despedí delante de todos. Riéndome."], ["Lisbon", "Entonces esto va de ti."], ["Jane", "Todo lo que es peligroso para ti va de mí. Eso es lo que nunca he conseguido arreglar."]], e: [{ t: "Ir a la biblioteca con Lisbon", ir: "juntos", v: 1 }, { t: "Ir solo por delante", ir: "sozinho" }] },
            juntos: { l: "madrugada", f: [["Narrador", "En el coche, conduce ella. Miras sus manos en el volante. Firmes. Siempre están firmes cuando las tuyas no lo están."], ["Lisbon", "Si haces alguna locura ahí dentro, te detengo yo misma."], ["Jane", "Eso es lo más parecido a un \"me importas\" que has dicho nunca."], ["Lisbon", "No te pases."]], ir: "biblioteca" },
            sozinho: { l: "madrugada", f: [["Narrador", "Coges un taxi antes de que se dé cuenta. En la puerta de la biblioteca, un coche frena detrás de ti. Fuerte."], ["Lisbon", "No aprendes. NUNCA aprendes."], ["Jane", "¿Cómo has...?"], ["Lisbon", "Te conozco, Jane. Esa es la parte que siempre olvidas."]], ir: "biblioteca" },
            biblioteca: { l: "velas", f: [["Narrador", "Dentro, velas encendidas entre las estanterías cubiertas de plástico. En medio de la sala, Martin Greer, mayor, delgado, con un arma apuntándote."], ["Greer", "Me dejaste en ridículo delante de mil personas. Lo perdí todo. Ahora vas a saber lo que es perder."], ["Narrador", "Detrás de él, en las sombras, Lisbon se mueve sin hacer ruido. Él todavía no la ha visto. Tú sí."]], e: [{ t: "Leer al hombre y desarmarlo con palabras", ir: "ler" }, { t: "Mirar a Lisbon y confiar", ir: "confia", v: 1 }] },
            ler: { l: "velas", f: [["Jane", "Martin, te tiembla la mano desde hace diez minutos. No quieres disparar. Quieres que alguien por fin te pida perdón."], ["Jane", "Perdona. Fui cruel. Era cruel con todo el mundo en aquella época. Era peor hombre."], ["Narrador", "Duda. Es el segundo que Lisbon necesitaba. Le quita el arma de un golpe seco."]], ir: "escada" },
            confia: { l: "velas", f: [["Narrador", "No dices nada. Solo miras a Lisbon por encima de su hombro. Una mirada. Lo entiende todo. Siempre lo entiende."], ["Narrador", "Das un paso a la izquierda. Greer te sigue. Lisbon sale de las sombras por su lado ciego y lo derriba antes de que termine de girarse."], ["Lisbon", "Martin Greer, queda detenido."]], ir: "escada" },
            escada: { l: "amanhecer", f: [["Narrador", "Amanecer. Los dos sentados en la escalinata de la biblioteca, esperando el coche patrulla. Ella te quita un trozo de plástico del pelo. Su mano se queda ahí un segundo más."], ["Lisbon", "En la azotea ibas a decir algo. Antes del teléfono."]], e: [{ t: "Terminar la frase", ir: "frase" }, { t: "\"Todavía no.\"", ir: "ainda" }] },
            frase: { l: "amanhecer", f: [["Jane", "Pasé diez años creyendo que lo único que me quedaba era la venganza."]], se: { vinc: 24, sim: "fimBom", nao: "fimMeio" } },
            ainda: { l: "amanhecer", fim: { tipo: "medio", selo: "TODAVÍA NO", t: "Entero", x: "\"Todavía no\", dice. \"Cuando lo diga, quiero estar entero. Te mereces a alguien entero.\" Ella mira el sol saliendo detrás de los edificios. \"Pues date prisa, Jane. No soy una persona paciente.\" Los dos saben que es mentira. Es la persona más paciente del mundo. Con él." } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "INEVITABLE", t: "Quedabas tú", x: "\"Me equivocaba. Quedabas tú.\" Ella no responde. Le coge la mano sobre el escalón helado y no la suelta. Ni cuando llega el coche patrulla. Ni cuando Cho se baja y finge, con mucho esfuerzo, que no ve nada." } },
            fimMeio: { l: "amanhecer", fim: { tipo: "medio", selo: "DESPUÉS", t: "Interrumpido otra vez", x: "Abre la boca para seguir y la radio de ella chisporrotea: ha llegado el coche patrulla, y la prensa también. \"Después\", dice ella, levantándose. \"Me debes el resto de esa frase, Jane.\" Empieza a pensar que se la deberá siempre. Y que quizá no le importe." } },
        },
    },
    {
        id: "jl7", n: 12, arco: true, libera: "2027-01-24", titulo: "Calcetines de lana", ponto: "?",
        resumo: "Él no lleva calcetines. Ella ha decidido arreglarlo.", teaser: "Él no lleva calcetines. Ella ha decidido arreglarlo. Y Cho ha decidido no ver nada.", pistas: {}, nos: {},
    },
];
/* ----- vínculo ----- */
function vinculoTotal() { const a = P.arco || {}; return Object.values(a).reduce((s, v) => s + (Number(v) || 0), 0); }
function nivelVinculo(v) { return v >= VINC_INEVITAVEL ? "Inevitable" : v >= 15 ? "Casi" : v >= 6 ? "Compañeros" : "Colegas"; }
function dataLibera(d) { const [dt, hr] = d.split("T"), [a, m, dia] = dt.split("-").map(Number), [h, mi] = (hr || "0:0").split(":").map(Number); return new Date(a, m - 1, dia, h, mi); }
function dataBonita(d) {
    const x = dataLibera(d), local = { en: "en-US", es: "es-ES" }[IDIOMA] || "pt-BR";
    const dia = x.toLocaleDateString(local, x.getFullYear() !== new Date().getFullYear() ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "long" });
    return d.includes("T") ? `${dia}, ${x.toLocaleTimeString(local, { hour: "2-digit", minute: "2-digit" })}` : dia;
}
function faltaPara(d) {
    const alvo = dataLibera(d).getTime(), ms = alvo - Date.now();
    if (ms <= 0)
        return "disponible";
    const dd = Math.floor(ms / 864e5), hh = Math.floor(ms % 864e5 / 36e5), mm = Math.floor(ms % 36e5 / 6e4);
    return dd ? `en ${dd}d ${hh}h` : hh ? `en ${hh}h ${mm}min` : `en ${mm}min`;
}
const feitoArco = (id) => (P.arco || {})[id] !== undefined;
/* ----- momentos: cenas curtas desbloqueadas jogando os outros modos ----- */
const MOMENTOS = [
    { id: "sofa", t: "El sofá", cond: "Juega cualquier partida", ok: () => P.stats.games >= 1, f: [["Narrador", "Las dos de la mañana. Jane duerme en el sofá de cuero del CBI, con zapatos y todo."], ["Lisbon (pensando)", "Va a coger un resfriado."], ["Narrador", "Le echas tu abrigo por encima y apagas la luz. Por la mañana, el abrigo está doblado en tu silla, con un té al lado."]] },
    { id: "casos", t: "Él resuelve casos", cond: "Resuelve un caso en la sala de interrogatorios", ok: () => Object.keys(P.inv || {}).length > 0 || P.rand > 0, f: [["Minelli", "Teresa, ¿por qué sigue trabajando aquí este hombre?"], ["Lisbon", "Resuelve casos, señor."], ["Narrador", "Al otro lado del cristal, Jane levanta el pulgar. Finges que no lo has visto."]] },
    { id: "cafe", t: "Café o té", cond: "Recoge la recompensa de una misión del día", ok: () => (P.stats.missions || 0) >= 1, f: [["Jane", "Tomas el café sin azúcar porque crees que el azúcar es debilidad."], ["Lisbon", "Lo tomo sin azúcar porque me gusta."], ["Narrador", "Al día siguiente hay un sobre de azúcar junto a tu taza. Lo usas. No se lo cuentas a nadie."]] },
    { id: "trinta", t: "Treinta días al mando", cond: "Aguanta 30 días en Lisbon al mando", ok: () => !!P.ach.lis30, f: [["Jane", "Treinta días sin que me suspendan. Es un récord, ¿no?"], ["Lisbon", "Sí. Y es culpa mía."], ["Jane", "Lo sé. Gracias."]] },
    { id: "pistas", t: "Cuaderno de pistas", cond: "Resuelve una escena del crimen", ok: () => Object.keys(P.cenas || {}).length > 0, f: [["Narrador", "En el cuaderno de Jane, entre las notas del caso, hay una línea fuera de lugar."], ["Lisbon", "\"L. odia que toque las pruebas. Tocar menos.\" Jane, ¿qué es esto?"], ["Jane", "Una lista de mejoras personales. Va bien, ¿no crees?"]] },
    { id: "moeda", t: "La moneda", cond: "Gana 5 rondas de Mano rápida", ok: () => (P.best.shell || 0) >= 5, f: [["Jane", "Elige una taza."], ["Narrador", "Eliges. La moneda está ahí. No esperaba que acertaras."], ["Jane", "Nadie acierta nunca."], ["Lisbon", "Presto atención, Jane. Sobre todo a ti."]] },
    { id: "alianca", t: "La alianza", cond: "Llega a 8 de vínculo en el arco", ok: () => vinculoTotal() >= 8, f: [["Narrador", "Una mañana cualquiera, Jane gira la alianza en el dedo mientras lee el periódico. Se da cuenta de que lo estás mirando."], ["Jane", "Todavía no, Lisbon."], ["Lisbon", "No he dicho nada."], ["Jane", "Lo sé. Gracias por eso también."]] },
    { id: "fogos", t: "Medianoche", cond: "Termina el capítulo 10 del arco", ok: () => (P.arco || {}).jl5 !== undefined, f: [["Lisbon (pensando)", "Ojalá hubiera oído el resto de la frase."], ["Narrador", "En tu mesa, una taza de té. En el platillo, un papel doblado, con su letra:"], ["Jane", "\"Terminaré la frase. Lo prometo.\""]] },
    { id: "bilhete", t: "La nota", cond: "Termina \"Casados por un fin de semana\"", ok: () => feitoArco("jlcasados"), f: [["Narrador", "Comida de equipo. Lisbon abre la cartera para pagar y un papel doblado en cuatro cae sobre la mesa."], ["Jane", "¿Eso es lo que creo que es?"], ["Lisbon", "Es una lista de la compra."], ["Jane", "Con mi letra."], ["Lisbon", "Cómete la ensalada, Jane."]] },
    { id: "muralha", t: "La muralla", cond: "Termina \"Una sola cama\"", ok: () => feitoArco("jlcama"), f: [["Narrador", "Meses después, Lisbon encuentra una almohada de motel en el cajón del sofá del CBI. Prendida a ella, una nota."], ["Lisbon (leyendo)", "\"Para emergencias fronterizas.\""], ["Narrador", "Debería tirarla. No la tira."]] },
    { id: "domingo", t: "Llamada de domingo", cond: "Termina \"El hermano pequeño\"", ok: () => feitoArco("jlirmaos"), f: [["Annie (al teléfono)", "Hola, tía. ¿Está Patrick ahí?"], ["Lisbon", "¿Por qué iba a estar Patrick aquí un domingo?"], ["Annie", "Solo pregunté si está. No pregunté por qué. Interesante que hayas pensado en el porqué."], ["Lisbon (pensando)", "Pasó una tarde con él. Una tarde. Y ya habla igual."]] },
    { id: "cola", t: "Pegamento y paciencia", cond: "Termina \"Pedazos\"", ok: () => feitoArco("jlxicara"), f: [["Narrador", "Once de la noche, su despacho, puerta cerrada con llave. Una lupa, un tubo de pegamento y treinta y un pedazos azules sobre un paño."], ["Lisbon (pensando)", "Faltan tres pedazos. Los voy a encontrar. Aunque tenga que revolver la basura de todo el edificio."], ["Narrador", "Fuera, en la oscuridad del pasillo, alguien ve la luz encendida bajo la puerta y decide no llamar."]] },
    { id: "passos", t: "Un, dos, tres", cond: "Termina \"Dos pasos para allá, dos para acá\"", ok: () => feitoArco("jldanca"), f: [["Narrador", "Ascensor del CBI, solo los dos. Suena una música ambiental cualquiera."], ["Jane", "Un, dos, tres..."], ["Lisbon", "Ni lo pienses."], ["Narrador", "No baila. Pero su pie marca el compás hasta que se abre el ascensor."]] },
    { id: "postal", t: "La postal", cond: "Termina el archivo \"El niño prodigio\"", ok: () => !!P.historia?.x_menino, f: [["Jane", "Cuando tenía once años, leí a una mujer solo para decirle que podía ir a ver a su hijo. No le cobré nada. Mi padre estuvo una semana sin hablarme."], ["Lisbon", "¿Por qué me cuentas esto ahora?"], ["Jane", "Porque fue la última vez que lo usé para bien, antes de venir a trabajar contigo."], ["Lisbon", "Entonces llevas unos treinta años de retraso. Mejor date prisa."]] },
    { id: "panquecas", t: "Tortitas", cond: "Termina el archivo \"La mayor\"", ok: () => !!P.historia?.x_teresa, f: [["Narrador", "La cocina del CBI, siete de la mañana. Humo. Jane, con delantal, sujetando una sartén con algo negro dentro."], ["Jane", "Se suponía que era una tortita. Me han dicho que tú las hacías."], ["Lisbon", "Quita de ahí. Fuego más bajo. Y espera a que salgan burbujas, Jane. Tú nunca esperas nada."], ["Jane", "Estoy esperando, Lisbon. No te haces una idea de cuánto."]] },
    { id: "caixa", t: "La caja de zapatos", cond: "Termina el archivo \"Dos años de arena\"", ok: () => !!P.historia?.x_ilha, f: [["Narrador", "Años después, ayudando en una mudanza, Jane coge una caja de zapatos del estante de arriba. No cierra bien. Está llena de sobres sin remitente."], ["Jane", "Las guardaste todas."], ["Lisbon", "Dame eso."], ["Jane", "Todas, Lisbon."], ["Lisbon", "He dicho que me des eso."]] },
    { id: "quinze", t: "Quince centímetros", cond: "Termina el archivo \"La más bajita de la clase\"", ok: () => !!P.historia?.x_academia, f: [["Jane", "La primera de la promoción en la academia. Quién lo diría."], ["Lisbon", "¿Quién te ha contado eso?"], ["Jane", "Nadie. Enderezas la espalda cada vez que entra alguien más alto en la sala. Eso se aprende pronto y a la fuerza."], ["Lisbon", "Ponte a trabajar, Jane."]] },
    { id: "postit", t: "El pósit", cond: "Termina el archivo \"El primer equipo\"", ok: () => !!P.historia?.x_chefia, f: [["Narrador", "Debajo del cajón de Lisbon, dos pósits uno al lado del otro. Uno amarillento por el tiempo. Otro nuevo, con otra letra."], ["Lisbon (pensando)", "Ha tocado mi cajón. Otra vez. Debería enfadarme."], ["Narrador", "No quita ninguno de los dos."]] },
    { id: "investigar", t: "Investigar", cond: "Termina el archivo \"La primera vez que la vio\"", ok: () => !!P.historia?.x_primeira, f: [["Narrador", "Lisbon encuentra un cuaderno viejo de Jane olvidado en el sofá. Primera página: \"CBI: acceso conseguido. Lisbon: impredecible. Investigar.\""], ["Lisbon", "¿Investigar?"], ["Jane", "Todavía en curso."], ["Lisbon", "Han pasado diez años, Jane."], ["Jane", "Es un caso complicado."]] },
];
/* ----- falas entre os dois depois de fechar um caso, conforme o vínculo ----- */
const FALAS = {
    baixo: [["Lisbon", "Buen trabajo. Ahora ve a pedirle perdón al sospechoso que hipnotizaste."], ["Jane", "Otro caso, Lisbon. Me debes un té."], ["Lisbon", "La próxima vez, avisa antes de fingir que eres vidente."], ["Jane", "Te ha vuelto a tocar la parte aburrida del informe. Qué pena."], ["Lisbon", "No sonrías así, Jane. Sigo enfadada contigo."]],
    medio: [["Jane", "Viste la pista antes que yo. No se lo cuentes a nadie."], ["Lisbon", "¿Cenar? No, Jane. Una hamburguesa en la esquina, que es distinto."], ["Jane", "Hacemos buena pareja. Tú llamas a la puerta, yo entro por la ventana."], ["Lisbon", "Gracias por lo de hoy. No te acostumbres."], ["Jane", "¿Té? Ya está listo. En tu mesa. Como no admites que te gusta."]],
    alto: [["Jane", "Cuando todo esto acabe, Lisbon, tengo una pregunta que hacerte."], ["Lisbon", "No hace falta que esperes a que termine el informe. Pero me gusta que esperes."], ["Jane", "Caso cerrado. Ya solo falta uno."], ["Lisbon", "Si vuelves a desaparecer sin avisar, te detengo yo misma."], ["Jane", "Me miraste así en la sala de interrogatorios. El sospechoso creyó que era para él."]],
};
function falaJL() {
    const v = vinculoTotal(), lista = FALAS[v >= 19 ? "alto" : v >= 6 ? "medio" : "baixo"], [q, t] = lista[Math.random() * lista.length | 0];
    return `<div class="jlfala">${ico(q === "Jane" ? "tea" : "cross")}<p><b>${esc(q)}</b> ${esc(t)}</p></div>`;
}
/* ----- tela do arco no menu ----- */
function renderArco() {
    const v = vinculoTotal(), a = P.arco || {};
    $("jlVinc").textContent = String(v);
    $("jlNivel").textContent = nivelVinculo(v);
    requestAnimationFrame(() => $("jlFio").style.width = Math.min(100, v / VINCULO_MAX * 100) + "%");
    const caps = ARCO.map(c => {
        const aberto = liberado(c.libera), feito = a[c.id] !== undefined, tem = !!c.nos.inicio;
        const fins = P.historia?.[c.id] ? Object.keys(P.historia[c.id].fins).map(f => c.nos[f]?.fim?.selo).filter(Boolean) : [];
        if (!aberto || !tem)
            return `<div class="jlcap tranc"><span class="jln">${c.n}</span><div><b>${esc(c.titulo)}</b><small>${esc(c.teaser || c.resumo)}</small>${c === proximoCap() ? `<button class="chip jllembra" data-lembrar="${c.id}">${esc(LEMBRE)}</button>` : ""}</div><span class="jlquando" data-libera="${c.libera}">${aberto ? "próximamente" : "Llega " + faltaPara(c.libera)}</span></div>`;
        return `<button class="jlcap ${feito ? "feito" : "novo"}" data-cap="${c.id}"><span class="jln">${c.n}</span><div><b>${esc(c.titulo)}</b><small>${esc(c.resumo)} Punto de vista: ${esc(c.ponto)}.</small></div><span class="jlquando">${emPrevia(c.libera) ? "Vista previa" : feito ? esc(fins.join(" · ") || "Leído") : "Nuevo"}</span></button>`;
    });
    $("jlCaps").innerHTML = gaveta(caps, 3, "caps", n => n === 1 ? "Ver 1 capítulo más" : `Ver ${n} capítulos más`);
    let novos = 0;
    P.momentos = P.momentos || {};
    const moms = MOMENTOS.map(m => {
        const ok = m.ok();
        if (ok && !P.momentos[m.id]) {
            P.momentos[m.id] = 1;
            novos++;
        }
        /* na prévia os trancados abrem também, sem contar como desbloqueados */
        if (!ok && PREVIA)
            return { ok: true, h: `<button class="jlmom" data-m="${m.id}">${ico("tea")}<b>${esc(m.t)}</b><small>Vista previa</small></button>` };
        return { ok, h: ok ? `<button class="jlmom" data-m="${m.id}">${ico("tea")}<b>${esc(m.t)}</b></button>` : `<div class="jlmom tranc">${ico("lock")}<b>${esc(m.t)}</b><small>${esc(m.cond)}</small></div>` };
    });
    /* os já abertos vêm primeiro */
    $("jlMom").innerHTML = gaveta([...moms.filter(m => m.ok), ...moms.filter(m => !m.ok)].map(m => m.h), 4, "moms", n => n === 1 ? "Ver 1 momento más" : `Ver ${n} momentos más`);
    $("jlMomN").textContent = `${MOMENTOS.filter(m => m.ok()).length}/${MOMENTOS.length}`;
    if (typeof renderExtras === "function")
        renderExtras();
    renderDestaque();
    if (novos) {
        save();
        toast(novos > 1 ? `${novos} momentos nuevos de Jane & Lisbon` : "Nuevo momento de Jane & Lisbon desbloqueado");
    }
}
/* ----- destaque na aba Jogar: o capítulo novo para ler ou o próximo, com lembrete ----- */
const LEMBRE = "Recuérdamelo ese día";
const proximoCap = () => ARCO.find(c => c.libera && !liberado(c.libera));
function renderDestaque() {
    const el = $("jlDestaque"), novo = ARCO.find(c => c.nos.inicio && liberado(c.libera) && !feitoArco(c.id)), prox = proximoCap();
    el.hidden = !novo && !prox;
    if (novo)
        el.innerHTML = `<button class="jldest" data-cap="${novo.id}"><small>Jane &amp; Lisbon · capítulo nuevo</small><b>${novo.n}. ${esc(novo.titulo)}</b><span>${esc(novo.resumo)}</span></button>`;
    else if (prox)
        el.innerHTML = `<div class="jldest"><small>Jane &amp; Lisbon · próximo capítulo: ${esc(dataBonita(prox.libera))}</small><b>${prox.n}. ${esc(prox.titulo)}</b><span>${esc(prox.teaser || prox.resumo)}</span><button class="chip jllembra" data-lembrar="${prox.id}">${esc(LEMBRE)}</button></div>`;
}
$("jlDestaque").onclick = (e) => { const b = e.target.closest("button.jldest"); if (b)
    abrirCapitulo(b.dataset.cap); };
/* lembrete: baixa um evento de agenda (.ics) para o dia em que o capítulo chega. Nada vai para o servidor. */
function lembrar(id) {
    const c = ARCO.find(x => x.id === id);
    if (!c?.libera)
        return;
    const [a, m, d] = c.libera.split("T")[0].split("-").map(Number), dia = (dt) => dt.toISOString().slice(0, 10).replace(/-/g, "");
    const tx = (s) => s.replace(/[\\,;]/g, x => "\\" + x);
    const site = location.href.split("#")[0];
    const linhas = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//mentalista//arco//PT", "BEGIN:VEVENT",
        `UID:${c.id}@mentalista-arco`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
        `DTSTART;VALUE=DATE:${dia(new Date(Date.UTC(a, m - 1, d)))}`, `DTEND;VALUE=DATE:${dia(new Date(Date.UTC(a, m - 1, d + 1)))}`,
        `SUMMARY:${tx("Jane & Lisbon: " + c.titulo)}`, `DESCRIPTION:${tx((c.teaser || c.resumo) + " " + site)}`, `URL:${site}`,
        "BEGIN:VALARM", "TRIGGER:PT9H", "ACTION:DISPLAY", `DESCRIPTION:${tx("Jane & Lisbon: " + c.titulo)}`, "END:VALARM",
        "END:VEVENT", "END:VCALENDAR"];
    /* linhas longas são dobradas (regra do formato .ics) */
    const ics = linhas.map(l => l.replace(/(.{60})(?=.)/gu, "$1\r\n ")).join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    link.download = `jane-lisbon-${c.n}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 4000);
    SFX.click();
    toast("Abre el archivo descargado para añadir el capítulo a tu calendario.");
}
document.addEventListener("click", (e) => { const b = e.target.closest("[data-lembrar]"); if (b) {
    e.stopPropagation();
    lembrar(b.dataset.lembrar);
} });
/* "Anteriormente…": ao abrir um capítulo ainda não lido, lembra como o anterior terminou para esta pessoa */
function anteriormente(cap) {
    if (feitoArco(cap.id))
        return;
    const ant = ARCO.find(c => c.n === cap.n - 1);
    if (!ant || !feitoArco(ant.id))
        return;
    const reg = P.historia?.[ant.id], fins = Object.keys(reg?.fins || {});
    const f = ant.nos[reg?.ult || fins.find(k => ant.nos[k]?.fim?.tipo === "bom") || fins[0]]?.fim;
    if (!f)
        return;
    $("momSel").textContent = "Anteriormente…";
    $("momT").textContent = ant.titulo;
    $("momTxt").innerHTML = `<p><b>${esc(f.t)}.</b> ${esc(f.x)}</p><p class="momvinc">Vínculo entre los dos: <b>${esc(nivelVinculo(vinculoTotal()))}</b></p>`;
    $("momOk").textContent = "Continuar";
    $("momento").hidden = false;
    $("momOk").focus();
}
/* lista curta com o resto guardado numa gaveta meio transparente, que abre no clique */
const gavetaAberta = {};
function gaveta(itens, mostra, chave, rotulo) {
    if (itens.length <= mostra + 1)
        return itens.join("");
    const resto = itens.length - mostra, aberta = !!gavetaAberta[chave];
    return itens.slice(0, mostra).join("") + `<div class="gaveta ${aberta ? "aberta" : ""}" data-gaveta="${chave}"><div class="gaveta-itens" ${aberta ? "" : "inert"}>${itens.slice(mostra).join("")}</div><button class="gaveta-btn" aria-expanded="${aberta}">${aberta ? "Mostrar menos" : esc(rotulo(resto))}</button></div>`;
}
document.addEventListener("click", (e) => {
    const b = e.target.closest(".gaveta-btn, .gaveta:not(.aberta) .gaveta-itens");
    if (!b)
        return;
    const g = b.closest(".gaveta"), k = g.dataset.gaveta;
    e.preventDefault();
    e.stopPropagation();
    gavetaAberta[k] = !gavetaAberta[k];
    SFX.click();
    renderArco();
    if (!gavetaAberta[k])
        document.querySelector(`[data-gaveta="${k}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
}, true);
function abrirMomento(id) {
    const m = MOMENTOS.find(x => x.id === id);
    const o = $("momento");
    $("momSel").textContent = "Momento";
    $("momOk").textContent = "Cerrar";
    $("momT").textContent = m.t;
    $("momTxt").innerHTML = m.f.map((f, i) => `<p style="animation-delay:${i * 600}ms"><b>${esc(f[0])}</b> ${esc(f[1])}</p>`).join("");
    o.hidden = false;
    $("momOk").focus();
    SFX.click();
}
$("jlCaps").onclick = (e) => { const b = e.target.closest("button.jlcap"); if (b)
    abrirCapitulo(b.dataset.cap); };
$("jlMom").onclick = (e) => { const b = e.target.closest("button.jlmom"); if (b)
    abrirMomento(b.dataset.m); };
$("momOk").onclick = () => { $("momento").hidden = true; };
$("momento").addEventListener("click", (e) => { if (e.target === $("momento"))
    $("momento").hidden = true; });
setInterval(() => { if ($("menu").hidden)
    return; document.querySelectorAll(".jlquando[data-libera]").forEach(el => { const d = el.dataset.libera; if (d <= agora())
    renderArco();
else
    el.textContent = "Llega " + faltaPara(d); }); }, 30000);
ACH.push(["arco1", "Empezó", "Lee el primer capítulo de Jane & Lisbon"], ["arcoall", "Al día", "Lee todos los capítulos ya publicados del arco"], ["vinc12", "Inevitable", "Llega al nivel Inevitable entre Jane y Lisbon"]);
/* ----- cenários novos do arco ----- */
Object.assign(LUGARES, {
    estacionamento(c, t) {
        ceu(c, ["#2a2a4a", "#a8606a", "#f0a868"], 520);
        brilho(c, 1200, 500, 380, "rgba(255,180,110,A)", .45);
        ret(c, 0, 300, 520, 220, "#3a3442");
        for (let i = 0; i < 4; i++)
            for (let k = 0; k < 6; k++)
                ret(c, 30 + k * 80, 330 + i * 45, 40, 22, `rgba(255,220,150,${(i + k) % 3 ? .15 : .55})`);
        ret(c, 0, 520, AW, 380, "#3a3438");
        for (let x = 100; x < AW; x += 220)
            ret(c, x, 640, 8, 160, "#d8d0b8");
        for (const [x, cor] of [[160, "#5a2a2a"], [1260, "#2a3a5a"]]) {
            ret(c, x, 700, 240, 70, cor);
            poli(c, [x + 30, 700, x + 200, 700, x + 170, 650, x + 60, 650], cor);
            circ(c, x + 50, 775, 22, "#111");
            circ(c, x + 190, 775, 22, "#111");
        }
        linha(c, [980, 520, 980, 760], "#5a5a5a", 10);
        ret(c, 960, 500, 40, 24, "#6a6a6a");
        brilho(c, 980, 530, 160, "rgba(255,230,170,A)", .3 + .05 * Math.sin(t * 3));
        const p = Math.sin(t * 2) * 3;
        c.fillStyle = "#f4f0e8";
        c.beginPath();
        c.ellipse(760, 700 + p * .3, 90, 48, 0, 0, Math.PI * 2);
        c.fill();
        for (const lx of [700, 730, 795, 825])
            ret(c, lx, 730, 14, 70, "#ece6da");
        c.beginPath();
        c.ellipse(850, 640 + p, 34, 52, .6, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.ellipse(880, 600 + p, 38, 26, .2, 0, Math.PI * 2);
        c.fill();
        poli(c, [840, 600 + p, 830, 640 + p, 880, 600 + p], "#d8c8a8");
        poli(c, [866, 578 + p, 872, 556 + p, 880, 580 + p], "#ece6da");
        circ(c, 892, 596 + p, 4, "#222");
        linha(c, [672, 690, 650, 740 + Math.sin(t * 4) * 10], "#d8c8a8", 10);
        linha(c, [905, 615 + p, 980, 640], "#8a6a3a", 3);
        c.save();
        c.translate(560, 560);
        c.rotate(-.05);
        ret(c, 0, 0, 90, 60, "#c8161d");
        poli(c, [45, 0, 30, -20, 45, -8, 60, -20], "#e8c25a");
        ret(c, 40, 0, 10, 60, "#e8c25a");
        c.restore();
    },
    hospital(c, t) {
        ret(c, 0, 0, AW, AH, "#1c2a2e");
        ret(c, 0, 640, AW, 260, "#16201f");
        janelaLuz(c, 1060, 120, 380, 320, ["#06101e", "#14233a"]);
        for (let i = 0; i < 25; i++)
            circ(c, 1070 + (i * 61) % 360, 140 + (i * 37) % 280, 1.5, `rgba(255,220,150,${.3 + .3 * Math.sin(t + i)})`);
        ret(c, 220, 520, 600, 60, "#d8e0e0");
        ret(c, 200, 470, 140, 70, "#eef2f2");
        ret(c, 220, 580, 16, 140, "#8a9a9a");
        ret(c, 800, 580, 16, 140, "#8a9a9a");
        ret(c, 330, 500, 480, 40, "#a8c0d0");
        ret(c, 900, 200, 120, 90, "#0a1014");
        const bip = (t * 1.2) % 1;
        c.strokeStyle = "#3ad07a";
        c.lineWidth = 3;
        c.beginPath();
        for (let x = 0; x < 110; x += 2) {
            const fase = (x / 110 + bip) % 1;
            c.lineTo(905 + x, 250 - (fase > .45 && fase < .5 ? 34 : fase > .5 && fase < .55 ? -16 : 0));
        }
        c.stroke();
        linha(c, [960, 290, 960, 520], "#6a7a7a", 4);
        ret(c, 930, 300, 60, 40, "rgba(200,230,255,.35)");
        ret(c, 860, 560, 170, 140, "#4a3a3a");
        ret(c, 850, 500, 190, 80, "#5a4646");
        ret(c, 840, 560, 30, 150, "#5a4646");
        ret(c, 1020, 560, 30, 150, "#5a4646");
        ret(c, 980, 520, 30, 26, "#f2ede6");
        ret(c, 974, 544, 42, 5, "#e6e0d6");
        brilho(c, 520, 320, 380, "rgba(200,230,255,A)", .12);
    },
    festa(c, t) {
        ret(c, 0, 0, AW, AH, "#1c1a24");
        ret(c, 0, 640, AW, 260, "#15131a");
        for (let i = 0; i < 46; i++) {
            const x = i * 36, y = 70 + Math.sin(i * .6) * 24, cores = ["#ff4a4a", "#ffd24a", "#4aff8a", "#4ac8ff"], on = Math.sin(t * 3 + i) > 0;
            if (i)
                linha(c, [x - 36, 70 + Math.sin((i - 1) * .6) * 24, x, y], "#2a3a2a", 2);
            circ(c, x, y + 8, 7, on ? cores[i % 4] : "#333");
            if (on)
                brilho(c, x, y + 8, 30, "rgba(255,240,200,A)", .25);
        }
        ret(c, 1180, 250, 16, 400, "#3a2a1a");
        for (let k = 0; k < 5; k++)
            poli(c, [1188, 240 + k * 70, 1188 - 70 - k * 18, 330 + k * 70, 1188 + 70 + k * 18, 330 + k * 70], "#1f4a2a");
        for (let i = 0; i < 12; i++)
            circ(c, 1130 + (i * 37) % 120, 300 + (i * 53) % 300, 8, ["#c8161d", "#e8c25a"][i % 2]);
        poli(c, [1188, 200, 1196, 222, 1220, 222, 1200, 236, 1208, 260, 1188, 246, 1168, 260, 1176, 236, 1156, 222, 1180, 222], "#ffd24a");
        ret(c, 360, 560, 520, 24, "#5a3a2a");
        ret(c, 380, 584, 16, 120, "#4a2e22");
        ret(c, 844, 584, 16, 120, "#4a2e22");
        c.fillStyle = "#c8161d";
        c.beginPath();
        c.ellipse(520, 548, 70, 18, 0, 0, Math.PI * 2);
        c.fill();
        ret(c, 680, 500, 70, 60, "#e8e0d0");
        ret(c, 680, 500, 70, 12, "#f4c0d0");
        const sw = Math.sin(t * 1.5) * 4;
        linha(c, [620, 0, 620 + sw, 230], "#888", 2);
        for (let k = 0; k < 6; k++)
            circ(c, 610 + sw + (k % 3) * 10, 240 + Math.floor(k / 3) * 12, 9, "#2a5a2a");
        circ(c, 620 + sw, 252, 6, "#f4f0e8");
        for (const [x, h] of [[260, 1], [1420, -1]]) {
            c.fillStyle = "#0c0b10";
            c.beginPath();
            c.arc(x, 470, 46, 0, Math.PI * 2);
            c.fill();
            ret(c, x - 70, 510, 140, 230, "#0c0b10");
        }
    },
    telhado(c, t) {
        ceu(c, ["#04060e", "#0c1428", "#1a2440"], 620);
        for (let i = 0; i < 70; i++)
            circ(c, (i * 113) % AW, (i * 59) % 380, 1.2, `rgba(220,230,255,${.3 + .3 * Math.sin(t * 2 + i)})`);
        for (let i = 0; i < 34; i++) {
            const h = 80 + (i * 47) % 160;
            ret(c, i * 50, 620 - h, 46, h, "#0a1020");
            for (let k = 0; k < 4; k++)
                ret(c, i * 50 + 8 + (k % 2) * 18, 640 - h + Math.floor(k / 2) * 30, 10, 12, `rgba(255,210,140,${(i + k) % 3 ? .1 : .6})`);
        }
        for (let f = 0; f < 4; f++) {
            const ciclo = (t * .45 + f * .27) % 1, cx = 300 + f * 330, cy = 140 + (f % 2) * 90, cores = ["255,90,120", "255,210,90", "120,200,255", "200,140,255"][f];
            if (ciclo < .2)
                linha(c, [cx, 620, cx, 620 - (620 - cy) * ciclo / .2], `rgba(${cores},.7)`, 3);
            else {
                const k = (ciclo - .2) / .8;
                for (let r = 0; r < 18; r++) {
                    const a = r / 18 * Math.PI * 2;
                    circ(c, cx + Math.cos(a) * k * 130, cy + Math.sin(a) * k * 130 + k * k * 40, 3.5 * (1 - k) + .5, `rgba(${cores},${1 - k})`);
                }
                brilho(c, cx, cy, 200 * k, `rgba(${cores},A)`, .25 * (1 - k));
            }
        }
        ret(c, 0, 640, AW, 260, "#1a1c24");
        ret(c, 0, 630, AW, 14, "#2a2c36");
        ret(c, 640, 560, 26, 80, "#2a2c36");
        ret(c, 930, 560, 26, 80, "#2a2c36");
        for (const [x, s] of [[740, 1], [860, -1]]) {
            c.fillStyle = "#06070c";
            c.beginPath();
            c.arc(x, 470, 26, 0, Math.PI * 2);
            c.fill();
            poli(c, [x - 40, 500, x + 40, 500, x + 34, 640, x - 34, 640], "#06070c");
        }
        ret(c, 790, 600, 22, 18, "#f2ede6");
        ret(c, 784, 616, 34, 4, "#e6e0d6");
    },
});
