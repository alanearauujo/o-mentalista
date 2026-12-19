"""Reescrita dos capítulos 4 a 11 do arco Jane & Lisbon, no tom dos capítulos 1 a 3.
Mesmos nós, escolhas, pesos de vínculo e finais; só o texto muda. Textos em (pt, en, es)."""
from arco_novo import t, N, L, J, LP, JB

JP = "Jane (pensando)"; LB = "Lisbon (baixinho)"

CAPS2 = [
 dict(id="jlcama", n=4, libera="2026-12-19", ponto="Jane",
  titulo=t("Uma cama só", "Only one bed", "Una sola cama"),
  resumo=t("Nevasca na serra, estrada fechada, um motel com um quarto livre. E uma cama.", "A blizzard in the mountains, the road closed, a motel with one room left. And one bed.", "Nevada en la sierra, carretera cortada, un motel con una habitación libre. Y una cama."),
  teaser=t("Neve, um motel na serra e um quarto com uma cama só.", "Snow, a mountain motel and a room with only one bed.", "Nieve, un motel en la sierra y una habitación con una sola cama."),
  nos={
   "inicio": dict(l="motel", f=[
     (N, t("Serra Nevada, onze da noite. A nevasca fechou a estrada pra Sacramento. O motel Pinheiro Azul tem uma vaga, uma luz piscando e um recepcionista com cara de quem já viu de tudo.", "Sierra Nevada, eleven at night. The blizzard has closed the road to Sacramento. The Blue Pine motel has one vacancy, a flickering light and a desk clerk who looks like he's seen it all.", "Sierra Nevada, las once de la noche. La nevada ha cerrado la carretera a Sacramento. El motel Pino Azul tiene una habitación libre, una luz que parpadea y un recepcionista con cara de haberlo visto todo.")),
     ("Recepcionista", t("Um quarto. Cama de casal. É o último. Querem ou não?", "One room. One double bed. It's the last one. Want it or not?", "Una habitación. Cama de matrimonio. Es la última. ¿La quieren o no?")),
     (L, t("Eu durmo no carro.", "I'll sleep in the car.", "Yo duermo en el coche.")),
     (JP, t("Está fazendo quatro graus negativos e ela vai dormir no carro por pura teimosia. E o pior é que ela consegue.", "It's twenty-five degrees out and she's going to sleep in the car out of sheer stubbornness. And the worst part is she could.", "Hace cuatro grados bajo cero y va a dormir en el coche por pura cabezonería. Y lo peor es que es capaz.")),
     (N, t("Pela janela da recepção, você vê o estacionamento. Três carros cobertos de neve. E mais um, escuro, com o para-brisa limpo. Alguém chegou faz pouco tempo. Ninguém desceu.", "Through the office window, you can see the parking lot. Three cars buried in snow. And one more, dark, with a clean windshield. Someone got here not long ago. Nobody got out.", "Por la ventana de la recepción ves el aparcamiento. Tres coches cubiertos de nieve. Y uno más, oscuro, con el parabrisas limpio. Alguien llegó hace poco. Nadie se ha bajado.")),
    ], e=[(t("Oferecer o chão", "Offer to take the floor", "Ofrecerte a dormir en el suelo"), "chao", 1), (t("Fazer piada sobre dividir", "Joke about sharing", "Bromear con compartir"), "piada", 0), (t("Ir você pro carro", "Go sleep in the car yourself", "Ir tú al coche"), "carro", 1)]),
   "chao": dict(l="motel", f=[
     (J, t("Eu fico no chão. Você fica com a cama. É meu presente de Natal adiantado.", "I'll take the floor. You get the bed. It's my early Christmas present.", "Yo me quedo en el suelo. Tú te quedas la cama. Es mi regalo de Navidad adelantado.")),
     (L, t("Você vai reclamar das costas a semana inteira.", "You'll complain about your back all week.", "Te vas a quejar de la espalda toda la semana.")),
     (J, t("Vou. Muito. Com detalhes. Faz parte do presente.", "I will. A lot. In detail. It's part of the present.", "Sí. Mucho. Con detalles. Es parte del regalo.")),
    ], ir="quarto"),
   "piada": dict(l="motel", f=[
     (J, t("A gente pode dividir. Eu prometo ficar do meu lado. Eu nem me mexo dormindo. Eu nem durmo, na verdade.", "We could share. I promise to stay on my side. I don't even move in my sleep. I don't even sleep, really.", "Podemos compartir. Prometo quedarme en mi lado. Ni me muevo dormido. De hecho, ni duermo.")),
     (N, t("Ela joga a chave no seu peito com força suficiente pra doer.", "She throws the key at your chest hard enough to hurt.", "Te tira la llave al pecho con fuerza suficiente para que duela.")),
     (L, t("Você fica no chão.", "You're on the floor.", "Tú duermes en el suelo.")),
    ], ir="quarto"),
   "carro": dict(l="motel", f=[
     (N, t("Você vai pro carro. Aguenta vinte minutos. Aí alguém bate no vidro embaçado.", "You go to the car. You last twenty minutes. Then someone knocks on the fogged-up window.", "Te vas al coche. Aguantas veinte minutos. Entonces alguien golpea el cristal empañado.")),
     (L, t("Entra, idiota. Você está azul.", "Get inside, idiot. You're blue.", "Entra, idiota. Estás azul.")),
     (J, t("É um azul bonito, pelo menos?", "Is it a nice blue, at least?", "¿Al menos es un azul bonito?")),
     (L, t("Entra. Agora. Antes que eu te prenda por burrice.", "Inside. Now. Before I arrest you for stupidity.", "Entra. Ya. Antes de que te detenga por idiota.")),
     (N, t("Ela tira o próprio cachecol e enrola no seu pescoço, com força, como se estivesse algemando alguém.", "She takes off her own scarf and wraps it around your neck, hard, like she's cuffing someone.", "Se quita su bufanda y te la enrolla al cuello, con fuerza, como si estuviera esposando a alguien.")),
    ], ir="quarto"),
   "quarto": dict(l="motel", f=[
     (N, t("No fim, os dois na cama, porque o chão é cimento puro. Ela levanta uma muralha de travesseiros no meio. Com engenharia. Com régua, quase.", "In the end, you both end up in the bed, because the floor is pure concrete. She builds a wall of pillows down the middle. With engineering. With a ruler, almost.", "Al final, los dos en la cama, porque el suelo es puro cemento. Ella levanta una muralla de almohadas en el medio. Con ingeniería. Casi con regla.")),
     (L, t("Isso aqui é a fronteira. Atravessou, levou tiro.", "This is the border. Cross it and you get shot.", "Esto es la frontera. Si la cruzas, te pego un tiro.")),
     (N, t("Ela tira o casaco pra pendurar na cadeira. Um papel dobrado escorrega do bolso e cai no tapete. Ela não vê. Você vê.", "She takes off her coat to hang it on the chair. A folded piece of paper slips out of the pocket onto the rug. She doesn't see it. You do.", "Se quita el abrigo para colgarlo en la silla. Un papel doblado se escurre del bolsillo y cae en la alfombra. Ella no lo ve. Tú sí.")),
     (JP, t("Uma letra que eu não conheço. Uma frase que eu conheço bem demais. \"O que ele ia dizer, Teresa?\"", "Handwriting I don't know. A sentence I know far too well. \"What was he going to say, Teresa?\"", "Una letra que no conozco. Una frase que conozco demasiado bien. \"¿Qué iba a decir él, Teresa?\"")),
     (JP, t("Alguém estava perto do carro naquela noite. E ela carregou isso no bolso por dois dias sem me contar.", "Someone was close to the car that night. And she's carried this in her pocket for two days without telling me.", "Alguien estaba cerca del coche aquella noche. Y ella lo ha llevado en el bolsillo dos días sin contármelo.")),
    ], e=[(t("Devolver o papel pra ela", "Give her the paper back", "Devolverle el papel"), "devolve", 1), (t("Guardar e não dizer nada", "Keep it and say nothing", "Guardarlo y no decir nada"), "guarda", 0)]),
   "devolve": dict(l="motel", f=[
     (J, t("Caiu do seu casaco.", "This fell out of your coat.", "Se te ha caído del abrigo.")),
     (N, t("Ela fica branca. Pega o papel rápido demais, como quem esconde uma arma.", "She goes white. She snatches the paper too fast, like someone hiding a weapon.", "Se pone blanca. Coge el papel demasiado rápido, como quien esconde un arma.")),
     (L, t("Não é nada.", "It's nothing.", "No es nada.")),
     (J, t("Lisbon.", "Lisbon.", "Lisbon.")),
     (L, t("Amanhã. Por favor. Hoje não.", "Tomorrow. Please. Not tonight.", "Mañana. Por favor. Esta noche no.")),
     (JP, t("Ela disse por favor. Teresa Lisbon não diz por favor. Eu deixo pra amanhã.", "She said please. Teresa Lisbon doesn't say please. I let it wait until tomorrow.", "Ha dicho por favor. Teresa Lisbon no dice por favor. Lo dejo para mañana.")),
    ], ir="escuro"),
   "guarda": dict(l="motel", f=[
     (N, t("Você põe o papel no bolso da sua calça, devagar, sem barulho.", "You slip the paper into your trouser pocket, slowly, without a sound.", "Te guardas el papel en el bolsillo del pantalón, despacio, sin hacer ruido.")),
     (JP, t("Mais um segredo entre nós dois. A gente está colecionando.", "One more secret between the two of us. We're starting a collection.", "Un secreto más entre los dos. Estamos haciendo colección.")),
    ], ir="escuro"),
   "escuro": dict(l="motel", f=[
     (N, t("Luz apagada. A neve batendo no vidro. Muito tempo depois, a voz dela no escuro, baixinho.", "Lights out. Snow tapping on the glass. A long time later, her voice in the dark, very quiet.", "Luz apagada. La nieve golpeando el cristal. Mucho rato después, su voz en la oscuridad, muy bajito.")),
     (L, t("Jane. Você dorme? De verdade, digo.", "Jane. Do you sleep? Really, I mean.", "Jane. ¿Tú duermes? De verdad, digo.")),
    ], e=[(t("Contar a verdade", "Tell her the truth", "Contarle la verdad"), "verdade", 2), (t("Fugir com uma história do circo", "Dodge with a circus story", "Escaparte con una historia del circo"), "historia", 0)]),
   "verdade": dict(l="motel", f=[
     (J, t("Pouco. Desde que elas se foram... o silêncio é alto demais. Eu fico ouvindo. Esperando um barulho que não vem.", "Not much. Since they've been gone... the silence is too loud. I lie there listening. Waiting for a sound that never comes.", "Poco. Desde que ellas no están... el silencio es demasiado fuerte. Me quedo escuchando. Esperando un ruido que no llega.")),
     (J, t("As únicas noites que eu durmo de verdade são no sofá do CBI. Tem barulho de gente. Tem você na sua sala, xingando a impressora.", "The only nights I really sleep are on the CBI couch. There's the noise of people. There's you in your office, swearing at the printer.", "Las únicas noches que duermo de verdad son en el sofá del CBI. Hay ruido de gente. Estás tú en tu despacho, insultando a la impresora.")),
     (N, t("Silêncio. Comprido. Aí, do outro lado da muralha, um barulho de tecido. Ela tirou um travesseiro. Um só. Abriu uma janela na fronteira.", "Silence. A long one. Then, from the other side of the wall, a rustle of fabric. She's taken out one pillow. Just one. She's opened a window in the border.", "Silencio. Largo. Entonces, al otro lado de la muralla, un roce de tela. Ha quitado una almohada. Solo una. Ha abierto una ventana en la frontera.")),
     (L, t("Não se acostuma.", "Don't get used to it.", "No te acostumbres.")),
     (N, t("A mão dela aparece no buraco. Aberta. Esperando.", "Her hand appears in the gap. Open. Waiting.", "Su mano aparece en el hueco. Abierta. Esperando.")),
     (JP, t("Eu seguro. Claro que eu seguro. E pela primeira vez em anos, o silêncio não grita.", "I take it. Of course I take it. And for the first time in years, the silence doesn't scream.", "La cojo. Claro que la cojo. Y por primera vez en años, el silencio no grita.")),
     (LB, t("Eu também não durmo direito, sabia? Desde aquela tocaia.", "I haven't been sleeping right either, you know. Not since that stakeout.", "Yo tampoco duermo bien, ¿sabes? Desde aquella vigilancia.")),
     (J, t("Eu sei.", "I know.", "Lo sé.")),
     (L, t("Como você sabe?", "How do you know?", "¿Cómo lo sabes?")),
     (J, t("Quando você não dorme, você assina os relatórios com tanta força que a caneta rasga o papel.", "When you don't sleep, you sign the reports so hard the pen tears the paper.", "Cuando no duermes, firmas los informes con tanta fuerza que el bolígrafo rompe el papel.")),
     (L, t("Cala a boca, Jane.", "Shut up, Jane.", "Cállate, Jane.")),
     (N, t("Mas ela não solta a sua mão. E o polegar dela, bem devagar, desenha um círculo nas costas da sua.", "But she doesn't let go of your hand. And her thumb, very slowly, draws a circle on the back of yours.", "Pero no te suelta la mano. Y su pulgar, muy despacio, dibuja un círculo en el dorso de la tuya.")),
    ], ir="janela"),
   "historia": dict(l="motel", f=[
     (J, t("No circo tinha uma mulher barbada que roncava tão alto que o leão reclamava. Uma vez o leão fugiu só pra conseguir dormir.", "At the circus there was a bearded lady who snored so loudly the lion complained. Once the lion ran away just to get some sleep.", "En el circo había una mujer barbuda que roncaba tan fuerte que el león se quejaba. Una vez el león se escapó solo para poder dormir.")),
     (N, t("Ela ri no escuro. Ri de novo. Depois a respiração fica lenta, pesada. Dormiu.", "She laughs in the dark. Laughs again. Then her breathing slows down, gets heavy. She's asleep.", "Se ríe en la oscuridad. Se ríe otra vez. Luego la respiración se vuelve lenta, pesada. Se ha dormido.")),
     (N, t("Lá pelas duas, a muralha perde a guerra. Ela vira dormindo, atravessa a fronteira inteira e a testa dela encosta no seu ombro.", "Around two, the wall loses the war. She turns over in her sleep, crosses the whole border, and her forehead comes to rest on your shoulder.", "Hacia las dos, la muralla pierde la guerra. Ella se gira dormida, cruza la frontera entera y apoya la frente en tu hombro.")),
     (JP, t("Eu não me mexo. Mal respiro. Quatro graus negativos lá fora e eu nunca senti tanto calor na vida.", "I don't move. I barely breathe. Twenty-five degrees outside and I've never been so warm in my life.", "No me muevo. Apenas respiro. Cuatro bajo cero fuera y nunca en mi vida he tenido tanto calor.")),
    ], ir="janela"),
   "janela": dict(l="motel", f=[
     (N, t("Três da manhã. Um motor liga lá fora. Você se solta dela com todo o cuidado do mundo e vai até a janela.", "Three in the morning. An engine starts outside. You slip away from her with all the care in the world and go to the window.", "Las tres de la mañana. Un motor arranca fuera. Te apartas de ella con todo el cuidado del mundo y vas a la ventana.")),
     (N, t("O carro escuro continua lá. Farol apagado. Motor ligado. Parado de frente pra porta do quarto de vocês.", "The dark car is still there. Headlights off. Engine running. Parked facing your door.", "El coche oscuro sigue ahí. Faros apagados. Motor encendido. Aparcado frente a la puerta de vuestra habitación.")),
     (JP, t("Ninguém espera numa nevasca às três da manhã por acaso. Alguém está esperando a gente. Ou esperando ela.", "Nobody waits in a blizzard at three in the morning by accident. Someone's waiting for us. Or waiting for her.", "Nadie espera en una nevada a las tres de la mañana por casualidad. Alguien nos está esperando. O la está esperando a ella.")),
    ], e=[(t("Ficar de guarda na janela", "Keep watch at the window", "Montar guardia en la ventana"), "vigia", 1), (t("Acordar Lisbon", "Wake Lisbon", "Despertar a Lisbon"), "acorda", 0)]),
   "vigia": dict(l="motel", f=[
     (N, t("Você fica na janela até o céu clarear. Às cinco, o carro vai embora devagar, de farol apagado, sem deixar placa pra ler.", "You stay at the window until the sky gets light. At five, the car leaves slowly, headlights off, no plate to read.", "Te quedas en la ventana hasta que clarea. A las cinco, el coche se marcha despacio, con los faros apagados, sin matrícula que leer.")),
     (N, t("Quando você se vira, ela está acordada. Sentada na cama, com o cobertor nos ombros, olhando pra você.", "When you turn around, she's awake. Sitting up in bed, the blanket around her shoulders, looking at you.", "Cuando te giras, está despierta. Sentada en la cama, con la manta sobre los hombros, mirándote.")),
     (L, t("Você ficou de guarda. A noite inteira.", "You kept watch. All night.", "Has montado guardia. Toda la noche.")),
     (J, t("Alguém tinha que ficar.", "Someone had to.", "Alguien tenía que hacerlo.")),
     (N, t("Ela abre o cobertor do lado dela, sem dizer nada. Só espera.", "She lifts the blanket on her side without a word. And waits.", "Abre la manta por su lado, sin decir nada. Solo espera.")),
     (L, t("Dez minutos. Você está gelado. E isso é uma ordem.", "Ten minutes. You're freezing. And that's an order.", "Diez minutos. Estás helado. Y es una orden.")),
    ], ir="manha"),
   "acorda": dict(l="motel", f=[
     (N, t("Ela acorda com a mão já na arma. Você aponta a janela. Os dois olham juntos. O carro vai embora devagar, de farol apagado.", "She wakes with her hand already on her gun. You point at the window. You both watch. The car pulls away slowly, headlights off.", "Se despierta con la mano ya en el arma. Señalas la ventana. Miráis los dos. El coche se aleja despacio, con los faros apagados.")),
     (L, t("Você viu a placa?", "Did you get the plate?", "¿Has visto la matrícula?")),
     (J, t("Não. Mas vi que ele esperou a gente apagar a luz.", "No. But I saw that he waited for us to turn out the light.", "No. Pero he visto que esperó a que apagáramos la luz.")),
     (N, t("Ela não volta pra cama. Senta do seu lado no parapeito, puxa o cobertor por cima dos ombros de vocês dois e fica.", "She doesn't go back to bed. She sits beside you on the windowsill, pulls the blanket over both your shoulders and stays.", "No vuelve a la cama. Se sienta a tu lado en el alféizar, os echa la manta por los hombros a los dos y se queda.")),
    ], ir="manha"),
   "manha": dict(l="amanhecer", f=[
     (N, t("Manhã. Sol na neve. A muralha de travesseiros está inteira no chão. Ninguém sabe quem derrubou. Os dois sabem.", "Morning. Sun on the snow. The pillow wall is lying in pieces on the floor. Nobody knows who knocked it down. You both know.", "Mañana. Sol en la nieve. La muralla de almohadas está entera en el suelo. Nadie sabe quién la tiró. Los dos lo saben.")),
    ], e=[(t("Fingir que não viu", "Pretend you didn't notice", "Fingir que no lo has visto"), "finge", 1), (t("Comentar a queda da muralha", "Comment on the fall of the wall", "Comentar la caída de la muralla"), "comenta", 0)]),
   "finge": dict(l="amanhecer", f=[
     (J, t("Café? Quer dizer... chá pra mim, café pra você. Vou ver se a máquina da recepção ainda está viva.", "Coffee? I mean... tea for me, coffee for you. I'll see if the machine in the office is still alive.", "¿Café? Quiero decir... té para mí, café para ti. Voy a ver si la máquina de la recepción sigue viva.")),
     (L, t("Pode ser.", "Sure.", "Vale.")),
     (N, t("Ela não olha pra você. Mas está sorrindo pro teto.", "She doesn't look at you. But she's smiling at the ceiling.", "No te mira. Pero le está sonriendo al techo.")),
    ], se=(8, "fimBom", "fimLeve")),
   "comenta": dict(l="amanhecer", f=[
     (J, t("A fronteira caiu durante a noite. Eu exijo uma investigação completa.", "The border fell during the night. I demand a full investigation.", "La frontera cayó durante la noche. Exijo una investigación completa.")),
     (L, t("Mais uma palavra e você volta a pé. Na neve. Sem sapato.", "One more word and you're walking home. In the snow. Barefoot.", "Una palabra más y vuelves andando. Por la nieve. Descalzo.")),
     (N, t("Mas o travesseiro que ela joga na sua cara vem junto com uma risada que ela não consegue segurar.", "But the pillow she throws at your face comes with a laugh she can't hold back.", "Pero la almohada que te tira a la cara viene con una risa que no consigue aguantar.")),
    ], se=(8, "fimBom", "fimLeve")),
   "fimBom": dict(l="amanhecer", fim=("bom", t("SEIS HORAS", "SIX HOURS", "SEIS HORAS"), t("Você dormiu", "You slept", "Dormiste"), t("Seis horas seguidas. Fazia anos. Você não conta pra ela. Na volta, ela sorri pra estrada o caminho inteiro e também não diz nada. Ela sabe. Foi a mão dela. No retrovisor, nenhum carro escuro. Por enquanto.", "Six hours straight. It's been years. You don't tell her. On the drive back, she smiles at the road the whole way and doesn't say anything either. She knows. It was her hand. In the rearview mirror, no dark car. For now.", "Seis horas seguidas. Hacía años. No se lo cuentas. A la vuelta, ella le sonríe a la carretera todo el camino y tampoco dice nada. Lo sabe. Fue su mano. En el retrovisor, ningún coche oscuro. Por ahora."))),
   "fimLeve": dict(l="serra", fim=("medio", t("NEVE", "SNOW", "NIEVE"), t("Volta em silêncio", "A silent drive back", "Vuelta en silencio"), t("A estrada reabre ao meio-dia. Vocês voltam calados. Em algum ponto da serra, ela tira o cachecol e enrola no seu pescoço sem dizer uma palavra. Ainda tem o cheiro dela. Lá atrás, longe, um carro escuro. Quando você olha de novo, sumiu.", "The road reopens at noon. You drive back in silence. Somewhere in the mountains, she takes off her scarf and wraps it around your neck without a word. It still smells like her. Far behind you, a dark car. When you look again, it's gone.", "La carretera reabre al mediodía. Volvéis callados. En algún punto de la sierra, ella se quita la bufanda y te la enrolla al cuello sin decir palabra. Todavía huele a ella. Muy atrás, un coche oscuro. Cuando vuelves a mirar, ha desaparecido."))),
  }),

 dict(id="jl3", n=5, libera="2026-12-20", ponto="Jane",
  titulo=t("De guarda", "Keeping watch", "De guardia"),
  resumo=t("Uma batida dá errado e Lisbon vai parar no hospital. Desta vez quem não sabe o que fazer é Jane.", "A raid goes wrong and Lisbon ends up in the hospital. This time, Jane is the one who doesn't know what to do.", "Una redada sale mal y Lisbon acaba en el hospital. Esta vez, quien no sabe qué hacer es Jane."),
  teaser=t("Um tiro de raspão. Um corredor de hospital. Jane, sem nenhum truque na manga.", "A grazing shot. A hospital corridor. Jane, with no tricks up his sleeve.", "Un disparo de refilón. Un pasillo de hospital. Jane, sin ningún truco en la manga."),
  nos={
   "inicio": dict(l="escritorio", f=[
     (N, t("Batida num depósito em West Sacramento. Lisbon entra primeiro. Ela sempre entra primeiro.", "A raid on a warehouse in West Sacramento. Lisbon goes in first. She always goes in first.", "Redada en un almacén de West Sacramento. Lisbon entra primero. Siempre entra primero.")),
     ("Rigsby", t("Tiro! Acertaram a chefe!", "Shots fired! The boss is hit!", "¡Disparos! ¡Le han dado a la jefa!")),
     (JP, t("Eu não lembro de ter corrido. Lembro do chão. Lembro de procurar o rosto dela no meio da poeira.", "I don't remember running. I remember the floor. I remember searching for her face in the dust.", "No recuerdo haber corrido. Recuerdo el suelo. Recuerdo buscar su cara entre el polvo.")),
    ], ir="hosp"),
   "hosp": dict(l="hospital", f=[
     (N, t("Hospital Mercy, onze da noite. O braço dela enfaixado. Nada grave, disse o médico. Jane não ouviu metade do que o médico disse. Ainda está com a camisa suja de poeira.", "Mercy Hospital, eleven at night. Her arm bandaged. Nothing serious, the doctor said. Jane didn't hear half of what the doctor said. His shirt is still covered in dust.", "Hospital Mercy, once de la noche. El brazo de ella vendado. Nada grave, dijo el médico. Jane no oyó ni la mitad de lo que dijo el médico. Todavía lleva la camisa llena de polvo.")),
     (L, t("Para de me olhar assim. Foi de raspão.", "Stop looking at me like that. It just grazed me.", "Deja de mirarme así. Fue de refilón.")),
     (J, t("Você entrou antes do reforço.", "You went in before backup.", "Entraste antes que los refuerzos.")),
    ], e=[(t("Brigar com ela", "Argue with her", "Discutir con ella"), "briga", 0), (t("Ficar em silêncio do lado da cama", "Sit in silence by the bed", "Quedarte en silencio junto a la cama"), "silencio", 1), (t("Admitir que teve medo", "Admit you were scared", "Admitir que tuviste miedo"), "medo", 2)]),
   "briga": dict(l="hospital", f=[
     (J, t("Você podia ter morrido. Por causa de um traficante de quinta.", "You could have died. Over a fifth-rate dealer.", "Podrías haber muerto. Por un traficante de quinta.")),
     (L, t("É o meu trabalho, Jane. Você não manda em mim.", "It's my job, Jane. You don't get to boss me around.", "Es mi trabajo, Jane. Tú no me mandas.")),
     (N, t("Ele sai do quarto batendo a porta. Volta cinco minutos depois, com duas xícaras de chá e os olhos vermelhos.", "He storms out of the room. Five minutes later he's back, with two cups of tea and red eyes.", "Sale de la habitación dando un portazo. Vuelve cinco minutos después, con dos tazas de té y los ojos rojos.")),
    ], ir="depois"),
   "silencio": dict(l="hospital", f=[
     (N, t("Ele senta na cadeira do lado da cama e não diz nada por muito tempo. Ela também não. É estranhamente confortável. É estranhamente certo.", "He sits in the chair by the bed and says nothing for a long time. Neither does she. It's strangely comfortable. It's strangely right.", "Se sienta en la silla junto a la cama y no dice nada durante mucho rato. Ella tampoco. Es extrañamente cómodo. Es extrañamente correcto.")),
     (N, t("Em algum momento, sem ninguém decidir, os dedos dele encostam nos dela em cima do lençol. Ninguém tira.", "At some point, without anyone deciding, his fingers touch hers on top of the sheet. Nobody pulls away.", "En algún momento, sin que nadie lo decida, sus dedos rozan los de ella sobre la sábana. Nadie los aparta.")),
    ], ir="depois"),
   "medo": dict(l="hospital", f=[
     (J, t("Eu tive medo, Teresa.", "I was scared, Teresa.", "Tuve miedo, Teresa.")),
     (N, t("Faz muito tempo que ele não chama ela pelo nome. Ela percebe. Ele também. A voz dele quebrou no meio.", "It's been a long time since he called her by her first name. She notices. So does he. His voice broke halfway through.", "Hace mucho que no la llama por su nombre. Ella se da cuenta. Él también. La voz se le quebró a la mitad.")),
     (J, t("Eu já perdi gente demais. Eu não sobrevivo a perder você.", "I've already lost too many people. I wouldn't survive losing you.", "Ya he perdido a demasiada gente. No sobreviviría a perderte a ti.")),
     (L, t("Ei. Olha pra mim. Eu estou aqui. Eu não vou a lugar nenhum.", "Hey. Look at me. I'm here. I'm not going anywhere.", "Eh. Mírame. Estoy aquí. No me voy a ninguna parte.")),
    ], ir="depois"),
   "depois": dict(l="hospital", f=[
     (N, t("Passa da meia-noite. A enfermeira avisa que o horário de visita acabou faz tempo.", "It's past midnight. The nurse says visiting hours ended a long time ago.", "Pasa de la medianoche. La enfermera avisa de que el horario de visitas acabó hace rato.")),
    ], e=[(t("Ir embora", "Leave", "Irte"), "embora", 0), (t("Convencer a enfermeira a te deixar ficar", "Talk the nurse into letting you stay", "Convencer a la enfermera de que te deje quedarte"), "fica", 1)]),
   "embora": dict(l="hospital", f=[
     (N, t("Ele vai. Na porta, para, volta e diz, baixinho:", "He goes. At the door, he stops, turns back and says, quietly:", "Se va. En la puerta, se para, se gira y dice, bajito:")),
     (J, t("Boa noite, Lisbon.", "Good night, Lisbon.", "Buenas noches, Lisbon.")),
     (LP, t("Ele disse boa noite como quem diz outra coisa. Uma coisa bem maior.", "He said good night like he meant something else. Something much bigger.", "Dijo buenas noches como quien dice otra cosa. Algo mucho más grande.")),
    ], ir="final"),
   "fica": dict(l="hospital", f=[
     (N, t("Ninguém sabe o que ele disse pra enfermeira. Ela saiu sorrindo e trouxe um cobertor extra. Ele dorme na poltrona, de terno, com a cabeça caída no ombro.", "Nobody knows what he told the nurse. She left smiling and brought an extra blanket. He sleeps in the armchair, in his suit, head drooping onto his shoulder.", "Nadie sabe qué le dijo a la enfermera. Ella salió sonriendo y trajo una manta extra. Él duerme en el sillón, de traje, con la cabeza caída sobre el hombro.")),
     (LP, t("Ele vai acordar com torcicolo. Eu não vou acordar ele. Eu vou ficar aqui olhando. Só um pouquinho.", "He's going to wake up with a stiff neck. I'm not waking him. I'm just going to look. Just for a little while.", "Va a despertar con tortícolis. No lo voy a despertar. Me voy a quedar mirándolo. Solo un poquito.")),
    ], ir="final"),
   "final": dict(l="hospital", se=(10, "fimBom", "fimLeve")),
   "fimBom": dict(l="amanhecer", fim=("bom", t("DE GUARDA", "ON WATCH", "DE GUARDIA"), t("Café pra três", "Coffee for three", "Café para tres"), t("O Cho apareceu de manhã com café. Achou Jane dormindo na poltrona, a mão ainda esticada até a cama, e Lisbon fingindo que lia um relatório. Cho não disse nada. Cho nunca diz nada. Mas sorriu, o que é raríssimo.", "Cho showed up in the morning with coffee. He found Jane asleep in the armchair, his hand still stretched out toward the bed, and Lisbon pretending to read a report. Cho said nothing. Cho never says anything. But he smiled, which is extremely rare.", "Cho apareció por la mañana con café. Encontró a Jane dormido en el sillón, con la mano todavía estirada hacia la cama, y a Lisbon fingiendo que leía un informe. Cho no dijo nada. Cho nunca dice nada. Pero sonrió, que es rarísimo."))),
   "fimLeve": dict(l="escritorio", fim=("medio", t("RECADO", "MESSAGE", "RECADO"), t("Um bilhete na mesa", "A note on the desk", "Una nota en la mesa"), t("A Lisbon teve alta no dia seguinte. Na mesa dela tinha uma caixa de chá e um bilhete: \"Da próxima vez, espera o reforço. Por favor. J.\" Ela leu o \"por favor\" umas dez vezes.", "Lisbon was discharged the next day. On her desk there was a box of tea and a note: \"Next time, wait for backup. Please. J.\" She read the \"please\" about ten times.", "A Lisbon le dieron el alta al día siguiente. En su mesa había una caja de té y una nota: \"La próxima vez, espera a los refuerzos. Por favor. J.\" Leyó el \"por favor\" unas diez veces."))),
  }),
 dict(id="jlirmaos", n=6, libera="2026-12-22", ponto="Lisbon",
  titulo=t("O irmão caçula", "The little brother", "El hermano pequeño"),
  resumo=t("Tommy aparece no CBI com a filha, dias antes do Natal. Lisbon tem certeza de que ele está encrencado.", "Tommy shows up at the CBI with his daughter, days before Christmas. Lisbon is sure he's in trouble.", "Tommy aparece en el CBI con su hija, días antes de Navidad. Lisbon está segura de que se ha metido en un lío."),
  teaser=t("Um irmão, uma sobrinha curiosa e uma resposta que Jane dá quando acha que Lisbon não está ouvindo.", "A brother, a curious niece and an answer Jane gives when he thinks Lisbon isn't listening.", "Un hermano, una sobrina curiosa y una respuesta que Jane da cuando cree que Lisbon no le oye."),
  nos={
   "inicio": dict(l="escritorio", f=[
     (N, t("Três dias pro Natal. O elevador abre e sai Tommy Lisbon, jaqueta de couro, sorriso de quem aprontou. Atrás dele, Annie, catorze anos, fone no pescoço.", "Three days to Christmas. The elevator opens and out comes Tommy Lisbon, leather jacket, the grin of someone who's done something. Behind him, Annie, fourteen, headphones around her neck.", "Tres días para Navidad. Se abre el ascensor y sale Tommy Lisbon, chaqueta de cuero, sonrisa de quien ha hecho alguna. Detrás, Annie, catorce años, cascos al cuello.")),
     ("Tommy", t("Oi, mana. Surpresa.", "Hey, sis. Surprise.", "Hola, hermanita. Sorpresa.")),
     (LP, t("Tommy não faz surpresa. Tommy faz problema.", "Tommy doesn't do surprises. Tommy does trouble.", "Tommy no da sorpresas. Tommy da problemas.")),
     (J, t("Você deve ser o irmão. Eu sou Jane. Ela fala muito de você.", "You must be the brother. I'm Jane. She talks about you a lot.", "Tú debes de ser el hermano. Yo soy Jane. Habla mucho de ti.")),
     (L, t("Eu nunca falo dele.", "I never talk about him.", "Nunca hablo de él.")),
     (J, t("Exatamente. É assim que eu sei que importa.", "Exactly. That's how I know he matters.", "Exacto. Así es como sé que importa.")),
    ], e=[(t("Abraçar o irmão", "Hug your brother", "Abrazar a tu hermano"), "abraco", 0), (t("\"Quanto você deve e pra quem?\"", "\"How much do you owe, and to who?\"", "\"¿Cuánto debes y a quién?\""), "problema", 0)]),
   "abraco": dict(l="escritorio", f=[
     (N, t("Ele é mais alto que você faz vinte anos, e mesmo assim você dá um jeito de abraçar como se ele ainda tivesse sete. Ele deixa. Fecha os olhos, até.", "He's been taller than you for twenty years, and still you manage to hug him like he's seven. He lets you. He even closes his eyes.", "Lleva veinte años siendo más alto que tú, y aun así lo abrazas como si todavía tuviera siete. Se deja. Hasta cierra los ojos.")),
    ], ir="conversa"),
   "problema": dict(l="escritorio", f=[
     (L, t("Quanto você deve e pra quem?", "How much do you owe, and to who?", "¿Cuánto debes y a quién?")),
     ("Tommy", t("Viu, Annie? Eu falei que ela ia dizer isso.", "See, Annie? I told you she'd say that.", "¿Ves, Annie? Te dije que iba a decir eso.")),
     ("Annie", t("Você falou que ela ia dizer isso antes do oi. Ela nem disse oi.", "You said she'd say it before hello. She didn't even say hello.", "Dijiste que lo diría antes de saludar. Ni siquiera ha saludado.")),
    ], ir="conversa"),
   "conversa": dict(l="lanchonete", f=[
     (N, t("Lanchonete da esquina. Você sai pra atender o telefone. Quando volta, Tommy está contando tudo pra Jane. Tudo.", "The diner on the corner. You step out to take a call. When you come back, Tommy is telling Jane everything. Everything.", "La cafetería de la esquina. Sales a atender el teléfono. Cuando vuelves, Tommy se lo está contando todo a Jane. Todo.")),
     ("Tommy (para Jane)", t("Ela tinha doze anos e fazia panqueca pra três moleques antes da escola. Cortava nosso cabelo. Assinava nosso boletim melhor que o nosso pai.", "She was twelve and made pancakes for three boys before school. Cut our hair. Signed our report cards better than our dad.", "Tenía doce años y hacía tortitas para tres críos antes del colegio. Nos cortaba el pelo. Firmaba nuestras notas mejor que nuestro padre.")),
     (J, t("E as panquecas eram boas?", "And were the pancakes good?", "¿Y las tortitas estaban buenas?")),
     ("Tommy", t("Horríveis. A gente comia todas.", "Terrible. We ate every one.", "Horribles. Nos las comíamos todas.")),
    ], e=[(t("Ficar brava por ele contar", "Get mad that he told", "Enfadarte porque lo cuenta"), "brava", 0), (t("Rir junto", "Laugh along", "Reírte con ellos"), "riso", 1)]),
   "brava": dict(l="lanchonete", f=[
     (L, t("Tommy. Chega.", "Tommy. Enough.", "Tommy. Basta.")),
     (J, t("Desculpa, a culpa é minha. Eu perguntei. Eu sempre pergunto.", "Sorry, my fault. I asked. I always ask.", "Perdona, la culpa es mía. Pregunté yo. Siempre pregunto.")),
     (LP, t("Ele não perguntou. Ele escutou. É diferente. E é pior, porque ninguém nunca escutou essa parte.", "He didn't ask. He listened. That's different. And it's worse, because nobody ever listened to that part.", "No preguntó. Escuchó. Es distinto. Y es peor, porque nadie había escuchado nunca esa parte.")),
    ], ir="annie"),
   "riso": dict(l="lanchonete", f=[
     (L, t("As panquecas eram ótimas, seu ingrato.", "The pancakes were great, you ingrate.", "Las tortitas estaban buenísimas, desagradecido.")),
     ("Tommy", t("Eram cimento com melado, mana.", "They were cement with syrup, sis.", "Eran cemento con sirope, hermanita.")),
     (N, t("Você ri. Faz muito tempo que não ri com ele. Jane olha pra você como quem descobre um cômodo novo numa casa que achava que conhecia inteira.", "You laugh. It's been a long time since you laughed with him. Jane looks at you like someone discovering a new room in a house he thought he knew by heart.", "Te ríes. Hacía mucho que no te reías con él. Jane te mira como quien descubre una habitación nueva en una casa que creía conocer de memoria.")),
    ], ir="annie"),
   "annie": dict(l="lanchonete", f=[
     (N, t("Você vai até o balcão buscar milk-shake. Da fila, ouve Annie, sem filtro nenhum.", "You go to the counter for milkshakes. From the line, you hear Annie, with zero filter.", "Vas a la barra a por batidos. Desde la cola, oyes a Annie, sin ningún filtro.")),
     ("Annie", t("Você e a tia Teresa estão juntos?", "Are you and Aunt Teresa together?", "¿Tú y la tía Teresa estáis juntos?")),
    ], e=[(t("Voltar correndo e interromper", "Rush back and interrupt", "Volver corriendo e interrumpir"), "interrompe", 0), (t("Ficar escondida atrás da jukebox e ouvir", "Hide behind the jukebox and listen", "Esconderte detrás de la gramola y escuchar"), "escuta", 2)]),
   "interrompe": dict(l="lanchonete", f=[
     (L, t("Milk-shake! Chocolate pra todo mundo!", "Milkshakes! Chocolate for everyone!", "¡Batidos! ¡De chocolate para todos!")),
     (N, t("Jane pisca pra você. Annie revira os olhos. Você nunca vai saber o que ele ia responder. E isso vai te perseguir a noite inteira.", "Jane winks at you. Annie rolls her eyes. You'll never know what he was going to say. And it's going to haunt you all night.", "Jane te guiña un ojo. Annie pone los ojos en blanco. Nunca sabrás qué iba a responder. Y eso te va a perseguir toda la noche.")),
    ], ir="despedida"),
   "escuta": dict(l="lanchonete", f=[
     (J, t("A sua tia é a pessoa mais corajosa que eu conheço. Ela segura o mundo inteiro e ninguém vê o peso. Eu ainda não estou à altura dela.", "Your aunt is the bravest person I know. She holds up the whole world and nobody sees the weight. I'm not good enough for her yet.", "Tu tía es la persona más valiente que conozco. Sostiene el mundo entero y nadie ve el peso. Todavía no estoy a su altura.")),
     ("Annie", t("Ainda?", "Yet?", "¿Todavía?")),
     (J, t("Não conta pra ela que eu disse \"ainda\".", "Don't tell her I said \"yet.\"", "No le digas que he dicho \"todavía\".")),
     (N, t("Atrás da jukebox, com três milk-shakes na mão, você esquece de respirar. Um pouco de chocolate escorre pelo seu pulso e você nem percebe.", "Behind the jukebox, three milkshakes in your hands, you forget to breathe. A bit of chocolate runs down your wrist and you don't even notice.", "Detrás de la gramola, con tres batidos en las manos, te olvidas de respirar. Un poco de chocolate te resbala por la muñeca y ni te das cuenta.")),
    ], ir="despedida"),
   "despedida": dict(l="noite", f=[
     (N, t("No fim, Tommy não devia nada a ninguém. Só estava com saudade. Jane leu isso no primeiro minuto e ficou quieto, pra você descobrir sozinha.", "In the end, Tommy didn't owe anybody anything. He just missed you. Jane read that in the first minute and kept quiet, so you'd figure it out on your own.", "Al final, Tommy no le debía nada a nadie. Solo te echaba de menos. Jane lo leyó en el primer minuto y se calló, para que lo descubrieras tú sola.")),
     ("Tommy (para Jane)", t("Cuida dela, viu?", "Take care of her, okay?", "Cuida de ella, ¿vale?")),
    ], e=[(t("\"Eu me cuido sozinha.\"", "\"I take care of myself.\"", "\"Yo me cuido sola.\""), "sozinha", 0), (t("Não dizer nada, só olhar pra Jane", "Say nothing, just look at Jane", "No decir nada, solo mirar a Jane"), "olha", 1)]),
   "sozinha": dict(l="noite", f=[
     (L, t("Eu me cuido sozinha, Tommy.", "I take care of myself, Tommy.", "Yo me cuido sola, Tommy.")),
     ("Tommy", t("Eu sei, mana. Esse sempre foi o problema.", "I know, sis. That's always been the problem.", "Lo sé, hermanita. Ese siempre ha sido el problema.")),
    ], se=(12, "fimBom", "fimLeve")),
   "olha": dict(l="noite", f=[
     (N, t("Você não responde. Olha pra Jane. Ele olha de volta e faz que sim com a cabeça, sério, como quem assina um contrato com sangue.", "You don't answer. You look at Jane. He looks back and nods, serious, like someone signing a contract in blood.", "No respondes. Miras a Jane. Él te devuelve la mirada y asiente, serio, como quien firma un contrato con sangre.")),
    ], se=(12, "fimBom", "fimLeve")),
   "fimBom": dict(l="escritorio", fim=("bom", t("FAMÍLIA", "FAMILY", "FAMILIA"), t("Tia Teresa e Patrick", "Aunt Teresa and Patrick", "Tía Teresa y Patrick"), t("Uma semana depois chega um cartão de Natal de Annie, endereçado a \"Tia Teresa e Patrick\". Você deixa em cima da mesa, à vista. Jane repara na ordem dos nomes. E repara que você não riscou nenhum dos dois.", "A week later a Christmas card arrives from Annie, addressed to \"Aunt Teresa and Patrick.\" You leave it on your desk, in plain sight. Jane notices the order of the names. And notices you didn't cross either one out.", "Una semana después llega una tarjeta de Navidad de Annie, dirigida a \"Tía Teresa y Patrick\". La dejas encima de la mesa, a la vista. Jane se fija en el orden de los nombres. Y en que no has tachado ninguno de los dos."))),
   "fimLeve": dict(l="noite", fim=("medio", t("VISITA", "VISIT", "VISITA"), t("Uma ligação", "A phone call", "Una llamada"), t("Depois que eles vão embora, você liga pros outros dois irmãos pela primeira vez em um ano. Jane fica do lado de fora da sala, fingindo que não está ouvindo, pra você não ter que fingir que não está chorando.", "After they leave, you call your other two brothers for the first time in a year. Jane stays outside your office, pretending not to listen, so you don't have to pretend you're not crying.", "Cuando se van, llamas a tus otros dos hermanos por primera vez en un año. Jane se queda fuera del despacho, fingiendo que no escucha, para que tú no tengas que fingir que no estás llorando."))),
  }),
 dict(id="jl4", n=7, libera="2026-12-24", ponto="Lisbon",
  titulo=t("Sob o visco", "Under the mistletoe", "Bajo el muérdago"),
  resumo=t("Festa de fim de ano do CBI. Luzinhas, ponche ruim e um ramo de visco no pior lugar possível.", "The CBI holiday party. Twinkle lights, bad punch and a sprig of mistletoe in the worst possible place.", "Fiesta de fin de año del CBI. Lucecitas, ponche malo y una rama de muérdago en el peor sitio posible."),
  teaser=t("Especial de Natal. Alguém pendurou um visco bem em cima da mesa do ponche.", "Christmas special. Someone hung mistletoe right over the punch table.", "Especial de Navidad. Alguien colgó muérdago justo encima de la mesa del ponche."),
  nos={
   "inicio": dict(l="festa", f=[
     (N, t("Festa de fim de ano do CBI. Luzinha piscando, ponche horrível, Rigsby na terceira fatia de torta.", "The CBI holiday party. Blinking lights, awful punch, Rigsby on his third slice of pie.", "Fiesta de fin de año del CBI. Lucecitas parpadeando, ponche horrible, Rigsby con la tercera porción de tarta.")),
     ("Van Pelt", t("Chefe, você veio! E de vestido!", "Boss, you came! And in a dress!", "¡Jefa, has venido! ¡Y con vestido!")),
     (L, t("Era a única roupa limpa.", "It was the only clean thing I had.", "Era lo único limpio que tenía.")),
     (J, t("Ela está mentindo, Grace. Ela comprou ontem. A etiqueta está aparecendo.", "She's lying, Grace. She bought it yesterday. The tag is showing.", "Miente, Grace. Lo compró ayer. Se le ve la etiqueta.")),
    ], ir="jane"),
   "jane": dict(l="festa", f=[
     (N, t("Você arranca a etiqueta, vermelha até a orelha. Jane aparece com dois copos de ponche e um sorriso que não é de quem acabou de chegar.", "You rip off the tag, red to the ears. Jane appears with two cups of punch and a smile that doesn't belong to someone who just arrived.", "Arrancas la etiqueta, roja hasta las orejas. Jane aparece con dos vasos de ponche y una sonrisa que no es de quien acaba de llegar.")),
     (J, t("Você está linda, Lisbon. E isso não é leitura fria. É só o que eu vejo.", "You look beautiful, Lisbon. And that's not cold reading. It's just what I see.", "Estás preciosa, Lisbon. Y no es lectura en frío. Es solo lo que veo.")),
    ], e=[(t("Agradecer, sem graça", "Say thanks, flustered", "Dar las gracias, cortada"), "obrig", 1), (t("Devolver o elogio", "Return the compliment", "Devolverle el cumplido"), "elogio", 2), (t("\"O que você aprontou?\"", "\"What did you do?\"", "\"¿Qué has hecho?\""), "aprontou", 0)]),
   "obrig": dict(l="festa", f=[
     (L, t("...Obrigada.", "...Thanks.", "...Gracias.")),
     (J, t("Viu? Não doeu nada.", "See? That didn't hurt at all.", "¿Ves? No dolió nada.")),
     (L, t("Doeu um pouco.", "It hurt a little.", "Dolió un poco.")),
    ], ir="visco"),
   "elogio": dict(l="festa", f=[
     (L, t("Você também não está nada mal, Jane. A gravata combina com os seus olhos.", "You don't look so bad yourself, Jane. The tie matches your eyes.", "Tú tampoco estás nada mal, Jane. La corbata te combina con los ojos.")),
     (N, t("Ele abre a boca. Fecha. Pela primeira vez na história do CBI, Patrick Jane fica sem resposta. As orelhas dele ficam rosadas.", "He opens his mouth. Closes it. For the first time in CBI history, Patrick Jane has no comeback. His ears turn pink.", "Abre la boca. La cierra. Por primera vez en la historia del CBI, Patrick Jane se queda sin respuesta. Se le ponen las orejas rosas.")),
    ], ir="visco"),
   "aprontou": dict(l="festa", f=[
     (L, t("O que você aprontou?", "What did you do?", "¿Qué has hecho?")),
     (J, t("Eu? Nada. Talvez eu tenha trocado o ponche do diretor por suco de uva. Ele está ficando bêbado de placebo. É lindo de ver.", "Me? Nothing. I may have swapped the director's punch for grape juice. He's getting drunk on placebo. It's beautiful to watch.", "¿Yo? Nada. Puede que haya cambiado el ponche del director por zumo de uva. Se está emborrachando de placebo. Es precioso de ver.")),
    ], ir="visco"),
   "visco": dict(l="festa", f=[
     (N, t("A Van Pelt aponta pro teto, rindo. Vocês dois estão exatamente embaixo de um ramo de visco. A sala inteira percebe ao mesmo tempo.", "Van Pelt points at the ceiling, laughing. The two of you are standing right under a sprig of mistletoe. The whole room notices at the same time.", "Van Pelt señala el techo, riendo. Estáis los dos justo debajo de una rama de muérdago. Toda la sala se da cuenta a la vez.")),
     ("Rigsby", t("Regra é regra, chefe!", "Rules are rules, boss!", "¡Las reglas son las reglas, jefa!")),
     (LP, t("Eu vou matar Rigsby. Depois. Agora eu não consigo nem respirar.", "I'm going to kill Rigsby. Later. Right now I can't even breathe.", "Voy a matar a Rigsby. Luego. Ahora mismo ni puedo respirar.")),
    ], e=[(t("Dar um beijo no rosto dele", "Kiss him on the cheek", "Darle un beso en la mejilla"), "rosto", 2), (t("Sair de baixo do visco, vermelha", "Step out from under the mistletoe, blushing", "Salir de debajo del muérdago, roja"), "sair", 0), (t("Deixar que ele decida", "Let him decide", "Dejar que él decida"), "decide", 1)]),
   "rosto": dict(l="festa", f=[
     (N, t("Você fica na ponta dos pés e dá um beijo rápido no rosto dele. Rápido demais pra contar. Devagar demais pra esquecer.", "You go up on tiptoe and give him a quick kiss on the cheek. Too quick to count. Too slow to forget.", "Te pones de puntillas y le das un beso rápido en la mejilla. Demasiado rápido para contar. Demasiado lento para olvidar.")),
     (N, t("A sala aplaude. Jane, pela segunda vez na noite, não tem nada pra dizer. Ele só leva a mão até onde você beijou.", "The room applauds. Jane, for the second time tonight, has nothing to say. He just raises his hand to where you kissed him.", "La sala aplaude. Jane, por segunda vez en la noche, no tiene nada que decir. Solo se lleva la mano adonde lo besaste.")),
    ], ir="final"),
   "sair": dict(l="festa", f=[
     (L, t("Ninguém vai beijar ninguém. Rigsby, mais uma palavra e você faz plantão no Natal.", "Nobody's kissing anybody. Rigsby, one more word and you're working Christmas.", "Aquí no se besa nadie. Rigsby, una palabra más y te toca guardia en Navidad.")),
     (JB, t("Covarde.", "Coward.", "Cobarde.")),
     (LB, t("Cala a boca, Jane.", "Shut up, Jane.", "Cállate, Jane.")),
    ], ir="final"),
   "decide": dict(l="festa", f=[
     (N, t("Jane olha pro visco. Depois pra você. Pega a sua mão, devagar, como se pedisse licença, e beija os seus dedos. Como num filme antigo.", "Jane looks at the mistletoe. Then at you. He takes your hand, slowly, as if asking permission, and kisses your fingers. Like in an old movie.", "Jane mira el muérdago. Luego a ti. Te coge la mano, despacio, como pidiendo permiso, y te besa los dedos. Como en una película antigua.")),
     (J, t("Feliz Natal, Teresa.", "Merry Christmas, Teresa.", "Feliz Navidad, Teresa.")),
     (LP, t("Ele não soltou a minha mão na hora. E eu não pedi.", "He didn't let go of my hand right away. And I didn't ask him to.", "No me soltó la mano enseguida. Y yo no se lo pedí.")),
    ], ir="final"),
   "final": dict(l="festa", se=(14, "fimBom", "fimLeve")),
   "fimBom": dict(l="festa", fim=("bom", t("SOB O VISCO", "UNDER THE MISTLETOE", "BAJO EL MUÉRDAGO"), t("O melhor silêncio do ano", "The best silence of the year", "El mejor silencio del año"), t("Na saída, ele te acompanhou até o carro. Vocês ficaram um tempo parados no estacionamento gelado, sem dizer nada, os ombros quase encostando. Foi o melhor silêncio do ano inteiro.", "On the way out, he walked you to your car. You both stood in the freezing parking lot for a while, saying nothing, shoulders almost touching. It was the best silence of the whole year.", "A la salida, te acompañó hasta el coche. Os quedasteis un rato en el aparcamiento helado, sin decir nada, con los hombros casi rozándose. Fue el mejor silencio de todo el año."))),
   "fimLeve": dict(l="escritorio", fim=("medio", t("PONCHE RUIM", "BAD PUNCH", "PONCHE MALO"), t("Ninguém comentou", "Nobody mentioned it", "Nadie lo comentó"), t("A festa acabou cedo, como sempre. No dia seguinte, ninguém comentou o visco. Todo mundo pensou nele. Você, mais que todo mundo.", "The party ended early, as always. The next day, nobody mentioned the mistletoe. Everybody thought about it. You, more than anyone.", "La fiesta acabó pronto, como siempre. Al día siguiente, nadie comentó lo del muérdago. Todos pensaron en ello. Tú, más que nadie."))),
  }),
 dict(id="jlxicara", n=8, libera="2026-12-27", ponto="Lisbon",
  titulo=t("Cacos", "Pieces", "Pedazos"),
  resumo=t("Jane usou Lisbon como isca sem contar pra ela. O caso foi resolvido. Ela não perdoou.", "Jane used Lisbon as bait without telling her. The case got solved. She didn't forgive him.", "Jane usó a Lisbon como cebo sin contárselo. El caso se resolvió. Ella no lo perdonó."),
  teaser=t("Ele resolveu o caso. Ela não perdoou. E uma coisa se quebra no escritório.", "He solved the case. She didn't forgive him. And something breaks in the office.", "Él resolvió el caso. Ella no lo perdonó. Y algo se rompe en la oficina."),
  nos={
   "inicio": dict(l="escritorio", f=[
     (N, t("O falsificador de quadros está preso. Graças a uma informação falsa que saiu do seu celular. Que você não mandou.", "The art forger is in custody. Thanks to a fake tip that came from your phone. That you didn't send.", "El falsificador de cuadros está detenido. Gracias a una información falsa que salió de tu móvil. Que tú no enviaste.")),
     ("Cho", t("Chefe. Foi Jane. Ele pegou o seu celular ontem à noite.", "Boss. It was Jane. He took your phone last night.", "Jefa. Fue Jane. Cogió tu móvil anoche.")),
     (LP, t("Ele me usou de isca. De novo. E de novo funcionou. É isso que me deixa louca: ele sempre tem razão quando faz a coisa errada.", "He used me as bait. Again. And again it worked. That's what drives me crazy: he's always right when he does the wrong thing.", "Me usó de cebo. Otra vez. Y otra vez funcionó. Eso es lo que me vuelve loca: siempre tiene razón cuando hace lo incorrecto.")),
    ], e=[(t("Confrontar Jane na frente de todo mundo", "Confront Jane in front of everyone", "Enfrentarte a Jane delante de todos"), "publico", -1), (t("Chamar ele na sua sala", "Call him into your office", "Llamarlo a tu despacho"), "sala", 0)]),
   "publico": dict(l="escritorio", f=[
     (L, t("JANE! Você mexeu no meu celular?", "JANE! Did you go through my phone?", "¡JANE! ¿Has tocado mi móvil?")),
     (N, t("O andar inteiro congela. Rigsby descobre um interesse súbito num grampeador. Van Pelt olha pro chão.", "The whole floor freezes. Rigsby discovers a sudden interest in a stapler. Van Pelt stares at the floor.", "Toda la planta se congela. Rigsby descubre un interés repentino por una grapadora. Van Pelt mira al suelo.")),
     (J, t("Lisbon, a gente pode conversar sobre isso...", "Lisbon, can we talk about this...", "Lisbon, ¿podemos hablar de esto...?")),
     (L, t("Aqui. Agora.", "Here. Now.", "Aquí. Ahora.")),
    ], ir="cacos"),
   "sala": dict(l="escritorio", f=[
     (L, t("Na minha sala. Agora.", "My office. Now.", "A mi despacho. Ahora.")),
     (N, t("Ele entra segurando a xícara azul com as duas mãos, como um escudo. Você bate a porta. As persianas tremem.", "He comes in holding the blue cup in both hands, like a shield. You slam the door. The blinds rattle.", "Entra sujetando la taza azul con las dos manos, como un escudo. Das un portazo. Las persianas tiemblan.")),
    ], ir="cacos"),
   "cacos": dict(l="escritorio", f=[
     (J, t("Se eu tivesse te contado, você não ia deixar.", "If I'd told you, you wouldn't have let me.", "Si te lo hubiera contado, no me habrías dejado.")),
     (L, t("É CLARO que eu não ia deixar! É pra isso que serve me contar! É pra isso que serve confiar em alguém, Jane!", "OF COURSE I wouldn't have! That's the whole point of telling me! That's the whole point of trusting someone, Jane!", "¡CLARO que no te habría dejado! ¡Para eso sirve contármelo! ¡Para eso sirve confiar en alguien, Jane!")),
     (N, t("Você bate a mão na mesa. A xícara azul dele, que estava na beirada, voa. O barulho é pequeno. O silêncio depois é enorme.", "You slam your hand on the desk. His blue cup, sitting on the edge, goes flying. The noise is small. The silence afterward is enormous.", "Das un golpe en la mesa. Su taza azul, que estaba en el borde, sale volando. El ruido es pequeño. El silencio después es enorme.")),
    ], e=[(t("Pedir desculpa pela xícara", "Apologize for the cup", "Pedir perdón por la taza"), "desculpa", 1), (t("Sair sem dizer nada", "Walk out without a word", "Salir sin decir nada"), "sai", -1)]),
   "desculpa": dict(l="escritorio", f=[
     (L, t("Jane, eu... desculpa. A xícara.", "Jane, I... I'm sorry. The cup.", "Jane, yo... perdona. La taza.")),
     (J, t("Era só uma xícara.", "It was just a cup.", "Solo era una taza.")),
     (LP, t("Não era. Ele toma chá nela há anos. Eu sei disso. Ele sabe que eu sei. E mesmo assim ele mentiu pra me poupar.", "It wasn't. He's been drinking tea from it for years. I know that. He knows I know. And still he lied to spare me.", "No lo era. Lleva años tomando té en ella. Yo lo sé. Él sabe que lo sé. Y aun así mintió para ahorrármelo.")),
    ], ir="noite"),
   "sai": dict(l="escritorio", f=[
     (N, t("Você sai da sala e deixa Jane ajoelhado no chão, recolhendo os pedaços com cuidado, um por um. Ele não levanta a cabeça.", "You leave the office and leave Jane kneeling on the floor, carefully picking up the pieces, one by one. He doesn't look up.", "Sales del despacho y dejas a Jane arrodillado en el suelo, recogiendo los pedazos con cuidado, uno a uno. No levanta la cabeza.")),
    ], ir="noite"),
   "noite": dict(l="escritorio", f=[
     (N, t("Dez da noite. O andar vazio. Na lixeira do lado do sofá dele, embrulhados num guardanapo, os cacos azuis. Ele embrulhou com cuidado. Como quem enterra alguma coisa.", "Ten at night. The floor is empty. In the trash can by his couch, wrapped in a napkin, the blue pieces. He wrapped them carefully. Like someone burying something.", "Las diez de la noche. La planta vacía. En la papelera junto a su sofá, envueltos en una servilleta, los pedazos azules. Los envolvió con cuidado. Como quien entierra algo.")),
    ], e=[(t("Guardar os cacos na sua gaveta", "Keep the pieces in your drawer", "Guardar los pedazos en tu cajón"), "guarda", 2), (t("Deixar onde estão", "Leave them where they are", "Dejarlos donde están"), "lixo", 0)]),
   "guarda": dict(l="escritorio", f=[
     (N, t("Você leva o guardanapo pra sua sala e guarda na gaveta de baixo, a que tem chave. Não sabe o que vai fazer com aquilo. Ainda.", "You take the napkin to your office and put it in the bottom drawer, the one that locks. You don't know what you're going to do with it. Yet.", "Te llevas la servilleta a tu despacho y la guardas en el cajón de abajo, el que tiene llave. No sabes qué vas a hacer con eso. Todavía.")),
    ], se=(16, "fimBom", "fimLeve")),
   "lixo": dict(l="escritorio", f=[
     (N, t("Você vai embora. De manhã a lixeira está vazia. Não foi a faxina. A faxina só vem às quintas.", "You go home. In the morning the trash can is empty. It wasn't the cleaners. The cleaners only come on Thursdays.", "Te vas. Por la mañana la papelera está vacía. No fue la limpieza. La limpieza solo viene los jueves.")),
    ], se=(16, "fimBom", "fimLeve")),
   "fimBom": dict(l="amanhecer", fim=("bom", t("COLA", "GLUE", "PEGAMENTO"), t("Sem truque", "No tricks", "Sin trucos"), t("Na manhã seguinte ele pede desculpa sem truque nenhum. Pela primeira vez. \"Você é a única pessoa de quem eu não quero esconder nada. E é de quem eu mais escondo.\" \"Por quê?\" \"Porque você é a única que, se descobrir, me destrói.\"", "The next morning he apologizes with no tricks at all. For the first time. \"You're the one person I don't want to hide anything from. And the one I hide the most from.\" \"Why?\" \"Because you're the only one who'd destroy me if you found out.\"", "A la mañana siguiente pide perdón sin ningún truco. Por primera vez. \"Eres la única persona a la que no quiero ocultarle nada. Y a la que más le oculto.\" \"¿Por qué?\" \"Porque eres la única que, si lo descubre, me destruye.\""))),
   "fimLeve": dict(l="chuva", fim=("ruim", t("TRINCADO", "CRACKED", "RAJADO"), t("Profissionais", "Professional", "Profesionales"), t("Vocês trabalham o caso seguinte em silêncio. Educados. Profissionais. Dói mais do que se tivessem gritado. Ele passa a tomar chá em copo de papel. E você passa a odiar copo de papel.", "You work the next case in silence. Polite. Professional. It hurts more than if you'd screamed. He starts drinking his tea from paper cups. And you start hating paper cups.", "Trabajáis el siguiente caso en silencio. Educados. Profesionales. Duele más que si os hubierais gritado. Él empieza a tomar el té en vasos de papel. Y tú empiezas a odiar los vasos de papel."))),
  }),
 dict(id="jldanca", n=9, libera="2026-12-29", ponto="Jane",
  titulo=t("Dois pra lá, dois pra cá", "Two steps forward, two steps back", "Dos pasos para allá, dos para acá"),
  resumo=t("Um baile beneficente, um suspeito na pista e uma agente que jura que não dança.", "A charity ball, a suspect on the dance floor and an agent who swears she doesn't dance.", "Un baile benéfico, un sospechoso en la pista y una agente que jura que no baila."),
  teaser=t("Um baile de gala. Ela jura que não dança. Ele jura que ensina.", "A gala ball. She swears she doesn't dance. He swears he'll teach her.", "Un baile de gala. Ella jura que no baila. Él jura que le enseña."),
  nos={
   "inicio": dict(l="baile", f=[
     (N, t("Baile beneficente num hotel de Sacramento. Lustre, orquestra, champanhe. Em algum lugar do salão, um homem que talvez tenha matado o sócio.", "A charity ball at a Sacramento hotel. Chandeliers, an orchestra, champagne. Somewhere in the ballroom, a man who may have killed his business partner.", "Baile benéfico en un hotel de Sacramento. Lámparas de araña, orquesta, champán. En algún lugar del salón, un hombre que quizá mató a su socio.")),
     (N, t("A Lisbon desce a escada de vestido verde-escuro e salto alto, com cara de quem vai prender o salto por desacato.", "Lisbon comes down the stairs in a dark green dress and heels, looking like she's about to arrest the heels for contempt.", "Lisbon baja la escalera con un vestido verde oscuro y tacones, con cara de ir a detener a los tacones por desacato.")),
     (JP, t("Eu esqueço o suspeito. Eu esqueço o meu nome. Por uns três segundos, eu esqueço que eu sou Patrick Jane.", "I forget the suspect. I forget my own name. For about three seconds, I forget that I'm Patrick Jane.", "Me olvido del sospechoso. Me olvido de mi nombre. Durante unos tres segundos, me olvido de que soy Patrick Jane.")),
     (L, t("Nem uma palavra.", "Not one word.", "Ni una palabra.")),
    ], e=[(t("Elogiar o vestido", "Compliment the dress", "Elogiar el vestido"), "elogio", 1), (t("Elogiar a arma escondida na bolsa", "Compliment the gun hidden in her purse", "Elogiar el arma escondida en el bolso"), "arma", 0)]),
   "elogio": dict(l="baile", f=[
     (J, t("Você está deslumbrante. Não é leitura fria. É constatação. É fato científico.", "You look stunning. It's not cold reading. It's an observation. It's scientific fact.", "Estás deslumbrante. No es lectura en frío. Es una constatación. Es un hecho científico.")),
     (L, t("Eu disse nem uma palavra.", "I said not one word.", "He dicho ni una palabra.")),
     (J, t("Foram doze. Desculpa. Não deu pra segurar.", "That was twelve. Sorry. Couldn't help it.", "Han sido doce. Perdona. No he podido aguantarme.")),
     (JP, t("Ela ficou vermelha. Ela vai negar até a morte que ficou vermelha. Eu vou lembrar disso até a minha.", "She blushed. She'll deny to her dying day that she blushed. I'll remember it until mine.", "Se ha puesto roja. Va a negar hasta la muerte que se puso roja. Yo lo recordaré hasta la mía.")),
    ], ir="pista"),
   "arma": dict(l="baile", f=[
     (J, t("Bolsa bonita. Pesa uns oitocentos gramas a mais do que devia. Glock?", "Nice purse. About two pounds heavier than it should be. Glock?", "Bonito bolso. Pesa unos ochocientos gramos más de lo que debería. ¿Glock?")),
     (L, t("Sig. E está carregada, se você continuar.", "Sig. And it's loaded, if you keep going.", "Sig. Y está cargada, si sigues.")),
    ], ir="pista"),
   "pista": dict(l="baile", f=[
     (N, t("O suspeito, Gordon Ash, está na pista dançando com a viúva do sócio. Pra chegar perto sem chamar atenção, só dançando também.", "The suspect, Gordon Ash, is on the dance floor with his partner's widow. The only way to get close without drawing attention is to dance too.", "El sospechoso, Gordon Ash, está en la pista bailando con la viuda de su socio. Para acercarse sin llamar la atención, solo bailando también.")),
     (L, t("Eu não danço.", "I don't dance.", "Yo no bailo.")),
     (J, t("Todo mundo dança. Alguns só ainda não descobriram com quem.", "Everyone dances. Some just haven't found out who with yet.", "Todo el mundo baila. Algunos todavía no han descubierto con quién.")),
    ], e=[(t("Ensinar devagar, contando os passos", "Teach her slowly, counting the steps", "Enseñarle despacio, contando los pasos"), "ensina", 2), (t("\"É só me seguir.\"", "\"Just follow me.\"", "\"Solo sígueme.\""), "segue", 0)]),
   "ensina": dict(l="baile", f=[
     (J, t("Um, dois, três. Um, dois, três. Olha pra mim, não pros pés. Os pés vão sozinhos.", "One, two, three. One, two, three. Look at me, not your feet. The feet will figure it out.", "Un, dos, tres. Un, dos, tres. Mírame a mí, no a los pies. Los pies van solos.")),
     (N, t("Ela pisa no seu pé três vezes. Na quarta música, para de contar. Na quinta, para de olhar pros pés. Na sexta, encosta a cabeça no seu ombro por meio compasso.", "She steps on your foot three times. By the fourth song, she stops counting. By the fifth, she stops looking at her feet. By the sixth, she rests her head on your shoulder for half a bar.", "Te pisa tres veces. En la cuarta canción, deja de contar. En la quinta, deja de mirarse los pies. En la sexta, apoya la cabeza en tu hombro durante medio compás.")),
     (JP, t("Eu devia estar lendo o suspeito. Eu estou lendo ela. E o que eu leio me assusta mais do que qualquer assassino.", "I should be reading the suspect. I'm reading her. And what I read scares me more than any killer.", "Debería estar leyendo al sospechoso. La estoy leyendo a ella. Y lo que leo me asusta más que cualquier asesino.")),
    ], ir="suspeito"),
   "segue": dict(l="baile", f=[
     (L, t("Eu não sigo ninguém.", "I don't follow anybody.", "Yo no sigo a nadie.")),
     (N, t("Ela conduz. Mal, com força, do jeito dela. E funciona. Você ri tanto que quase esquece o suspeito.", "She leads. Badly, forcefully, her own way. And it works. You laugh so hard you nearly forget the suspect.", "Ella lleva. Mal, con fuerza, a su manera. Y funciona. Te ríes tanto que casi te olvidas del sospechoso.")),
    ], ir="suspeito"),
   "suspeito": dict(l="baile", f=[
     (N, t("Por cima do ombro dela, você vê: o Ash segura a viúva pelo lado errado da cintura, o lado da cicatriz que ela esconde. Eles se conhecem há muito mais tempo do que dizem.", "Over her shoulder, you see it: Ash holds the widow by the wrong side of her waist, the side with the scar she hides. They've known each other much longer than they claim.", "Por encima de su hombro, lo ves: Ash sujeta a la viuda por el lado equivocado de la cintura, el de la cicatriz que ella esconde. Se conocen desde hace mucho más de lo que dicen.")),
     (JB, t("Eles estavam juntos antes do sócio morrer. O motivo é ela.", "They were together before the partner died. She's the motive.", "Estaban juntos antes de que muriera el socio. El móvil es ella.")),
     (N, t("A música termina. Vocês não se soltam na hora.", "The song ends. You don't let go right away.", "La canción termina. No os soltáis enseguida.")),
    ], e=[(t("Soltar e voltar pro caso", "Let go and get back to the case", "Soltaros y volver al caso"), "caso", 0), (t("\"Mais uma?\"", "\"One more?\"", "\"¿Otra?\""), "outra", 1)]),
   "caso": dict(l="baile", f=[
     (L, t("Cho, pode vir. Os dois.", "Cho, move in. Both of them.", "Cho, adelante. Los dos.")),
     (N, t("O Ash e a viúva saem algemados pela porta lateral. Ela tira o sapato na escada e desce descalça, segurando o salto na mão. Você fica olhando até ela sumir.", "Ash and the widow are led out the side door in cuffs. She takes off her shoes on the stairs and walks down barefoot, heels in hand. You watch until she's gone.", "Ash y la viuda salen esposados por la puerta lateral. Ella se quita los zapatos en la escalera y baja descalza, con los tacones en la mano. Te quedas mirándola hasta que desaparece.")),
    ], se=(19, "fimBom", "fimLeve")),
   "outra": dict(l="baile", f=[
     (J, t("Mais uma?", "One more?", "¿Otra?")),
     (N, t("Ela não responde. Só não solta. A testa dela encosta no seu queixo. No rádio, a voz de Cho.", "She doesn't answer. She just doesn't let go. Her forehead rests against your chin. On the radio, Cho's voice.", "No responde. Solo no te suelta. Su frente se apoya en tu barbilla. Por la radio, la voz de Cho.")),
     ("Cho", t("Chefe, o suspeito está indo pra saída.", "Boss, the suspect is heading for the exit.", "Jefa, el sospechoso va hacia la salida.")),
     (LB, t("Deixa ele ir.", "Let him go.", "Déjalo ir.")),
     (L, t("Quer dizer, PEGA ELE! Pega! Estou indo!", "I mean, GET HIM! Get him! I'm coming!", "¡Quiero decir, COGEDLO! ¡Cogedlo! ¡Ya voy!")),
    ], se=(19, "fimBom", "fimLeve")),
   "fimBom": dict(l="baile", fim=("bom", t("MAIS UMA MÚSICA", "ONE MORE SONG", "OTRA CANCIÓN"), t("Contando passos", "Counting steps", "Contando pasos"), t("Na segunda-feira você passa pela sala dela e ouve ela cantarolando baixinho, batendo a caneta na mesa: um, dois, três. Ela para quando te vê. Você finge que não ouviu. Os dois sabem.", "On Monday you walk past her office and hear her humming softly, tapping her pen on the desk: one, two, three. She stops when she sees you. You pretend you didn't hear. You both know.", "El lunes pasas por su despacho y la oyes tararear bajito, golpeando el boli en la mesa: un, dos, tres. Para cuando te ve. Finges que no lo has oído. Los dos lo sabéis."))),
   "fimLeve": dict(l="baile", fim=("medio", t("PÉS DOLORIDOS", "SORE FEET", "PIES DOLORIDOS"), t("Bolhas", "Blisters", "Ampollas"), t("O caso fecha antes da meia-noite. Ela reclama das bolhas a semana inteira. Você manda entregar na mesa dela um par de chinelos de hotel. Ela usa, escondido, embaixo da mesa. Você sabe porque olha.", "The case closes before midnight. She complains about her blisters all week. You have a pair of hotel slippers delivered to her desk. She wears them, hidden, under the desk. You know because you look.", "El caso se cierra antes de medianoche. Se queja de las ampollas toda la semana. Le haces llegar a su mesa unas zapatillas de hotel. Las lleva, a escondidas, debajo de la mesa. Lo sabes porque miras."))),
  }),
 dict(id="jl5", n=10, libera="2026-12-31", ponto="Lisbon",
  titulo=t("O que não foi dito", "What wasn't said", "Lo que no se dijo"),
  resumo=t("Véspera de Ano Novo. O CBI vazio, um telhado e uma frase que Jane ensaia faz anos.", "New Year's Eve. The empty CBI, a rooftop and a sentence Jane has been rehearsing for years.", "Nochevieja. El CBI vacío, una azotea y una frase que Jane lleva años ensayando."),
  teaser=t("Especial de Ano Novo. Meia-noite no telhado do CBI. Um telefone vai tocar.", "New Year's special. Midnight on the CBI roof. A phone is going to ring.", "Especial de Año Nuevo. Medianoche en la azotea del CBI. Va a sonar un teléfono."),
  nos={
   "inicio": dict(l="escritorio", f=[
     (N, t("31 de dezembro, 23h40. O CBI vazio. Quase vazio. Tem uma luz acesa perto do sofá.", "December 31, 11:40 p.m. The CBI is empty. Almost empty. There's a light on by the couch.", "31 de diciembre, 23:40. El CBI vacío. Casi vacío. Hay una luz encendida junto al sofá.")),
     (L, t("Achei que eu era a única sem lugar nenhum pra ir.", "I thought I was the only one with nowhere to go.", "Creía que era la única sin ningún sitio adonde ir.")),
     (J, t("Você tem lugar pra ir. Você só escolheu vir pra cá. Eu também.", "You have places to go. You just chose to come here. So did I.", "Tienes sitios adonde ir. Solo has elegido venir aquí. Yo también.")),
     (J, t("Lá em cima a vista é melhor. Confia em mim?", "The view's better up top. Trust me?", "Arriba hay mejores vistas. ¿Confías en mí?")),
    ], e=[(t("Subir pro telhado", "Go up to the roof", "Subir a la azotea"), "telhado", 0), (t("\"Vou pra casa, Jane.\"", "\"I'm going home, Jane.\"", "\"Me voy a casa, Jane.\""), "casa", -1)]),
   "casa": dict(l="escritorio", f=[
     (L, t("Vou pra casa, Jane. Feliz Ano Novo.", "I'm going home, Jane. Happy New Year.", "Me voy a casa, Jane. Feliz Año Nuevo.")),
     (N, t("Você chega até o elevador. As portas abrem. Você fica olhando pra dentro. Não entra.", "You get as far as the elevator. The doors open. You stare inside. You don't get in.", "Llegas hasta el ascensor. Las puertas se abren. Te quedas mirando dentro. No entras.")),
     (LP, t("Quem eu estou enganando.", "Who am I kidding.", "A quién quiero engañar.")),
    ], ir="telhado"),
   "telhado": dict(l="telhado", f=[
     (N, t("No telhado, a cidade inteira espera a meia-noite. Jane trouxe um bule e duas xícaras em vez de champanhe. Uma delas tem uma rachadura colada com cuidado.", "On the roof, the whole city waits for midnight. Jane brought a teapot and two cups instead of champagne. One of them has a crack, carefully glued.", "En la azotea, toda la ciudad espera la medianoche. Jane ha traído una tetera y dos tazas en vez de champán. Una de ellas tiene una grieta pegada con cuidado.")),
     (J, t("Eu preciso te dizer uma coisa, Lisbon. Faz tempo que eu ensaio. Toda vez eu perco a coragem.", "I need to tell you something, Lisbon. I've been rehearsing for a long time. Every time I lose my nerve.", "Tengo que decirte algo, Lisbon. Llevo mucho tiempo ensayándolo. Cada vez pierdo el valor.")),
    ], e=[(t("Deixar ele falar", "Let him talk", "Dejarle hablar"), "fala", 2), (t("\"Eu sei.\"", "\"I know.\"", "\"Lo sé.\""), "sabe", 1), (t("Fazer uma piada pra fugir", "Make a joke to escape", "Hacer una broma para escaparte"), "piada", 0)]),
   "fala": dict(l="telhado", f=[
     (J, t("Durante muito tempo eu achei que o que me mantinha de pé era a vingança. Não era. Era você. Me puxando de volta. Todo santo dia. Sem nem perceber.", "For a long time I thought what kept me standing was revenge. It wasn't. It was you. Pulling me back. Every single day. Without even noticing.", "Durante mucho tiempo creí que lo que me mantenía en pie era la venganza. No lo era. Eras tú. Tirando de mí. Cada santo día. Sin darte cuenta siquiera.")),
     (LP, t("Eu percebia, Jane. Eu sempre percebi.", "I noticed, Jane. I always noticed.", "Me daba cuenta, Jane. Siempre me di cuenta.")),
    ], ir="fogos"),
   "sabe": dict(l="telhado", f=[
     (L, t("Eu sei, Jane.", "I know, Jane.", "Lo sé, Jane.")),
     (J, t("Sabe o quê?", "Know what?", "¿Sabes qué?")),
     (L, t("O que você vai dizer. Não precisa dizer ainda. Eu espero. Eu sou boa nisso.", "What you're going to say. You don't have to say it yet. I'll wait. I'm good at that.", "Lo que vas a decir. No hace falta que lo digas todavía. Yo espero. Se me da bien.")),
    ], ir="fogos"),
   "piada": dict(l="telhado", f=[
     (L, t("Se for outra confissão sobre o ponche, eu já sei.", "If it's another confession about the punch, I already know.", "Si es otra confesión sobre el ponche, ya lo sé.")),
     (J, t("Não era isso.", "That wasn't it.", "No era eso.")),
     (N, t("Ele ri. Os olhos não riem. Você percebe que acabou de fugir de alguma coisa importante. E se arrepende antes de terminar de respirar.", "He laughs. His eyes don't. You realize you just ran from something important. And you regret it before you finish breathing.", "Se ríe. Sus ojos no. Te das cuenta de que acabas de huir de algo importante. Y te arrepientes antes de terminar de respirar.")),
    ], ir="fogos"),
   "fogos": dict(l="telhado", f=[
     (N, t("Dez, nove, oito... A cidade conta junto. Ele chega mais perto. Você sente o cheiro do chá e do frio no casaco dele.", "Ten, nine, eight... The city counts along. He moves closer. You can smell the tea and the cold on his coat.", "Diez, nueve, ocho... La ciudad cuenta a la vez. Él se acerca. Hueles el té y el frío en su abrigo.")),
    ], e=[(t("Fechar os olhos", "Close your eyes", "Cerrar los ojos"), "olhos", 2), (t("Segurar a mão dele", "Take his hand", "Cogerle la mano"), "mao", 1)]),
   "olhos": dict(l="telhado", f=[
     (N, t("Você fecha os olhos. Sente a respiração dele a centímetros. Três, dois... O celular de Jane toca. Número desconhecido.", "You close your eyes. You feel his breath inches away. Three, two... Jane's phone rings. Unknown number.", "Cierras los ojos. Sientes su respiración a centímetros. Tres, dos... Suena el móvil de Jane. Número desconocido.")),
    ], ir="telefone"),
   "mao": dict(l="telhado", f=[
     (N, t("Os dedos de vocês se encontram e se entrelaçam, como se já soubessem o caminho. Três, dois... O celular de Jane toca. Número desconhecido.", "Your fingers meet and lace together, as if they already knew the way. Three, two... Jane's phone rings. Unknown number.", "Vuestros dedos se encuentran y se entrelazan, como si ya conocieran el camino. Tres, dos... Suena el móvil de Jane. Número desconocido.")),
    ], ir="telefone"),
   "telefone": dict(l="telhado", f=[
     (N, t("Ele atende. Escuta por cinco segundos. O sorriso some do rosto dele inteiro de uma vez. Os fogos explodem sobre Sacramento e ele nem olha pra cima.", "He answers. Listens for five seconds. The smile drains from his whole face at once. Fireworks burst over Sacramento and he doesn't even look up.", "Contesta. Escucha cinco segundos. La sonrisa se le borra de toda la cara de golpe. Los fuegos estallan sobre Sacramento y él ni levanta la vista.")),
     (J, t("Era ele. Ele sabe onde a gente está, Lisbon.", "It was him. He knows where we are, Lisbon.", "Era él. Sabe dónde estamos, Lisbon.")),
    ], se=(21, "fimBom", "fimLeve")),
   "fimBom": dict(l="telhado", fim=("bom", t("CONTINUA", "TO BE CONTINUED", "CONTINUARÁ"), t("Ele não soltou a sua mão", "He didn't let go of your hand", "No te soltó la mano"), t("Vocês não chegaram a dizer. Mas enquanto desciam as escadas correndo, ele não soltou a sua mão. Nem uma vez. O próximo capítulo chega em janeiro.", "Neither of you got to say it. But as you ran down the stairs, he didn't let go of your hand. Not once. The next chapter arrives in January.", "No llegasteis a decirlo. Pero mientras bajabais corriendo las escaleras, no te soltó la mano. Ni una vez. El próximo capítulo llega en enero."))),
   "fimLeve": dict(l="telhado", fim=("medio", t("CONTINUA", "TO BE CONTINUED", "CONTINUARÁ"), t("Ficou no telhado", "It stayed on the roof", "Se quedó en la azotea"), t("Vocês desceram correndo, cada um com o celular na mão. O que ia ser dito ficou lá em cima, no frio, esperando. O próximo capítulo chega em janeiro.", "You both ran downstairs, each with a phone in hand. What was going to be said stayed up there, in the cold, waiting. The next chapter arrives in January.", "Bajasteis corriendo, cada uno con el móvil en la mano. Lo que iba a decirse se quedó allí arriba, en el frío, esperando. El próximo capítulo llega en enero."))),
  }),
 dict(id="jl6", n=11, libera="2027-01-10", ponto="Jane",
  titulo=t("Tyger, tyger", "Tyger, tyger", "Tyger, tyger"),
  resumo=t("Quem ligou à meia-noite conhece o passado de Jane. E sabe onde Lisbon mora.", "Whoever called at midnight knows Jane's past. And knows where Lisbon lives.", "Quien llamó a medianoche conoce el pasado de Jane. Y sabe dónde vive Lisbon."),
  teaser=t("Quem ligou à meia-noite? E o que Jane ia dizer no telhado?", "Who called at midnight? And what was Jane going to say on the roof?", "¿Quién llamó a medianoche? ¿Y qué iba a decir Jane en la azotea?"),
  nos={
   "inicio": dict(l="noite", f=[
     (N, t("Primeiro de janeiro, três da manhã. Você está no sofá do CBI repetindo a ligação na cabeça, palavra por palavra.", "January first, three a.m. You're on the CBI couch replaying the call in your head, word by word.", "Uno de enero, tres de la mañana. Estás en el sofá del CBI repitiendo la llamada en tu cabeza, palabra por palabra.")),
     (N, t("A voz recitou um verso de William Blake: \"Tyger Tyger, burning bright, in the forests of the night.\" E depois disse uma coisa só: \"Ela fica bonita quando ri.\"", "The voice recited a line of William Blake: \"Tyger Tyger, burning bright, in the forests of the night.\" And then said just one thing: \"She looks pretty when she laughs.\"", "La voz recitó un verso de William Blake: \"Tyger Tyger, burning bright, in the forests of the night.\" Y después dijo una sola cosa: \"Está guapa cuando se ríe.\"")),
     (JP, t("Ela. Lisbon. Ele quer que eu faça o que eu sempre faço: afastar, mentir, proteger sozinho. É o meu pior hábito. E ele conhece o meu pior hábito.", "Her. Lisbon. He wants me to do what I always do: push her away, lie, protect her alone. It's my worst habit. And he knows my worst habit.", "Ella. Lisbon. Quiere que haga lo de siempre: apartarla, mentir, protegerla yo solo. Es mi peor costumbre. Y conoce mi peor costumbre.")),
    ], e=[(t("Contar tudo pra Lisbon", "Tell Lisbon everything", "Contárselo todo a Lisbon"), "conta", 2), (t("Esconder e proteger ela sozinho", "Hide it and protect her alone", "Ocultarlo y protegerla tú solo"), "esconde", -2)]),
   "conta": dict(l="escritorio", f=[
     (N, t("Você liga às três e dez. Ela atende no primeiro toque, como se também estivesse acordada. Como se estivesse esperando.", "You call at ten past three. She picks up on the first ring, as if she were awake too. As if she'd been waiting.", "Llamas a las tres y diez. Contesta al primer tono, como si también estuviera despierta. Como si estuviera esperando.")),
     (L, t("Conta tudo. Devagar.", "Tell me everything. Slowly.", "Cuéntamelo todo. Despacio.")),
     (N, t("Você conta. Ela ouve sem interromper. No fim, só uma frase.", "You tell her. She listens without interrupting. At the end, just one sentence.", "Se lo cuentas. Escucha sin interrumpir. Al final, solo una frase.")),
     (L, t("A gente pega ele junto. Junto, Jane. Ouviu?", "We get him together. Together, Jane. You hear me?", "Lo atrapamos juntos. Juntos, Jane. ¿Me oyes?")),
    ], ir="pista"),
   "esconde": dict(l="escritorio", f=[
     (N, t("Você pede pra Cho vigiar a casa dela escondido. Às oito da manhã, ela entra no CBI com o celular na mão e fogo nos olhos.", "You ask Cho to watch her house in secret. At eight in the morning, she walks into the CBI with her phone in hand and fire in her eyes.", "Le pides a Cho que vigile su casa a escondidas. A las ocho de la mañana, entra en el CBI con el móvil en la mano y fuego en los ojos.")),
     (L, t("Por que o carro de Cho passou a noite na minha rua?", "Why did Cho's car spend the night on my street?", "¿Por qué ha pasado la noche el coche de Cho en mi calle?")),
     (L, t("De novo, Jane? Depois de tudo? DE NOVO?", "Again, Jane? After everything? AGAIN?", "¿Otra vez, Jane? ¿Después de todo? ¿OTRA VEZ?")),
    ], ir="pista"),
   "pista": dict(l="escritorio", f=[
     (N, t("A ligação saiu de um orelhão na Biblioteca Lowell, no centro. Fechada pra reforma faz seis meses.", "The call came from a pay phone at the Lowell Library, downtown. Closed for renovation for six months.", "La llamada salió de un teléfono público de la Biblioteca Lowell, en el centro. Cerrada por obras desde hace seis meses.")),
     (J, t("Blake. Tinha um livro de Blake no trailer do meu pai, no circo. E tinha um homem que lia esse livro pra mim. Anos depois, ele foi contrarregra do meu programa: Martin Greer. Eu demiti ele na frente de todo mundo. Rindo.", "Blake. There was a Blake book in my father's trailer, at the carnival. And there was a man who read that book to me. Years later, he was a stagehand on my show: Martin Greer. I fired him in front of everyone. Laughing.", "Blake. Había un libro de Blake en la caravana de mi padre, en la feria. Y había un hombre que me leía ese libro. Años después, fue tramoyista de mi programa: Martin Greer. Lo despedí delante de todos. Riéndome.")),
     (L, t("Então isso é sobre você.", "So this is about you.", "Entonces esto va de ti.")),
     (J, t("Tudo que é perigoso pra você é sobre mim. É isso que eu nunca consegui consertar.", "Everything that's dangerous for you is about me. That's what I've never been able to fix.", "Todo lo que es peligroso para ti va de mí. Eso es lo que nunca he conseguido arreglar.")),
    ], e=[(t("Ir à biblioteca com Lisbon", "Go to the library with Lisbon", "Ir a la biblioteca con Lisbon"), "juntos", 1), (t("Ir sozinho na frente", "Go ahead alone", "Ir solo por delante"), "sozinho", 0)]),
   "juntos": dict(l="madrugada", f=[
     (N, t("No carro, ela dirige. Você olha pras mãos dela no volante. Firmes. Elas sempre são firmes quando as suas não são.", "In the car, she drives. You look at her hands on the wheel. Steady. They're always steady when yours aren't.", "En el coche, conduce ella. Miras sus manos en el volante. Firmes. Siempre están firmes cuando las tuyas no lo están.")),
     (L, t("Se você fizer alguma loucura lá dentro, eu mesma te prendo.", "If you do anything crazy in there, I'll arrest you myself.", "Si haces alguna locura ahí dentro, te detengo yo misma.")),
     (J, t("Isso é o mais perto de um \"eu me importo\" que você já disse.", "That's the closest you've ever come to saying \"I care.\"", "Eso es lo más parecido a un \"me importas\" que has dicho nunca.")),
     (L, t("Não abusa.", "Don't push it.", "No te pases.")),
    ], ir="biblioteca"),
   "sozinho": dict(l="madrugada", f=[
     (N, t("Você pega um táxi antes dela perceber. Na porta da biblioteca, um carro freia atrás de você. Forte.", "You grab a cab before she notices. At the library door, a car brakes behind you. Hard.", "Coges un taxi antes de que se dé cuenta. En la puerta de la biblioteca, un coche frena detrás de ti. Fuerte.")),
     (L, t("Você não aprende. Você NUNCA aprende.", "You don't learn. You NEVER learn.", "No aprendes. NUNCA aprendes.")),
     (J, t("Como você...", "How did you...", "¿Cómo has...?")),
     (L, t("Eu te conheço, Jane. Essa é a parte que você sempre esquece.", "I know you, Jane. That's the part you always forget.", "Te conozco, Jane. Esa es la parte que siempre olvidas.")),
    ], ir="biblioteca"),
   "biblioteca": dict(l="velas", f=[
     (N, t("Lá dentro, velas acesas entre as estantes cobertas de plástico. No meio do salão, Martin Greer, mais velho, magro, com uma arma apontada pra você.", "Inside, candles burn among the plastic-covered shelves. In the middle of the hall, Martin Greer, older, thin, with a gun pointed at you.", "Dentro, velas encendidas entre las estanterías cubiertas de plástico. En medio de la sala, Martin Greer, mayor, delgado, con un arma apuntándote.")),
     ("Greer", t("Você me fez de palhaço na frente de mil pessoas. Eu perdi tudo. Agora você vai saber o que é perder.", "You made a fool of me in front of a thousand people. I lost everything. Now you'll know what losing is.", "Me dejaste en ridículo delante de mil personas. Lo perdí todo. Ahora vas a saber lo que es perder.")),
     (N, t("Atrás dele, nas sombras, a Lisbon se move sem fazer barulho. Ele ainda não viu. Você viu.", "Behind him, in the shadows, Lisbon moves without a sound. He hasn't seen her yet. You have.", "Detrás de él, en las sombras, Lisbon se mueve sin hacer ruido. Él todavía no la ha visto. Tú sí.")),
    ], e=[(t("Ler o homem e desarmar ele com palavras", "Read the man and disarm him with words", "Leer al hombre y desarmarlo con palabras"), "ler", 0), (t("Olhar pra Lisbon e confiar", "Look at Lisbon and trust her", "Mirar a Lisbon y confiar"), "confia", 1)]),
   "ler": dict(l="velas", f=[
     (J, t("Martin, a sua mão está tremendo faz dez minutos. Você não quer atirar. Você quer que alguém finalmente peça desculpa.", "Martin, your hand has been shaking for ten minutes. You don't want to shoot. You want someone to finally say sorry.", "Martin, te tiembla la mano desde hace diez minutos. No quieres disparar. Quieres que alguien por fin te pida perdón.")),
     (J, t("Desculpa. Eu fui cruel. Eu era cruel com todo mundo naquela época. Eu era um homem pior.", "I'm sorry. I was cruel. I was cruel to everyone back then. I was a worse man.", "Perdona. Fui cruel. Era cruel con todo el mundo en aquella época. Era peor hombre.")),
     (N, t("Ele hesita. É o segundo que Lisbon precisava. Ela tira a arma da mão dele com um golpe seco.", "He hesitates. It's the second Lisbon needed. She knocks the gun out of his hand with one sharp blow.", "Duda. Es el segundo que Lisbon necesitaba. Le quita el arma de un golpe seco.")),
    ], ir="escada"),
   "confia": dict(l="velas", f=[
     (N, t("Você não diz nada. Só olha pra Lisbon por cima do ombro dele. Um olhar. Ela entende tudo. Ela sempre entende.", "You say nothing. You just look at Lisbon over his shoulder. One look. She understands everything. She always does.", "No dices nada. Solo miras a Lisbon por encima de su hombro. Una mirada. Lo entiende todo. Siempre lo entiende.")),
     (N, t("Você dá um passo pra esquerda. O Greer acompanha. Lisbon sai das sombras pelo lado cego e derruba ele antes que ele termine de virar.", "You take a step to the left. Greer follows. Lisbon comes out of the shadows on his blind side and takes him down before he can finish turning.", "Das un paso a la izquierda. Greer te sigue. Lisbon sale de las sombras por su lado ciego y lo derriba antes de que termine de girarse.")),
     (L, t("Martin Greer, você está preso.", "Martin Greer, you're under arrest.", "Martin Greer, queda detenido.")),
    ], ir="escada"),
   "escada": dict(l="amanhecer", f=[
     (N, t("Amanhecer. Os dois sentados na escadaria da biblioteca, esperando a viatura. Ela tira um fiapo de plástico do seu cabelo. A mão dela fica ali um segundo a mais.", "Dawn. The two of you sitting on the library steps, waiting for the squad car. She picks a strip of plastic out of your hair. Her hand stays there a second longer.", "Amanecer. Los dos sentados en la escalinata de la biblioteca, esperando el coche patrulla. Ella te quita un trozo de plástico del pelo. Su mano se queda ahí un segundo más.")),
     (L, t("No telhado, você ia dizer uma coisa. Antes do telefone.", "On the roof, you were going to say something. Before the phone.", "En la azotea ibas a decir algo. Antes del teléfono.")),
    ], e=[(t("Terminar a frase", "Finish the sentence", "Terminar la frase"), "frase", 0), (t("\"Ainda não.\"", "\"Not yet.\"", "\"Todavía no.\""), "ainda", 0)]),
   "frase": dict(l="amanhecer", f=[
     (J, t("Eu passei dez anos achando que a única coisa que me restava era a vingança.", "I spent ten years thinking the only thing I had left was revenge.", "Pasé diez años creyendo que lo único que me quedaba era la venganza.")),
    ], se=(24, "fimBom", "fimMeio")),
   "ainda": dict(l="amanhecer", fim=("medio", t("AINDA NÃO", "NOT YET", "TODAVÍA NO"), t("Inteiro", "Whole", "Entero"), t("\"Ainda não\", ele diz. \"Quando eu disser, quero estar inteiro. Você merece alguém inteiro.\" Ela olha pro sol nascendo atrás dos prédios. \"Então anda logo, Jane. Eu não sou uma pessoa paciente.\" Os dois sabem que é mentira. Ela é a pessoa mais paciente do mundo. Com ele.", "\"Not yet,\" he says. \"When I say it, I want to be whole. You deserve someone whole.\" She looks at the sun rising behind the buildings. \"Then hurry up, Jane. I'm not a patient person.\" They both know that's a lie. She's the most patient person in the world. With him.", "\"Todavía no\", dice. \"Cuando lo diga, quiero estar entero. Te mereces a alguien entero.\" Ella mira el sol saliendo detrás de los edificios. \"Pues date prisa, Jane. No soy una persona paciente.\" Los dos saben que es mentira. Es la persona más paciente del mundo. Con él."))),
   "fimBom": dict(l="amanhecer", fim=("bom", t("INEVITÁVEL", "INEVITABLE", "INEVITABLE"), t("Restava você", "You were what was left", "Quedabas tú"), t("\"Eu estava errado. Restava você.\" Ela não responde. Pega a mão dele em cima do degrau gelado e não solta. Nem quando a viatura chega. Nem quando Cho desce do carro e finge, com muito esforço, que não está vendo nada.", "\"I was wrong. There was you.\" She doesn't answer. She takes his hand on the icy step and doesn't let go. Not when the squad car arrives. Not when Cho gets out and pretends, with great effort, that he doesn't see a thing.", "\"Me equivocaba. Quedabas tú.\" Ella no responde. Le coge la mano sobre el escalón helado y no la suelta. Ni cuando llega el coche patrulla. Ni cuando Cho se baja y finge, con mucho esfuerzo, que no ve nada."))),
   "fimMeio": dict(l="amanhecer", fim=("medio", t("DEPOIS", "LATER", "DESPUÉS"), t("Interrompido de novo", "Interrupted again", "Interrumpido otra vez"), t("Ele abre a boca pra continuar e o rádio dela chia: a viatura chegou, a imprensa também. \"Depois\", ela diz, levantando. \"Você me deve o resto dessa frase, Jane.\" Ele começa a achar que vai dever pra sempre. E que talvez não se importe.", "He opens his mouth to go on and her radio crackles: the squad car is here, and so is the press. \"Later,\" she says, standing up. \"You owe me the rest of that sentence, Jane.\" He's starting to think he'll owe it forever. And that maybe he doesn't mind.", "Abre la boca para seguir y la radio de ella chisporrotea: ha llegado el coche patrulla, y la prensa también. \"Después\", dice ella, levantándose. \"Me debes el resto de esa frase, Jane.\" Empieza a pensar que se la deberá siempre. Y que quizá no le importe."))),
  }),
]
