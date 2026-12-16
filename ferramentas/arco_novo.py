"""Reescrita dos 3 primeiros capítulos do arco Jane & Lisbon.
Cada texto vem em (pt, en, es). Gera o trecho TS dos capítulos e o lote de tradução.
Uso: python3 ferramentas/arco_novo.py"""
from __future__ import annotations
import json, re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
N = "Narrador"; L = "Lisbon"; J = "Jane"; LP = "Lisbon (pensando)"; JB = "Jane (baixinho)"

def t(pt, en, es): return (pt, en, es)

CAPS = [
 dict(id="jl1", n=1, libera="2026-12-15", ponto="Lisbon",
  titulo=t("Um pônei no estacionamento", "A pony in the parking lot", "Un poni en el aparcamiento"),
  resumo=t("É aniversário da Lisbon. Ela escondeu de todo mundo. Quase todo mundo.", "It's Lisbon's birthday. She hid it from everyone. Almost everyone.", "Es el cumpleaños de Lisbon. Se lo ocultó a todo el mundo. A casi todo el mundo."),
  nos={
   "inicio": dict(l="escritorio", f=[
     (N, t("CBI, sete da noite. O andar quase vazio. Hoje você faz anos e não contou pra ninguém. Do jeito que você gosta.", "CBI, seven p.m. The floor's almost empty. It's your birthday and you didn't tell a soul. Just how you like it.", "CBI, siete de la tarde. La planta casi vacía. Hoy cumples años y no se lo has dicho a nadie. Como a ti te gusta.")),
     (LP, t("Mais um ano. Mais uma pilha de relatório. Está ótimo. Está tudo ótimo.", "Another year. Another stack of reports. It's fine. Everything's fine.", "Un año más. Otra pila de informes. Está bien. Está todo bien.")),
     (J, t("Lisbon. Tem um minutinho? Tem uma coisa no estacionamento que precisa muito de você.", "Lisbon. Got a sec? There's something in the parking lot that really needs you.", "Lisbon. ¿Tienes un segundito? Hay algo en el aparcamiento que te necesita muchísimo.")),
     (L, t("Se for outro suspeito trancado no porta-malas do meu carro, eu juro, Jane...", "If it's another suspect locked in the trunk of my car, I swear, Jane...", "Si es otro sospechoso encerrado en el maletero de mi coche, te lo juro, Jane...")),
     (J, t("Não é. Dessa vez é bem pior. Vem.", "It's not. This time it's much worse. Come on.", "No lo es. Esta vez es mucho peor. Ven.")),
    ], e=[(t("Ir atrás dele", "Follow him", "Ir tras él"), "estac", 0), (t("\"Estou ocupada.\"", "\"I'm busy.\"", "\"Estoy ocupada.\""), "ocupada", 0)]),
   "ocupada": dict(l="escritorio", f=[
     (L, t("Estou ocupada.", "I'm busy.", "Estoy ocupada.")),
     (J, t("Você está fingindo que está ocupada. Está virando a mesma página faz dez minutos. E mordendo a tampa da caneta, que é o que você faz quando está triste e não quer admitir.", "You're pretending to be busy. You've been turning the same page for ten minutes. And chewing on your pen cap, which is what you do when you're sad and won't admit it.", "Estás fingiendo que estás ocupada. Llevas diez minutos pasando la misma página. Y mordiendo el capuchón del boli, que es lo que haces cuando estás triste y no lo quieres admitir.")),
     (LP, t("Eu odeio quando ele faz isso. Eu odeio mais ainda quando ele acerta.", "I hate it when he does that. I hate it even more when he's right.", "Odio cuando hace eso. Lo odio todavía más cuando acierta.")),
     (L, t("...Cinco minutos. E tira esse sorriso da cara.", "...Five minutes. And wipe that smile off your face.", "...Cinco minutos. Y quita esa sonrisa de la cara.")),
    ], ir="estac"),
   "estac": dict(l="estacionamento", f=[
     (N, t("Debaixo do único poste que funciona, amarrado num cone laranja, um pônei branco mastiga a grama do canteiro. Tem um laço vermelho torto no pescoço.", "Under the only working streetlight, tied to an orange cone, a white pony is munching the grass in the planter. There's a crooked red bow around its neck.", "Bajo la única farola que funciona, atado a un cono naranja, un poni blanco mordisquea el césped del parterre. Lleva un lazo rojo torcido al cuello.")),
     (L, t("Jane. Isso é um cavalo.", "Jane. That's a horse.", "Jane. Eso es un caballo.")),
     (J, t("É um pônei. Feliz aniversário, Teresa.", "It's a pony. Happy birthday, Teresa.", "Es un poni. Feliz cumpleaños, Teresa.")),
     (LP, t("Teresa. Ele quase nunca diz o meu nome. E como é que ele sabe que é hoje?", "Teresa. He almost never says my name. And how does he know it's today?", "Teresa. Casi nunca dice mi nombre. ¿Y cómo sabe que es hoy?")),
     (J, t("Uma vez, numa tocaia às duas da manhã, você me contou que pedia um pônei todo aniversário. Todo ano. E todo ano não vinha.", "Once, on a stakeout at two in the morning, you told me you asked for a pony every birthday. Every year. And every year it didn't come.", "Una vez, en una vigilancia a las dos de la mañana, me contaste que pedías un poni en cada cumpleaños. Cada año. Y cada año no llegaba.")),
    ], e=[(t("Rir. Rir de verdade.", "Laugh. Really laugh.", "Reír. Reír de verdad."), "riso", 1), (t("\"Animal no estacionamento é proibido, Jane.\"", "\"Animals in the parking lot are against the rules, Jane.\"", "\"Los animales en el aparcamiento están prohibidos, Jane.\""), "regra", 0), (t("\"Você lembrou disso?\"", "\"You remembered that?\"", "\"¿Te acordaste de eso?\""), "sabia", 2)]),
   "riso": dict(l="estacionamento", f=[
     (N, t("Você ri. Não a risada educada de escritório. A outra. A que escapa, que dobra você no meio, que ninguém no CBI ouviu ainda.", "You laugh. Not the polite office laugh. The other one. The one that escapes, that folds you in half, that no one at the CBI has heard yet.", "Te ríes. No con la risa educada de la oficina. Con la otra. La que se escapa, la que te dobla por la mitad, la que nadie en el CBI ha oído todavía.")),
     (J, t("Pronto. Era isso. Era só isso que eu queria ver.", "There. That's it. That's all I wanted to see.", "Ya está. Eso. Solo quería ver eso.")),
     (N, t("Ele não está olhando pro pônei. Está olhando pra você. Como se tivesse ganhado alguma coisa.", "He's not looking at the pony. He's looking at you. Like he's the one who got a present.", "No está mirando al poni. Te está mirando a ti. Como si el regalo fuera para él.")),
    ], ir="fim"),
   "regra": dict(l="estacionamento", f=[
     (L, t("Isso fere umas quatro normas, Jane.", "That breaks about four regulations, Jane.", "Eso infringe unas cuatro normas, Jane.")),
     (J, t("Cinco. Contei no caminho. Uma delas eu nem sabia que existia.", "Five. I counted on the way. One of them I didn't even know existed.", "Cinco. Las conté por el camino. Una ni sabía que existía.")),
     (N, t("O pônei encosta o focinho no seu ombro. Você tenta manter a cara de chefe. Não dura nem três segundos.", "The pony nudges your shoulder with its nose. You try to keep your boss face on. It doesn't last three seconds.", "El poni te empuja el hombro con el hocico. Intentas mantener la cara de jefa. No dura ni tres segundos.")),
     (LP, t("Ele lembrou. De uma coisa que eu disse uma vez, quase dormindo, anos atrás.", "He remembered. Something I said once, half asleep, years ago.", "Se acordó. De algo que dije una vez, medio dormida, hace años.")),
    ], ir="fim"),
   "sabia": dict(l="estacionamento", f=[
     (L, t("Eu falei isso UMA vez. Num carro. Às duas da manhã. Eu estava praticamente dormindo.", "I said that ONCE. In a car. At two in the morning. I was basically asleep.", "Lo dije UNA vez. En un coche. A las dos de la mañana. Estaba prácticamente dormida.")),
     (J, t("Eu sei. Você ronca um pouco, aliás.", "I know. You snore a bit, by the way.", "Lo sé. Roncas un poco, por cierto.")),
     (L, t("Jane.", "Jane.", "Jane.")),
     (J, t("Eu presto atenção, Lisbon. Em tudo. Mas em você eu presto mais.", "I pay attention, Lisbon. To everything. But to you, more.", "Presto atención, Lisbon. A todo. Pero a ti, más.")),
     (N, t("Ele diz isso olhando pro pônei, do jeito que se comenta a previsão do tempo. Você vai passar a noite inteira repetindo a frase na cabeça.", "He says it looking at the pony, the way you'd mention the weather. You'll spend the whole night replaying it in your head.", "Lo dice mirando al poni, como quien comenta el tiempo. Vas a pasarte toda la noche repitiendo la frase en la cabeza.")),
    ], ir="fim"),
   "fim": dict(l="estacionamento", se=(2, "fimBom", "fimLeve")),
   "fimBom": dict(l="estacionamento", fim=("bom", t("GUARDADO", "KEPT", "GUARDADO"), t("A foto no monitor", "The photo on the monitor", "La foto en el monitor"), t("O pônei voltou pro dono no dia seguinte, com um bilhete de desculpas pro zelador. A foto dele, não. Ficou presa no canto do seu monitor, do lado do crucifixo. Jane viu. Não falou nada. Só sorriu pro chá dele, o resto da semana.", "The pony went back to its owner the next day, with an apology note for the janitor. Its photo didn't. It stayed taped to the corner of your monitor, next to the crucifix. Jane saw it. He didn't say a word. He just smiled into his tea the rest of the week.", "El poni volvió con su dueño al día siguiente, con una nota de disculpa para el conserje. Su foto, no. Se quedó pegada en la esquina de tu monitor, junto al crucifijo. Jane la vio. No dijo nada. Solo le sonrió a su té el resto de la semana."))),
   "fimLeve": dict(l="escritorio", fim=("medio", t("ARQUIVADO", "FILED", "ARCHIVADO"), t("Normas e pôneis", "Regulations and ponies", "Normas y ponis"), t("O pônei foi devolvido e você escreveu um relatório de duas páginas sobre animais em área do governo. Jane leu tudo em voz alta, imitando a sua voz. Você jogou um grampeador nele. Depois, sozinha, leu de novo e riu.", "The pony was returned and you wrote a two-page report on animals on state property. Jane read the whole thing out loud, imitating your voice. You threw a stapler at him. Later, alone, you read it again and laughed.", "El poni fue devuelto y escribiste un informe de dos páginas sobre animales en dependencias oficiales. Jane lo leyó entero en voz alta, imitando tu voz. Le tiraste una grapadora. Después, a solas, lo releíste y te reíste."))),
  }),
 dict(id="jlcasados", n=2, libera="2026-12-16", ponto="Lisbon",
  titulo=t("Casados por um fim de semana", "Married for a weekend", "Casados por un fin de semana"),
  resumo=t("Um retiro só pra casais. Um morto no lago. E uma aliança falsa que pesa mais do que devia.", "A couples-only retreat. A dead man in the lake. And a fake ring that weighs more than it should.", "Un retiro solo para parejas. Un muerto en el lago. Y una alianza falsa que pesa más de lo que debería."),
  teaser=t("Um retiro para casais, uma aliança falsa e uma terapeuta que pergunta demais.", "A couples' retreat, a fake ring and a therapist who asks too much.", "Un retiro para parejas, una alianza falsa y una terapeuta que pregunta demasiado."),
  nos={
   "inicio": dict(l="escritorio", f=[
     (N, t("Lago Tahoe. Um homem apareceu boiando no Retiro Harmonia, um lugar caríssimo onde casais em crise vão tentar se salvar.", "Lake Tahoe. A man turned up floating at the Harmony Retreat, a very expensive place where couples in crisis go to try to save themselves.", "Lago Tahoe. Un hombre apareció flotando en el Retiro Armonía, un sitio carísimo adonde van las parejas en crisis a intentar salvarse.")),
     (L, t("O retiro só aceita casal. Rigsby e Van Pelt estão... ocupados.", "The retreat only takes couples. Rigsby and Van Pelt are... busy.", "El retiro solo acepta parejas. Rigsby y Van Pelt están... ocupados.")),
     ("Cho", t("Eu não caso com ele, chefe.", "I'm not marrying him, boss.", "Yo no me caso con él, jefa.")),
     (J, t("Ninguém te pediu, Cho. Bom, Lisbon. Parece que sobrou a gente.", "Nobody asked you, Cho. Well, Lisbon. Looks like it's us.", "Nadie te lo ha pedido, Cho. Bueno, Lisbon. Parece que quedamos nosotros.")),
     (LP, t("Ele está feliz demais com isso. Por que ele está feliz demais com isso?", "He's way too happy about this. Why is he way too happy about this?", "Está demasiado contento con esto. ¿Por qué está demasiado contento con esto?")),
    ], e=[(t("Topar, mas com regras", "Agree, but with rules", "Aceptar, pero con reglas"), "regras", 1), (t("\"É trabalho. Só trabalho.\"", "\"It's work. Just work.\"", "\"Es trabajo. Solo trabajo.\""), "logo", 0)]),
   "regras": dict(l="escritorio", f=[
     (L, t("Regra um: nada de apelidinho. Regra dois: só encosta em mim se tiver alguém olhando. Regra três: nada de hipnose. Em ninguém.", "Rule one: no pet names. Rule two: you only touch me if someone's watching. Rule three: no hypnosis. On anyone.", "Regla uno: nada de apodos cariñosos. Regla dos: solo me tocas si alguien está mirando. Regla tres: nada de hipnosis. A nadie.")),
     (J, t("Combinado, querida.", "Deal, darling.", "Trato hecho, querida.")),
     (L, t("JANE.", "JANE.", "JANE.")),
     (J, t("Estava testando a regra um. Ela funciona.", "Just testing rule one. It works.", "Estaba probando la regla uno. Funciona.")),
    ], ir="chegada"),
   "logo": dict(l="escritorio", f=[
     (L, t("Está. É trabalho. Só trabalho.", "Fine. It's work. Just work.", "Vale. Es trabajo. Solo trabajo.")),
     (J, t("Claro. Trabalho. Vou buscar as alianças.", "Of course. Work. I'll go get the rings.", "Claro. Trabajo. Voy a por las alianzas.")),
     (L, t("Como assim você TEM alianças?", "What do you mean you HAVE rings?", "¿Cómo que TIENES alianzas?")),
     (J, t("Eu tenho muitas coisas, Lisbon. Você só nunca pergunta.", "I have lots of things, Lisbon. You just never ask.", "Tengo muchas cosas, Lisbon. Tú nunca preguntas.")),
    ], ir="chegada"),
   "chegada": dict(l="retiro", f=[
     ("Recepcionista", t("Bem-vindos ao Harmonia. Nome do casal, pra ficha?", "Welcome to Harmony. The couple's name, for the form?", "Bienvenidos a Armonía. ¿Nombre de la pareja, para la ficha?")),
     (J, t("Senhor e senhora Jane.", "Mr. and Mrs. Jane.", "El señor y la señora Jane.")),
     (LP, t("Ele nem hesitou. Nem meio segundo. Como se já tivesse ensaiado.", "He didn't even hesitate. Not half a second. As if he'd rehearsed it.", "Ni lo dudó. Ni medio segundo. Como si lo hubiera ensayado.")),
     (N, t("Na ficha, com a letra caprichada dele: \"P. & T. Jane\". Você fica olhando o \"T\" mais tempo do que devia.", "On the form, in his neat handwriting: \"P. & T. Jane.\" You stare at the \"T\" longer than you should.", "En la ficha, con su letra cuidada: \"P. & T. Jane\". Te quedas mirando la \"T\" más tiempo del debido.")),
     (N, t("Chalé de madeira, lareira acesa, cheiro de pinho. A aliança no seu dedo é emprestada e mesmo assim parece quente. A terapeuta, doutora Hollis, sorri demais.", "A log cabin, a fire going, the smell of pine. The ring on your finger is borrowed and it still feels warm. The therapist, Dr. Hollis, smiles too much.", "Cabaña de madera, chimenea encendida, olor a pino. La alianza en tu dedo es prestada y aun así parece caliente. La terapeuta, la doctora Hollis, sonríe demasiado.")),
     ("Hollis", t("Pra começar: como vocês se conheceram?", "To start: how did you two meet?", "Para empezar: ¿cómo os conocisteis?")),
    ], e=[(t("Deixar o Jane inventar", "Let Jane make it up", "Dejar que Jane se lo invente"), "inventa", 0), (t("Contar a verdade, disfarçada", "Tell the truth, in disguise", "Contar la verdad, disfrazada"), "verdade", 2)]),
   "inventa": dict(l="retiro", f=[
     (J, t("Paris. Primavera. Ela me prendeu por roubar um croissant. Foi amor à primeira algema.", "Paris. Springtime. She arrested me for stealing a croissant. It was love at first handcuff.", "París. Primavera. Me detuvo por robar un cruasán. Fue amor a primera esposa.")),
     (N, t("Os outros casais riem. A doutora anota alguma coisa. Você chuta o tornozelo dele por baixo da mesa. Ele nem pisca.", "The other couples laugh. The doctor writes something down. You kick his ankle under the table. He doesn't even blink.", "Las otras parejas se ríen. La doctora anota algo. Le das una patada en el tobillo por debajo de la mesa. Ni parpadea.")),
     (JB, t("Viu? Química.", "See? Chemistry.", "¿Ves? Química.")),
    ], ir="exercicio"),
   "verdade": dict(l="retiro", f=[
     (L, t("Ele apareceu no meu trabalho. Irritante, convencido, sem limite nenhum. Bagunçou tudo. E nunca mais foi embora.", "He showed up at my job. Annoying, smug, zero boundaries. Turned everything upside down. And never left.", "Apareció en mi trabajo. Irritante, creído, sin ningún límite. Lo puso todo patas arriba. Y nunca más se fue.")),
     ("Hollis", t("E você queria que ele fosse?", "And did you want him to?", "¿Y querías que se fuera?")),
     (L, t("No começo? Todo santo dia. Agora...", "At first? Every single day. Now...", "¿Al principio? Cada santo día. Ahora...")),
     (N, t("Você não termina. A sala inteira espera. Do seu lado, pela primeira vez no dia, o Jane parou de sorrir. Ele está esperando também.", "You don't finish. The whole room waits. Next to you, for the first time all day, Jane has stopped smiling. He's waiting too.", "No terminas. Toda la sala espera. A tu lado, por primera vez en todo el día, Jane ha dejado de sonreír. Él también espera.")),
    ], ir="exercicio"),
   "exercicio": dict(l="retiro", f=[
     ("Hollis", t("Exercício de confiança. Ela cai pra trás, de olhos fechados. Ele segura.", "Trust exercise. She falls backward, eyes closed. He catches her.", "Ejercicio de confianza. Ella cae hacia atrás, con los ojos cerrados. Él la sujeta.")),
     (JB, t("Eu te seguro, Lisbon. Sempre.", "I've got you, Lisbon. Always.", "Te sujeto, Lisbon. Siempre.")),
    ], e=[(t("Cair sem olhar", "Fall without looking", "Caer sin mirar"), "cai", 1), (t("\"Eu não caio.\"", "\"I don't fall.\"", "\"Yo no caigo.\""), "recusa", 0)]),
   "cai": dict(l="retiro", f=[
     (N, t("Você fecha os olhos e cai. As mãos dele estão lá antes de você chegar no meio do caminho. E ficam. Um segundo a mais do que o exercício pedia. Dois.", "You close your eyes and fall. His hands are there before you're halfway down. And they stay. One second longer than the exercise called for. Two.", "Cierras los ojos y caes. Sus manos están ahí antes de que llegues a la mitad. Y se quedan. Un segundo más de lo que pedía el ejercicio. Dos.")),
     ("Jane (no seu ouvido)", t("A doutora não piscou quando falou do lago. Quem não pisca ensaiou.", "The doctor didn't blink when she talked about the lake. People who don't blink have rehearsed.", "La doctora no parpadeó al hablar del lago. Quien no parpadea ha ensayado.")),
     (LP, t("Ele usou o exercício pra me passar uma pista. Claro que usou. Então por que o meu coração está desse jeito?", "He used the exercise to slip me a clue. Of course he did. So why is my heart doing this?", "Usó el ejercicio para pasarme una pista. Claro que sí. Entonces, ¿por qué el corazón me va así?")),
    ], ir="pier"),
   "recusa": dict(l="retiro", f=[
     (L, t("Eu não caio.", "I don't fall.", "Yo no caigo.")),
     (J, t("Então caio eu.", "Then I will.", "Entonces caigo yo.")),
     (N, t("Ele se joga pra trás sem aviso. Você segura por reflexo, os dois quase no chão, você rindo de raiva. A sala aplaude de pé.", "He throws himself backward without warning. You catch him on reflex, both of you nearly on the floor, you laughing out of sheer anger. The room gives a standing ovation.", "Se tira hacia atrás sin avisar. Lo sujetas por reflejo, los dos casi en el suelo, tú riéndote de pura rabia. La sala aplaude de pie.")),
     ("Jane (rindo)", t("Olha só. Você me pegou. E daqui de baixo dá pra ver que a aliança da doutora deixou marca, mas ela não usa mais.", "Look at that. You caught me. And from down here I can see the doctor's ring left a mark, but she doesn't wear it anymore.", "Mira tú. Me has pillado. Y desde aquí abajo se ve que la alianza de la doctora dejó marca, pero ya no la lleva.")),
    ], ir="pier"),
   "pier": dict(l="noite", f=[
     (N, t("Meia-noite. Todo mundo dormindo. Vocês dois descem até o píer de lanterna na mão, onde o corpo de Richard Allen foi achado boiando.", "Midnight. Everyone asleep. The two of you go down to the dock with a flashlight, where Richard Allen's body was found floating.", "Medianoche. Todos duermen. Bajáis los dos al muelle con una linterna, donde encontraron flotando el cuerpo de Richard Allen.")),
     (L, t("O legista disse que ele bateu a cabeça antes de cair na água. A polícia de Tahoe acha que foi a esposa. Eles brigaram no jantar, todo mundo viu.", "The coroner said he hit his head before he went into the water. Tahoe police think it was the wife. They fought at dinner, everyone saw.", "El forense dijo que se golpeó la cabeza antes de caer al agua. La policía de Tahoe cree que fue la esposa. Discutieron en la cena, todos lo vieron.")),
     (J, t("Todo mundo viu. É exatamente por isso que não foi ela. Quem vai matar alguém não briga com ele na frente de vinte testemunhas três horas antes.", "Everyone saw. That's exactly why it wasn't her. Nobody about to kill someone fights with him in front of twenty witnesses three hours earlier.", "Todos lo vieron. Precisamente por eso no fue ella. Nadie que vaya a matar a alguien discute con él delante de veinte testigos tres horas antes.")),
     (N, t("A sua lanterna para numa coisa: a canoa do píer está amarrada com um nó de marinheiro perfeito. As outras três estão amarradas de qualquer jeito.", "Your flashlight stops on something: the dock's canoe is tied with a perfect sailor's knot. The other three are tied any old way.", "Tu linterna se detiene en algo: la canoa del muelle está atada con un nudo marinero perfecto. Las otras tres, de cualquier manera.")),
     (N, t("Na proa, uma mancha escura. E, presa na lasca da madeira, uma linha de lã cor de vinho.", "On the bow, a dark stain. And, caught on a splinter of wood, a thread of wine-colored wool.", "En la proa, una mancha oscura. Y, enganchado en una astilla de la madera, un hilo de lana color vino.")),
     (LP, t("Vinho. A doutora Hollis estava com um cardigã vinho no jantar. E hoje de manhã estava de blazer azul, num lugar onde faz cinco graus.", "Wine. Dr. Hollis was wearing a wine cardigan at dinner. And this morning she was in a blue blazer, in a place where it's forty degrees out.", "Vino. La doctora Hollis llevaba una chaqueta de punto color vino en la cena. Y esta mañana iba con blazer azul, en un sitio donde hace cinco grados.")),
    ], e=[(t("Olhar a sala da doutora", "Check the doctor's office", "Mirar el despacho de la doctora"), "agenda", 0), (t("Perguntar o que o Jane já sabe", "Ask what Jane already knows", "Preguntar qué sabe ya Jane"), "sabe", 1)]),
   "agenda": dict(l="retiro", f=[
     (N, t("A sala da doutora está trancada. O Jane abre com um grampo em quatro segundos. Você finge que não viu. Você sempre finge que não viu.", "The doctor's office is locked. Jane opens it with a hairpin in four seconds. You pretend you didn't see. You always pretend you didn't see.", "El despacho de la doctora está cerrado con llave. Jane lo abre con una horquilla en cuatro segundos. Finges que no lo has visto. Siempre finges que no lo has visto.")),
     (N, t("Na agenda, a última linha de ontem, com a letra dela: \"22h, R. Allen, píer.\" Ela disse pra polícia que foi dormir às nove.", "In her planner, yesterday's last line, in her handwriting: \"10 p.m., R. Allen, dock.\" She told the police she went to bed at nine.", "En la agenda, la última línea de ayer, con su letra: \"22 h, R. Allen, muelle.\" Le dijo a la policía que se acostó a las nueve.")),
     (N, t("Na gaveta de baixo, os recibos do retiro. Doze sessões cobradas do casal Allen. Na lista de presença, só três.", "In the bottom drawer, the retreat's receipts. Twelve sessions billed to the Allens. On the attendance sheet, only three.", "En el cajón de abajo, los recibos del retiro. Doce sesiones cobradas a los Allen. En la lista de asistencia, solo tres.")),
     (L, t("Ele descobriu que ela cobrava por sessão que não existia. E marcou com ela no píer pra resolver.", "He found out she was billing for sessions that didn't exist. And he set up a meeting at the dock to settle it.", "Descubrió que cobraba sesiones que no existían. Y quedó con ella en el muelle para arreglarlo.")),
    ], ir="confronto"),
   "sabe": dict(l="noite", f=[
     (L, t("Você já sabe quem foi. Você sabe desde o almoço.", "You already know who did it. You've known since lunch.", "Ya sabes quién fue. Lo sabes desde la comida.")),
     (J, t("Desde o café da manhã, na verdade. Mas eu queria ver você chegar lá. Você fica linda quando acha a peça que falta.", "Since breakfast, actually. But I wanted to watch you get there. You look beautiful when you find the missing piece.", "Desde el desayuno, en realidad. Pero quería verte llegar. Estás preciosa cuando encuentras la pieza que falta.")),
     (L, t("Jane. Foco.", "Jane. Focus.", "Jane. Concéntrate.")),
     (J, t("A marca da aliança no dedo dela. O marido foi embora e levou metade de tudo. Esse retiro é a única coisa que sobrou pra ela. E alguém ameaçou tirar.", "The ring mark on her finger. Her husband left and took half of everything. This retreat is the only thing she has left. And someone threatened to take it.", "La marca de la alianza en su dedo. El marido se fue y se llevó la mitad de todo. Este retiro es lo único que le queda. Y alguien amenazó con quitárselo.")),
     (N, t("Na agenda dela, que ele \"pegou emprestada\" no jantar: \"22h, R. Allen, píer.\" Ela disse pra polícia que foi dormir às nove.", "In her planner, which he \"borrowed\" at dinner: \"10 p.m., R. Allen, dock.\" She told the police she went to bed at nine.", "En su agenda, que él \"tomó prestada\" en la cena: \"22 h, R. Allen, muelle.\" Le dijo a la policía que se acostó a las nueve.")),
     (N, t("Dobrado dentro da agenda, um recibo do retiro. Doze sessões cobradas do casal Allen. Na lista de presença, só três.", "Folded inside the planner, a receipt from the retreat. Twelve sessions billed to the Allens. On the attendance sheet, only three.", "Doblado dentro de la agenda, un recibo del retiro. Doce sesiones cobradas a los Allen. En la lista de asistencia, solo tres.")),
    ], ir="confronto"),
   "confronto": dict(l="retiro", f=[
     (N, t("Manhã. Sessão em grupo. A doutora Hollis sorri pra roda de casais como se nada tivesse acontecido. Até ver o fio de lã vinho num saquinho de provas, em cima da mesa.", "Morning. Group session. Dr. Hollis smiles at the circle of couples as if nothing happened. Until she sees the wine-colored thread in an evidence bag on the table.", "Mañana. Sesión de grupo. La doctora Hollis sonríe al círculo de parejas como si nada hubiera pasado. Hasta que ve el hilo de lana color vino en una bolsita de pruebas sobre la mesa.")),
     ("Hollis", t("Vocês acham que eu não percebi? Vocês dois não são casados.", "You think I didn't notice? You two aren't married.", "¿Creen que no me di cuenta? Ustedes dos no están casados.")),
     ("Hollis", t("Mas também não estão fingindo. É isso que me incomoda.", "But you're not pretending either. That's what bothers me.", "Pero tampoco están fingiendo. Eso es lo que me molesta.")),
     (N, t("Silêncio na sala. Ninguém responde. Nem ele. Principalmente ele. Ela tentou virar o jogo. Quase conseguiu.", "Silence in the room. Nobody answers. Not even him. Especially not him. She tried to turn the tables. She almost pulled it off.", "Silencio en la sala. Nadie responde. Ni él. Sobre todo él. Intentó darle la vuelta. Casi lo consigue.")),
    ], e=[(t("Mostrar as provas, uma por uma", "Lay out the evidence, one by one", "Mostrar las pruebas, una por una"), "provas", 0), (t("Deixar o Jane fazer do jeito dele", "Let Jane do it his way", "Dejar que Jane lo haga a su manera"), "truque", 0)]),
   "provas": dict(l="retiro", f=[
     (L, t("Doutora, a senhora foi dormir às nove. Mas a sua agenda diz píer, dez da noite. Os seus recibos dizem doze sessões. A lista diz três. E a sua canoa tem um nó de marinheiro e um fio do seu cardigã.", "Doctor, you went to bed at nine. But your planner says dock, ten p.m. Your receipts say twelve sessions. The sheet says three. And your canoe has a sailor's knot and a thread from your cardigan.", "Doctora, usted se acostó a las nueve. Pero su agenda dice muelle, diez de la noche. Sus recibos dicen doce sesiones. La lista dice tres. Y su canoa tiene un nudo marinero y un hilo de su chaqueta.")),
     (L, t("Onde está o cardigã, doutora?", "Where's the cardigan, Doctor?", "¿Dónde está la chaqueta, doctora?")),
     (N, t("Ela olha pro lago. Não precisa responder. O cardigã está lá no fundo, com uma pedra dentro.", "She looks at the lake. She doesn't need to answer. The cardigan is down at the bottom, with a rock inside it.", "Mira al lago. No hace falta que responda. La chaqueta está allí al fondo, con una piedra dentro.")),
    ], ir="confissao"),
   "truque": dict(l="retiro", f=[
     (J, t("Doutora, a gente devia fazer o exercício da cadeira vazia. A senhora conversa com quem não está mais aqui. Que tal o Richard?", "Doctor, we should do the empty chair exercise. You talk to someone who isn't here anymore. How about Richard?", "Doctora, deberíamos hacer el ejercicio de la silla vacía. Usted habla con alguien que ya no está. ¿Qué tal Richard?")),
     (N, t("Ele puxa uma cadeira pro meio da roda. Coloca em cima dela, devagar, o fio de lã vinho. A doutora não consegue tirar os olhos da cadeira.", "He pulls a chair into the middle of the circle. Slowly, he lays the wine-colored thread on it. The doctor can't take her eyes off the chair.", "Pone una silla en medio del círculo. Encima, despacio, deja el hilo de lana color vino. La doctora no puede apartar los ojos de la silla.")),
     (J, t("Fala com ele. Ele está esperando desde as dez da noite. No píer.", "Talk to him. He's been waiting since ten p.m. At the dock.", "Háblele. Lleva esperando desde las diez de la noche. En el muelle.")),
    ], ir="confissao"),
   "confissao": dict(l="retiro", f=[
     ("Hollis", t("Eu montei esse lugar depois que o meu marido foi embora. Eu ensino gente a salvar casamento e não consegui salvar o meu. Isso aqui era tudo que eu tinha.", "I built this place after my husband left. I teach people how to save a marriage, and I couldn't save my own. This was all I had.", "Monté este lugar después de que mi marido se fuera. Enseño a la gente a salvar su matrimonio y no supe salvar el mío. Esto era todo lo que tenía.")),
     ("Hollis", t("O retiro estava falindo. Eu cobrei umas sessões a mais. Só pra fechar o mês. O Richard viu. Marcou comigo no píer e riu na minha cara. Disse: \"Você vende casamento e nem o seu deu certo.\"", "The retreat was going under. I billed a few extra sessions. Just to make the month. Richard saw. He met me at the dock and laughed in my face. He said: \"You sell marriage and you couldn't even make yours work.\"", "El retiro se hundía. Cobré unas sesiones de más. Solo para cuadrar el mes. Richard lo vio. Quedó conmigo en el muelle y se rió en mi cara. Dijo: \"Vendes matrimonios y ni el tuyo funcionó.\"")),
     ("Hollis", t("Eu empurrei. Só uma vez. Ele bateu a cabeça na canoa. Eu fiquei olhando a água... e não pulei. Eu podia ter pulado.", "I pushed him. Just once. He hit his head on the canoe. I stood there watching the water... and I didn't jump in. I could have jumped in.", "Lo empujé. Solo una vez. Se golpeó la cabeza con la canoa. Me quedé mirando el agua... y no salté. Podría haber saltado.")),
     (N, t("Você algema a doutora Hollis na frente da roda de casais. Ninguém fala nada. Uma das esposas segura a mão do marido. Com força.", "You cuff Dr. Hollis in front of the circle of couples. Nobody says a word. One of the wives grabs her husband's hand. Tight.", "Esposas a la doctora Hollis delante del círculo de parejas. Nadie dice nada. Una de las esposas le coge la mano a su marido. Fuerte.")),
     (LP, t("Ela também tinha uma aliança. E o que sobrou dela foi uma marca no dedo e um lago.", "She had a ring too. And all that was left of it was a mark on her finger and a lake.", "Ella también tenía una alianza. Y lo que quedó fue una marca en el dedo y un lago.")),
    ], ir="quarto"),
   "quarto": dict(l="retiro", f=[
     (N, t("Caso fechado. Mas a estrada só reabre amanhã. Ainda falta uma noite no chalé. Um quarto. Uma cama. E um sofá curto demais pra um homem daquele tamanho.", "Case closed. But the road only reopens tomorrow. There's still one night left in the cabin. One room. One bed. And a couch far too short for a man that tall.", "Caso cerrado. Pero la carretera no reabre hasta mañana. Aún queda una noche en la cabaña. Una habitación. Una cama. Y un sofá demasiado corto para un hombre de ese tamaño.")),
     (J, t("O sofá é meu. Eu tenho experiência profissional com sofá.", "The couch is mine. I have professional experience with couches.", "El sofá es mío. Tengo experiencia profesional con sofás.")),
     (N, t("Você entra no quarto. A cama é enorme, de madeira escura, com uma colcha de retalhos e travesseiros demais. Do tipo que foi feita pra dois. Do tipo que lembra o tempo todo que foi feita pra dois.", "You go into the bedroom. The bed is huge, dark wood, with a patchwork quilt and too many pillows. The kind made for two. The kind that reminds you every second that it was made for two.", "Entras en la habitación. La cama es enorme, de madera oscura, con una colcha de retales y demasiadas almohadas. De las hechas para dos. De las que te recuerdan todo el tiempo que están hechas para dos.")),
     (N, t("Pela porta entreaberta, você vê ele tentando caber no sofá. Os pés pra fora. Um braço pendurado. Ele dobra o paletó como travesseiro, com o cuidado de quem faz isso há anos.", "Through the half-open door, you watch him trying to fit on the couch. Feet hanging off. One arm dangling. He folds his jacket into a pillow, with the care of someone who's been doing it for years.", "Por la puerta entreabierta, lo ves intentando caber en el sofá. Los pies fuera. Un brazo colgando. Dobla la chaqueta como almohada, con el cuidado de quien lleva años haciéndolo.")),
     (LP, t("Ele dorme num sofá todas as noites. Até aqui. Até com uma cama a cinco metros.", "He sleeps on a couch every night. Even here. Even with a bed five yards away.", "Duerme en un sofá todas las noches. Incluso aquí. Incluso con una cama a cinco metros.")),
    ], e=[(t("Oferecer metade da cama", "Offer him half the bed", "Ofrecerle la mitad de la cama"), "oferece", 1), (t("Jogar um travesseiro nele e apagar a luz", "Throw a pillow at him and turn off the light", "Tirarle una almohada y apagar la luz"), "travesseiro", 0)]),
   "oferece": dict(l="retiro", f=[
     (L, t("Jane. A cama é grande. Você pode... A gente é adulto.", "Jane. The bed is big. You could... We're adults.", "Jane. La cama es grande. Puedes... Somos adultos.")),
     (N, t("Silêncio do outro lado da porta. Tão longo que você acha que ele dormiu.", "Silence on the other side of the door. So long you think he's fallen asleep.", "Silencio al otro lado de la puerta. Tan largo que crees que se ha dormido.")),
     (J, t("Se eu deitar aí, Lisbon, eu não durmo. E você também não.", "If I lie down there, Lisbon, I won't sleep. And neither will you.", "Si me acuesto ahí, Lisbon, no duermo. Y tú tampoco.")),
     (N, t("Ele não diz isso como piada. É a primeira vez que ele não diz uma coisa dessas como piada.", "He doesn't say it as a joke. It's the first time he's said something like that and not meant it as a joke.", "No lo dice en broma. Es la primera vez que dice algo así y no es una broma.")),
     (L, t("...Boa noite, Jane.", "...Good night, Jane.", "...Buenas noches, Jane.")),
     (J, t("Boa noite, Teresa.", "Good night, Teresa.", "Buenas noches, Teresa.")),
     (N, t("Você deita ocupando só a metade da cama. A outra metade parece maior do que o quarto inteiro.", "You lie down taking up only half the bed. The other half feels bigger than the whole room.", "Te acuestas ocupando solo la mitad de la cama. La otra mitad parece más grande que la habitación entera.")),
    ], ir="deitada"),
   "travesseiro": dict(l="retiro", f=[
     (N, t("Você pega o travesseiro mais fofo da pilha e joga pela porta. Acerta ele em cheio, bem na cara.", "You grab the fluffiest pillow in the pile and throw it through the door. It hits him square in the face.", "Coges la almohada más mullida del montón y la lanzas por la puerta. Le da de lleno, en plena cara.")),
     (J, t("Isso foi uma agressão ou um carinho?", "Was that assault or affection?", "¿Eso ha sido una agresión o un cariño?")),
     (L, t("Uma doação. Dorme.", "A donation. Go to sleep.", "Una donación. Duérmete.")),
     (N, t("Você apaga a luz. No escuro, ouve ele abraçar o travesseiro e suspirar, satisfeito, feito um gato. Você sorri pro teto, onde ninguém pode ver.", "You turn off the light. In the dark, you hear him hug the pillow and sigh, content, like a cat. You smile at the ceiling, where nobody can see.", "Apagas la luz. A oscuras, lo oyes abrazar la almohada y suspirar, satisfecho, como un gato. Le sonríes al techo, donde nadie puede verte.")),
    ], ir="deitada"),
   "deitada": dict(l="noite", f=[
     (N, t("Você tira a aliança emprestada e fica olhando pra ela à luz da lua. Ainda está quente. Demora pra colocar na mesinha. Quando coloca, sente falta do peso.", "You take off the borrowed ring and look at it in the moonlight. It's still warm. It takes you a while to put it on the nightstand. When you do, you miss the weight.", "Te quitas la alianza prestada y la miras a la luz de la luna. Todavía está caliente. Tardas en dejarla en la mesilla. Cuando lo haces, echas de menos su peso.")),
     (N, t("A colcha tem cheiro de lavanda e de madeira. Do outro lado da parede, ele vira no sofá. Você conta. Uma vez. Três. Sete. Ele também não está dormindo.", "The quilt smells of lavender and wood. On the other side of the wall, he turns over on the couch. You count. Once. Three times. Seven. He isn't sleeping either.", "La colcha huele a lavanda y a madera. Al otro lado de la pared, él se da la vuelta en el sofá. Cuentas. Una vez. Tres. Siete. Él tampoco está durmiendo.")),
     (LP, t("Cinco metros. Uma porta entreaberta. E a gente fingindo que é a distância mais segura do mundo.", "Five yards. A half-open door. And the two of us pretending it's the safest distance in the world.", "Cinco metros. Una puerta entreabierta. Y nosotros fingiendo que es la distancia más segura del mundo.")),
    ], ir="madrugada"),
   "madrugada": dict(l="retiro", f=[
     (N, t("Três da manhã. Você acorda com a voz dele vindo da sala. Uma palavra só, baixinho, quase um gemido. Um nome.", "Three in the morning. You wake up to his voice coming from the living room. Just one word, very quiet, almost a moan. A name.", "Las tres de la mañana. Te despierta su voz desde el salón. Una sola palabra, muy bajito, casi un gemido. Un nombre.")),
     (L, t("Jane? O que você disse?", "Jane? What did you say?", "¿Jane? ¿Qué has dicho?")),
     (N, t("Silêncio. Você vai até a sala. À luz do que sobrou da lareira, o Jane está sentado no sofá, acordado, como se nunca tivesse dormido. De pijama.", "Silence. You go into the living room. By the last of the firelight, Jane is sitting on the couch, awake, as if he'd never slept. In pajamas.", "Silencio. Vas al salón. A la luz de lo que queda de la chimenea, Jane está sentado en el sofá, despierto, como si nunca hubiera dormido. En pijama.")),
     (LP, t("Pijama. Azul, listrado, abotoado até o pescoço. Em todos esses anos eu nunca vi o Jane de pijama. Eu achava que ele dormia de terno. De colete, inclusive.", "Pajamas. Blue, striped, buttoned all the way up. In all these years I've never seen Jane in pajamas. I thought he slept in his suit. Vest included.", "Pijama. Azul, de rayas, abotonado hasta el cuello. En todos estos años nunca he visto a Jane en pijama. Creía que dormía de traje. Con chaleco, incluso.")),
     (N, t("Na mesinha do lado do sofá, em cima de um guardanapo dobrado, tem uma aliança. Não a falsa. A dele. A de verdade.", "On the side table by the couch, on a folded napkin, there's a ring. Not the fake one. His. The real one.", "En la mesita junto al sofá, sobre una servilleta doblada, hay una alianza. No la falsa. La suya. La de verdad.")),
     (LP, t("Ele tirou. Pra usar a falsa, comigo, ele tirou a dele. Em todos esses anos eu nunca vi a mão dele sem aquela aliança.", "He took it off. To wear the fake one, with me, he took his off. In all these years I've never seen his hand without that ring.", "Se la quitó. Para llevar la falsa, conmigo, se quitó la suya. En todos estos años nunca he visto su mano sin esa alianza.")),
     (J, t("Lisbon? Por que você está acordada?", "Lisbon? Why are you awake?", "¿Lisbon? ¿Por qué estás despierta?")),
     (N, t("Você fica parada no meio da sala. Um segundo. Dois. Tempo demais. Ele percebe. Claro que ele percebe.", "You stand frozen in the middle of the room. One second. Two. Too long. He notices. Of course he notices.", "Te quedas quieta en medio del salón. Un segundo. Dos. Demasiado. Él se da cuenta. Claro que se da cuenta.")),
     (L, t("Não é da sua conta.", "None of your business.", "No es asunto tuyo.")),
     (N, t("Você vira as costas, volta pro quarto e fecha a porta. Depois encosta nela, de olhos fechados, o coração batendo no ouvido.", "You turn around, go back to the bedroom and shut the door. Then you lean against it, eyes closed, your heartbeat loud in your ears.", "Te das la vuelta, vuelves al cuarto y cierras la puerta. Después te apoyas en ella, con los ojos cerrados, el corazón latiéndote en los oídos.")),
     (LP, t("Isso é demais. Ele é só o meu consultor. Meu parceiro. Só isso. Eu devo estar na crise dos trinta, completamente maluca, perdendo a cabeça por causa de um pijama listrado às três da manhã.", "This is too much. He's just my consultant. My partner. That's all. I must be having my thirties crisis, completely losing it, falling apart over a pair of striped pajamas at three in the morning.", "Esto es demasiado. Es solo mi consultor. Mi compañero. Nada más. Debo de estar en la crisis de los treinta, completamente loca, perdiendo la cabeza por un pijama de rayas a las tres de la mañana.")),
     (N, t("Do outro lado da porta, bem baixinho, a voz dele: \"Boa noite, Lisbon.\" Ele sabia que você ainda estava ali.", "From the other side of the door, very quietly, his voice: \"Good night, Lisbon.\" He knew you were still standing there.", "Al otro lado de la puerta, muy bajito, su voz: \"Buenas noches, Lisbon.\" Sabía que seguías ahí.")),
    ], se=(4, "manhaBoa", "manhaLeve")),
   "manhaBoa": dict(l="retiro", f=[
     (N, t("De manhã, o sofá está vazio e tem chá na mesa. Do lado, um bilhete: \"Melhor casamento que eu já fingi. Pena que acabou. J.\"", "In the morning the couch is empty and there's tea on the table. Next to it, a note: \"Best marriage I've ever faked. Shame it's over. J.\"", "Por la mañana el sofá está vacío y hay té en la mesa. Al lado, una nota: \"El mejor matrimonio que he fingido. Lástima que se acabó. J.\"")),
     (N, t("A aliança de verdade já voltou pro dedo dele. Você dobra o bilhete em quatro e guarda na carteira.", "The real ring is back on his finger. You fold the note in four and put it in your wallet.", "La alianza de verdad ya ha vuelto a su dedo. Doblas la nota en cuatro y la guardas en la cartera.")),
    ], ir="segunda"),
   "manhaLeve": dict(l="retiro", f=[
     (N, t("De manhã, ele já está no carro, buzinando, com a aliança de verdade de volta no dedo. Ninguém fala da madrugada. Nenhum dos dois.", "In the morning he's already in the car, honking, the real ring back on his finger. Nobody mentions the night. Neither of you.", "Por la mañana ya está en el coche, tocando el claxon, con la alianza de verdad de vuelta en el dedo. Nadie habla de la madrugada. Ninguno de los dos.")),
    ], ir="segunda"),
   "segunda": dict(l="escritorio", f=[
     (N, t("Segunda-feira, CBI. A aliança emprestada não sai do seu dedo. Inchou com o frio da serra. Você passa a manhã com a mão escondida no bolso.", "Monday, CBI. The borrowed ring won't come off your finger. It swelled in the mountain cold. You spend the morning with your hand hidden in your pocket.", "Lunes, CBI. La alianza prestada no sale de tu dedo. Se te hinchó con el frío de la sierra. Pasas la mañana con la mano escondida en el bolsillo.")),
     ("Rigsby", t("Chefe... isso é uma aliança?", "Boss... is that a wedding ring?", "Jefa... ¿eso es una alianza?")),
     (L, t("É uma investigação em andamento, Rigsby.", "It's an ongoing investigation, Rigsby.", "Es una investigación en curso, Rigsby.")),
     (N, t("Na sua mesa, um envelope sem remetente. Dentro, uma foto: a sala do chalé, de noite, tirada de fora, pela janela. Você parada no meio da sala. Ele no sofá, de pijama. O relógio da parede marca três da manhã.", "On your desk, an envelope with no return address. Inside, a photo: the cabin's living room, at night, taken from outside, through the window. You frozen in the middle of the room. Him on the couch, in pajamas. The clock on the wall says three a.m.", "En tu mesa, un sobre sin remitente. Dentro, una foto: el salón de la cabaña, de noche, tomada desde fuera, por la ventana. Tú quieta en medio del salón. Él en el sofá, en pijama. El reloj de la pared marca las tres de la mañana.")),
     (N, t("No verso, escrito à mão: \"Felicidades aos noivos.\" E embaixo, desenhado em vermelho, um sorriso.", "On the back, handwritten: \"Congratulations to the happy couple.\" And below it, drawn in red, a smile.", "En el reverso, escrito a mano: \"Felicidades a los novios.\" Y debajo, dibujada en rojo, una sonrisa.")),
     (LP, t("Alguém estava lá fora. Olhando. Exatamente naquela hora. No único momento que era só nosso.", "Someone was out there. Watching. At exactly that moment. The one moment that was only ours.", "Alguien estaba ahí fuera. Mirando. Justo en ese momento. El único momento que era solo nuestro.")),
    ], se=(4, "fimBom", "fimLeve")),
   "fimBom": dict(l="escritorio", fim=("bom", t("CONTINUA", "TO BE CONTINUED", "CONTINUARÁ"), t("Felicidades aos noivos", "Congratulations to the happy couple", "Felicidades a los novios"), t("Você não mostrou a foto pro Jane. Ainda. Guardou na carteira, do lado do bilhete dele. Dois papéis juntos: um que te faz sorrir, outro que não te deixa dormir. E a pergunta que ninguém respondeu: que nome ele disse às três da manhã?", "You didn't show Jane the photo. Not yet. You put it in your wallet, next to his note. Two pieces of paper together: one that makes you smile, one that won't let you sleep. And the question nobody answered: what name did he say at three in the morning?", "No le enseñaste la foto a Jane. Todavía. La guardaste en la cartera, junto a su nota. Dos papeles juntos: uno que te hace sonreír, otro que no te deja dormir. Y la pregunta que nadie respondió: ¿qué nombre dijo a las tres de la mañana?"))),
   "fimLeve": dict(l="escritorio", fim=("medio", t("CONTINUA", "TO BE CONTINUED", "CONTINUARÁ"), t("Ele ficou branco", "He went pale", "Se puso pálido"), t("Você mostrou a foto pro Jane. Ele ficou branco. Pela primeira vez desde que você conhece ele, o Patrick Jane não teve nenhuma piada pra fazer. Só disse, baixinho: \"Não sai sozinha hoje.\"", "You showed Jane the photo. He went pale. For the first time since you've known him, Patrick Jane had no joke to make. He just said, quietly: \"Don't go out alone tonight.\"", "Le enseñaste la foto a Jane. Se puso pálido. Por primera vez desde que lo conoces, Patrick Jane no tuvo ninguna broma que hacer. Solo dijo, bajito: \"No salgas sola esta noche.\""))),
  }),
 dict(id="jl2", n=3, libera="2026-12-17", ponto="Lisbon",
  titulo=t("Chá às três da manhã", "Tea at three in the morning", "Té a las tres de la mañana"),
  resumo=t("Uma tocaia na chuva. O suspeito não aparece. A conversa vai pra onde não devia.", "A stakeout in the rain. The suspect doesn't show. The conversation goes where it shouldn't.", "Una vigilancia bajo la lluvia. El sospechoso no aparece. La conversación va adonde no debía."),
  teaser=t("Uma tocaia, um carro apertado e a pergunta que você nunca teve coragem de fazer.", "A stakeout, a cramped car and the question you never had the nerve to ask.", "Una vigilancia, un coche estrecho y la pregunta que nunca te atreviste a hacer."),
  nos={
   "inicio": dict(l="chuva", f=[
     (N, t("Tocaia numa rua vazia de Sacramento. Quatro horas sem o suspeito aparecer. A chuva não para e os vidros do carro estão embaçados de dentro pra fora.", "A stakeout on an empty Sacramento street. Four hours and no sign of the suspect. The rain won't stop and the car windows are fogged from the inside.", "Vigilancia en una calle vacía de Sacramento. Cuatro horas sin rastro del sospechoso. La lluvia no para y los cristales del coche están empañados por dentro.")),
     (J, t("Você trouxe café, eu trouxe chá. A gente podia fingir que é um encontro.", "You brought coffee, I brought tea. We could pretend it's a date.", "Tú trajiste café, yo traje té. Podríamos fingir que es una cita.")),
     (L, t("Não podia. E não vai.", "We couldn't. And we won't.", "No podríamos. Y no lo vamos a hacer.")),
     (J, t("A gente já está fingindo que é uma tocaia.", "We're already pretending it's a stakeout.", "Ya estamos fingiendo que es una vigilancia.")),
    ], e=[(t("Rir, mesmo sem querer", "Laugh, even though you don't want to", "Reírte, aunque no quieras"), "piada", 1), (t("\"Fica quieto e olha a porta.\"", "\"Be quiet and watch the door.\"", "\"Cállate y vigila la puerta.\""), "quieto", 0)]),
   "piada": dict(l="chuva", f=[
     (L, t("Você é impossível.", "You're impossible.", "Eres imposible.")),
     (J, t("Você me diz isso faz anos. Estou começando a achar que é um elogio.", "You've been saying that for years. I'm starting to think it's a compliment.", "Llevas años diciéndome eso. Empiezo a pensar que es un cumplido.")),
     (LP, t("Talvez. Ele nunca vai saber disso.", "Maybe. He's never going to know that.", "Quizá. Nunca lo va a saber.")),
     (L, t("Alguém já te disse que você é muito presunçoso?", "Has anyone ever told you you're really full of yourself?", "¿Alguien te ha dicho alguna vez que eres muy engreído?")),
     (J, t("Você. Toda semana. Às vezes duas vezes no mesmo dia.", "You. Every week. Sometimes twice in the same day.", "Tú. Cada semana. A veces dos veces el mismo día.")),
    ], ir="conversa"),
   "quieto": dict(l="chuva", f=[
     (N, t("Ele ri sozinho e olha pela janela. Silêncio. Só a chuva batendo no teto. O cheiro do chá dele misturado com o do seu café. Dez minutos depois, quem quebra o silêncio é você.", "He laughs to himself and looks out the window. Silence. Just the rain drumming on the roof. The smell of his tea mixed with your coffee. Ten minutes later, you're the one who breaks the silence.", "Se ríe solo y mira por la ventana. Silencio. Solo la lluvia golpeando el techo. El olor de su té mezclado con el de tu café. Diez minutos después, eres tú quien rompe el silencio.")),
    ], ir="conversa"),
   "conversa": dict(l="chuva", f=[
     (L, t("Jane. Você tirou a aliança no Tahoe. Por que colocou de volta?", "Jane. You took the ring off at Tahoe. Why did you put it back on?", "Jane. Te quitaste la alianza en Tahoe. ¿Por qué te la volviste a poner?")),
     (N, t("Ele demora. Gira o anel no dedo, devagar, do jeito que faz quando acha que ninguém está vendo. Você sempre vê.", "He takes his time. He turns the ring on his finger, slowly, the way he does when he thinks nobody's looking. You always are.", "Tarda. Gira el anillo en el dedo, despacio, como hace cuando cree que nadie lo ve. Tú siempre lo ves.")),
    ], e=[(t("Esperar. Sem pressa nenhuma.", "Wait. No rush at all.", "Esperar. Sin ninguna prisa."), "espera", 2), (t("\"Desculpa. Esquece.\"", "\"Sorry. Forget it.\"", "\"Perdona. Olvídalo.\""), "desculpa", 1)]),
   "espera": dict(l="chuva", f=[
     (J, t("Porque tirar seria dizer que acabou. Que elas se foram de vez. E eu ainda não sei se tenho permissão pra isso.", "Because taking it off would mean it's over. That they're really gone. And I still don't know if I'm allowed that.", "Porque quitármela sería decir que se acabó. Que se fueron de verdad. Y todavía no sé si tengo permiso para eso.")),
     (J, t("Ainda.", "Yet.", "Todavía.")),
     (LP, t("Ainda. Ele disse ainda.", "Yet. He said yet.", "Todavía. Ha dicho todavía.")),
     (N, t("Ele vira o rosto pra você. Os olhos dele estão molhados e ele não esconde. A distância entre os bancos parece bem menor do que uma hora atrás.", "He turns to face you. His eyes are wet and he doesn't hide it. The space between the seats feels a lot smaller than it did an hour ago.", "Gira la cara hacia ti. Tiene los ojos húmedos y no lo esconde. La distancia entre los asientos parece mucho menor que hace una hora.")),
     (N, t("Você não diz nada. Só encosta a mão no braço dele. Ele cobre a sua mão com a dele.", "You don't say anything. You just rest your hand on his arm. He covers it with his.", "No dices nada. Solo le apoyas la mano en el brazo. Él la cubre con la suya.")),
    ], ir="luzA"),
   "desculpa": dict(l="chuva", f=[
     (L, t("Desculpa. Não é da minha conta. Esquece.", "Sorry. It's none of my business. Forget it.", "Perdona. No es asunto mío. Olvídalo.")),
     (J, t("Não. Tudo bem. Um dia eu te conto, Lisbon. Prometo. Você sabe que vai ser a primeira.", "No. It's okay. Someday I'll tell you, Lisbon. I promise. You know you'll be the first.", "No. No pasa nada. Un día te lo cuento, Lisbon. Te lo prometo. Sabes que serás la primera.")),
     (N, t("Ele olha pra você. Não pro anel, não pra rua. Pra você.", "He looks at you. Not at the ring, not at the street. At you.", "Te mira. No al anillo, no a la calle. A ti.")),
     (J, t("Eu me importo muito com você, Teresa. Mas eu ainda não consigo deixar elas irem. Eu ainda estou quebrado.", "I care about you a lot, Teresa. But I still can't let them go. I'm still broken.", "Me importas mucho, Teresa. Pero todavía no consigo dejarlas ir. Todavía estoy roto.")),
     (L, t("Você sabe que somos parceiros. Pode contar comigo. É pra isso que servem parceiros.", "You know we're partners. You can count on me. That's what partners are for.", "Sabes que somos compañeros. Puedes contar conmigo. Para eso están los compañeros.")),
     (J, t("Sim. Parceiros.", "Yes. Partners.", "Sí. Compañeros.")),
     (N, t("Ele desvia o olhar pra janela.", "He looks away, out the window.", "Aparta la mirada hacia la ventana.")),
     (LP, t("Eu queria sair desse carro agora. Abrir a porta e andar na chuva até isso passar.", "I want out of this car right now. Open the door and walk in the rain until this passes.", "Quiero salir de este coche ahora mismo. Abrir la puerta y caminar bajo la lluvia hasta que esto pase.")),
     (N, t("Ele se vira de repente. Abre a boca. Hesita. Você olha nos olhos dele.", "He turns suddenly. Opens his mouth. Hesitates. You look him in the eye.", "Se gira de repente. Abre la boca. Duda. Lo miras a los ojos.")),
     (J, t("Teresa...", "Teresa...", "Teresa...")),
    ], ir="luzB"),
   "luzA": dict(l="chuva", f=[
     (N, t("Uma luz acende no prédio da frente. O suspeito sai pela porta lateral, de capuz.", "A light comes on in the building across the street. The suspect slips out the side door, hood up.", "Se enciende una luz en el edificio de enfrente. El sospechoso sale por la puerta lateral, con capucha.")),
     (L, t("É ele. Vamos.", "That's him. Let's go.", "Es él. Vamos.")),
     (J, t("Claro. Bem na hora.", "Of course. Right on time.", "Claro. Justo a tiempo.")),
    ], ir="tiroA"),
   "tiroA": dict(l="chuva", f=[
     (N, t("Vocês saem do carro. A chuva gelada bate na cara. Você grita \"CBI!\" e o suspeito se vira.", "You both get out of the car. The icy rain hits your face. You shout \"CBI!\" and the suspect turns.", "Salís del coche. La lluvia helada te golpea la cara. Gritas \"¡CBI!\" y el sospechoso se gira.")),
     (N, t("Ele não corre. Ele atira.", "He doesn't run. He fires.", "No corre. Dispara.")),
     (N, t("Antes de você alcançar a arma, o Jane te puxa pelo casaco pra trás do carro. O vidro de trás explode em cima de vocês dois.", "Before you can reach your gun, Jane yanks you by the coat behind the car. The rear window explodes over both of you.", "Antes de que alcances el arma, Jane tira de tu abrigo y te arrastra detrás del coche. La luna trasera estalla sobre los dos.")),
     (J, t("Lisbon! Você está bem?", "Lisbon! Are you okay?", "¡Lisbon! ¿Estás bien?")),
     (L, t("Fica abaixado!", "Stay down!", "¡Quédate agachado!")),
     (N, t("Você dá a volta pelo capô e derruba o suspeito na calçada molhada. A arma dele sai rodando pela água. As sirenes do Cho e do Rigsby dobram a esquina.", "You go around the hood and take the suspect down on the wet sidewalk. His gun goes spinning across the water. Cho's and Rigsby's sirens round the corner.", "Rodeas el capó y derribas al sospechoso en la acera mojada. Su arma sale girando por el agua. Las sirenas de Cho y Rigsby doblan la esquina.")),
     (N, t("Na hora de algemar, a sua mão treme. A algema não fecha. Você tenta de novo. Não fecha.", "When you go to cuff him, your hand shakes. The cuff won't close. You try again. It won't close.", "Al ir a esposarlo, te tiembla la mano. La esposa no cierra. Lo intentas otra vez. No cierra.")),
     (N, t("O Jane se abaixa do seu lado e segura o seu pulso. Não diz nada. Só segura, até a sua mão parar.", "Jane crouches beside you and holds your wrist. He doesn't say anything. He just holds it, until your hand goes still.", "Jane se agacha a tu lado y te sujeta la muñeca. No dice nada. Solo la sujeta, hasta que la mano se te queda quieta.")),
     (N, t("Clique. A algema fecha.", "Click. The cuff closes.", "Clic. La esposa se cierra.")),
    ], ir="bilheteA"),
   "bilheteA": dict(l="chuva", f=[
     (N, t("Com o suspeito já na viatura, você volta pro carro pra pegar o rádio. Cacos de vidro no banco de trás. E, preso no limpador do para-brisa, encharcado, um papel dobrado.", "With the suspect already in the cruiser, you go back to the car for the radio. Broken glass on the back seat. And, tucked under the windshield wiper, soaked through, a folded piece of paper.", "Con el sospechoso ya en el patrullero, vuelves al coche a por la radio. Cristales rotos en el asiento de atrás. Y, sujeto bajo el limpiaparabrisas, empapado, un papel doblado.")),
     (N, t("A letra é a mesma do verso da foto do Tahoe.", "The handwriting is the same as on the back of the Tahoe photo.", "La letra es la misma que la del reverso de la foto de Tahoe.")),
     (N, t("\"Ainda, Teresa?\"", "\"Yet, Teresa?\"", "\"¿Todavía, Teresa?\"")),
     (LP, t("Ainda. A palavra dele. Dita baixinho, dentro do carro, com os vidros fechados e a chuva batendo. Alguém estava perto o bastante pra ouvir.", "Yet. His word. Said quietly, inside the car, with the windows shut and the rain pounding. Someone was close enough to hear.", "Todavía. Su palabra. Dicha en voz baja, dentro del coche, con los cristales cerrados y la lluvia golpeando. Alguien estaba lo bastante cerca para oírla.")),
     (N, t("Você olha pra rua. Vazia. Só a chuva. Lá do outro lado, o Jane conversa com o Cho e procura você com os olhos.", "You look down the street. Empty. Just the rain. Across the way, Jane is talking to Cho and searching for you with his eyes.", "Miras la calle. Vacía. Solo la lluvia. Al otro lado, Jane habla con Cho y te busca con la mirada.")),
     (N, t("Você amassa o papel e enfia no bolso antes que ele veja.", "You crumple the paper and shove it in your pocket before he sees.", "Arrugas el papel y te lo metes en el bolsillo antes de que él lo vea.")),
    ], se=(5, "fimBom", "fimLeve")),
   "luzB": dict(l="chuva", f=[
     (N, t("Uma luz acende no prédio da frente. O suspeito sai pela porta lateral, de capuz.", "A light comes on in the building across the street. The suspect slips out the side door, hood up.", "Se enciende una luz en el edificio de enfrente. El sospechoso sale por la puerta lateral, con capucha.")),
     (L, t("É ele. Vamos.", "That's him. Let's go.", "Es él. Vamos.")),
     (J, t("Claro. Bem na hora.", "Of course. Right on time.", "Claro. Justo a tiempo.")),
    ], ir="tiroB"),
   "tiroB": dict(l="chuva", f=[
     (N, t("Vocês saem do carro. A chuva gelada bate na cara. Você grita \"CBI!\" e o suspeito se vira.", "You both get out of the car. The icy rain hits your face. You shout \"CBI!\" and the suspect turns.", "Salís del coche. La lluvia helada te golpea la cara. Gritas \"¡CBI!\" y el sospechoso se gira.")),
     (N, t("Ele não corre. Ele atira.", "He doesn't run. He fires.", "No corre. Dispara.")),
     (N, t("Antes de você alcançar a arma, o Jane te puxa pelo casaco pra trás do carro. O vidro de trás explode em cima de vocês dois.", "Before you can reach your gun, Jane yanks you by the coat behind the car. The rear window explodes over both of you.", "Antes de que alcances el arma, Jane tira de tu abrigo y te arrastra detrás del coche. La luna trasera estalla sobre los dos.")),
     (J, t("Lisbon! Você está bem?", "Lisbon! Are you okay?", "¡Lisbon! ¿Estás bien?")),
     (L, t("Fica abaixado!", "Stay down!", "¡Quédate agachado!")),
     (N, t("Você dá a volta pelo capô e derruba o suspeito na calçada molhada. A arma dele sai rodando pela água. As sirenes do Cho e do Rigsby dobram a esquina.", "You go around the hood and take the suspect down on the wet sidewalk. His gun goes spinning across the water. Cho's and Rigsby's sirens round the corner.", "Rodeas el capó y derribas al sospechoso en la acera mojada. Su arma sale girando por el agua. Las sirenas de Cho y Rigsby doblan la esquina.")),
     (N, t("Na hora de algemar, a sua mão treme. A algema não fecha. Você tenta de novo. Não fecha.", "When you go to cuff him, your hand shakes. The cuff won't close. You try again. It won't close.", "Al ir a esposarlo, te tiembla la mano. La esposa no cierra. Lo intentas otra vez. No cierra.")),
     (N, t("O Jane se abaixa do seu lado e segura o seu pulso. Não diz nada. Só segura, até a sua mão parar.", "Jane crouches beside you and holds your wrist. He doesn't say anything. He just holds it, until your hand goes still.", "Jane se agacha a tu lado y te sujeta la muñeca. No dice nada. Solo la sujeta, hasta que la mano se te queda quieta.")),
     (N, t("Clique. A algema fecha.", "Click. The cuff closes.", "Clic. La esposa se cierra.")),
    ], ir="bilheteB"),
   "bilheteB": dict(l="chuva", f=[
     (N, t("Com o suspeito já na viatura, você volta pro carro pra pegar o rádio. Cacos de vidro no banco de trás. E, preso no limpador do para-brisa, encharcado, um papel dobrado.", "With the suspect already in the cruiser, you go back to the car for the radio. Broken glass on the back seat. And, tucked under the windshield wiper, soaked through, a folded piece of paper.", "Con el sospechoso ya en el patrullero, vuelves al coche a por la radio. Cristales rotos en el asiento de atrás. Y, sujeto bajo el limpiaparabrisas, empapado, un papel doblado.")),
     (N, t("A letra é a mesma do verso da foto do Tahoe.", "The handwriting is the same as on the back of the Tahoe photo.", "La letra es la misma que la del reverso de la foto de Tahoe.")),
     (N, t("\"O que ele ia dizer, Teresa?\"", "\"What was he going to say, Teresa?\"", "\"¿Qué iba a decir él, Teresa?\"")),
     (LP, t("Ele disse o meu nome dentro do carro. Com os vidros fechados e a chuva batendo. Alguém estava perto o bastante pra ouvir.", "He said my name inside the car. With the windows shut and the rain pounding. Someone was close enough to hear.", "Dijo mi nombre dentro del coche. Con los cristales cerrados y la lluvia golpeando. Alguien estaba lo bastante cerca para oírlo.")),
     (N, t("Você olha pra rua. Vazia. Só a chuva. Lá do outro lado, o Jane conversa com o Cho e procura você com os olhos.", "You look down the street. Empty. Just the rain. Across the way, Jane is talking to Cho and searching for you with his eyes.", "Miras la calle. Vacía. Solo la lluvia. Al otro lado, Jane habla con Cho y te busca con la mirada.")),
     (N, t("Você amassa o papel e enfia no bolso antes que ele veja.", "You crumple the paper and shove it in your pocket before he sees.", "Arrugas el papel y te lo metes en el bolsillo antes de que él lo vea.")),
    ], se=(5, "fimBom", "fimLeve")),
   "fimBom": dict(l="amanhecer", fim=("bom", t("QUASE", "ALMOST", "CASI"), t("Três linhas no relatório", "Three lines in the report", "Tres líneas en el informe"), t("O suspeito foi preso antes do sol nascer. No relatório, a tocaia ocupa três linhas, e o tiro, uma. Na sua memória, ocupa a noite inteira: a mão dele no seu pulso até a algema fechar. E um papel molhado no seu bolso, que você não mostrou pra ninguém. Nem pra ele.", "The suspect was arrested before sunrise. In the report, the stakeout takes up three lines, and the shot, one. In your memory, it takes up the whole night: his hand on your wrist until the cuff closed. And a wet piece of paper in your pocket that you haven't shown anyone. Not even him.", "El sospechoso fue detenido antes del amanecer. En el informe, la vigilancia ocupa tres líneas, y el disparo, una. En tu memoria, ocupa la noche entera: su mano en tu muñeca hasta que la esposa se cerró. Y un papel mojado en tu bolsillo que no le has enseñado a nadie. Ni siquiera a él."))),
   "fimLeve": dict(l="escritorio", fim=("medio", t("SÓ UMA TOCAIA", "JUST A STAKEOUT", "SOLO UNA VIGILANCIA"), t("Só uma tocaia", "Just a stakeout", "Solo una vigilancia"), t("O suspeito foi preso. O Jane dormiu no sofá do CBI, como sempre. Você passou a noite acordada na sua sala, com o papel secando em cima da mesa, olhando a letra. Não contou pra ele.", "The suspect was arrested. Jane slept on the CBI couch, as always. You spent the night awake in your office, the paper drying on your desk, staring at the handwriting. You didn't tell him.", "El sospechoso fue detenido. Jane durmió en el sofá del CBI, como siempre. Tú pasaste la noche despierta en tu despacho, con el papel secándose sobre la mesa, mirando la letra. No se lo contaste."))),
  }),
]

