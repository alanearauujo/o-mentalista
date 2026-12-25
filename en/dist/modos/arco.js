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
        id: "jl1", n: 1, arco: true, libera: "2026-12-15", titulo: "A pony in the parking lot", ponto: "Lisbon",
        resumo: "It's Lisbon's birthday. She hid it from everyone. Almost everyone.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrator", "CBI, seven p.m. The floor's almost empty. It's your birthday and you didn't tell a soul. Just how you like it."], ["Lisbon (thinking)", "Another year. Another stack of reports. It's fine. Everything's fine."], ["Jane", "Lisbon. Got a sec? There's something in the parking lot that really needs you."], ["Lisbon", "If it's another suspect locked in the trunk of my car, I swear, Jane..."], ["Jane", "It's not. This time it's much worse. Come on."]], e: [{ t: "Follow him", ir: "estac" }, { t: "\"I'm busy.\"", ir: "ocupada" }] },
            ocupada: { l: "escritorio", f: [["Lisbon", "I'm busy."], ["Jane", "You're pretending to be busy. You've been turning the same page for ten minutes. And chewing on your pen cap, which is what you do when you're sad and won't admit it."], ["Lisbon (thinking)", "I hate it when he does that. I hate it even more when he's right."], ["Lisbon", "...Cinco minutos. E tira esse sorriso da cara."]], ir: "estac" },
            estac: { l: "estacionamento", f: [["Narrator", "Under the only working streetlight, tied to an orange cone, a white pony is munching the grass in the planter. There's a crooked red bow around its neck."], ["Lisbon", "Jane. That's a horse."], ["Jane", "It's a pony. Happy birthday, Teresa."], ["Lisbon (thinking)", "Teresa. He almost never says my name. And how does he know it's today?"], ["Jane", "Once, on a stakeout at two in the morning, you told me you asked for a pony every birthday. Every year. And every year it didn't come."]], e: [{ t: "Laugh. Really laugh.", ir: "riso", v: 1 }, { t: "\"Animals in the parking lot are against the rules, Jane.\"", ir: "regra" }, { t: "\"You remembered that?\"", ir: "sabia", v: 2 }] },
            riso: { l: "estacionamento", f: [["Narrator", "You laugh. Not the polite office laugh. The other one. The one that escapes, that folds you in half, that no one at the CBI has heard yet."], ["Jane", "There. That's it. That's all I wanted to see."], ["Narrator", "He's not looking at the pony. He's looking at you. Like he's the one who got a present."]], ir: "fim" },
            regra: { l: "estacionamento", f: [["Lisbon", "That breaks about four regulations, Jane."], ["Jane", "Five. I counted on the way. One of them I didn't even know existed."], ["Narrator", "The pony nudges your shoulder with its nose. You try to keep your boss face on. It doesn't last three seconds."], ["Lisbon (thinking)", "He remembered. Something I said once, half asleep, years ago."]], ir: "fim" },
            sabia: { l: "estacionamento", f: [["Lisbon", "I said that ONCE. In a car. At two in the morning. I was basically asleep."], ["Jane", "I know. You snore a bit, by the way."], ["Lisbon", "Jane."], ["Jane", "I pay attention, Lisbon. To everything. But to you, more."], ["Narrator", "He says it looking at the pony, the way you'd mention the weather. You'll spend the whole night replaying it in your head."]], ir: "fim" },
            fim: { l: "estacionamento", se: { vinc: 2, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "estacionamento", fim: { tipo: "bom", selo: "KEPT", t: "The photo on the monitor", x: "The pony went back to its owner the next day, with an apology note for the janitor. Its photo didn't. It stayed taped to the corner of your monitor, next to the crucifix. Jane saw it. He didn't say a word. He just smiled into his tea the rest of the week." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "FILED", t: "Regulations and ponies", x: "The pony was returned and you wrote a two-page report on animals on state property. Jane read the whole thing out loud, imitating your voice. You threw a stapler at him. Later, alone, you read it again and laughed." } },
        },
    },
    {
        id: "jlcasados", n: 2, arco: true, libera: "2026-12-16", titulo: "Married for a weekend", ponto: "Lisbon",
        resumo: "A couples-only retreat. A dead man in the lake. And a fake ring that weighs more than it should.", teaser: "A couples' retreat, a fake ring and a therapist who asks too much.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrator", "Lake Tahoe. A man turned up floating at the Harmony Retreat, a very expensive place where couples in crisis go to try to save themselves."], ["Lisbon", "The retreat only takes couples. Rigsby and Van Pelt are... busy."], ["Cho", "I'm not marrying him, boss."], ["Jane", "Nobody asked you, Cho. Well, Lisbon. Looks like it's us."], ["Lisbon (thinking)", "He's way too happy about this. Why is he way too happy about this?"]], e: [{ t: "Agree, but with rules", ir: "regras", v: 1 }, { t: "\"It's work. Just work.\"", ir: "logo" }] },
            regras: { l: "escritorio", f: [["Lisbon", "Rule one: no pet names. Rule two: you only touch me if someone's watching. Rule three: no hypnosis. On anyone."], ["Jane", "Deal, darling."], ["Lisbon", "JANE."], ["Jane", "Just testing rule one. It works."]], ir: "chegada" },
            logo: { l: "escritorio", f: [["Lisbon", "Fine. It's work. Just work."], ["Jane", "Of course. Work. I'll go get the rings."], ["Lisbon", "What do you mean you HAVE rings?"], ["Jane", "I have lots of things, Lisbon. You just never ask."]], ir: "chegada" },
            chegada: { l: "retiro", f: [["Desk clerk", "Welcome to Harmony. The couple's name, for the form?"], ["Jane", "Mr. and Mrs. Jane."], ["Lisbon (thinking)", "He didn't even hesitate. Not half a second. As if he'd rehearsed it."], ["Narrator", "On the form, in his neat handwriting: \"P. & T. Jane.\" You stare at the \"T\" longer than you should."], ["Narrator", "A log cabin, a fire going, the smell of pine. The ring on your finger is borrowed and it still feels warm. The therapist, Dr. Hollis, smiles too much."], ["Hollis", "To start: how did you two meet?"]], e: [{ t: "Let Jane make it up", ir: "inventa" }, { t: "Tell the truth, in disguise", ir: "verdade", v: 2 }] },
            inventa: { l: "retiro", f: [["Jane", "Paris. Springtime. She arrested me for stealing a croissant. It was love at first handcuff."], ["Narrator", "The other couples laugh. The doctor writes something down. You kick his ankle under the table. He doesn't even blink."], ["Jane (quietly)", "See? Chemistry."]], ir: "exercicio" },
            verdade: { l: "retiro", f: [["Lisbon", "He showed up at my job. Annoying, smug, zero boundaries. Turned everything upside down. And never left."], ["Hollis", "And did you want him to?"], ["Lisbon", "At first? Every single day. Now..."], ["Narrator", "You don't finish. The whole room waits. Next to you, for the first time all day, Jane has stopped smiling. He's waiting too."]], ir: "exercicio" },
            exercicio: { l: "retiro", f: [["Hollis", "Trust exercise. She falls backward, eyes closed. He catches her."], ["Jane (quietly)", "I've got you, Lisbon. Always."]], e: [{ t: "Fall without looking", ir: "cai", v: 1 }, { t: "\"I don't fall.\"", ir: "recusa" }] },
            cai: { l: "retiro", f: [["Narrator", "You close your eyes and fall. His hands are there before you're halfway down. And they stay. One second longer than the exercise called for. Two."], ["Jane (in your ear)", "The doctor didn't blink when she talked about the lake. People who don't blink have rehearsed."], ["Lisbon (thinking)", "He used the exercise to slip me a clue. Of course he did. So why is my heart doing this?"]], ir: "pier" },
            recusa: { l: "retiro", f: [["Lisbon", "I don't fall."], ["Jane", "Then I will."], ["Narrator", "He throws himself backward without warning. You catch him on reflex, both of you nearly on the floor, you laughing out of sheer anger. The room gives a standing ovation."], ["Jane (laughing)", "Look at that. You caught me. And from down here I can see the doctor's ring left a mark, but she doesn't wear it anymore."]], ir: "pier" },
            pier: { l: "noite", f: [["Narrator", "Midnight. Everyone asleep. The two of you go down to the dock with a flashlight, where Richard Allen's body was found floating."], ["Lisbon", "The coroner said he hit his head before he went into the water. Tahoe police think it was the wife. They fought at dinner, everyone saw."], ["Jane", "Everyone saw. That's exactly why it wasn't her. Nobody about to kill someone fights with him in front of twenty witnesses three hours earlier."], ["Narrator", "Your flashlight stops on something: the dock's canoe is tied with a perfect sailor's knot. The other three are tied any old way."], ["Narrator", "On the bow, a dark stain. And, caught on a splinter of wood, a thread of wine-colored wool."], ["Lisbon (thinking)", "Wine. Dr. Hollis was wearing a wine cardigan at dinner. And this morning she was in a blue blazer, in a place where it's forty degrees out."]], e: [{ t: "Check the doctor's office", ir: "agenda" }, { t: "Ask what Jane already knows", ir: "sabe", v: 1 }] },
            agenda: { l: "retiro", f: [["Narrator", "The doctor's office is locked. Jane opens it with a hairpin in four seconds. You pretend you didn't see. You always pretend you didn't see."], ["Narrator", "In her planner, yesterday's last line, in her handwriting: \"10 p.m., R. Allen, dock.\" She told the police she went to bed at nine."], ["Narrator", "In the bottom drawer, the retreat's receipts. Twelve sessions billed to the Allens. On the attendance sheet, only three."], ["Lisbon", "He found out she was billing for sessions that didn't exist. And he set up a meeting at the dock to settle it."]], ir: "confronto" },
            sabe: { l: "noite", f: [["Lisbon", "You already know who did it. You've known since lunch."], ["Jane", "Since breakfast, actually. But I wanted to watch you get there. You look beautiful when you find the missing piece."], ["Lisbon", "Jane. Focus."], ["Jane", "The ring mark on her finger. Her husband left and took half of everything. This retreat is the only thing she has left. And someone threatened to take it."], ["Narrator", "In her planner, which he \"borrowed\" at dinner: \"10 p.m., R. Allen, dock.\" She told the police she went to bed at nine."], ["Narrator", "Folded inside the planner, a receipt from the retreat. Twelve sessions billed to the Allens. On the attendance sheet, only three."]], ir: "confronto" },
            confronto: { l: "retiro", f: [["Narrator", "Morning. Group session. Dr. Hollis smiles at the circle of couples as if nothing happened. Until she sees the wine-colored thread in an evidence bag on the table."], ["Hollis", "You think I didn't notice? You two aren't married."], ["Hollis", "But you're not pretending either. That's what bothers me."], ["Narrator", "Silence in the room. Nobody answers. Not even him. Especially not him. She tried to turn the tables. She almost pulled it off."]], e: [{ t: "Lay out the evidence, one by one", ir: "provas" }, { t: "Let Jane do it his way", ir: "truque" }] },
            provas: { l: "retiro", f: [["Lisbon", "Doctor, you went to bed at nine. But your planner says dock, ten p.m. Your receipts say twelve sessions. The sheet says three. And your canoe has a sailor's knot and a thread from your cardigan."], ["Lisbon", "Where's the cardigan, Doctor?"], ["Narrator", "She looks at the lake. She doesn't need to answer. The cardigan is down at the bottom, with a rock inside it."]], ir: "confissao" },
            truque: { l: "retiro", f: [["Jane", "Doctor, we should do the empty chair exercise. You talk to someone who isn't here anymore. How about Richard?"], ["Narrator", "He pulls a chair into the middle of the circle. Slowly, he lays the wine-colored thread on it. The doctor can't take her eyes off the chair."], ["Jane", "Talk to him. He's been waiting since ten p.m. At the dock."]], ir: "confissao" },
            confissao: { l: "retiro", f: [["Hollis", "I built this place after my husband left. I teach people how to save a marriage, and I couldn't save my own. This was all I had."], ["Hollis", "The retreat was going under. I billed a few extra sessions. Just to make the month. Richard saw. He met me at the dock and laughed in my face. He said: \"You sell marriage and you couldn't even make yours work.\""], ["Hollis", "I pushed him. Just once. He hit his head on the canoe. I stood there watching the water... and I didn't jump in. I could have jumped in."], ["Narrator", "You cuff Dr. Hollis in front of the circle of couples. Nobody says a word. One of the wives grabs her husband's hand. Tight."], ["Lisbon (thinking)", "She had a ring too. And all that was left of it was a mark on her finger and a lake."]], ir: "quarto" },
            quarto: { l: "retiro", f: [["Narrator", "Case closed. But the road only reopens tomorrow. There's still one night left in the cabin. One room. One bed. And a couch far too short for a man that tall."], ["Jane", "The couch is mine. I have professional experience with couches."], ["Narrator", "You go into the bedroom. The bed is huge, dark wood, with a patchwork quilt and too many pillows. The kind made for two. The kind that reminds you every second that it was made for two."], ["Narrator", "Through the half-open door, you watch him trying to fit on the couch. Feet hanging off. One arm dangling. He folds his jacket into a pillow, with the care of someone who's been doing it for years."], ["Lisbon (thinking)", "He sleeps on a couch every night. Even here. Even with a bed five yards away."]], e: [{ t: "Offer him half the bed", ir: "oferece", v: 1 }, { t: "Throw a pillow at him and turn off the light", ir: "travesseiro" }] },
            oferece: { l: "retiro", f: [["Lisbon", "Jane. The bed is big. You could... We're adults."], ["Narrator", "Silence on the other side of the door. So long you think he's fallen asleep."], ["Jane", "If I lie down there, Lisbon, I won't sleep. And neither will you."], ["Narrator", "He doesn't say it as a joke. It's the first time he's said something like that and not meant it as a joke."], ["Lisbon", "...Boa noite, Jane."], ["Jane", "Good night, Teresa."], ["Narrator", "You lie down taking up only half the bed. The other half feels bigger than the whole room."]], ir: "deitada" },
            travesseiro: { l: "retiro", f: [["Narrator", "You grab the fluffiest pillow in the pile and throw it through the door. It hits him square in the face."], ["Jane", "Was that assault or affection?"], ["Lisbon", "A donation. Go to sleep."], ["Narrator", "You turn off the light. In the dark, you hear him hug the pillow and sigh, content, like a cat. You smile at the ceiling, where nobody can see."]], ir: "deitada" },
            deitada: { l: "noite", f: [["Narrator", "You take off the borrowed ring and look at it in the moonlight. It's still warm. It takes you a while to put it on the nightstand. When you do, you miss the weight."], ["Narrator", "The quilt smells of lavender and wood. On the other side of the wall, he turns over on the couch. You count. Once. Three times. Seven. He isn't sleeping either."], ["Lisbon (thinking)", "Five yards. A half-open door. And the two of us pretending it's the safest distance in the world."]], ir: "madrugada" },
            madrugada: { l: "retiro", f: [["Narrator", "Three in the morning. You wake up to his voice coming from the living room. Just one word, very quiet, almost a moan. A name."], ["Lisbon", "Jane? What did you say?"], ["Narrator", "Silence. You go into the living room. By the last of the firelight, Jane is sitting on the couch, awake, as if he'd never slept. In pajamas."], ["Lisbon (thinking)", "Pajamas. Blue, striped, buttoned all the way up. In all these years I've never seen Jane in pajamas. I thought he slept in his suit. Vest included."], ["Narrator", "On the side table by the couch, on a folded napkin, there's a ring. Not the fake one. His. The real one."], ["Lisbon (thinking)", "He took it off. To wear the fake one, with me, he took his off. In all these years I've never seen his hand without that ring."], ["Jane", "Lisbon? Why are you awake?"], ["Narrator", "You stand frozen in the middle of the room. One second. Two. Too long. He notices. Of course he notices."], ["Lisbon", "None of your business."], ["Narrator", "You turn around, go back to the bedroom and shut the door. Then you lean against it, eyes closed, your heartbeat loud in your ears."], ["Lisbon (thinking)", "This is too much. He's just my consultant. My partner. That's all. I must be having my thirties crisis, completely losing it, falling apart over a pair of striped pajamas at three in the morning."], ["Narrator", "From the other side of the door, very quietly, his voice: \"Good night, Lisbon.\" He knew you were still standing there."]], se: { vinc: 4, sim: "manhaBoa", nao: "manhaLeve" } },
            manhaBoa: { l: "retiro", f: [["Narrator", "In the morning the couch is empty and there's tea on the table. Next to it, a note: \"Best marriage I've ever faked. Shame it's over. J.\""], ["Narrator", "The real ring is back on his finger. You fold the note in four and put it in your wallet."]], ir: "segunda" },
            manhaLeve: { l: "retiro", f: [["Narrator", "In the morning he's already in the car, honking, the real ring back on his finger. Nobody mentions the night. Neither of you."]], ir: "segunda" },
            segunda: { l: "escritorio", f: [["Narrator", "Monday, CBI. The borrowed ring won't come off your finger. It swelled in the mountain cold. You spend the morning with your hand hidden in your pocket."], ["Rigsby", "Boss... is that a wedding ring?"], ["Lisbon", "It's an ongoing investigation, Rigsby."], ["Narrator", "On your desk, an envelope with no return address. Inside, a photo: the cabin's living room, at night, taken from outside, through the window. You frozen in the middle of the room. Him on the couch, in pajamas. The clock on the wall says three a.m."], ["Narrator", "On the back, handwritten: \"Congratulations to the happy couple.\" And below it, drawn in red, a smile."], ["Lisbon (thinking)", "Someone was out there. Watching. At exactly that moment. The one moment that was only ours."]], se: { vinc: 4, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "TO BE CONTINUED", t: "Congratulations to the happy couple", x: "You didn't show Jane the photo. Not yet. You put it in your wallet, next to his note. Two pieces of paper together: one that makes you smile, one that won't let you sleep. And the question nobody answered: what name did he say at three in the morning?" } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "TO BE CONTINUED", t: "He went pale", x: "You showed Jane the photo. He went pale. For the first time since you've known him, Patrick Jane had no joke to make. He just said, quietly: \"Don't go out alone tonight.\"" } },
        },
    },
    {
        id: "jl2", n: 3, arco: true, libera: "2026-12-16T22:00", titulo: "Tea at three in the morning", ponto: "Lisbon",
        resumo: "A stakeout in the rain. The suspect doesn't show. The conversation goes where it shouldn't.", teaser: "A stakeout, a cramped car and the question you never had the nerve to ask.", pistas: {},
        nos: {
            inicio: { l: "carro", f: [["Narrator", "A stakeout on an empty Sacramento street. Four hours and no sign of the suspect. The rain won't stop and the car windows are fogged from the inside."], ["Jane", "You brought coffee, I brought tea. We could pretend it's a date."], ["Lisbon", "We couldn't. And we won't."], ["Jane", "We're already pretending it's a stakeout."]], e: [{ t: "Laugh, even though you don't want to", ir: "piada", v: 1 }, { t: "\"Be quiet and watch the door.\"", ir: "quieto" }] },
            piada: { l: "carro", f: [["Lisbon", "You're impossible."], ["Jane", "You've been saying that for years. I'm starting to think it's a compliment."], ["Lisbon (thinking)", "Maybe. He's never going to know that."], ["Lisbon", "Has anyone ever told you you're really full of yourself?"], ["Jane", "You. Every week. Sometimes twice in the same day."]], ir: "conversa" },
            quieto: { l: "carro", f: [["Narrator", "He laughs to himself and looks out the window. Silence. Just the rain drumming on the roof. The smell of his tea mixed with your coffee. Ten minutes later, you're the one who breaks the silence."]], ir: "conversa" },
            conversa: { l: "carro", f: [["Lisbon", "Jane. You took the ring off at Tahoe. Why did you put it back on?"], ["Narrator", "He takes his time. He turns the ring on his finger, slowly, the way he does when he thinks nobody's looking. You always are."]], e: [{ t: "Wait. No rush at all.", ir: "espera", v: 2 }, { t: "\"Sorry. Forget it.\"", ir: "desculpa", v: 1 }] },
            espera: { l: "carro", f: [["Jane", "Because taking it off would mean it's over. That they're really gone. And I still don't know if I'm allowed that."], ["Jane", "Yet."], ["Lisbon (thinking)", "Yet. He said yet."], ["Narrator", "He turns to face you. His eyes are wet and he doesn't hide it. The space between the seats feels a lot smaller than it did an hour ago."], ["Narrator", "You don't say anything. You just rest your hand on his arm. He covers it with his."]], ir: "luzA" },
            desculpa: { l: "carro", f: [["Lisbon", "Sorry. It's none of my business. Forget it."], ["Jane", "No. It's okay. Someday I'll tell you, Lisbon. I promise. You know you'll be the first."], ["Narrator", "He looks at you. Not at the ring, not at the street. At you."], ["Jane", "I care about you a lot, Teresa. But I still can't let them go. I'm still broken."], ["Lisbon", "You know we're partners. You can count on me. That's what partners are for."], ["Jane", "Yes. Partners."], ["Narrator", "He looks away, out the window."], ["Lisbon (thinking)", "I want out of this car right now. Open the door and walk in the rain until this passes."], ["Narrator", "He turns suddenly. Opens his mouth. Hesitates. You look him in the eye."], ["Jane", "Teresa..."]], ir: "luzB" },
            luzA: { l: "carro", f: [["Narrator", "A light comes on in the building across the street. The suspect slips out the side door, hood up."], ["Lisbon", "That's him. Let's go."], ["Jane", "Of course. Right on time."]], ir: "tiroA" },
            tiroA: { l: "chuva", f: [["Narrator", "You both get out of the car. The icy rain hits your face. You shout \"CBI!\" and the suspect turns."], ["Narrator", "He doesn't run. He fires."], ["Narrator", "Before you can reach your gun, Jane yanks you by the coat behind the car. The rear window explodes over both of you."], ["Jane", "Lisbon! Are you okay?"], ["Lisbon", "Stay down!"], ["Narrator", "You go around the hood and take the suspect down on the wet sidewalk. His gun goes spinning across the water. Cho's and Rigsby's sirens round the corner."], ["Narrator", "When you go to cuff him, your hand shakes. The cuff won't close. You try again. It won't close."], ["Narrator", "Jane crouches beside you and holds your wrist. He doesn't say anything. He just holds it, until your hand goes still."], ["Narrator", "Click. The cuff closes."]], ir: "bilheteA" },
            bilheteA: { l: "parabrisa", f: [["Narrator", "With the suspect already in the cruiser, you go back to the car for the radio. Broken glass on the back seat. And, tucked under the windshield wiper, soaked through, a folded piece of paper."], ["Narrator", "The handwriting is the same as on the back of the Tahoe photo."], ["Narrator", "\"Yet, Teresa?\""], ["Lisbon (thinking)", "Yet. His word. Said quietly, inside the car, with the windows shut and the rain pounding. Someone was close enough to hear."], ["Narrator", "You look down the street. Empty. Just the rain. Across the way, Jane is talking to Cho and searching for you with his eyes."], ["Narrator", "You crumple the paper and shove it in your pocket before he sees."]], se: { vinc: 5, sim: "fimBom", nao: "fimLeve" } },
            luzB: { l: "carro", f: [["Narrator", "A light comes on in the building across the street. The suspect slips out the side door, hood up."], ["Lisbon", "That's him. Let's go."], ["Jane", "Of course. Right on time."]], ir: "tiroB" },
            tiroB: { l: "chuva", f: [["Narrator", "You both get out of the car. The icy rain hits your face. You shout \"CBI!\" and the suspect turns."], ["Narrator", "He doesn't run. He fires."], ["Narrator", "Before you can reach your gun, Jane yanks you by the coat behind the car. The rear window explodes over both of you."], ["Jane", "Lisbon! Are you okay?"], ["Lisbon", "Stay down!"], ["Narrator", "You go around the hood and take the suspect down on the wet sidewalk. His gun goes spinning across the water. Cho's and Rigsby's sirens round the corner."], ["Narrator", "When you go to cuff him, your hand shakes. The cuff won't close. You try again. It won't close."], ["Narrator", "Jane crouches beside you and holds your wrist. He doesn't say anything. He just holds it, until your hand goes still."], ["Narrator", "Click. The cuff closes."]], ir: "bilheteB" },
            bilheteB: { l: "parabrisa", f: [["Narrator", "With the suspect already in the cruiser, you go back to the car for the radio. Broken glass on the back seat. And, tucked under the windshield wiper, soaked through, a folded piece of paper."], ["Narrator", "The handwriting is the same as on the back of the Tahoe photo."], ["Narrator", "\"What was he going to say, Teresa?\""], ["Lisbon (thinking)", "He said my name inside the car. With the windows shut and the rain pounding. Someone was close enough to hear."], ["Narrator", "You look down the street. Empty. Just the rain. Across the way, Jane is talking to Cho and searching for you with his eyes."], ["Narrator", "You crumple the paper and shove it in your pocket before he sees."]], se: { vinc: 5, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "ALMOST", t: "Three lines in the report", x: "The suspect was arrested before sunrise. In the report, the stakeout takes up three lines, and the shot, one. In your memory, it takes up the whole night: his hand on your wrist until the cuff closed. And a wet piece of paper in your pocket that you haven't shown anyone. Not even him." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "JUST A STAKEOUT", t: "Just a stakeout", x: "The suspect was arrested. Jane slept on the CBI couch, as always. You spent the night awake in your office, the paper drying on your desk, staring at the handwriting. You didn't tell him." } },
        },
    },
    {
        id: "jlcama", n: 4, arco: true, libera: "2026-12-19", titulo: "Only one bed", ponto: "Jane",
        resumo: "A blizzard in the mountains, the road closed, a motel with one room left. And one bed.", teaser: "Snow, a mountain motel and a room with only one bed.", pistas: {},
        nos: {
            inicio: { l: "motel", f: [["Narrator", "Sierra Nevada, eleven at night. The blizzard has closed the road to Sacramento. The Blue Pine motel has one vacancy, a flickering light and a desk clerk who looks like he's seen it all."], ["Desk clerk", "One room. One double bed. It's the last one. Want it or not?"], ["Lisbon", "I'll sleep in the car."], ["Jane (thinking)", "It's twenty-five degrees out and she's going to sleep in the car out of sheer stubbornness. And the worst part is she could."], ["Narrator", "Through the office window, you can see the parking lot. Three cars buried in snow. And one more, dark, with a clean windshield. Someone got here not long ago. Nobody got out."]], e: [{ t: "Offer to take the floor", ir: "chao", v: 1 }, { t: "Joke about sharing", ir: "piada" }, { t: "Go sleep in the car yourself", ir: "carro", v: 1 }] },
            chao: { l: "motel", f: [["Jane", "I'll take the floor. You get the bed. It's my early Christmas present."], ["Lisbon", "You'll complain about your back all week."], ["Jane", "I will. A lot. In detail. It's part of the present."], ["Narrator", "She doesn't answer. She just takes the softest pillow off the bed and drops it on the floor, next to you. Without looking."]], ir: "quarto" },
            piada: { l: "motel", f: [["Jane", "We could share. I promise to stay on my side. I don't even move in my sleep. I don't even sleep, really."], ["Narrator", "She throws the key at your chest hard enough to hurt."], ["Lisbon", "You're on the floor."], ["Narrator", "But two minutes later the spare blanket appears folded on the floor next to you. Nobody mentions it."]], ir: "quarto" },
            carro: { l: "motel", f: [["Narrator", "You go to the car. You last twenty minutes. Then someone knocks on the fogged-up window."], ["Lisbon", "Get inside, idiot. You're blue."], ["Jane", "Is it a nice blue, at least?"], ["Lisbon", "Inside. Now. Before I arrest you for stupidity."], ["Narrator", "She takes off her own scarf and wraps it around your neck, hard, like she's cuffing someone."], ["Lisbon", "If you freeze to death, who's going to annoy me in the morning?"], ["Jane (thinking)", "Coming from her, that's practically a declaration of love. I keep the sentence along with the scarf."]], ir: "quarto" },
            quarto: { l: "motel", f: [["Narrator", "Nobody brought a bag. You have a spare dress shirt in the car, wrinkled. She looks at the shirt. Looks at you. Takes it without a word and disappears into the bathroom."], ["Narrator", "When she comes back, the shirt reaches halfway down her thighs, the sleeves rolled three times, her hair down. Barefoot on the rug."], ["Jane (thinking)", "Teresa Lisbon in my shirt. I need a minute. Or an entire lifetime."], ["Lisbon", "Stop staring."], ["Jane", "I'm not staring. I'm observing. It's different. It's my job."]], e: [{ t: "Say it looks better on her", ir: "elogia", v: 1 }, { t: "Stare at the ceiling with great dedication", ir: "teto" }, { t: "Toss her your wool vest", ir: "colete", v: 1 }] },
            elogia: { l: "motel", f: [["Jane", "It looks better on you."], ["Lisbon", "Jane."], ["Jane", "Just stating a fact. I'm a man of science."], ["Narrator", "She turns to the wall quickly. But not quickly enough."], ["Jane (thinking)", "Red to the tips of her ears. I'll remember this on my deathbed."]], ir: "maos" },
            teto: { l: "motel", f: [["Narrator", "You develop a sudden, profound interest in the stains on the ceiling."], ["Lisbon", "Are you counting the stains?"], ["Jane", "Forty-two. One of them looks like Cho."], ["Narrator", "She laughs. That short laugh through her nose that she tries to swallow and never can."]], ir: "maos" },
            colete: { l: "motel", f: [["Narrator", "You take off your wool vest and toss it to her. She catches it midair, cop reflexes."], ["Jane", "This motel has the heating of an igloo."], ["Narrator", "She puts it on over the shirt. She looks ridiculous. She looks perfect. She buttons it up to her neck and smells the collar when she thinks you're not looking."], ["Jane (thinking)", "I was looking."]], ir: "maos" },
            maos: { l: "motel", f: [["Narrator", "She rubs her hands together, shivering. They're purple with cold. She blows on her fingers and pretends she isn't cold at all."]], e: [{ t: "Take her hands and warm them", ir: "sopra", v: 1 }, { t: "Make her a hot cup of tea", ir: "cha", v: 1 }] },
            sopra: { l: "motel", f: [["Narrator", "You take both her hands between yours and breathe on them, slowly, like someone lighting a fire."], ["Narrator", "She lets you. For five whole seconds, she lets you. Then she pulls her hands back and goes to build the wall."]], ir: "muralha" },
            cha: { l: "motel", f: [["Narrator", "The motel kettle is old and sounds like a train. You find two tea bags in the drawer, of a brand you deeply disapprove of."], ["Jane", "This is a crime against tea. But it's hot."], ["Narrator", "She takes the cup in both hands. Her fingers cover yours for one second longer than they needed to."], ["Lisbon", "You hate this tea."], ["Jane", "I do. I made it anyway."], ["Lisbon", "Why?"], ["Jane", "Because you were cold."], ["Narrator", "She stares at the tea for a long time, as if it had said something important."]], ir: "muralha" },
            muralha: { l: "motel", f: [["Narrator", "In the end, you both end up in the bed, because the floor is pure concrete. She builds a wall of pillows down the middle. With engineering. With a ruler, almost."], ["Lisbon", "This is the border. Cross it and you get shot."], ["Narrator", "She takes off her coat to hang it on the chair. A folded piece of paper slips out of the pocket onto the rug. She doesn't see it. You do."], ["Jane (thinking)", "Handwriting I don't know. A sentence I know far too well. \"What was he going to say, Teresa?\""], ["Jane (thinking)", "Someone was close to the car that night. And she's carried this in her pocket for two days without telling me."]], e: [{ t: "Give her the paper back", ir: "devolve", v: 1 }, { t: "Keep it and say nothing", ir: "guarda" }] },
            devolve: { l: "motel", f: [["Jane", "This fell out of your coat."], ["Narrator", "She goes white. She snatches the paper too fast, like someone hiding a weapon."], ["Lisbon", "It's nothing."], ["Jane", "Lisbon."], ["Lisbon", "Tomorrow. Please. Not tonight."], ["Narrator", "Her voice shakes on the \"please\". She turns her back to put the paper away, and you see her shoulders rising and falling too fast."], ["Jane (thinking)", "She isn't scared of the paper. She's scared of me knowing what it asks. And of me answering."], ["Jane (thinking)", "She said please. Teresa Lisbon doesn't say please. I let it wait until tomorrow."], ["Lisbon (quietly)", "If someone is watching us, it's because of you or because of me. I don't know which one scares me more."], ["Jane", "Nobody is getting near you."], ["Lisbon (quietly)", "It's not me I'm scared for, Jane."]], ir: "escuro" },
            guarda: { l: "motel", f: [["Narrator", "You slip the paper into your trouser pocket, slowly, without a sound."], ["Jane (thinking)", "One more secret between the two of us. We're starting a collection."]], ir: "escuro" },
            escuro: { l: "motel", f: [["Narrator", "Lights out. Snow tapping on the glass. A long time later, her voice in the dark, very quiet."], ["Lisbon", "Jane. Do you sleep? Really, I mean."]], e: [{ t: "Tell her the truth", ir: "verdade", v: 2 }, { t: "Dodge with a circus story", ir: "historia" }] },
            verdade: { l: "motel", f: [["Jane", "Not much. Since they've been gone... the silence is too loud. I lie there listening. Waiting for a sound that never comes."], ["Jane", "The only nights I really sleep are on the CBI couch. There's the noise of people. There's you in your office, swearing at the printer."], ["Narrator", "Silence. A long one. Then, from the other side of the wall, a rustle of fabric. She's taken out one pillow. Just one. She's opened a window in the border."], ["Lisbon", "Don't get used to it."], ["Narrator", "Her hand appears in the gap. Open. Waiting."], ["Jane (thinking)", "I take it. Of course I take it. And for the first time in years, the silence doesn't scream."], ["Narrator", "Your wedding ring touches her fingers. Cold. She feels it. You feel her feel it."], ["Jane (thinking)", "I wait for her to let go. It would be fair. She doesn't. She holds my hand, ring and all. Them and all."], ["Lisbon (quietly)", "I haven't been sleeping right either, you know. Not since that stakeout."], ["Jane", "I know."], ["Lisbon", "How do you know?"], ["Jane", "When you don't sleep, you sign the reports so hard the pen tears the paper."], ["Lisbon", "Shut up, Jane."], ["Narrator", "But she doesn't let go of your hand. And her thumb, very slowly, draws a circle on the back of yours."], ["Jane (thinking)", "I could say it now. The whole sentence I didn't say in the car. She's one pillow away."], ["Narrator", "You don't say it. You just squeeze her hand. She squeezes back. Sometimes, that's the same thing."]], e: [{ t: "Say her name", ir: "nome", v: 2 }, { t: "Wait for her to decide", ir: "espera", v: 1 }] },
            nome: { l: "motel", f: [["Jane", "Teresa."], ["Narrator", "Just that. Quietly. You never say her name like that. She hears the difference. You feel her hand go still, as if she's forgotten to breathe."], ["Narrator", "Then she takes out the second pillow. And the third. The whole border goes to the floor, without a sound."]], ir: "quase" },
            espera: { l: "motel", f: [["Narrator", "You wait. One minute. Two. The snow tapping on the glass. Her thumb still on the back of your hand, thinking."], ["Narrator", "Then, one pillow at a time, like someone defusing a bomb, she takes the whole border apart."]], ir: "quase" },
            quase: { l: "motel", f: [["Narrator", "She turns to face you. In the dark, only the snow light on her face. A hand's width away. Less."], ["Lisbon (quietly)", "Jane..."], ["Narrator", "Her breath brushes your lips. Nobody moves. Nobody pulls back."]], e: [{ t: "Rest your forehead against hers", ir: "testa", v: 2 }, { t: "Stay still and let her come to you", ir: "parado", v: 1 }] },
            testa: { l: "motel", f: [["Narrator", "You rest your forehead against hers. She closes her eyes. Her nose brushes yours, and her hand slides up to the back of your neck, fingers in your hair."], ["Lisbon (quietly)", "We can't."], ["Jane", "I know."], ["Narrator", "Neither of you pulls away. A tear runs down her nose and falls on your face. You don't ask. She doesn't explain."]], ir: "janela" },
            parado: { l: "motel", f: [["Narrator", "You don't move. She's the one who comes closer. One centimeter. Another. Her fingers touch your face as if reading something written there."], ["Lisbon (quietly)", "You're shaking."], ["Jane", "So are you."], ["Lisbon (quietly)", "I spent years pretending you were just a problem I had to manage."], ["Jane", "And am I?"], ["Lisbon (quietly)", "You're my favorite problem."]], ir: "janela" },
            historia: { l: "motel", f: [["Jane", "At the circus there was a bearded lady who snored so loudly the lion complained. Once the lion ran away just to get some sleep."], ["Narrator", "She laughs in the dark. Laughs again. Then her breathing slows down, gets heavy. She's asleep."], ["Narrator", "Around two, the wall loses the war. She turns over in her sleep, crosses the whole border, and her forehead comes to rest on your shoulder."], ["Jane (thinking)", "I don't move. I barely breathe. Twenty-five degrees outside and I've never been so warm in my life."], ["Narrator", "She murmurs something in her sleep, her mouth against your pajamas. It sounds like your name. Your first name, not your last."], ["Jane (thinking)", "Patrick. She never calls me Patrick. I'm going to pretend I didn't hear it for the rest of my life."]], ir: "janela" },
            janela: { l: "motel", f: [["Narrator", "Three in the morning. An engine growls outside and a headlight flashes for one second, cutting the room in half. The moment shatters like glass. You slip away from her with all the care in the world and go to the window."], ["Narrator", "The dark car is still there. Headlights off. Engine running. Parked facing your door."], ["Jane (thinking)", "Nobody waits in a blizzard at three in the morning by accident. Someone's waiting for us. Or waiting for her."]], e: [{ t: "Keep watch at the window", ir: "vigia", v: 1 }, { t: "Wake Lisbon", ir: "acorda" }] },
            vigia: { l: "motel", f: [["Narrator", "You stay at the window until the sky gets light. At five, the car leaves slowly, headlights off, no plate to read."], ["Narrator", "When you turn around, she's awake. Sitting up in bed, the blanket around her shoulders, looking at you."], ["Lisbon", "You kept watch. All night."], ["Jane", "Someone had to."], ["Lisbon", "Your eyes are red. Were you crying?"], ["Jane", "It was the snow."], ["Narrator", "She doesn't believe you. She gets up, comes over barefoot and runs her thumb under your eye, slowly, like someone erasing evidence."], ["Narrator", "She lifts the blanket on her side without a word. And waits."], ["Lisbon", "Ten minutes. You're freezing. And that's an order."], ["Narrator", "You lie down. She pulls the blanket up to your chin, like someone looking after a stubborn child. And her hand stays there, on your chest. Right over your heart."], ["Lisbon (quietly)", "Your heart is racing."], ["Jane", "It's the cold."], ["Lisbon (quietly)", "Liar."]], ir: "manha" },
            acorda: { l: "motel", f: [["Narrator", "She wakes with her hand already on her gun. You point at the window. You both watch. The car pulls away slowly, headlights off."], ["Lisbon", "Did you get the plate?"], ["Jane", "No. But I saw that he waited for us to turn out the light."], ["Narrator", "She doesn't go back to bed. She sits beside you on the windowsill, pulls the blanket over both your shoulders and stays."], ["Lisbon (quietly)", "Thank you for staying awake."], ["Jane", "I always do."], ["Lisbon (quietly)", "I know. I just never said thank you."], ["Narrator", "Her head sinks onto your shoulder, slowly, until it stays."]], ir: "manha" },
            manha: { l: "amanhecer", f: [["Narrator", "Morning. Sun on the snow. You wake up slowly, not knowing where you are. Then you know."], ["Narrator", "She's curled around you. Her face in your neck. Her hand fisted in your shirt, as if you might run away."], ["Narrator", "She opens her eyes. You look at each other. Three seconds that last a year. Nobody lets go."], ["Lisbon", "This didn't happen."], ["Jane", "What didn't?"], ["Lisbon", "Exactly."]], e: [{ t: "Ask her to stay a little longer", ir: "fica", v: 2 }, { t: "Open your arms and let her go", ir: "deixa" }] },
            fica: { l: "amanhecer", f: [["Jane", "Five minutes."], ["Lisbon", "...Três."], ["Narrator", "She lies back down, face hidden in your shoulder so you won't see she's smiling. She stays ten. You don't complain about the math."]], ir: "cafe" },
            deixa: { l: "amanhecer", f: [["Narrator", "You open your arms. She takes another ten seconds to get up. You count them. She knows you counted."]], ir: "cafe" },
            cafe: { l: "amanhecer", f: [["Narrator", "The sun hits the snow outside and floods the whole room. You both get dressed with your backs to each other, in silence, smiling at the wall."], ["Narrator", "The pillow wall is lying in pieces on the floor. Nobody knows who knocked it down. You both know."]], e: [{ t: "Pretend you didn't notice", ir: "finge", v: 1 }, { t: "Comment on the fall of the wall", ir: "comenta" }] },
            finge: { l: "amanhecer", f: [["Jane", "Coffee? I mean... tea for me, coffee for you. I'll see if the machine in the office is still alive."], ["Lisbon", "Sure."], ["Narrator", "She doesn't look at you. But she's smiling at the ceiling."]], se: { vinc: 10, sim: "fimBom", nao: "fimLeve" } },
            comenta: { l: "amanhecer", f: [["Jane", "The border fell during the night. I demand a full investigation."], ["Lisbon", "One more word and you're walking home. In the snow. Barefoot."], ["Narrator", "But the pillow she throws at your face comes with a laugh she can't hold back."]], se: { vinc: 10, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "SIX HOURS", t: "You slept", x: "Six hours straight. It's been years. You don't tell her. On the drive back, she smiles at the road the whole way and doesn't say anything either. She knows. It was her hand. The guilt arrives halfway down the road, as it always does. But this time it arrives small, the right size, because her hand is on the seat, next to yours. In the CBI garage, before getting out, she kisses your cheek. Quickly. Too close to your mouth to be an accident. In the rearview mirror, no dark car. For now." } },
            fimLeve: { l: "serra", fim: { tipo: "medio", selo: "SNOW", t: "A silent drive back", x: "The road reopens at noon. You drive back in silence. Somewhere in the mountains, she takes off her scarf and wraps it around your neck without a word. It still smells like her. You say \"thank you\", quietly. She turns up the radio to pretend she didn't hear. She heard. Far behind you, a dark car. When you look again, it's gone." } },
        },
    },
    {
        id: "jl3", n: 5, arco: true, libera: "2026-12-20", titulo: "Keeping watch", ponto: "Jane",
        resumo: "A raid goes wrong and Lisbon ends up in the hospital. This time, Jane is the one who doesn't know what to do.", teaser: "A grazing shot. A hospital corridor. Jane, with no tricks up his sleeve.", pistas: {},
        nos: {
            inicio: { l: "estacionamento", f: [["Narrator", "A raid on a warehouse in West Sacramento, ten at night, three days after the snow. Nobody has brought up the motel since."], ["Lisbon", "You stay in the car, Jane."], ["Jane", "I never stay in the car."], ["Lisbon", "Tonight you do. Please."], ["Jane (thinking)", "Second time this week she's said please to me. Something is scaring Lisbon that goes way beyond this dealer."]], e: [{ t: "Stay in the car, as she asked", ir: "obedece", v: 1 }, { t: "Follow her anyway", ir: "segue" }] },
            obedece: { l: "estacionamento", f: [["Narrator", "You stay and watch her disappear through the side door, vest on, gun in hand. Without noticing, you start counting the seconds."], ["Narrator", "Around forty, a dark car rolls slowly down the street, headlights off, hugging the curb. It's the same car from the motel, you're sure of it."], ["Narrator", "Three seconds later, the shot."], ["Jane (thinking)", "Of all nights, tonight I decided to obey."]], ir: "tiro" },
            segue: { l: "estacionamento", f: [["Narrator", "You follow her, of course. She sees you in the corridor and the anger on her face turns to terror in half a second."], ["Lisbon", "Jane, get down!"], ["Narrator", "She shoves you behind a pillar with her whole body and ends up standing exactly where you'd been."], ["Jane (thinking)", "That bullet was meant for me, and she realized it before I did."]], ir: "tiro" },
            tiro: { l: "estacionamento", f: [["Rigsby", "Shots fired! The boss is hit!"], ["Jane (thinking)", "I don't remember running. I remember the floor, and searching for her face in the dust."], ["Narrator", "She's sitting against the wall, clutching her arm, blood running between her fingers. Pale, furious and, thank God, alive."], ["Lisbon", "I'm fine. It just grazed me. Stop looking at me like that."]], e: [{ t: "Press on the wound and keep her talking", ir: "aperta", v: 1 }, { t: "Shout for an ambulance", ir: "grita" }] },
            aperta: { l: "estacionamento", f: [["Narrator", "You take off your vest and press it against her arm. Your hands are shaking so badly she has to hold the vest over them."], ["Jane", "Look at me. Talk to me, say anything."], ["Lisbon", "Your vest is going to get dirty."], ["Jane", "I have another one. You know, you wore it."], ["Narrator", "She laughs, even though it hurts, and for a moment it feels like you're back in that motel room."]], ir: "cho" },
            grita: { l: "estacionamento", f: [["Narrator", "You shout. Cho gets there first, kneels and does everything right, fast and calm, while you stand behind him with blood on your hands, not knowing what to do with them."], ["Jane (thinking)", "What good is reading people if I don't know how to stop a bleed?"]], ir: "cho" },
            cho: { l: "estacionamento", f: [["Cho", "The shot came from the parking lot, and nobody inside had a rifle."], ["Cho", "And the shooter knew she'd go in through the side door. That was only in the operation plan."], ["Jane (thinking)", "The plan was in a folder on her desk at the CBI. Whoever fired tonight read that folder."]], e: [{ t: "Ride with her in the ambulance", ir: "ambulancia", v: 1 }, { t: "Stay and search the parking lot", ir: "examina" }] },
            ambulancia: { l: "estacionamento", f: [["Narrator", "In the ambulance, she holds your hand with her good one and squeezes hard every time you hit a pothole."], ["Lisbon (quietly)", "Someone read the plan, Jane. Someone on the inside."], ["Jane", "I know."], ["Lisbon (quietly)", "Then don't tell anyone what you find out. Not Cho, not Rigsby. Only me."]], ir: "hosp" },
            examina: { l: "estacionamento", f: [["Narrator", "You let Cho go with her and stay in the parking lot with a flashlight. It takes ten minutes to find where the shot came from: behind a dumpster, with a clear line to the side door."], ["Narrator", "On the ground, a menthol cigarette butt, still warm, and a camera lens cap from an old, expensive brand."], ["Jane (thinking)", "Whoever took that photo at three in the morning at Tahoe was here tonight, with a rifle. He's gone from watching to shooting."]], ir: "hosp" },
            hosp: { l: "hospital", f: [["Narrator", "Mercy Hospital, eleven at night. Her arm is bandaged. The doctor explained everything and you didn't take in half of it. Your shirt is still covered in dust and blood."], ["Lisbon", "Stop looking at me like that. It just grazed me."], ["Jane", "You went in before backup."]], e: [{ t: "Fight with her", ir: "briga" }, { t: "Sit in silence by the bed", ir: "silencio", v: 1 }, { t: "Admit you were scared", ir: "medo", v: 2 }] },
            briga: { l: "hospital", f: [["Jane", "You could have died over some two-bit dealer."], ["Lisbon", "It's my job, Jane. You don't get to tell me what to do."], ["Narrator", "You storm out. In the corridor, you lean your forehead against the cold wall and stay there breathing until your hands stop shaking."], ["Narrator", "Five minutes later you come back with two cups of tea and red eyes. She takes hers without a word, and that counts as an apology for both of you."]], ir: "neve" },
            silencio: { l: "hospital", f: [["Narrator", "You sit in the chair by the bed and say nothing for a long time. She doesn't talk either. Tonight that silence feels like shelter."], ["Narrator", "At some point your fingers touch hers on top of the sheet and stay there."]], ir: "neve" },
            medo: { l: "hospital", f: [["Jane", "I was scared, Teresa."], ["Narrator", "It's the second time you've said her name like that. The first was in the dark, that snowy night, and from her face she remembers too. Your voice cracks halfway through."], ["Jane", "I've lost too many people. I wouldn't survive losing you."], ["Lisbon", "Hey, look at me. I'm here and I'm not going anywhere."], ["Narrator", "She pulls your hand with her good arm and places it over her heart, the way she did to you at the motel. It beats strong and stubborn, just like her."]], ir: "neve" },
            neve: { l: "hospital", f: [["Lisbon (quietly)", "Jane, about the snow..."], ["Narrator", "She stops and looks at the ceiling. You know that look; it's the one she gets before signing something difficult."]], e: [{ t: "Say there's no need to talk about it", ir: "nada" }, { t: "Say you remember every second", ir: "lembra", v: 2 }] },
            nada: { l: "hospital", f: [["Jane", "No need. It was a strange night; snow makes everyone a little crazy."], ["Lisbon", "Right. The snow."], ["Jane (thinking)", "Her face shut down right away, and it was entirely my fault."]], ir: "papel" },
            lembra: { l: "hospital", f: [["Jane", "I remember every second. The shirt, the awful tea, your hand appearing over the wall."], ["Jane", "I don't know what that makes us. I just don't want you thinking I forgot."], ["Narrator", "Her eyes fill with tears. She laughs and cries at the same time and wipes her face on her shoulder, because her good arm is holding yours."], ["Lisbon", "You're an idiot."], ["Jane", "I know."], ["Lisbon", "I remember too."]], ir: "papel" },
            papel: { l: "hospital", f: [["Narrator", "She asks for her bag and takes out two folded papers. You saw the first one at the motel. The second one is new."], ["Lisbon", "This one turned up inside my car yesterday, with the doors locked. Nobody forced the lock."], ["Narrator", "The same handwriting as always: \"He still hasn't said it, Teresa?\""], ["Lisbon", "I sent both to the lab on the quiet. No prints. The paper comes from a hotel notepad, from the Tahoe resort."], ["Jane (thinking)", "Whoever wrote this was at Tahoe with us, read the operation plan and has a key to her car. And now they want me to talk."], ["Lisbon", "What were you going to say, Jane? In the car, that night."]], e: [{ t: "Tell her part of the truth", ir: "parte", v: 2 }, { t: "Promise you'll find out who it is", ir: "promete", v: 1 }] },
            parte: { l: "hospital", f: [["Jane", "That if you ever left, the CBI, Sacramento, I'd miss you in a way I wouldn't know how to explain."], ["Lisbon", "That's not all of it."], ["Jane", "It isn't."], ["Narrator", "She leaves the rest for later and squeezes your hand harder, like someone keeping a promise safe."]], ir: "depois" },
            promete: { l: "hospital", f: [["Jane", "I'm going to find out who it is. And when I do, nobody will ever write your name on a piece of paper again."], ["Lisbon", "That doesn't answer my question."], ["Jane", "I know."]], ir: "depois" },
            depois: { l: "hospital", f: [["Narrator", "It's past midnight and the nurse says visiting hours ended a long time ago."]], e: [{ t: "Leave", ir: "embora" }, { t: "Talk the nurse into letting you stay", ir: "fica", v: 1 }] },
            embora: { l: "hospital", f: [["Narrator", "You go. At the door, you stop, look back and say quietly:"], ["Jane", "Good night, Lisbon."], ["Lisbon (thinking)", "That good night carried a lot more than two words."], ["Narrator", "You spend the night in your car in the hospital parking lot, watching her window, with the backup gun Cho left in the glove box \"just in case\"."]], se: { vinc: 12, sim: "fimBom", nao: "fimLeve" } },
            fica: { l: "hospital", f: [["Narrator", "You have a quick word with the nurse, she leaves laughing and even comes back with an extra blanket."], ["Narrator", "You fall asleep in the armchair, in your suit, head tipped onto your shoulder. Around three in the morning she wakes up and watches you sleep."], ["Lisbon (thinking)", "He's going to wake up with a stiff neck. I'll let him sleep and watch a little longer."], ["Lisbon (thinking)", "He told me in the snow that he hardly sleeps, and look at him, out cold next to me in the most uncomfortable chair in the hospital."], ["Narrator", "She reaches out with her good arm, tucks the blanket around your shoulder and leaves her fingers in your hair longer than she needs to."]], se: { vinc: 12, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "ON WATCH", t: "Coffee for three", x: "In the morning, Cho shows up with coffee and finds Jane asleep with his hand stretched toward the bed, while Lisbon pretends to read a report upside down. Cho gives a half smile and leaves the coffee on the bedside table. On his way out, he hands Jane an envelope that was stuck to his windshield: a photo of the two of them, taken through the hospital window during the night. On the back, the same handwriting as the notes: \"Next time I won't miss.\"" } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "A NOTE", t: "A note on the desk", x: "Lisbon is discharged the next day and finds a box of tea on her desk with a note: \"Next time, wait for backup. Please. J.\" She reads the \"please\" about ten times. Only then does she notice another piece of paper under the box, in the handwriting she has learned to fear: \"He's afraid of losing you, Teresa. Yesterday I missed on purpose.\"" } },
        },
    },
    {
        id: "jlirmaos", n: 6, arco: true, libera: "2026-12-22", titulo: "The little brother", ponto: "Lisbon",
        resumo: "Tommy shows up at the CBI with his daughter, days before Christmas. Lisbon is sure he's in trouble.", teaser: "A brother, a curious niece and an answer Jane gives when he thinks Lisbon isn't listening.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrator", "Three days before Christmas. The elevator opens and out steps Tommy Lisbon, in a leather jacket, wearing the grin of someone who's been up to something. Behind him comes Annie, fourteen, headphones around her neck."], ["Tommy", "Hey, T. Surprise."], ["Lisbon (thinking)", "When Tommy shows up unannounced, it means he's in some kind of trouble. And he's staring straight at the sling on my arm."], ["Tommy", "What happened to your arm, Teresa?"]], e: [{ t: "Let Jane answer for you", ir: "jane_responde", v: 1 }, { t: "Lie that you fell down the stairs", ir: "mente" }] },
            jane_responde: { l: "escritorio", f: [["Jane", "She caught a suspect and took a nasty fall along the way. You must be the brother."], ["Lisbon (thinking)", "He lied for me without my asking, and better than I would have. I owe him one."]], ir: "apresenta" },
            mente: { l: "escritorio", f: [["Lisbon", "I fell down the stairs. Silly thing."], ["Tommy", "You've never fallen down a flight of stairs in your life. You used to climb onto the roof to drag us down."], ["Narrator", "Jane looks at the ceiling and says nothing, which for him is practically a speech."]], ir: "apresenta" },
            apresenta: { l: "escritorio", f: [["Jane", "I'm Jane. She talks about you a lot."], ["Lisbon", "I never talk about him."], ["Jane", "Exactly. That's how I know he matters."]], e: [{ t: "Hug your brother", ir: "abraco" }, { t: "\"How much do you owe, and to who?\"", ir: "problema" }] },
            abraco: { l: "escritorio", f: [["Narrator", "He's been taller than you for twenty years and, even with one arm, you manage to hug him like he's still seven. He lets you, and even closes his eyes."]], ir: "conversa" },
            problema: { l: "escritorio", f: [["Lisbon", "How much do you owe, and to who?"], ["Tommy", "See, Annie? I told you she'd say that."], ["Annie", "You said she'd say it before saying hi. She didn't even say hi."]], ir: "conversa" },
            conversa: { l: "lanchonete", f: [["Narrator", "The diner on the corner. You step out to take a call and, when you come back, Tommy is telling Jane your entire childhood."], ["Tommy", "She was twelve and made pancakes for three boys before school. She cut our hair and signed our report cards better than our dad did."], ["Jane", "And were the pancakes any good?"], ["Tommy", "Terrible. We ate every single one."]], e: [{ t: "Get angry that he's telling", ir: "brava" }, { t: "Laugh along", ir: "riso", v: 1 }] },
            brava: { l: "lanchonete", f: [["Lisbon", "Tommy, that's enough."], ["Jane", "It's my fault, I asked. I always ask."], ["Lisbon (thinking)", "He barely asked anything, he just let Tommy talk. Nobody had ever listened to that part of my life for so long."]], ir: "carta" },
            riso: { l: "lanchonete", f: [["Lisbon", "The pancakes were great, you ingrate."], ["Tommy", "They were cement with syrup, T."], ["Narrator", "You laugh. It's been a long time since you laughed like this with him. Jane looks at you like someone finding a new room in a house he thought he knew inside out."]], ir: "carta" },
            carta: { l: "lanchonete", f: [["Annie", "Dad, show her the letter."], ["Narrator", "Tommy kicks his daughter under the table. Too late. You've already seen his hand going to his jacket pocket."], ["Tommy", "It's nothing. I was going to tell you after Christmas."]], e: [{ t: "Demand to see the letter", ir: "exige" }, { t: "Look at Jane and let him read Tommy", ir: "le", v: 1 }] },
            exige: { l: "lanchonete", f: [["Lisbon", "Now, Tommy. On the table."], ["Narrator", "It's the voice you used when he was ten and broke the neighbors' window. It still works."]], ir: "envelope" },
            le: { l: "lanchonete", f: [["Jane", "Someone told him to come. And he's terrified of you finding out who."], ["Tommy", "How does he do that?"], ["Lisbon", "I ask myself that every day."]], ir: "envelope" },
            envelope: { l: "lanchonete", f: [["Narrator", "He puts the envelope on the table. No return address, a Sacramento postmark, and inside a sheet you recognize before reading it, because it's from the Tahoe resort notepad."], ["Narrator", "\"Your sister is going to need you this Christmas, Tommy. Go while there's still time.\""], ["Lisbon (thinking)", "That bastard knows where my brother lives, and now he's sending letters to my family."], ["Narrator", "Under the table, Jane's leg presses against yours and stays there, steady."]], e: [{ t: "Tell Tommy and Annie to leave town tonight", ir: "manda" }, { t: "Take Jane's hand under the table", ir: "segura", v: 2 }] },
            manda: { l: "lanchonete", f: [["Lisbon", "You're leaving tonight. I'll buy the tickets."], ["Annie", "But it's Christmas, Auntie."], ["Lisbon (thinking)", "That's exactly why."], ["Narrator", "Jane takes out his phone and texts Cho asking for a squad car outside their hotel."]], ir: "pistas" },
            segura: { l: "lanchonete", f: [["Narrator", "You reach for his hand under the table. It's already there, open, waiting for yours, just like at the motel."], ["Jane", "Nobody touches your family, Teresa. I promise."], ["Narrator", "Annie looks from one to the other and gives a little smile you're going to pretend you didn't see for the rest of lunch."]], ir: "pistas" },
            pistas: { l: "lanchonete", f: [["Narrator", "While Tommy pays for lunch, Jane holds the envelope up to the window light and smells the paper."], ["Jane", "Monday's postmark, from the post office two blocks from the CBI. And the paper smells of menthol cigarettes."], ["Lisbon (thinking)", "Menthol. Jane told me about the cigarette butt he found behind the dumpster the night of the shooting. Whoever wrote this letter walked right past my office to mail it."]], e: [{ t: "Call the Tahoe resort and ask for the guest list", ir: "resort" }, { t: "Ask Cho to check who opened the operation file", ir: "pasta" }] },
            resort: { l: "lanchonete", f: [["Narrator", "You call right there from the table. The manager complains about guest privacy and changes his mind when you say the word \"homicide\"."], ["Gerente", "The weekend you stayed here, one guest paid for everything in cash. Room 12, right across from yours. He checked out at ten past three in the morning."], ["Jane", "Ten past three. Ten minutes after the photo. What name is on the registration?"], ["Gerente", "John Smith."], ["Jane", "Nobody is called John Smith at a resort that expensive. Ask for the parking lot tapes, Teresa. He came by car."]], ir: "carro" },
            pasta: { l: "lanchonete", f: [["Narrator", "You pick up your phone and your thumb hovers over Cho's name for a while."], ["Lisbon (thinking)", "I'm the one who told Jane not to tell anyone on the inside. It's Cho. If I can't trust Cho, there's nobody left."], ["Narrator", "You send the text. The answer arrives before the milkshakes do."], ["Cho (text)", "File opened six times. Five by the team. The sixth at two in the morning on Saturday, with Minelli's password."], ["Lisbon (thinking)", "Minelli retired a year ago and lives in Florida. Someone inside the CBI is using his password in the middle of the night."], ["Jane", "Who has access to the building at two in the morning and knew a retired boss's password? The list is short, and I don't like any name on it."]], ir: "carro" },
            carro: { l: "lanchonete", f: [["Annie", "Auntie, that guy in the cap in the black car took a picture of us when we came in."], ["Narrator", "You and Jane turn at the same moment. Through the window, a dark car pulls slowly out of the parking lot, no rear plate."]], e: [{ t: "Run after the car", ir: "corre" }, { t: "Stay and protect Annie and Tommy", ir: "protege", v: 1 }] },
            corre: { l: "estacionamento", f: [["Narrator", "You run out with your hand on your gun and only remember the sling when your arm protests. The car turns the corner before you reach the curb. On the ground, where it was parked, there's a menthol cigarette butt still burning."], ["Jane", "Teresa, you've only got one arm."], ["Lisbon", "And he's got both eyes on my niece."], ["Narrator", "Jane picks up the butt with a napkin and tucks it in his jacket pocket, next to the lens cap from the night of the shooting."]], ir: "annie" },
            protege: { l: "lanchonete", f: [["Narrator", "You pull Annie behind you without thinking, the same way you used to with the boys when your father came home drunk. Jane is already at the door, watching the car disappear and memorizing every detail."], ["Jane", "Dark sedan, no rear plate, a dent in the left bumper. He drives with the window down in this cold because he can't go without smoking."], ["Narrator", "Annie is still clinging to your good arm. You let her."]], ir: "annie" },
            annie: { l: "lanchonete", f: [["Narrator", "When the scare passes, you go to the counter to get milkshakes for everyone, because Annie is still fourteen and her hands are shaking. From the line, you hear her ask, with no filter at all:"], ["Annie", "Are you and Aunt Teresa together?"]], e: [{ t: "Rush back and interrupt", ir: "interrompe" }, { t: "Hide behind the jukebox and listen", ir: "escuta", v: 2 }] },
            interrompe: { l: "lanchonete", f: [["Lisbon", "Milkshakes! Chocolate for everyone!"], ["Narrator", "Jane winks at you, Annie rolls her eyes, and you'll never know what he was going to say. It's going to haunt you all night."]], ir: "despedida" },
            escuta: { l: "lanchonete", f: [["Jane", "Your aunt is the bravest person I know. She carries the whole world on her back and nobody notices the weight. I'm not good enough for her yet."], ["Annie", "Yet?"], ["Jane", "Don't tell her I said \"yet\"."], ["Narrator", "Behind the jukebox, three milkshakes in hand, you forget to breathe. Chocolate runs down your wrist and you don't even feel it."]], ir: "despedida" },
            despedida: { l: "noite", f: [["Narrator", "At night, outside the hotel, Cho's squad car is already parked. Annie waves at the officers. Tommy looks at the ground."], ["Tommy (to Jane)", "Look after her, okay?"]], e: [{ t: "\"I can take care of myself.\"", ir: "sozinha" }, { t: "Say nothing, just look at Jane", ir: "olha", v: 1 }] },
            sozinha: { l: "noite", f: [["Lisbon", "I can take care of myself, Tommy."], ["Tommy", "I know, T. That's always been the problem."]], ir: "estacionamento" },
            olha: { l: "noite", f: [["Narrator", "You look at Jane. He looks back at you and nods, very serious."]], ir: "estacionamento" },
            estacionamento: { l: "noite", f: [["Narrator", "In the parking lot, just the two of you. It's cold, and the sling won't let you button your coat properly. Jane buttons it for you, one button at a time."], ["Jane", "Do you want me to stay at your place tonight? On the couch. Keeping watch."]], e: [{ t: "Say yes", ir: "aceita", v: 2 }, { t: "Say you'll be fine alone", ir: "recusa" }] },
            aceita: { l: "noite", f: [["Lisbon", "The couch is short. You'll complain."], ["Jane", "A lot. In detail."], ["Narrator", "At your place, he sleeps curled up on the couch with his jacket as a blanket. At two in the morning you get up, cover him with your quilt and stand in the doorway for a while, watching."]], se: { vinc: 14, sim: "fimBom", nao: "fimLeve" } },
            recusa: { l: "noite", f: [["Lisbon", "I'll be fine. Go home, Jane."], ["Narrator", "He leaves. At two in the morning, when you look out the window, his car is parked in front of your building, dashboard light on."]], se: { vinc: 14, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "FAMILY", t: "Aunt Teresa and Patrick", x: "A week later a Christmas card arrives from Annie, addressed to \"Aunt Teresa and Patrick\". You leave it on your desk, in plain sight. Jane notices the order of the names and smiles. In the same pile of mail there's an unstamped envelope, Tahoe paper. You put that one in the drawer, unopened." } },
            fimLeve: { l: "noite", fim: { tipo: "medio", selo: "VISIT", t: "A phone call", x: "After they leave, you call your other two brothers for the first time in a year, just to hear their voices and know they're okay. Jane waits outside the office, his back to the door, until you're done." } },
        },
    },
    {
        id: "jl4", n: 7, arco: true, libera: "2026-12-25T20:00", titulo: "Under the mistletoe", ponto: "Lisbon",
        resumo: "The CBI Christmas party. A green dress, a gift hidden in a purse and a photographer who got there too early.", teaser: "Christmas special. Someone hung mistletoe over the hall door before anyone arrived.", pistas: {},
        nos: {
            inicio: { l: "casa", f: [["Narrator", "December twenty-third, seven p.m. You're standing at the mirror with a green dress you bought yesterday and still haven't had the nerve to take off the hanger."], ["Annie (text)", "Aunt T, Dad says there's a party at your work tonight. Wear the green one. Uncle Patrick is going to lose it."], ["Lisbon (thinking)", "She's fourteen and she blackmails better than half my suspects."], ["Narrator", "On the bed lies the usual black suit, pressed and safe."]], e: [{ t: "Wear the green dress", ir: "vestido", v: 1 }, { t: "Wear the suit, as usual", ir: "terninho" }] },
            vestido: { l: "festa", f: [["Narrator", "The fourth-floor hall has become a party: lights on the ceiling, syrup-colored punch and Rigsby on his third slice of pie."], ["Van Pelt", "Boss! You wore a dress!"], ["Lisbon", "It was the only clean thing I had."], ["Jane", "She's lying, Grace. She bought it yesterday. The tag is showing."], ["Narrator", "You yank the tag off the back of your neck, red to the ears. Jane comes over with two cups of punch and looks at you a second too long before handing you yours."], ["Jane", "You look beautiful, Lisbon. I've wanted to say that for a long time, and tonight it got easy."]], e: [{ t: "Accept the punch and the compliment", ir: "obrig", v: 1 }, { t: "Return it: he dressed up too", ir: "elogio", v: 2 }, { t: "Ask what he's been up to", ir: "aprontou" }] },
            terninho: { l: "festa", f: [["Narrator", "The fourth-floor hall has become a party: lights on the ceiling, syrup-colored punch and Rigsby on his third slice of pie."], ["Van Pelt", "Boss, you came! I bet Rigsby you wouldn't."], ["Lisbon", "Ten minutes. Then I'm leaving."], ["Narrator", "Jane comes over with two cups of punch, looks the suit up and down and smiles like he's just won a bet."], ["Jane", "Black, again. You're the only person I know who comes to a Christmas party dressed as herself. And you still look beautiful."]], e: [{ t: "Accept the punch and the compliment", ir: "obrig", v: 1 }, { t: "Return it: he dressed up too", ir: "elogio", v: 2 }, { t: "Ask what he's been up to", ir: "aprontou" }] },
            obrig: { l: "festa", f: [["Lisbon", "Thanks. I think."], ["Jane", "See? That didn't hurt at all."], ["Lisbon", "It hurt a little."]], ir: "presente" },
            elogio: { l: "festa", f: [["Lisbon", "You made an effort too, Jane. New tie. It matches your eyes."], ["Narrator", "He opens his mouth and closes it again. Patrick Jane, speechless, in the middle of the CBI party. His ears turn pink."], ["Lisbon (thinking)", "I'm going to remember this for the rest of my life."]], ir: "presente" },
            aprontou: { l: "festa", f: [["Lisbon", "What have you been up to?"], ["Jane", "I swapped the director's punch for grape juice. He's been getting drunk on placebo for half an hour. It's the most beautiful thing I've ever seen."]], ir: "presente" },
            presente: { l: "festa", f: [["Narrator", "In your purse there's a small package in red paper. You spent three Saturdays hunting for it in Sacramento's secondhand shops."], ["Jane", "That thing in your purse has my name on it. I can see the bow."]], e: [{ t: "Give it to him now", ir: "entrega", v: 2 }, { t: "Say it isn't for him", ir: "esconde" }] },
            entrega: { l: "festa", f: [["Narrator", "He undoes the bow carefully, like someone defusing a bomb. Inside is a 1931 deck of cards with a circus drawn on the backs."], ["Jane", "Where did you find this?"], ["Lisbon", "In a secondhand shop in Folsom. The owner said it came from a traveling carnival that used to pass through the valley."], ["Narrator", "He shuffles once, slowly. His fingers shake a little. Then he takes a small box out of his pocket and puts it in your hand."], ["Narrator", "It's a snow globe. Inside is a white pony, just like the one from your birthday."], ["Jane", "This one doesn't eat and doesn't make a mess in the parking lot."], ["Lisbon (thinking)", "I'm going to keep this on my desk. Everyone will ask, and I won't answer."]], ir: "fotografo" },
            esconde: { l: "festa", f: [["Lisbon", "It's not for you. It's for Cho."], ["Jane", "Cho hates presents. And the paper smells like your perfume."], ["Narrator", "You close your purse. He laughs and leaves a chocolate in gold paper next to your cup without saying a word."], ["Lisbon (thinking)", "Later. I'll give it to him when nobody's looking."]], ir: "fotografo" },
            fotografo: { l: "festa", f: [["Narrator", "A flash goes off in your face. The photographer hired for the party lowers his camera, apologizes and disappears into the HR crowd."], ["Jane (quietly)", "His lens has no cap. And he smells of menthol cigarettes."], ["Lisbon (thinking)", "A lens cap where the shot came from. A menthol butt in the parking lot. I need to stay calm. I'm the head of this unit."]], e: [{ t: "Go after him now", ir: "corre" }, { t: "Have Cho watch him, quietly", ir: "discreto", v: 1 }] },
            corre: { l: "festa", f: [["Narrator", "You cross the hall elbowing your way through. Jane follows right behind, apologizing for you."], ["Narrator", "In the hallway, the fire-escape door is still swinging. Below, footsteps hurrying down, and then nothing."], ["Lisbon", "Damn it."], ["Jane", "He ran because he didn't expect to be recognized. He makes mistakes when he's rushed. That's good for us."]], ir: "cho" },
            discreto: { l: "festa", f: [["Narrator", "You catch Cho's eye across the hall and point your chin at the photographer. He sets down his plate of pie and starts walking, unhurried, along the wall."], ["Jane", "You trust him blindly."], ["Lisbon", "Since day one."], ["Jane", "Good. I trust you like that too."]], ir: "cho" },
            cho: { l: "festa", f: [["Narrator", "Ten minutes later, Cho comes back grim-faced, with a camera in his hand."], ["Cho", "He went out the fire escape and dumped this in the coat room. And there's more. I had IT look at the login with Minelli's password again."], ["Cho", "At two a.m. on Saturday, the archive door was opened with the badge of a temp worker from the catering company."], ["Lisbon", "The caterers for this party?"], ["Cho", "The same ones. They've been working in the building since November."], ["Lisbon (thinking)", "He's been inside for a month. He served coffee on our floor."]], e: [{ t: "Look through the camera now, with Jane", ir: "fotos", v: 1 }, { t: "Send the camera straight to forensics", ir: "pericia" }] },
            pericia: { l: "festa", f: [["Lisbon", "Nobody touches that. It goes straight to forensics."], ["Cho", "Boss, forensics isn't back until the 26th."], ["Narrator", "You keep staring at the camera in his hand. Jane says nothing and waits."], ["Lisbon", "Give it here."]], ir: "fotos" },
            fotos: { l: "escritorio", f: [["Narrator", "Your office, door shut. The party noise comes through muffled. Jane sits on the arm of your chair while you go through the photos one by one."], ["Narrator", "The two of you in the motel parking lot, in the snow. The two of you at the diner with Tommy and Annie. You alone at your apartment window, in pajamas, holding a mug."], ["Narrator", "The last one was taken today, half an hour ago: the empty hall doorway before the party started. Over the frame, a sprig of mistletoe nobody had noticed yet."], ["Lisbon (thinking)", "He hung the mistletoe. He wants to see us under it."], ["Narrator", "Your hand shakes on the camera button. Jane notices."]], e: [{ t: "Let Jane hold your hand", ir: "mao", v: 2 }, { t: "Put the camera down and give orders", ir: "chefe" }] },
            mao: { l: "escritorio", f: [["Narrator", "He covers your hand with his and leaves it there. His hand is warm, and yours slowly stops shaking."], ["Jane", "He wants you to be afraid. Every photo is a message for you."], ["Lisbon", "It's working."], ["Jane", "I know. I'm here."]], ir: "visco" },
            chefe: { l: "escritorio", f: [["Narrator", "You stand up and start giving orders in your usual voice: Cho on the caterers, Rigsby in the parking lot, Van Pelt on the building cameras."], ["Jane", "You get angry when you're scared."], ["Lisbon", "I get angry when someone photographs my window."], ["Narrator", "He doesn't argue. He opens the door and waits for you to go through."]], ir: "visco" },
            visco: { l: "festa", f: [["Narrator", "When you get back, Van Pelt points at the doorframe, laughing. The two of you have stopped right under the mistletoe."], ["Rigsby", "Rules are rules, boss!"], ["Jane (quietly)", "We can walk away right now. Or we can not let him ruin your Christmas."]], e: [{ t: "Kiss him on the cheek", ir: "rosto", v: 2 }, { t: "Step out from under the mistletoe", ir: "sair" }, { t: "Let him decide", ir: "decide", v: 1 }] },
            rosto: { l: "festa", f: [["Narrator", "You go up on your toes and kiss his cheek, close to his mouth. It lasts half a second. The room applauds, and Rigsby whistles."], ["Narrator", "Jane raises his hand to the place you kissed and keeps it there."], ["Jane", "Was that for him to see?"], ["Lisbon", "That was for you."]], ir: "noite" },
            sair: { l: "festa", f: [["Lisbon", "Nobody's kissing anybody. Rigsby, one more word and you're working on the 25th."], ["Jane (quietly)", "Coward."], ["Lisbon (quietly)", "Shut up, Jane."], ["Narrator", "In the dark hallway on the way out, your hand finds his and squeezes once. He squeezes back."]], ir: "noite" },
            decide: { l: "festa", f: [["Narrator", "Jane looks up at the mistletoe and then at you. He takes your hand slowly, as if asking permission, and kisses your fingers, like in an old movie."], ["Jane", "Merry Christmas, Teresa."], ["Lisbon (thinking)", "He held my hand until the end of the song. Nobody on the team dared make a joke."]], ir: "noite" },
            noite: { l: "estacionamento", f: [["Narrator", "Eleven thirty. The CBI parking lot is iced over. Rigsby and Van Pelt searched the whole building and found no one."], ["Jane", "You're not sleeping alone in that apartment tonight. Not after that photo of your window."]], e: [{ t: "Let Jane take your couch", ir: "sofa", v: 2 }, { t: "Stay at Van Pelt's", ir: "vanpelt" }, { t: "Spend the night working at the CBI", ir: "trabalho", v: 1 }] },
            sofa: { l: "casa", f: [["Lisbon", "The couch is short. You'll complain."], ["Jane", "I'll bring my pillow."], ["Lisbon", "You have a pillow?"], ["Jane", "As of tonight, I do."], ["Narrator", "At your apartment, he checks the windows one by one, closes the curtains facing the street and only then takes off his jacket."], ["Narrator", "Midnight. The kitchen clock rolls over into Christmas. You're in pajamas at the other end of the couch, your feet almost touching his knee."], ["Jane", "Merry Christmas, Lisbon."], ["Lisbon", "Merry Christmas, Patrick."], ["Narrator", "He turns his face toward you very slowly. You almost never use that name."]], ir: "fim" },
            vanpelt: { l: "estacionamento", f: [["Lisbon", "I'll go to Grace's. She's offered twice."], ["Jane", "Good idea. She carries a gun and her boyfriend is the size of a refrigerator."], ["Narrator", "He opens your car door and stands there on the ice until your taillights disappear around the corner."], ["Narrator", "Midnight. On Van Pelt's couch, your phone buzzes. A text from him: \"Merry Christmas. Just drove down your street. All quiet.\""]], ir: "fim" },
            trabalho: { l: "escritorio", f: [["Lisbon", "I'm not sleeping. I'm going to find this man."], ["Jane", "Then I'll make the tea."], ["Narrator", "You spend the night in your office, the printed photos spread across the desk and the heater ticking. He studies each one like someone reading a palm."], ["Jane", "He always shoots from the left and never before nine p.m. He has a day job."], ["Narrator", "Midnight. Outside, someone sets off a late firework. Jane puts a hot cup of tea next to your keyboard."], ["Jane", "Merry Christmas, Lisbon."]], ir: "fim" },
            fim: { l: "casa", se: { vinc: 15, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "UNDER THE MISTLETOE", t: "Eleven hearts", x: "Christmas morning came with a light snow. The photographer is still out there, and his camera is locked in your drawer with the mistletoe photo inside. Before getting up, you texted Annie: \"He lost it.\" She answered with eleven hearts and an \"I KNEW IT\"." } },
            fimLeve: { l: "casa", fim: { tipo: "medio", selo: "BAD PUNCH", t: "One more photo", x: "You barely slept. At six a.m. you deleted the photo you'd secretly taken of the team at the party, with Jane in the corner, laughing. Ten minutes later you went into the trash and restored it." } },
        },
    },
    {
        id: "jlxicara", n: 8, arco: true, libera: "2026-12-27", titulo: "Pieces", ponto: "Lisbon",
        resumo: "Jane used Lisbon as bait without telling her. The case got solved. She didn't forgive him.", teaser: "He solved the case. She didn't forgive him. And something breaks in the office.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrator", "The art forger is in custody. Thanks to a fake tip that came from your phone. That you didn't send."], ["Cho", "Boss. It was Jane. He took your phone last night."], ["Lisbon (thinking)", "He used me as bait. Again. And again it worked. That's what drives me crazy: he's always right when he does the wrong thing."]], e: [{ t: "Confront Jane in front of everyone", ir: "publico", v: -1 }, { t: "Call him into your office", ir: "sala" }] },
            publico: { l: "escritorio", f: [["Lisbon", "JANE! Did you go through my phone?"], ["Narrator", "The whole floor freezes. Rigsby discovers a sudden interest in a stapler. Van Pelt stares at the floor."], ["Jane", "Lisbon, can we talk about this..."], ["Lisbon", "Here. Now."]], ir: "cacos" },
            sala: { l: "escritorio", f: [["Lisbon", "My office. Now."], ["Narrator", "He comes in holding the blue cup in both hands, like a shield. You slam the door. The blinds rattle."]], ir: "cacos" },
            cacos: { l: "escritorio", f: [["Jane", "If I'd told you, you wouldn't have let me."], ["Lisbon", "OF COURSE I wouldn't have! That's the whole point of telling me! That's the whole point of trusting someone, Jane!"], ["Narrator", "You slam your hand on the desk. His blue cup, sitting on the edge, goes flying. The noise is small. The silence afterward is enormous."]], e: [{ t: "Apologize for the cup", ir: "desculpa", v: 1 }, { t: "Walk out without a word", ir: "sai", v: -1 }] },
            desculpa: { l: "escritorio", f: [["Lisbon", "Jane, I... I'm sorry. The cup."], ["Jane", "It was just a cup."], ["Lisbon (thinking)", "It wasn't. He's been drinking tea from it for years. I know that. He knows I know. And still he lied to spare me."]], ir: "noite" },
            sai: { l: "escritorio", f: [["Narrator", "You leave the office and leave Jane kneeling on the floor, carefully picking up the pieces, one by one. He doesn't look up."]], ir: "noite" },
            noite: { l: "escritorio", f: [["Narrator", "Ten at night. The floor is empty. In the trash can by his couch, wrapped in a napkin, the blue pieces. He wrapped them carefully. Like someone burying something."]], e: [{ t: "Keep the pieces in your drawer", ir: "guarda", v: 2 }, { t: "Leave them where they are", ir: "lixo" }] },
            guarda: { l: "escritorio", f: [["Narrator", "You take the napkin to your office and put it in the bottom drawer, the one that locks. You don't know what you're going to do with it. Yet."]], se: { vinc: 16, sim: "fimBom", nao: "fimLeve" } },
            lixo: { l: "escritorio", f: [["Narrator", "You go home. In the morning the trash can is empty. It wasn't the cleaners. The cleaners only come on Thursdays."]], se: { vinc: 16, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "GLUE", t: "No tricks", x: "The next morning he apologizes with no tricks at all. For the first time. \"You're the one person I don't want to hide anything from. And the one I hide the most from.\" \"Why?\" \"Because you're the only one who'd destroy me if you found out.\"" } },
            fimLeve: { l: "chuva", fim: { tipo: "ruim", selo: "CRACKED", t: "Professional", x: "You work the next case in silence. Polite. Professional. It hurts more than if you'd screamed. He starts drinking his tea from paper cups. And you start hating paper cups." } },
        },
    },
    {
        id: "jldanca", n: 9, arco: true, libera: "2026-12-29", titulo: "Two steps forward, two steps back", ponto: "Jane",
        resumo: "A charity ball, a suspect on the dance floor and an agent who swears she doesn't dance.", teaser: "A gala ball. She swears she doesn't dance. He swears he'll teach her.", pistas: {},
        nos: {
            inicio: { l: "baile", f: [["Narrator", "A charity ball at a Sacramento hotel. Chandeliers, an orchestra, champagne. Somewhere in the ballroom, a man who may have killed his business partner."], ["Narrator", "Lisbon comes down the stairs in a dark green dress and heels, looking like she's about to arrest the heels for contempt."], ["Jane (thinking)", "I forget the suspect. I forget my own name. For about three seconds, I forget that I'm Patrick Jane."], ["Lisbon", "Not one word."]], e: [{ t: "Compliment the dress", ir: "elogio", v: 1 }, { t: "Compliment the gun hidden in her purse", ir: "arma" }] },
            elogio: { l: "baile", f: [["Jane", "You look stunning. It's not cold reading. It's an observation. It's scientific fact."], ["Lisbon", "I said not one word."], ["Jane", "That was twelve. Sorry. Couldn't help it."], ["Jane (thinking)", "She blushed. She'll deny to her dying day that she blushed. I'll remember it until mine."]], ir: "pista" },
            arma: { l: "baile", f: [["Jane", "Nice purse. About two pounds heavier than it should be. Glock?"], ["Lisbon", "Sig. And it's loaded, if you keep going."]], ir: "pista" },
            pista: { l: "baile", f: [["Narrator", "The suspect, Gordon Ash, is on the dance floor with his partner's widow. The only way to get close without drawing attention is to dance too."], ["Lisbon", "I don't dance."], ["Jane", "Everyone dances. Some just haven't found out who with yet."]], e: [{ t: "Teach her slowly, counting the steps", ir: "ensina", v: 2 }, { t: "\"Just follow me.\"", ir: "segue" }] },
            ensina: { l: "baile", f: [["Jane", "One, two, three. One, two, three. Look at me, not your feet. The feet will figure it out."], ["Narrator", "She steps on your foot three times. By the fourth song, she stops counting. By the fifth, she stops looking at her feet. By the sixth, she rests her head on your shoulder for half a bar."], ["Jane (thinking)", "I should be reading the suspect. I'm reading her. And what I read scares me more than any killer."]], ir: "suspeito" },
            segue: { l: "baile", f: [["Lisbon", "I don't follow anybody."], ["Narrator", "She leads. Badly, forcefully, her own way. And it works. You laugh so hard you nearly forget the suspect."]], ir: "suspeito" },
            suspeito: { l: "baile", f: [["Narrator", "Over her shoulder, you see it: Ash holds the widow by the wrong side of her waist, the side with the scar she hides. They've known each other much longer than they claim."], ["Jane (quietly)", "They were together before the partner died. She's the motive."], ["Narrator", "The song ends. You don't let go right away."]], e: [{ t: "Let go and get back to the case", ir: "caso" }, { t: "\"One more?\"", ir: "outra", v: 1 }] },
            caso: { l: "baile", f: [["Lisbon", "Cho, move in. Both of them."], ["Narrator", "Ash and the widow are led out the side door in cuffs. She takes off her shoes on the stairs and walks down barefoot, heels in hand. You watch until she's gone."]], se: { vinc: 19, sim: "fimBom", nao: "fimLeve" } },
            outra: { l: "baile", f: [["Jane", "One more?"], ["Narrator", "She doesn't answer. She just doesn't let go. Her forehead rests against your chin. On the radio, Cho's voice."], ["Cho", "Boss, the suspect is heading for the exit."], ["Lisbon (quietly)", "Let him go."], ["Lisbon", "I mean, GET HIM! Get him! I'm coming!"]], se: { vinc: 19, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "baile", fim: { tipo: "bom", selo: "ONE MORE SONG", t: "Counting steps", x: "On Monday you walk past her office and hear her humming softly, tapping her pen on the desk: one, two, three. She stops when she sees you. You pretend you didn't hear. You both know." } },
            fimLeve: { l: "baile", fim: { tipo: "medio", selo: "SORE FEET", t: "Blisters", x: "The case closes before midnight. She complains about her blisters all week. You have a pair of hotel slippers delivered to her desk. She wears them, hidden, under the desk. You know because you look." } },
        },
    },
    {
        id: "jl5", n: 10, arco: true, libera: "2026-12-31", titulo: "What wasn't said", ponto: "Lisbon",
        resumo: "New Year's Eve. The empty CBI, a rooftop and a sentence Jane has been rehearsing for years.", teaser: "New Year's special. Midnight on the CBI roof. A phone is going to ring.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrator", "December 31, 11:40 p.m. The CBI is empty. Almost empty. There's a light on by the couch."], ["Lisbon", "I thought I was the only one with nowhere to go."], ["Jane", "You have places to go. You just chose to come here. So did I."], ["Jane", "The view's better up top. Trust me?"]], e: [{ t: "Go up to the roof", ir: "telhado" }, { t: "\"I'm going home, Jane.\"", ir: "casa", v: -1 }] },
            casa: { l: "escritorio", f: [["Lisbon", "I'm going home, Jane. Happy New Year."], ["Narrator", "You get as far as the elevator. The doors open. You stare inside. You don't get in."], ["Lisbon (thinking)", "Who am I kidding."]], ir: "telhado" },
            telhado: { l: "telhado", f: [["Narrator", "On the roof, the whole city waits for midnight. Jane brought a teapot and two cups instead of champagne. One of them has a crack, carefully glued."], ["Jane", "I need to tell you something, Lisbon. I've been rehearsing for a long time. Every time I lose my nerve."]], e: [{ t: "Let him talk", ir: "fala", v: 2 }, { t: "\"I know.\"", ir: "sabe", v: 1 }, { t: "Make a joke to escape", ir: "piada" }] },
            fala: { l: "telhado", f: [["Jane", "For a long time I thought what kept me standing was revenge. It wasn't. It was you. Pulling me back. Every single day. Without even noticing."], ["Lisbon (thinking)", "I noticed, Jane. I always noticed."]], ir: "fogos" },
            sabe: { l: "telhado", f: [["Lisbon", "I know, Jane."], ["Jane", "Know what?"], ["Lisbon", "What you're going to say. You don't have to say it yet. I'll wait. I'm good at that."]], ir: "fogos" },
            piada: { l: "telhado", f: [["Lisbon", "If it's another confession about the punch, I already know."], ["Jane", "That wasn't it."], ["Narrator", "He laughs. His eyes don't. You realize you just ran from something important. And you regret it before you finish breathing."]], ir: "fogos" },
            fogos: { l: "telhado", f: [["Narrator", "Ten, nine, eight... The city counts along. He moves closer. You can smell the tea and the cold on his coat."]], e: [{ t: "Close your eyes", ir: "olhos", v: 2 }, { t: "Take his hand", ir: "mao", v: 1 }] },
            olhos: { l: "telhado", f: [["Narrator", "You close your eyes. You feel his breath inches away. Three, two... Jane's phone rings. Unknown number."]], ir: "telefone" },
            mao: { l: "telhado", f: [["Narrator", "Your fingers meet and lace together, as if they already knew the way. Three, two... Jane's phone rings. Unknown number."]], ir: "telefone" },
            telefone: { l: "telhado", f: [["Narrator", "He answers. Listens for five seconds. The smile drains from his whole face at once. Fireworks burst over Sacramento and he doesn't even look up."], ["Jane", "It was him. He knows where we are, Lisbon."]], se: { vinc: 21, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "telhado", fim: { tipo: "bom", selo: "TO BE CONTINUED", t: "He didn't let go of your hand", x: "Neither of you got to say it. But as you ran down the stairs, he didn't let go of your hand. Not once. The next chapter arrives in January." } },
            fimLeve: { l: "telhado", fim: { tipo: "medio", selo: "TO BE CONTINUED", t: "It stayed on the roof", x: "You both ran downstairs, each with a phone in hand. What was going to be said stayed up there, in the cold, waiting. The next chapter arrives in January." } },
        },
    },
    {
        id: "jl6", n: 11, arco: true, libera: "2027-01-10", titulo: "Tyger, tyger", ponto: "Jane",
        resumo: "Whoever called at midnight knows Jane's past. And knows where Lisbon lives.", teaser: "Who called at midnight? And what was Jane going to say on the roof?", pistas: {},
        nos: {
            inicio: { l: "noite", f: [["Narrator", "January first, three a.m. You're on the CBI couch replaying the call in your head, word by word."], ["Narrator", "The voice recited a line of William Blake: \"Tyger Tyger, burning bright, in the forests of the night.\" And then said just one thing: \"She looks pretty when she laughs.\""], ["Jane (thinking)", "Her. Lisbon. He wants me to do what I always do: push her away, lie, protect her alone. It's my worst habit. And he knows my worst habit."]], e: [{ t: "Tell Lisbon everything", ir: "conta", v: 2 }, { t: "Hide it and protect her alone", ir: "esconde", v: -2 }] },
            conta: { l: "escritorio", f: [["Narrator", "You call at ten past three. She picks up on the first ring, as if she were awake too. As if she'd been waiting."], ["Lisbon", "Tell me everything. Slowly."], ["Narrator", "You tell her. She listens without interrupting. At the end, just one sentence."], ["Lisbon", "We get him together. Together, Jane. You hear me?"]], ir: "pista" },
            esconde: { l: "escritorio", f: [["Narrator", "You ask Cho to watch her house in secret. At eight in the morning, she walks into the CBI with her phone in hand and fire in her eyes."], ["Lisbon", "Why did Cho's car spend the night on my street?"], ["Lisbon", "Again, Jane? After everything? AGAIN?"]], ir: "pista" },
            pista: { l: "escritorio", f: [["Narrator", "The call came from a pay phone at the Lowell Library, downtown. Closed for renovation for six months."], ["Jane", "Blake. There was a Blake book in my father's trailer, at the carnival. And there was a man who read that book to me. Years later, he was a stagehand on my show: Martin Greer. I fired him in front of everyone. Laughing."], ["Lisbon", "So this is about you."], ["Jane", "Everything that's dangerous for you is about me. That's what I've never been able to fix."]], e: [{ t: "Go to the library with Lisbon", ir: "juntos", v: 1 }, { t: "Go ahead alone", ir: "sozinho" }] },
            juntos: { l: "madrugada", f: [["Narrator", "In the car, she drives. You look at her hands on the wheel. Steady. They're always steady when yours aren't."], ["Lisbon", "If you do anything crazy in there, I'll arrest you myself."], ["Jane", "That's the closest you've ever come to saying \"I care.\""], ["Lisbon", "Don't push it."]], ir: "biblioteca" },
            sozinho: { l: "madrugada", f: [["Narrator", "You grab a cab before she notices. At the library door, a car brakes behind you. Hard."], ["Lisbon", "You don't learn. You NEVER learn."], ["Jane", "How did you..."], ["Lisbon", "I know you, Jane. That's the part you always forget."]], ir: "biblioteca" },
            biblioteca: { l: "velas", f: [["Narrator", "Inside, candles burn among the plastic-covered shelves. In the middle of the hall, Martin Greer, older, thin, with a gun pointed at you."], ["Greer", "You made a fool of me in front of a thousand people. I lost everything. Now you'll know what losing is."], ["Narrator", "Behind him, in the shadows, Lisbon moves without a sound. He hasn't seen her yet. You have."]], e: [{ t: "Read the man and disarm him with words", ir: "ler" }, { t: "Look at Lisbon and trust her", ir: "confia", v: 1 }] },
            ler: { l: "velas", f: [["Jane", "Martin, your hand has been shaking for ten minutes. You don't want to shoot. You want someone to finally say sorry."], ["Jane", "I'm sorry. I was cruel. I was cruel to everyone back then. I was a worse man."], ["Narrator", "He hesitates. It's the second Lisbon needed. She knocks the gun out of his hand with one sharp blow."]], ir: "escada" },
            confia: { l: "velas", f: [["Narrator", "You say nothing. You just look at Lisbon over his shoulder. One look. She understands everything. She always does."], ["Narrator", "You take a step to the left. Greer follows. Lisbon comes out of the shadows on his blind side and takes him down before he can finish turning."], ["Lisbon", "Martin Greer, you're under arrest."]], ir: "escada" },
            escada: { l: "amanhecer", f: [["Narrator", "Dawn. The two of you sitting on the library steps, waiting for the squad car. She picks a strip of plastic out of your hair. Her hand stays there a second longer."], ["Lisbon", "On the roof, you were going to say something. Before the phone."]], e: [{ t: "Finish the sentence", ir: "frase" }, { t: "\"Not yet.\"", ir: "ainda" }] },
            frase: { l: "amanhecer", f: [["Jane", "I spent ten years thinking the only thing I had left was revenge."]], se: { vinc: 24, sim: "fimBom", nao: "fimMeio" } },
            ainda: { l: "amanhecer", fim: { tipo: "medio", selo: "NOT YET", t: "Whole", x: "\"Not yet,\" he says. \"When I say it, I want to be whole. You deserve someone whole.\" She looks at the sun rising behind the buildings. \"Then hurry up, Jane. I'm not a patient person.\" They both know that's a lie. She's the most patient person in the world. With him." } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "INEVITABLE", t: "You were what was left", x: "\"I was wrong. There was you.\" She doesn't answer. She takes his hand on the icy step and doesn't let go. Not when the squad car arrives. Not when Cho gets out and pretends, with great effort, that he doesn't see a thing." } },
            fimMeio: { l: "amanhecer", fim: { tipo: "medio", selo: "LATER", t: "Interrupted again", x: "He opens his mouth to go on and her radio crackles: the squad car is here, and so is the press. \"Later,\" she says, standing up. \"You owe me the rest of that sentence, Jane.\" He's starting to think he'll owe it forever. And that maybe he doesn't mind." } },
        },
    },
    {
        id: "jl7", n: 12, arco: true, libera: "2027-01-24", titulo: "Wool socks", ponto: "?",
        resumo: "He doesn't wear socks. She's decided to fix that.", teaser: "He doesn't wear socks. She's decided to fix that. And Cho has decided not to see anything.", pistas: {}, nos: {},
    },
];
/* ----- vínculo ----- */
function vinculoTotal() { const a = P.arco || {}; return Object.values(a).reduce((s, v) => s + (Number(v) || 0), 0); }
function nivelVinculo(v) { return v >= VINC_INEVITAVEL ? "Inevitable" : v >= 15 ? "Almost" : v >= 6 ? "Partners" : "Colleagues"; }
function dataLibera(d) { const [dt, hr] = d.split("T"), [a, m, dia] = dt.split("-").map(Number), [h, mi] = (hr || "0:0").split(":").map(Number); return new Date(a, m - 1, dia, h, mi); }
function dataBonita(d) {
    const x = dataLibera(d), local = { en: "en-US", es: "es-ES" }[IDIOMA] || "pt-BR";
    const dia = x.toLocaleDateString(local, x.getFullYear() !== new Date().getFullYear() ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "long" });
    return d.includes("T") ? `${dia}, ${x.toLocaleTimeString(local, { hour: "2-digit", minute: "2-digit" })}` : dia;
}
function faltaPara(d) {
    const alvo = dataLibera(d).getTime(), ms = alvo - Date.now();
    if (ms <= 0)
        return "available";
    const dd = Math.floor(ms / 864e5), hh = Math.floor(ms % 864e5 / 36e5), mm = Math.floor(ms % 36e5 / 6e4);
    return dd ? `in ${dd}d ${hh}h` : hh ? `in ${hh}h ${mm}min` : `in ${mm}min`;
}
const feitoArco = (id) => (P.arco || {})[id] !== undefined;
/* ----- momentos: cenas curtas desbloqueadas jogando os outros modos ----- */
const MOMENTOS = [
    { id: "sofa", t: "The couch", cond: "Play any game", ok: () => P.stats.games >= 1, f: [["Narrator", "Two a.m. Jane is asleep on the CBI's leather couch, shoes and all."], ["Lisbon (thinking)", "He's going to catch a cold."], ["Narrator", "You throw your coat over him and turn off the light. In the morning, the coat is folded on your chair, with a cup of tea beside it."]] },
    { id: "casos", t: "He solves cases", cond: "Solve a case in the interrogation room", ok: () => Object.keys(P.inv || {}).length > 0 || P.rand > 0, f: [["Minelli", "Teresa, why does this man still work here?"], ["Lisbon", "He solves cases, sir."], ["Narrator", "On the other side of the glass, Jane gives a thumbs-up. You pretend you didn't see."]] },
    { id: "cafe", t: "Coffee or tea", cond: "Claim the reward for a daily mission", ok: () => (P.stats.missions || 0) >= 1, f: [["Jane", "You take your coffee black because you think sugar is weakness."], ["Lisbon", "I take it black because I like it."], ["Narrator", "The next day there's a sugar packet next to your cup. You use it. You don't tell anyone."]] },
    { id: "trinta", t: "Thirty days in charge", cond: "Stay 30 days in Lisbon in charge", ok: () => !!P.ach.lis30, f: [["Jane", "Thirty days without me getting suspended. That's a record, isn't it?"], ["Lisbon", "It is. And it's my doing."], ["Jane", "I know. Thank you."]] },
    { id: "pistas", t: "Clue notebook", cond: "Solve a crime scene", ok: () => Object.keys(P.cenas || {}).length > 0, f: [["Narrator", "In Jane's notebook, among notes on the case, there's one line that doesn't belong."], ["Lisbon", "\"L. hates it when I touch the evidence. Touch less.\" Jane, what is this?"], ["Jane", "A personal improvement list. It's going well, don't you think?"]] },
    { id: "moeda", t: "The coin", cond: "Win 5 rounds of Quick hands", ok: () => (P.best.shell || 0) >= 5, f: [["Jane", "Pick a cup."], ["Narrator", "You pick. The coin is there. He wasn't expecting you to get it right."], ["Jane", "Nobody ever gets it right."], ["Lisbon", "I pay attention, Jane. Especially to you."]] },
    { id: "alianca", t: "The ring", cond: "Reach 8 bond in the arc", ok: () => vinculoTotal() >= 8, f: [["Narrator", "One ordinary morning, Jane turns his ring on his finger while reading the paper. He notices you're watching."], ["Jane", "Not yet, Lisbon."], ["Lisbon", "I didn't say anything."], ["Jane", "I know. Thank you for that too."]] },
    { id: "fogos", t: "Midnight", cond: "Finish chapter 10 of the arc", ok: () => (P.arco || {}).jl5 !== undefined, f: [["Lisbon (thinking)", "I wish I'd heard the rest of that sentence."], ["Narrator", "On your desk, a cup of tea. On the saucer, a folded piece of paper, in his handwriting:"], ["Jane", "\"I'll finish the sentence. I promise.\""]] },
    { id: "bilhete", t: "The note", cond: "Finish \"Married for a weekend\"", ok: () => feitoArco("jlcasados"), f: [["Narrator", "Team lunch. Lisbon opens her wallet to pay and a paper folded in four slides onto the table."], ["Jane", "Is that what I think it is?"], ["Lisbon", "It's a shopping list."], ["Jane", "In my handwriting."], ["Lisbon", "Eat your salad, Jane."]] },
    { id: "muralha", t: "The wall", cond: "Finish \"Only one bed\"", ok: () => feitoArco("jlcama"), f: [["Narrator", "Months later, Lisbon finds a motel pillow in the drawer under the CBI couch. Pinned to it, a note."], ["Lisbon (reading)", "\"For border emergencies.\""], ["Narrator", "She should throw it away. She doesn't."]] },
    { id: "domingo", t: "Sunday call", cond: "Finish \"The little brother\"", ok: () => feitoArco("jlirmaos"), f: [["Annie (on the phone)", "Hi, Aunt Teresa. Is Patrick there?"], ["Lisbon", "Why would Patrick be here on a Sunday?"], ["Annie", "I only asked if he's there. I didn't ask why. Interesting that you thought about why."], ["Lisbon (thinking)", "She spent one afternoon with him. One afternoon. And she already talks like him."]] },
    { id: "cola", t: "Glue and patience", cond: "Finish \"Pieces\"", ok: () => feitoArco("jlxicara"), f: [["Narrator", "Eleven at night, her office, door locked. A magnifying glass, a tube of glue and thirty-one blue pieces spread out on a cloth."], ["Lisbon (thinking)", "Three pieces missing. I'll find them. Even if I have to go through the whole building's trash."], ["Narrator", "Outside, in the dark hallway, someone sees the light under the door and decides not to knock."]] },
    { id: "passos", t: "One, two, three", cond: "Finish \"Two steps forward, two steps back\"", ok: () => feitoArco("jldanca"), f: [["Narrator", "The CBI elevator, just the two of them. Some background music is playing."], ["Jane", "One, two, three..."], ["Lisbon", "Don't even think about it."], ["Narrator", "She doesn't dance. But her foot keeps time until the elevator opens."]] },
    { id: "postal", t: "The postcard", cond: "Finish the file \"The boy wonder\"", ok: () => !!P.historia?.x_menino, f: [["Jane", "When I was eleven, I read a woman just to tell her she could go see her son. I didn't charge her anything. My father didn't speak to me for a week."], ["Lisbon", "Why are you telling me this now?"], ["Jane", "Because it was the last time I used it for good, before I came to work with you."], ["Lisbon", "Then you're about thirty years behind. Better hurry."]] },
    { id: "panquecas", t: "Pancakes", cond: "Finish the file \"The eldest\"", ok: () => !!P.historia?.x_teresa, f: [["Narrator", "The CBI kitchen, seven a.m. Smoke. Jane, in an apron, holding a frying pan with something black in it."], ["Jane", "It was supposed to be a pancake. I heard you used to make them."], ["Lisbon", "Move over. Lower heat. And wait for the bubbles, Jane. You never wait for anything."], ["Jane", "I am waiting, Lisbon. You have no idea how much."]] },
    { id: "caixa", t: "The shoebox", cond: "Finish the file \"Two years of sand\"", ok: () => !!P.historia?.x_ilha, f: [["Narrator", "Years later, helping with a move, Jane takes a shoebox down from the top shelf. It doesn't close properly. It's full of envelopes with no return address."], ["Jane", "You kept all of them."], ["Lisbon", "Give me that."], ["Jane", "All of them, Lisbon."], ["Lisbon", "I said give me that."]] },
    { id: "quinze", t: "Six inches", cond: "Finish the file \"The smallest in the class\"", ok: () => !!P.historia?.x_academia, f: [["Jane", "Top of your class at the academy. Who knew."], ["Lisbon", "Who told you that?"], ["Jane", "Nobody. You straighten your back every time someone taller walks into the room. You learn that early, the hard way."], ["Lisbon", "Go do some work, Jane."]] },
    { id: "postit", t: "The sticky note", cond: "Finish the file \"The first team\"", ok: () => !!P.historia?.x_chefia, f: [["Narrator", "Under Lisbon's drawer, two sticky notes side by side. One yellowed with age. Another new, in different handwriting."], ["Lisbon (thinking)", "He went through my drawer. Again. I should be mad."], ["Narrator", "She doesn't take either one down."]] },
    { id: "investigar", t: "Investigate", cond: "Finish the file \"The first time he saw her\"", ok: () => !!P.historia?.x_primeira, f: [["Narrator", "Lisbon finds an old notebook of Jane's left on the couch. First page: \"CBI: access obtained. Lisbon: unpredictable. Investigate.\""], ["Lisbon", "Investigate?"], ["Jane", "Still ongoing."], ["Lisbon", "It's been ten years, Jane."], ["Jane", "It's a complicated case."]] },
];
/* ----- falas entre os dois depois de fechar um caso, conforme o vínculo ----- */
const FALAS = {
    baixo: [["Lisbon", "Good work. Now go apologize to the suspect you hypnotized."], ["Jane", "Another case, Lisbon. You owe me a tea."], ["Lisbon", "Next time, warn me before you pretend to be psychic."], ["Jane", "You got stuck with the boring part of the report again. Shame."], ["Lisbon", "Don't smile like that, Jane. I'm still mad at you."]],
    medio: [["Jane", "You saw the clue before I did. Don't tell anyone."], ["Lisbon", "Dinner? No, Jane. Burgers on the corner, which is different."], ["Jane", "We make a good team. You knock on the door, I climb in the window."], ["Lisbon", "Thanks for today. Don't get used to it."], ["Jane", "Tea? It's ready. On your desk. The way you won't admit you like it."]],
    alto: [["Jane", "When all this is over, Lisbon, I have a question to ask you."], ["Lisbon", "You don't have to wait for me to finish the report. But I like it when you do."], ["Jane", "Case closed. Just one more to go."], ["Lisbon", "If you disappear again without telling me, I'll arrest you myself."], ["Jane", "You looked at me like that in the interrogation room. The suspect thought it was meant for him."]],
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
            return `<div class="jlcap tranc"><span class="jln">${c.n}</span><div><b>${esc(c.titulo)}</b><small>${esc(c.teaser || c.resumo)}</small>${c === proximoCap() ? `<button class="chip jllembra" data-lembrar="${c.id}">${esc(LEMBRE)}</button>` : ""}</div><span class="jlquando" data-libera="${c.libera}">${aberto ? "coming soon" : "Arrives " + faltaPara(c.libera)}</span></div>`;
        return `<button class="jlcap ${feito ? "feito" : "novo"}" data-cap="${c.id}"><span class="jln">${c.n}</span><div><b>${esc(c.titulo)}</b><small>${esc(c.resumo)} Point of view: ${esc(c.ponto)}.</small></div><span class="jlquando">${emPrevia(c.libera) ? "Preview" : feito ? esc(fins.join(" · ") || "Read") : "New"}</span></button>`;
    });
    $("jlCaps").innerHTML = gaveta(caps, 3, "caps", n => n === 1 ? "Show 1 more chapter" : `Show ${n} more chapters`);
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
            return { ok: true, h: `<button class="jlmom" data-m="${m.id}">${ico("tea")}<b>${esc(m.t)}</b><small>Preview</small></button>` };
        return { ok, h: ok ? `<button class="jlmom" data-m="${m.id}">${ico("tea")}<b>${esc(m.t)}</b></button>` : `<div class="jlmom tranc">${ico("lock")}<b>${esc(m.t)}</b><small>${esc(m.cond)}</small></div>` };
    });
    /* os já abertos vêm primeiro */
    $("jlMom").innerHTML = gaveta([...moms.filter(m => m.ok), ...moms.filter(m => !m.ok)].map(m => m.h), 4, "moms", n => n === 1 ? "Show 1 more moment" : `Show ${n} more moments`);
    $("jlMomN").textContent = `${MOMENTOS.filter(m => m.ok()).length}/${MOMENTOS.length}`;
    if (typeof renderExtras === "function")
        renderExtras();
    renderDestaque();
    if (novos) {
        save();
        toast(novos > 1 ? `${novos} new Jane & Lisbon moments` : "New Jane & Lisbon moment unlocked");
    }
}
/* ----- destaque na aba Jogar: o capítulo novo para ler ou o próximo, com lembrete ----- */
const LEMBRE = "Remind me on the day";
const proximoCap = () => ARCO.find(c => c.libera && !liberado(c.libera));
function renderDestaque() {
    const el = $("jlDestaque"), novo = ARCO.find(c => c.nos.inicio && liberado(c.libera) && !feitoArco(c.id)), prox = proximoCap();
    el.hidden = !novo && !prox;
    if (novo)
        el.innerHTML = `<button class="jldest" data-cap="${novo.id}"><small>Jane &amp; Lisbon · new chapter</small><b>${novo.n}. ${esc(novo.titulo)}</b><span>${esc(novo.resumo)}</span></button>`;
    else if (prox)
        el.innerHTML = `<div class="jldest"><small>Jane &amp; Lisbon · next chapter: ${esc(dataBonita(prox.libera))}</small><b>${prox.n}. ${esc(prox.titulo)}</b><span>${esc(prox.teaser || prox.resumo)}</span><button class="chip jllembra" data-lembrar="${prox.id}">${esc(LEMBRE)}</button></div>`;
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
    toast("Open the downloaded file to add the chapter to your calendar.");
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
    $("momSel").textContent = "Previously…";
    $("momT").textContent = ant.titulo;
    $("momTxt").innerHTML = `<p><b>${esc(f.t)}.</b> ${esc(f.x)}</p><p class="momvinc">Bond between them: <b>${esc(nivelVinculo(vinculoTotal()))}</b></p>`;
    $("momOk").textContent = "Continue";
    $("momento").hidden = false;
    $("momOk").focus();
}
/* lista curta com o resto guardado numa gaveta meio transparente, que abre no clique */
const gavetaAberta = {};
function gaveta(itens, mostra, chave, rotulo) {
    if (itens.length <= mostra + 1)
        return itens.join("");
    const resto = itens.length - mostra, aberta = !!gavetaAberta[chave];
    return itens.slice(0, mostra).join("") + `<div class="gaveta ${aberta ? "aberta" : ""}" data-gaveta="${chave}"><div class="gaveta-itens" ${aberta ? "" : "inert"}>${itens.slice(mostra).join("")}</div><button class="gaveta-btn" aria-expanded="${aberta}">${aberta ? "Show less" : esc(rotulo(resto))}</button></div>`;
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
    $("momSel").textContent = "Moment";
    $("momOk").textContent = "Close";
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
    el.textContent = "Arrives " + faltaPara(d); }); }, 30000);
ACH.push(["arco1", "It's begun", "Read the first Jane & Lisbon chapter"], ["arcoall", "Caught up", "Read every chapter of the arc released so far"], ["vinc12", "Inevitable", "Reach the Inevitable level between Jane and Lisbon"]);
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
