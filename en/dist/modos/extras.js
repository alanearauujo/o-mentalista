"use strict";
/* ===== Arquivos não exibidos =====
   Side quests curtas sobre o que a série deixou fora da tela: a infância de Jane
   no parque, Lisbon aos 12 anos, o sofá, o namoro escondido de Rigsby e Van Pelt,
   as cartas da ilha. Usam o mesmo motor do modo história; cada uma tem o próprio
   medidor no lugar de "Confiança de Lisbon". */
const arcoFeitos = () => Object.keys(P.arco || {}).length;
const EXTRAS = [
    {
        id: "x_menino", n: 1, extra: true, titulo: "The boy wonder", ponto: "Patrick, age 11", medidor: "Conscience",
        resumo: "A traveling carnival, a crafty father and a boy who sees too much.", pistas: {},
        nos: {
            inicio: { l: "carnaval", f: [["Narrator", "Somewhere in small-town America, the eighties. Colored bulbs, the smell of popcorn and grease."], ["Alex", "Tonight you're the Boy Wonder, Patrick. Blindfold on, someone in the crowd holds up an object, you guess it. I say the code, you answer. Simple."], ["Patrick (thinking)", "The code is \"Now, Patrick\" for a watch, \"Concentrate\" for a wallet. But I don't even need the code. People tell you everything without saying a word."]], e: [{ t: "Follow your father's code", ir: "codigo" }, { t: "Ignore the code and read the crowd yourself", ir: "sozinho", c: 1 }] },
            codigo: { l: "carnaval", f: [["Narrator", "Watch. Wallet. Lipstick. You get them all. The crowd applauds. Your father smiles the way he only smiles when the money tin is heavy."]], ir: "mulher" },
            sozinho: { l: "carnaval", f: [["Patrick", "The man in the plaid shirt is holding... a photo. Of a dog. Who's passed away. He still misses him."], ["Narrator", "Silence. Then huge applause. The man wipes his eyes."], ["Alex (later, quietly)", "You went off script. Don't do that again. A good trick is a trick you can repeat."]], ir: "mulher" },
            mulher: { l: "carnaval", f: [["Narrator", "After the show, a woman comes into the tent. Worn coat, purse clutched to her chest."], ["Mrs. Dolan", "My son ran away from home two years ago. Is he alive? Can you see?"], ["Alex (in your ear)", "Tell her the spirits need three more sessions. Twenty dollars each."], ["Patrick (thinking)", "There's a postcard in her purse. Florida stamp. She touches it without noticing every time she mentions her son. She already knows where he is. She just wants someone to tell her she can go."]], e: [{ t: "Do what your father said", ir: "mente", c: -1 }, { t: "Tell her what you really see", ir: "verdade", c: 2 }] },
            mente: { l: "carnaval", f: [["Patrick", "The spirits are tired, ma'am. Come back tomorrow. And the day after."], ["Narrator", "She pays. She leaves thanking you. You can't look at the money."]], ir: "trailer" },
            verdade: { l: "carnaval", f: [["Patrick", "You already know where he is, ma'am. It's right there in your purse. He sent the card because he wants you to come."], ["Narrator", "She stands still. Then she hugs you so hard the blindfold falls off. And she leaves without paying."]], ir: "trailer" },
            trailer: { l: "noite", f: [["Narrator", "In the trailer, at night. Your father counts the money in silence. Not much, today."], ["Alex", "Compassion doesn't pay for gas, kid."]], e: [{ t: "Apologize to your father", ir: "desculpa" }, { t: "Say that someday you'll use this to help someone", ir: "promessa", c: 1 }] },
            desculpa: { l: "noite", f: [["Patrick", "Sorry, Dad. Tomorrow I'll follow the code."], ["Alex", "Good boy."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            promessa: { l: "noite", f: [["Patrick", "Someday I'm going to use this to help someone. For real."], ["Alex (laughing)", "Help? Kid, nobody pays to be helped. They pay to be fooled nicely."], ["Patrick (thinking)", "He's wrong. I don't know how to prove it yet. But he's wrong."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "carnaval", fim: { tipo: "bom", selo: "BOY WONDER", t: "The postcard", x: "It was the first time he read someone to give something back instead of taking. He'd forget that for twenty years. Until a short, fierce agent in a Sacramento office asked him why he did what he did." } },
            fimMedio: { l: "noite", fim: { tipo: "medio", selo: "TWENTY DOLLARS", t: "His father's lesson", x: "He learned the lesson his father wanted. It would take twenty years, a fortune and a tragedy to start unlearning it." } },
        },
    },
    {
        id: "x_teresa", n: 2, extra: true, titulo: "The eldest", ponto: "Teresa, age 12", medidor: "Strength",
        resumo: "Chicago. Her mother has been gone a week. Three brothers, an almost empty fridge and a girl who wakes up before the alarm.", pistas: {},
        nos: {
            inicio: { l: "cozinha", f: [["Narrator", "Chicago, six a.m. It's been a week since the funeral. Dad came home late again and is still asleep."], ["Teresa (thinking)", "Three boys. Eggs, flour, a pint of milk. Mom knew how to stretch it. I'm going to learn."]], e: [{ t: "Make pancakes, like Mom did", ir: "panqueca", c: 1 }, { t: "Cereal, done", ir: "cereal" }] },
            panqueca: { l: "cozinha", f: [["Narrator", "The first batch burns. The second is raw in the middle. The third works, more or less."], ["Tommy", "It's better than Mom's."], ["Teresa (thinking)", "It's a lie. He's seven and a bad liar. I'll never forget that he lied to me like that."]], ir: "escola" },
            cereal: { l: "cozinha", f: [["Narrator", "Four bowls, the rest of the milk split evenly, and yours gets less. Nobody notices. You prefer it that way."]], ir: "escola" },
            escola: { l: "casa", f: [["Narrator", "At the door, Tommy freezes. He doesn't want to go to school. He starts crying, the kind of crying of someone who held it in all week."], ["Tommy", "I want Mom."]], e: [{ t: "Be firm: \"Backpack. Now.\"", ir: "firme" }, { t: "Sit on the floor with him", ir: "chao", c: 1 }] },
            firme: { l: "casa", f: [["Teresa", "Backpack. Now. We're going to be late."], ["Narrator", "It works. He goes. But he doesn't speak to you the whole way, and that weighs more than his backpack, which you end up carrying."]], ir: "bilhete" },
            chao: { l: "casa", f: [["Narrator", "You sit down on the floor by the door, uniform and all."], ["Teresa", "I want her too. Here's the deal: I'll walk you to the school door every day. And pick you up. Deal?"], ["Tommy", "Every day?"], ["Teresa", "Every day. I promise."]], ir: "bilhete" },
            bilhete: { l: "cozinha", f: [["Narrator", "That night, a note from school: field trip, needs a parent's signature. Dad is asleep on the couch, the bottle on the floor beside him."]], e: [{ t: "Copy your father's signature", ir: "imita" }, { t: "Sign your own name, as guardian", ir: "propria", c: 1 }] },
            imita: { l: "cozinha", f: [["Narrator", "You practice his signature on scrap paper, ten times. On the eleventh it's perfect. You get good at it. Too good."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            propria: { l: "cozinha", f: [["Narrator", "You write in your neatest handwriting: \"Guardian: Teresa Lisbon.\" You stare at it a long time. It looks right and wrong at the same time."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "GUARDIAN", t: "Asking for help", x: "The teacher calls you over after class. She doesn't scold you. She asks how you're doing, and waits for the answer. That's how you find out asking for help isn't weakness. You'll forget it for twenty-five years, until an annoying blond consultant reminds you." } },
            fimMedio: { l: "casa", fim: { tipo: "medio", selo: "ALONE", t: "Nobody noticed", x: "You handle everything. Alone. Nobody notices a thing. That's when you learned not to let anyone notice. It would be a long time before someone noticed anyway." } },
        },
    },
    {
        id: "x_regra", n: 3, extra: true, titulo: "Rule number twelve", ponto: "Cho", medidor: "Cho's patience",
        resumo: "At the CBI, dating someone in your own unit is forbidden. Rigsby and Van Pelt think nobody knows. Cho knows. Cho always knows.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrator", "Monday, eight-thirty. You're reading at your desk. Rigsby arrives. Thirty seconds later, Van Pelt. Both with cups from the same coffee shop, twenty minutes from either of their homes."], ["Jane (walking by)", "Morning, Cho. Lovely day for observing nature, don't you think?"]], e: [{ t: "Ignore it and turn the page", ir: "ignora", c: 1 }, { t: "Mention the cups", ir: "copos" }] },
            ignora: { l: "escritorio", f: [["Narrator", "You turn the page. Jane looks disappointed. You don't care. You rarely care what disappoints Jane."]], ir: "tocaia" },
            copos: { l: "escritorio", f: [["Cho", "Same coffee shop."], ["Rigsby", "Coincidence."], ["Cho", "Twice a week. For three months."], ["Narrator", "Rigsby turns the color of his coffee cup. Van Pelt suddenly really needs the restroom."]], ir: "tocaia" },
            tocaia: { l: "lanchonete", f: [["Narrator", "A stakeout at a diner. Lisbon had Rigsby and Van Pelt pose as a couple at a table. They're far too convincing."], ["Jane (in the car, next to you)", "Twenty bucks says they kiss before the suspect shows."]], e: [{ t: "Bet against it", ir: "aposta" }, { t: "\"I don't bet on coworkers.\"", ir: "recusa", c: 1 }] },
            aposta: { l: "lanchonete", f: [["Cho", "Deal."], ["Narrator", "Ten minutes later, Van Pelt fixes Rigsby's collar. She takes her time. Jane holds out his hand. You pay without taking your eyes off the door."], ["Cho", "That wasn't a kiss."], ["Jane", "It was worse. It was affection."]], ir: "chefe" },
            recusa: { l: "lanchonete", f: [["Cho", "I don't bet on coworkers."], ["Jane", "How noble. You know I'd have won."], ["Cho", "That too."]], ir: "chefe" },
            chefe: { l: "escritorio", f: [["Narrator", "The next day, the division chief calls you into her office. Door closed."], ["Hightower", "Agent Cho. Is there a relationship on your team I should know about?"]], e: [{ t: "Lie with a stone face", ir: "pedra", c: 1 }, { t: "Answer with another question", ir: "pergunta" }] },
            pedra: { l: "escritorio", f: [["Cho", "No, ma'am."], ["Hightower", "Interesting. You didn't blink."], ["Cho", "I rarely blink, ma'am."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            pergunta: { l: "escritorio", f: [["Cho", "Why do you want to know, ma'am?"], ["Hightower", "Because half the building already knows, agent. I'm just seeing who'll lie to me."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "ICEMAN", t: "I don't know what you're talking about", x: "Later, Rigsby tries to thank you. \"I don't know what you're talking about,\" you say, without looking up. The next day a new book appears on your desk, with a note from Van Pelt: \"For the stakeouts.\" It's a good book. You don't tell anyone." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "OPEN SECRET", t: "Half the building", x: "The boss already knew. Everybody already knew. The only well-kept secret at the CBI is still the one Lisbon and Jane pretend doesn't exist. That one, not even Hightower asks about." } },
        },
    },
    {
        id: "x_sofa", n: 4, extra: true, titulo: "How the couch got there", ponto: "Jane", medidor: "Charm",
        resumo: "Jane's first weeks at the CBI. There's no desk for him. He decides to solve that his own way.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrator", "Your first weeks at the CBI. You don't have a desk, barely have a badge, and spend the day perched on the edge of Lisbon's desk."], ["Minelli", "Teresa, find this man a spot that isn't your desk."], ["Jane (thinking)", "In the evidence warehouse there's a leather couch seized from a crooked lawyer. It goes to auction next month. It's perfect. It creaks in just the right spot."]], e: [{ t: "Ask Lisbon for the couch", ir: "pede" }, { t: "Go straight to Minelli", ir: "minelli", c: 1 }] },
            pede: { l: "escritorio", f: [["Lisbon", "No."], ["Jane", "You said no with your mouth. The rest of you said maybe."], ["Lisbon", "The rest of me said no too. Louder."]], ir: "deposito" },
            minelli: { l: "escritorio", f: [["Jane", "Rainbow trout. This weekend. And you lost a big one, judging by your face when you look out the window."], ["Minelli", "How do you know?"], ["Jane", "You have a fishing magazine in your drawer and a hook on your jacket. The rest was your face."], ["Narrator", "Minelli signs the requisition just to make you stop talking about trout."]], ir: "deposito" },
            deposito: { l: "noite", f: [["Narrator", "The evidence warehouse, late afternoon. The clerk, a man named Gus, folds his arms in front of the couch."], ["Gus", "That's evidence in a case. It doesn't leave here without paperwork."]], e: [{ t: "A coin trick", ir: "moeda", c: 1 }, { t: "Tell the truth", ir: "verdade", c: 2 }] },
            moeda: { l: "noite", f: [["Narrator", "The coin vanishes from your hand and turns up behind Gus's ear. Then in his pocket. Then in his coffee."], ["Gus (laughing)", "Okay, okay. The case closed last week anyway. Just take it."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            verdade: { l: "noite", f: [["Jane", "I don't sleep, Gus. Haven't for a while. I need somewhere I can close my eyes and hear people working nearby."], ["Narrator", "Gus looks at you for a long while. Then he grabs a hand truck."], ["Gus", "My wife died three years ago. I sleep with the TV on. Take it."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "COUCH", t: "The first nap", x: "The couch arrives on the floor one Monday morning. Lisbon yells for ten minutes. That night, she walks past and sees you asleep on it, for the first time since you got there. She turns off the light and leaves the door ajar. She never brings it up again." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "CHAIR", t: "A plastic chair", x: "You get a plastic chair and a corner by the copier. A year later the couch shows up anyway. Nobody knows how. Lisbon gives up asking." } },
        },
    },
    {
        id: "x_leitura", n: 5, extra: true, titulo: "Cold reading class", ponto: "Van Pelt", medidor: "Reading",
        resumo: "Jane promises to teach Van Pelt to read people. Class is at a diner. The final exam is the boss.", pistas: {},
        nos: {
            inicio: { l: "lanchonete", f: [["Jane", "Cold reading, Grace, is just paying attention to what people shout without opening their mouths. Pick someone."], ["Van Pelt", "The waitress."], ["Narrator", "A pale mark on her ring finger. New sneakers. A phone number written in pen on her hand."]], e: [{ t: "She broke off an engagement recently", ir: "certo1", c: 1 }, { t: "She's been married for many years", ir: "errado1" }] },
            certo1: { l: "lanchonete", f: [["Jane", "Very good. The mark is still pale, so the ring came off recently. New sneakers: she's changing her life. The number on her hand is a realtor's, not a boyfriend's. She's looking for an apartment."], ["Van Pelt", "How do you know it's a realtor?"], ["Jane", "She wrote \"2 bedrooms\" underneath."]], ir: "q2" },
            errado1: { l: "lanchonete", f: [["Jane", "Close. Married for years, the ring doesn't come off, and the mark gets deep. Hers is fresh. Someone gave a ring back recently."], ["Van Pelt", "How sad."], ["Jane", "Or what a relief. Look at the new sneakers."]], ir: "q2" },
            q2: { l: "lanchonete", f: [["Jane", "Now the man in the suit at the counter."], ["Narrator", "New suit, the tailor's tag still in the lining. Shoes worn at the heel. Checks his watch every two minutes."]], e: [{ t: "He's heading to a job interview and he's nervous", ir: "certo2", c: 1 }, { t: "He's a successful lawyer", ir: "errado2" }] },
            certo2: { l: "lanchonete", f: [["Jane", "Yes! A suit bought for today, everyday shoes. And the watch: he's not late, he's early and scared."], ["Narrator", "Jane gets up, walks over to the man and straightens his tie without a word. The man leaves smiling."]], ir: "prova" },
            errado2: { l: "lanchonete", f: [["Jane", "A successful lawyer doesn't wear a suit with the tag on and worn shoes. He bought the suit for today. It's an interview."], ["Van Pelt", "Okay, I get it. A detail that doesn't fit tells a story."]], ir: "prova" },
            prova: { l: "escritorio", f: [["Jane", "Final exam: the boss. She's in a good mood today. Why?"], ["Narrator", "Lisbon in her office, signing paperwork and humming. On her desk, a cup of tea that isn't hers, still steaming."]], e: [{ t: "She solved a hard case", ir: "e3" }, { t: "Someone left tea on her desk", ir: "c3", c: 1 }, { t: "She won something", ir: "e3" }] },
            e3: { l: "escritorio", f: [["Jane", "Hmm. No. Look at the desk. Look at what's on the desk that usually isn't."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            c3: { l: "escritorio", f: [["Van Pelt", "Someone left her tea. She hates tea. But she's drinking it."], ["Jane", "Excellent. Perfect read."], ["Van Pelt", "Wait. Who left the tea?"], ["Jane", "No idea."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "PASSED", t: "Some secrets aren't mine", x: "\"You're the one who left the tea,\" says Van Pelt. Jane smiles. \"Cold reading has its limits, Grace. Some secrets aren't mine to tell.\" \"That one is yours.\" \"Exactly.\"" } },
            fimMedio: { l: "lanchonete", fim: { tipo: "medio", selo: "RETAKE", t: "Homework", x: "Jane gives her homework: watch three strangers a day and note what doesn't fit. Van Pelt does it diligently for a week. In the second week, she notices Rigsby has been buying two coffees. She already knew why." } },
        },
    },
    {
        id: "x_ilha", n: 6, extra: true, titulo: "Two years of sand", ponto: "Jane and Lisbon", medidor: "Courage",
        resumo: "An island with no extradition, bad tea and one letter a week to Washington. Season 6 spoiler.",
        aviso: "Season 6 spoiler", requer: () => arcoFeitos() >= 3 ? "" : `finish 3 Jane & Lisbon chapters (${arcoFeitos()}/3)`, pistas: {},
        nos: {
            inicio: { l: "praia", f: [["Narrator", "A small island in South America, no extradition treaty. You've been here a year and a half. Your Spanish is still terrible, and so is the tea."], ["Jane (thinking)", "Letter number seventy-two. I never know how to start. I always start with the weather, like an old man."]], e: [{ t: "Write about the weather, the fishing, the neighbors", ir: "tempo" }, { t: "Write what you feel", ir: "sente", c: 2 }] },
            tempo: { l: "praia", f: [["Letter", "Dear Lisbon, it rained again. The fisherman next door thinks I'm a spy. I let him. The fish is good. The tea is a crime against humanity."], ["Jane (thinking)", "Safe. Light. Cowardly."]], ir: "envia" },
            sente: { l: "praia", f: [["Letter", "Dear Lisbon, I miss your voice telling me to stop. Nobody here tells me to stop. I didn't know I needed that."], ["Narrator", "You crumple the paper. Smooth it out. Read it again. You don't change a thing."]], ir: "envia" },
            envia: { l: "praia", f: [["Narrator", "The letter doesn't go by mail. It goes hand to hand, through old friends from the carnival who know how to get things somewhere without a trace."], ["Carnival friend", "This one goes as is, Patrick? Or do you want to swap it for a lighter one, like last time?"]], e: [{ t: "Send it as is", ir: "manda", c: 1 }, { t: "Swap it for a lighter one", ir: "troca" }] },
            manda: { l: "praia", f: [["Jane", "Send it like that."], ["Narrator", "He tucks the letter into his inside pocket. You watch the boat disappear. For the first time in a year and a half, you want to be on the boat."]], ir: "lisbon" },
            troca: { l: "praia", f: [["Narrator", "You hand over another one, about the weather. The real one goes in a cookie tin under the bed, with all the others you never sent."]], ir: "lisbon" },
            lisbon: { l: "casa", f: [["Narrator", "Washington. A small town where the biggest crime is bike theft. Lisbon, the police chief, comes home and finds an envelope with no return address under the door."], ["Lisbon (thinking)", "He never leaves an address. I can't write back. He knows that. It's on purpose, so I can't ask him to come back."]], e: [{ t: "Read it again, slowly", ir: "rele", c: 1 }, { t: "Put it in the shoebox without rereading", ir: "caixa" }] },
            rele: { l: "casa", f: [["Narrator", "You read it again, sitting on the couch, slowly. Then you put it in the shoebox with the others. There are a lot of them now. The box doesn't close properly anymore."]], se: { conf: 3, sim: "fimBom", nao: "fimMedio" } },
            caixa: { l: "casa", f: [["Narrator", "You put it away without rereading. If you reread it, you'll want to answer. And there's nowhere to send it."]], se: { conf: 3, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "praia", fim: { tipo: "bom", selo: "MAIL", t: "Where to", x: "The letter ends like this: \"I don't know how to come back yet. But I know where to.\" Months later, when he finally does come back, the first thing she hands him isn't a hug. It's a pair of socks. He understands everything." } },
            fimMedio: { l: "casa", fim: { tipo: "medio", selo: "NO RETURN ADDRESS", t: "The box", x: "The shoebox sits on the top shelf of the closet, where she doesn't have to look at it. She looks anyway. Every night." } },
        },
    },
    {
        id: "x_academia", n: 7, extra: true, titulo: "The smallest in the class", ponto: "Teresa, age 22", medidor: "Determination",
        resumo: "Police academy. The instructor says in front of everyone that she's too small for the job.", pistas: {},
        nos: {
            inicio: { l: "academia", f: [["Narrator", "Police academy, first week. Forty recruits in a line. You're the smallest, by about six inches."], ["Instructor Briggs", "Lisbon. You know nobody out there is going to wait for you to grow, right?"], ["Teresa (thinking)", "I raised three brothers. I know exactly how much space I take up. And I know how much I can take."]], e: [{ t: "Answer back", ir: "responde" }, { t: "Stay quiet and prove it in training", ir: "calada", c: 1 }] },
            responde: { l: "academia", f: [["Teresa", "With all due respect, sir, you're not waiting either. You've already started underestimating me."], ["Narrator", "Someone laughs at the back of the line. Briggs doesn't."], ["Instructor Briggs", "Twenty laps. Now. The whole class watches."]], ir: "pista" },
            calada: { l: "academia", f: [["Teresa", "Yes, sir."], ["Narrator", "You swallow the answer. It's going to become fuel."]], ir: "pista" },
            pista: { l: "academia", f: [["Narrator", "Obstacle course test. The six-foot wall takes down half the class. You're not tall enough to reach the top in one go."]], e: [{ t: "Take a running start and use the side wall as a step", ir: "parede", c: 1 }, { t: "Force it, again and again", ir: "forca" }] },
            parede: { l: "academia", f: [["Narrator", "You run at an angle, step off the side wall and use the momentum to reach the edge. You're over. It wasn't pretty. It was fast."], ["Instructor Briggs (taking notes)", "Nobody taught that here."], ["Teresa", "Nobody taught me anything, sir. I just pay attention."]], ir: "cola" },
            forca: { l: "academia", f: [["Narrator", "On the fifth try, hands scraped raw, you make it. The class had already gone to lunch. Briggs stayed to watch."]], ir: "cola" },
            cola: { l: "academia", f: [["Narrator", "The night before the written exam. Recruit Danvers's roommate shows up with answers stolen from the instructors' office."], ["Danvers", "Everybody's using them, Lisbon. If you don't, you'll fall behind."]], e: [{ t: "Refuse and study all night", ir: "recusa", c: 1 }, { t: "Tell the instructor", ir: "conta" }] },
            recusa: { l: "academia", f: [["Narrator", "You study until four a.m. At the exam, Briggs swaps every question at the last minute. Half the class fails. You don't."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            conta: { l: "academia", f: [["Narrator", "You knock on Briggs's door. He listens to everything, without any expression."], ["Instructor Briggs", "I already knew. I wanted to see who'd knock on this door."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "academia", fim: { tipo: "bom", selo: "TOP OF THE CLASS", t: "Six inches", x: "At graduation, you're top of the class. Briggs shakes your hand and says quietly: \"Six inches, Lisbon. That's all it took for me to be wrong.\" Years later, a blond consultant will find out this story and use it against you in every argument. You'll let him." } },
            fimMedio: { l: "academia", fim: { tipo: "medio", selo: "PASSED", t: "Passed", x: "You pass. Middle of the class, no fanfare. But you pass. And you learn the rule you'll follow for the rest of your career: nobody needs to like you. They need to trust you." } },
        },
    },
    {
        id: "x_chefia", n: 8, extra: true, titulo: "The first team", ponto: "Lisbon", medidor: "Command",
        resumo: "Lisbon's first day as a team leader at the CBI. Before Jane. Before everything got complicated.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrator", "CBI, Monday, seven a.m. An empty office, a new plate on the door: Senior Agent Teresa Lisbon."], ["Minelli", "You have three spots and one week, Teresa. Choose well. A bad team ends careers."], ["Lisbon (thinking)", "Three files on the desk. I only need one thing from each of them: that they don't lie to me."]], ir: "cho" },
            cho: { l: "escritorio", f: [["Narrator", "First interview: an ex-soldier with a poker face. In his file, a note about a gang in his teens."], ["Lisbon", "Why should I hire someone with that past?"], ["Cho", "Because I never hid that past. It's in the file because I put it there."]], e: [{ t: "Hire him on the spot", ir: "chosim", c: 1 }, { t: "Ask for more references", ir: "chotalvez" }] },
            chosim: { l: "escritorio", f: [["Lisbon", "You start tomorrow."], ["Cho", "Okay."], ["Narrator", "He leaves. You notice he didn't smile once. You also notice you trust him completely. Neither thing will ever change."]], ir: "caso" },
            chotalvez: { l: "escritorio", f: [["Narrator", "The references arrive in two days, all the same: the most reliable man they've ever known. You hire him. He never asks why you took so long."]], ir: "caso" },
            caso: { l: "noite", f: [["Narrator", "The new team's first case: a robbery that ended in a death. The DA wants someone charged by Friday. There's an easy suspect: a young man with a record who was nearby."], ["DA", "Sign the report, Lisbon. Everybody's happy."]], e: [{ t: "Sign and move on", ir: "assina", c: -1 }, { t: "Ask for another week", ir: "semana", c: 2 }] },
            assina: { l: "noite", f: [["Narrator", "You sign. The following Thursday, Cho puts a file on your desk: the young man's alibi was real. You have to undo all of it."], ["Lisbon (thinking)", "Never again. I'm never signing in a hurry again."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            semana: { l: "noite", f: [["Lisbon", "One week. If I'm wrong, I'll explain it to the attorney general myself."], ["Narrator", "On Friday, Cho finds the real killer: the victim's business partner. The DA never says thanks. Minelli does."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "TEAM", t: "The rule", x: "That night you write on a sticky note and stick it under your drawer: \"Nobody is guilty because it's convenient.\" Ten years later, a consultant finds it while looking for sugar in your desk. He doesn't say anything. But he sticks another one next to it: \"Agreed. J.\"" } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "LESSON", t: "The hard way", x: "The team survives its first case, but you learn the hard way. Cho never mentions the mistake. He just starts bringing the alibi files before you ask." } },
        },
    },
    {
        id: "x_folga", n: 9, extra: true, titulo: "Day off", ponto: "Lisbon", medidor: "Patience",
        resumo: "For the first time in eight months, Lisbon took a Saturday off. She has plans. So does Jane.", pistas: {},
        nos: {
            inicio: { l: "casa", f: [["Narrator", "Saturday, nine a.m. You woke up without an alarm. Old clothes, coffee, a book that's been waiting for you for a year."], ["Narrator", "The doorbell rings."], ["Jane (through the door)", "Lisbon! I brought croissants. And a problem."]], e: [{ t: "Pretend you're not home", ir: "finge" }, { t: "Open the door", ir: "abre", c: 1 }] },
            finge: { l: "casa", f: [["Jane", "I heard the coffee maker. And you breathe louder when you're annoyed."], ["Narrator", "You open the door just to glare at him. He's inside before you can close it."]], ir: "problema" },
            abre: { l: "casa", f: [["Lisbon", "You have five minutes and I'm keeping the croissants."], ["Jane", "Fair."]], ir: "problema" },
            problema: { l: "casa", f: [["Jane", "The problem is you don't know how to take a day off. I came to teach you. Lesson one: no work."], ["Lisbon", "You're here. You are work."], ["Jane", "I'm leisure, Lisbon. You just haven't accepted it yet."]], e: [{ t: "Politely throw him out", ir: "expulsa" }, { t: "Let him stay, with rules", ir: "fica", c: 1 }] },
            expulsa: { l: "casa", f: [["Narrator", "You push him out, croissants and all. Close the door. Open the book. Read the same line six times."], ["Lisbon (thinking)", "Great. Now I'm wondering where he went."]], ir: "tarde" },
            fica: { l: "casa", f: [["Lisbon", "You can stay if you don't talk about any case and don't read my bookshelf."], ["Jane", "You have three mystery novels and every one has the ending marked in pen. You read the ending first."], ["Lisbon", "I said don't read the bookshelf!"], ["Jane", "Sorry. Switching it off."]], ir: "tarde" },
            tarde: { l: "chuva", f: [["Narrator", "The afternoon turns to rain. Your phone rings: Cho. A body in Davis. You look at the phone. You look at the window."]], e: [{ t: "Answer, of course", ir: "atende" }, { t: "Let it ring once, just once", ir: "deixa", c: 1 }] },
            atende: { l: "chuva", f: [["Lisbon", "Lisbon. On my way."], ["Narrator", "At the crime scene, Jane's already there, leaning on the squad car, with a croissant saved in a napkin for you."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            deixa: { l: "chuva", f: [["Narrator", "It rings once. Twice. You answer on the third ring. But for two whole rings you had a Saturday off."], ["Narrator", "At the crime scene, Jane's already there, with a croissant saved in a napkin for you."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "chuva", fim: { tipo: "bom", selo: "DAY OFF", t: "Lesson two", x: "\"Day-off lesson two,\" he says, handing you the croissant. \"When you can't have the day, have the moment.\" You eat the croissant standing in the rain next to a corpse, and it's the best part of your Saturday." } },
            fimMedio: { l: "chuva", fim: { tipo: "medio", selo: "ON CALL", t: "Next Saturday", x: "The case lasts the whole weekend. On Monday, a hand-drawn day-off voucher appears on your desk, signed \"Leisure Department, Patrick Jane, director.\" You put it in your drawer. You haven't used it yet." } },
        },
    },
    {
        id: "x_tv", n: 10, extra: true, titulo: "The TV psychic", ponto: "Jane, before everything", medidor: "Humility",
        resumo: "Los Angeles, years before the CBI. Patrick Jane is the most famous psychic on television. And he thinks he can do anything.", pistas: {},
        nos: {
            inicio: { l: "estudio", f: [["Narrator", "A TV studio, hot lights, a packed audience. You're the psychic of the moment. Expensive suits, a perfect smile, a house in Malibu."], ["Host", "Patrick, the lady in the third row lost her husband. Does he have a message for her?"], ["Jane (thinking)", "Ring on the wrong finger, a creased photo in her purse, men's cologne on her scarf. She wants to hear that he forgives her. I can give her that. With a dash of drama, it's a whole segment."]], e: [{ t: "Put on the full show", ir: "show", c: -1 }, { t: "Tell her just what she needs, no drama", ir: "simples", c: 1 }] },
            show: { l: "estudio", f: [["Narrator", "You close your eyes, make your hand tremble, lower your voice. The audience holds its breath. The lady cries. The ratings go up two points."], ["Producer (in your ear)", "Perfect. Do it again next week."]], ir: "casa" },
            simples: { l: "estudio", f: [["Jane", "He'd say there's nothing to forgive. And that it's time to wear the ring on the right hand again."], ["Narrator", "She smiles through her tears. The audience claps politely. The producer grimaces."]], ir: "casa" },
            casa: { l: "casa", f: [["Narrator", "Malibu, late at night. Your wife, Angela, is waiting in the kitchen. Your daughter is asleep upstairs."], ["Angela", "You could stop, Patrick. We have enough. You're really good at understanding people. You could do something honest with it."]], e: [{ t: "Laugh and say nobody pays for honesty", ir: "ri" }, { t: "Promise to think about it", ir: "pensa", c: 1 }] },
            ri: { l: "casa", f: [["Jane", "Nobody pays for honesty, darling. They pay for hope."], ["Angela", "And who pays for yours?"], ["Narrator", "She goes up to bed. You stay in the kitchen, her words hanging in the air."]], ir: "convite" },
            pensa: { l: "casa", f: [["Jane", "I'll think about it. Really."], ["Angela", "You've been saying that for two years."], ["Jane", "This time I said \"really.\""], ["Narrator", "She laughs and kisses your forehead. You almost believe yourself."]], ir: "convite" },
            convite: { l: "estudio", f: [["Narrator", "Days later, the producer has a proposal: a live special about a serial killer the police can't catch. You'd profile him on TV."], ["Producer", "Record ratings. You just have to look confident."]], e: [{ t: "Say yes", ir: "aceita" }, { t: "Turn it down and go home early", ir: "recusa", c: 2 }] },
            aceita: { l: "estudio", fim: { tipo: "ruim", selo: "LIVE", t: "One sentence too many", x: "You accept. You say too much, too confidently, in front of millions of people. You don't know it yet, but that night will cost you everything you love. It's the only story in this folder with no possible happy ending, because the show already told how it ends." } },
            recusa: { l: "casa", se: { conf: 3, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "casa", fim: { tipo: "bom", selo: "ONE MORE NIGHT", t: "What might have been", x: "In this file, you say no. You get home early, make pancakes for dinner just to hear your daughter laugh, and sleep with the window open. It's not what happened. It's what he imagines at three a.m. on the CBI couch, when he can't sleep." } },
            fimMedio: { l: "casa", fim: { tipo: "medio", selo: "ALMOST", t: "Almost", x: "You say no, but only this once. The producer calls again the next week. You know you'll end up saying yes. So does he." } },
        },
    },
    {
        id: "x_primeira", n: 11, extra: true, titulo: "The first time he saw her", ponto: "Jane", medidor: "Curiosity",
        resumo: "The day Patrick Jane walked into the CBI, told from inside his head.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrator", "Sacramento. You're still a man who doesn't sleep, barely eats and thinks about one thing only: finding whoever destroyed your family. The CBI is investigating the case. You need to get in."], ["Jane (thinking)", "I don't need friends here. I need access."]], ir: "ela" },
            ela: { l: "escritorio", f: [["Narrator", "The agent in charge crosses the room toward you. Short, quick, hair tied back, a crucifix at her neck, badge on her belt."], ["Lisbon", "You're Jane. The TV psychic."], ["Jane (thinking)", "She's already decided I'm a fraud. She's right. She's the first person in months who looks at me without pity."]], e: [{ t: "Read her life out loud, to impress her", ir: "le", c: -1 }, { t: "Admit you're not psychic", ir: "admite", c: 2 }] },
            le: { l: "escritorio", f: [["Jane", "Eldest sister. Raised her brothers. Catholic, not practicing. Drinks her coffee black because she thinks sugar is weakness."], ["Lisbon", "Are you done?"], ["Jane", "No. You're also tired of men who do exactly what I just did."], ["Narrator", "She doesn't smile. But she doesn't leave. You make a note of that."]], ir: "caso" },
            admite: { l: "escritorio", f: [["Jane", "There's no such thing as a psychic. I just pay attention to people. A lot."], ["Lisbon", "Then why did you fake it on TV for years?"], ["Jane", "Because it paid well. And because I was a worse person."], ["Narrator", "She looks at you for a long moment. Then she holds out her hand."]], ir: "caso" },
            caso: { l: "noite", f: [["Narrator", "First case together. You solve it in one afternoon, your way: breaking three rules and annoying two suspects."], ["Lisbon", "You can't do that here. There are procedures."]], e: [{ t: "Promise to follow procedure", ir: "promete" }, { t: "Tell the truth: you won't", ir: "verdade", c: 1 }] },
            promete: { l: "noite", f: [["Jane", "I promise."], ["Lisbon", "You're lying."], ["Jane", "I am. But it was a polite lie."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            verdade: { l: "noite", f: [["Jane", "I won't follow them. But I promise to warn you before I break something. Almost always."], ["Lisbon", "Almost always."], ["Jane", "It's the most honest promise I've made in years."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "FIRST DAY", t: "Access", x: "That night, at the motel, you write in your notebook: \"CBI: access obtained.\" And below it, in smaller handwriting you'll deny writing: \"Lisbon: unpredictable. Investigate.\" That investigation will take you ten years." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "TOLERATED", t: "A trial week", x: "She gives you a trial week. You barely scrape through. She says it's because of the results. You both pretend to believe it." } },
        },
    },
    {
        id: "x_natal", n: 12, extra: true, titulo: "Christmas tricks", ponto: "Jane", medidor: "Generosity",
        resumo: "Christmas Eve in the empty CBI. Jane decides to give each member of the team a present, using the one thing he knows how to do.",
        requer: () => today() >= "2026-12-24" ? "" : `arrives in ${dataBonita("2026-12-24")}`, pistas: {},
        nos: {
            inicio: { l: "festa", f: [["Narrator", "December twenty-fourth, six p.m. The party's over. The floor is empty, with leftover decorations and a crooked tree."], ["Jane (thinking)", "Every year I spend the night here. This year, at least, I'll leave something for them to find tomorrow."]], ir: "cho" },
            cho: { l: "escritorio", f: [["Narrator", "Cho's desk. A stack of books, all hardcover, all with unbroken spines. Except one, worn from rereading."]], e: [{ t: "A new book by the same author", ir: "cholivro", c: 1 }, { t: "A bookmark with his favorite line", ir: "chomarca", c: 1 }] },
            cholivro: { l: "escritorio", f: [["Narrator", "You leave the new book on top of the stack, no note. He'll know it was you. He'll pretend he doesn't."]], ir: "rv" },
            chomarca: { l: "escritorio", f: [["Narrator", "You copy out by hand the line underlined three times in the worn book and leave it as a bookmark. He'll keep it for years."]], ir: "rv" },
            rv: { l: "escritorio", f: [["Narrator", "Rigsby's and Van Pelt's desks, side by side. A coffee mug with lipstick on the rim on his desk. A mint wrapper on hers."]], e: [{ t: "Two movie tickets in one envelope", ir: "ingressos", c: 1 }, { t: "Separate gifts, so as not to give away the secret", ir: "separados" }] },
            ingressos: { l: "escritorio", f: [["Narrator", "One envelope, two tickets, Sunday showing. Written on the front: \"For whoever knows how to use them.\" They'll argue over who left it. They'll go to the movies together anyway."]], ir: "lisbon" },
            separados: { l: "escritorio", f: [["Narrator", "A box of donuts for him, a vegetarian cookbook for her. Discreet. Polite. A little dull. Sometimes being discreet is the present."]], ir: "lisbon" },
            lisbon: { l: "noite", f: [["Narrator", "Lisbon's office. You stop at the door. You've been thinking about what to give her for a year and nothing seems right."], ["Jane (thinking)", "She doesn't want things. She wants people to stay."]], e: [{ t: "Leave a note: \"Still here.\"", ir: "bilhete", c: 2 }, { t: "Leave an expensive snow globe", ir: "globo" }] },
            bilhete: { l: "noite", f: [["Narrator", "A folded piece of paper under her keyboard, where only she'll find it: \"Another year and I'm still here. Merry Christmas, Teresa.\""]], se: { conf: 4, sim: "fimBom", nao: "fimMedio" } },
            globo: { l: "noite", f: [["Narrator", "A snow globe with a little church inside. It's pretty. She'll like it. But you know that wasn't it."]], se: { conf: 4, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "MERRY CHRISTMAS", t: "Christmas morning", x: "In the morning, you wake up on the couch under a blanket that wasn't there and next to a mug of tea that's still warm. On the saucer, a note in her handwriting: \"I know. Stay.\"" } },
            fimMedio: { l: "amanhecer", fim: { tipo: "medio", selo: "PRESENTS", t: "Nobody signed", x: "Everyone finds their presents. Nobody mentions who left them. Lisbon spends the morning smiling at her computer and picking fights with you over anything, which is her way of saying thanks." } },
        },
    },
    {
        id: "x_novato", n: 13, extra: true, avatar: true, titulo: "The rookie's first day", ponto: "You", medidor: "Instinct",
        resumo: "You're the new agent on Lisbon's team. Your avatar from the Profile steps into the scene. Jane is reading you before you even say good morning.", pistas: {},
        nos: {
            inicio: { l: "escritorio", ex: 0, f: [["Narrator", "CBI, eight a.m. Your first day. New badge, tight shoes, a coffee you don't dare drink."], ["Lisbon", "Welcome to the team. Rule number one: if Jane tells you to do something, you ask me first."], ["Jane (from the couch)", "Rule number two: she'll say no. Do it anyway."]], e: [{ t: "Laugh at the joke", ir: "ri" }, { t: "\"Yes, boss. I'll ask first.\"", ir: "chefe", c: 1 }] },
            ri: { l: "escritorio", ex: 0, f: [["Narrator", "You laugh. Lisbon doesn't. Jane smiles at you like he just gained an ally."], ["Lisbon", "Great. Another one."]], ir: "leitura" },
            chefe: { l: "escritorio", ex: 1, f: [["You", "Yes, boss. I'll ask first."], ["Lisbon", "See, Jane? That's how you say it."], ["Jane", "Give it a week."]], ir: "leitura" },
            leitura: { l: "escritorio", ex: 3, f: [["Jane", "Let me guess. You got here half an hour early, sat in the car rehearsing what to say and changed shirts twice."], ["You", "How did you..."], ["Jane", "You've still got the tag from the second shirt on your collar."]], e: [{ t: "Rip off the tag, awkwardly", ir: "etiqueta" }, { t: "Read Jane right back", ir: "devolve", c: 1 }] },
            etiqueta: { l: "escritorio", ex: 3, f: [["Narrator", "You rip off the tag. Cho, at the next desk, hands you scissors without looking up from his book."], ["Cho", "Happens to everybody."], ["Jane", "It never happened to me."], ["Cho", "You don't wear tags. You don't even wear socks."]], ir: "cena" },
            devolve: { l: "escritorio", ex: 2, f: [["You", "And you slept on that couch, drank cold tea at six and already annoyed the boss before eight. There's sugar on your sleeve and she's giving you a look."], ["Narrator", "Silence. Van Pelt nearly chokes on her coffee. Rigsby slaps the desk."], ["Jane", "Oh, I like this one."], ["Lisbon", "Great. Now there are two of them."]], ir: "cena" },
            cena: { l: "vinha", ex: 1, f: [["Narrator", "An hour later, your first case: a dead man in the middle of the vines at a vineyard. Lisbon has you look at the scene before anyone else."], ["Lisbon", "What do you see?"]], e: [{ t: "\"His shoes are clean. He didn't walk here.\"", ir: "sapatos", c: 2 }, { t: "\"It was a robbery. His wallet's gone.\"", ir: "carteira" }] },
            sapatos: { l: "vinha", ex: 0, f: [["Lisbon", "Good. So?"], ["You", "So he was carried. Someone wanted it to look like he died here."], ["Jane (quietly, just to you)", "And whoever carried him limped on the way back. Look at the right footprint, deeper. But don't say it yet. Let her find it."]], ir: "final" },
            carteira: { l: "vinha", ex: 3, f: [["Lisbon", "The wallet's in his back pocket. Did you check the back pocket?"], ["You", "...Não, chefe."], ["Jane", "Nobody checks on the first day. Look at his shoes now. They're clean. What does that tell you?"]], ir: "final" },
            final: { l: "amanhecer", ex: 0, se: { conf: 3, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "PROMISING ROOKIE", t: "A place on the team", x: "At the end of the day, there's a mug on your desk with your name written by hand, in Lisbon's handwriting. Next to it, a cup of tea, with Jane's handwriting on the saucer: \"Welcome. She likes you. Don't tell her I told you.\"" } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "IN TRAINING", t: "Again tomorrow", x: "You get more wrong than right, but the case closes. On the way out, Lisbon says: \"Tomorrow, eight o'clock. No tag on the shirt.\" You'll be back. Everybody comes back." } },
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
            return `<div class="xcard tranc">${ico("lock")}<div><b>${esc(c.titulo)}</b><small>${esc(c.ponto)}${c.aviso ? " · " + esc(c.aviso) : ""}</small><small class="xfalta">To unlock: ${esc(falta)}</small></div></div>`;
        return `<button class="xcard ${reg ? "feito" : "novo"}" data-cap="${c.id}">${ico("clip")}<div><b>${esc(c.titulo)}</b><small>${esc(c.resumo)}</small><span class="xinfo">${esc(c.ponto)} · ${reg ? `${vistos}/${fins} finais` : "New"}</span></div></button>`;
    }).join("");
}
$("xLista").onclick = (e) => { const b = e.target.closest("button.xcard"); if (b)
    abrirCapitulo(b.dataset.cap); };
ACH.push(["lado1", "Off screen", "Open your first unaired file"], ["lados", "Archivist", "Finish all the unaired files"]);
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
        c.fillText("THE PSYCHIC", 800, 560);
        const on = Math.sin(t * 3) > 0;
        circ(c, 1400, 120, 16, on ? "#ff3a3a" : "#5a1a1a");
        if (on)
            brilho(c, 1400, 120, 70, "rgba(255,60,60,A)", .5);
        c.font = "bold 22px Arial";
        c.fillStyle = on ? "#ff6a6a" : "#6a2a2a";
        c.fillText("ON AIR", 1470, 128);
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
        c.fillText("OPEN", 380, 300);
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