def js(s): return json.dumps(s, ensure_ascii=False)

def ts_cap(c) -> str:
    linhas = [f'  {{\n    id: "{c["id"]}", n: {c["n"]}, arco: true, libera: "{c["libera"]}", titulo: {js(c["titulo"][0])}, ponto: "{c["ponto"]}",',
              f'    resumo: {js(c["resumo"][0])},' + (f' teaser: {js(c["teaser"][0])},' if "teaser" in c else "") + ' pistas: {},', '    nos: {']
    for k, n in c["nos"].items():
        p = [f'l: "{n["l"]}"']
        if "f" in n: p.append("f: [" + ", ".join(f"[{js(q)}, {js(x[0])}]" for q, x in n["f"]) + "]")
        if "e" in n: p.append("e: [" + ", ".join("{ t: " + js(x[0]) + f', ir: "{ir}"' + (f", v: {v}" if v else "") + " }" for x, ir, v in n["e"]) + "]")
        if "ir" in n: p.append(f'ir: "{n["ir"]}"')
        if "se" in n: v, a, b = n["se"]; p.append(f'se: {{ vinc: {v}, sim: "{a}", nao: "{b}" }}')
        if "fim" in n: tp, selo, tt, x = n["fim"]; p.append(f'fim: {{ tipo: "{tp}", selo: {js(selo[0])}, t: {js(tt[0])}, x: {js(x[0])} }}')
        linhas.append(f"      {k}: {{ " + ", ".join(p) + " },")
    linhas += ["    },", "  },"]
    return "\n".join(linhas)

def triplas(c):
    out = [c["titulo"], c["resumo"]] + ([c["teaser"]] if "teaser" in c else [])
    for n in c["nos"].values():
        out += [x for _, x in n.get("f", [])] + [x for x, _, _ in n.get("e", [])]
        if "fim" in n: out += list(n["fim"][1:])
    return out

if __name__ == "__main__":
    import sys; sys.path.insert(0, str(RAIZ / "ferramentas"))
    from arco_novo2 import CAPS2
    TODOS = CAPS + CAPS2
    arq = RAIZ / "src/modos/arco.ts"; s = arq.read_text(encoding="utf-8")
    for c in TODOS:
        ini = s.index(f'  {{\n    id: "{c["id"]}"')
        fim = s.index("\n  {\n    id: ", ini + 5) + 1
        s = s[:ini] + ts_cap(c) + "\n" + s[fim:]
    arq.write_text(s, encoding="utf-8")
    vistos, lote = set(), []
    for c in TODOS:
        for tr in triplas(c):
            if tr[0] not in vistos: vistos.add(tr[0]); lote.append(tr)
    (RAIZ / "i18n/lotes/10_arco_novo.py").write_text("# gerado por ferramentas/arco_novo.py\nT = " + json.dumps([list(x) for x in lote], ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    for c in TODOS:
        ks = set(c["nos"])
        for k, n in c["nos"].items():
            for alvo in [n.get("ir")] + [x[1] for x in n.get("e", [])] + (list(n["se"][1:]) if "se" in n else []):
                if alvo and alvo not in ks: print("FALTA", c["id"], k, alvo)
    print(len(lote), "textos")
