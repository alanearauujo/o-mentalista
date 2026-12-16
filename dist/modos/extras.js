"use strict";
/* ===== Arquivos não exibidos =====
   Side quests curtas sobre o que a série deixou fora da tela: a infância de Jane
   no parque, Lisbon aos 12 anos, o sofá, o namoro escondido de Rigsby e Van Pelt,
   as cartas da ilha. Usam o mesmo motor do modo história; cada uma tem o próprio
   medidor no lugar de "Confiança de Lisbon". */
const arcoFeitos = () => Object.keys(P.arco || {}).length;
const EXTRAS = [
    {
        id: "x_menino", n: 1, extra: true, titulo: "O menino prodígio", ponto: "Patrick, 11 anos", medidor: "Consciência",
        resumo: "Um parque itinerante, um pai esperto e um menino que vê demais.", pistas: {},
        nos: {
            inicio: { l: "carnaval", f: [["Narrador", "Algum lugar do interior dos Estados Unidos, anos oitenta. Lâmpadas coloridas, cheiro de pipoca e graxa."], ["Alex", "Hoje você é o Menino Prodígio, Patrick. Venda de olhos, a plateia segura um objeto, você adivinha. Eu falo o código, você responde. Simples."], ["Patrick (pensando)", "O código é \"Agora, Patrick\" para relógio, \"Concentre-se\" para carteira. Mas eu nem preciso do código. As pessoas contam tudo sem falar."]], e: [{ t: "Seguir o código do pai", ir: "codigo" }, { t: "Ignorar o código e ler a plateia sozinho", ir: "sozinho", c: 1 }] },
            codigo: { l: "carnaval", f: [["Narrador", "Relógio. Carteira. Batom. Você acerta tudo. A plateia aplaude. Seu pai sorri do jeito que só sorri quando a lata do dinheiro está pesada."]], ir: "mulher" },
            sozinho: { l: "carnaval", f: [["Patrick", "O senhor de camisa xadrez está segurando... uma foto. De um cachorro. Que já morreu. Ele ainda sente falta."], ["Narrador", "Silêncio. Depois um aplauso enorme. O homem enxuga os olhos."], ["Alex (depois, baixinho)", "Você saiu do roteiro. Não faz mais isso. Truque bom é truque que se repete."]], ir: "mulher" },
            mulher: { l: "carnaval", f: [["Narrador", "Depois do show, uma mulher entra na tenda. Casaco gasto, bolsa apertada contra o peito."], ["Senhora Dolan", "Meu filho fugiu de casa faz dois anos. Ele está vivo? Você consegue ver?"], ["Alex (no seu ouvido)", "Diz que os espíritos precisam de mais três sessões. Vinte dólares cada."], ["Patrick (pensando)", "Tem um cartão-postal na bolsa dela. Selo da Flórida. Ela toca nele sem perceber, toda vez que fala do filho. Ela já sabe onde ele está. Ela só quer alguém que diga que pode ir."]], e: [{ t: "Fazer o que o pai mandou", ir: "mente", c: -1 }, { t: "Dizer o que você vê de verdade", ir: "verdade", c: 2 }] },
            mente: { l: "carnaval", f: [["Patrick", "Os espíritos estão cansados, senhora. Volte amanhã. E depois de amanhã."], ["Narrador", "Ela paga. Vai embora agradecendo. Você não consegue olhar para o dinheiro."]], ir: "trailer" },
            verdade: { l: "carnaval", f: [["Patrick", "A senhora já sabe onde ele está. Está aí na bolsa. Ele mandou o cartão porque quer que a senhora vá."], ["Narrador", "Ela fica parada. Depois abraça você com tanta força que a venda cai. E vai embora sem pagar."]], ir: "trailer" },
            trailer: { l: "noite", f: [["Narrador", "No trailer, à noite. Seu pai conta o dinheiro em silêncio. Pouco, hoje."], ["Alex", "Compaixão não paga gasolina, garoto."]], e: [{ t: "Pedir desculpas ao pai", ir: "desculpa" }, { t: "Dizer que um dia vai usar isso para ajudar alguém", ir: "promessa", c: 1 }] },
            desculpa: { l: "noite", f: [["Patrick", "Desculpa, pai. Amanhã eu sigo o código."], ["Alex", "Bom garoto."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            promessa: { l: "noite", f: [["Patrick", "Um dia eu vou usar isso para ajudar alguém. De verdade."], ["Alex (rindo)", "Ajudar? Garoto, ninguém paga para ser ajudado. Paga para ser enganado bonito."], ["Patrick (pensando)", "Ele está errado. Eu ainda não sei como provar. Mas ele está errado."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "carnaval", fim: { tipo: "bom", selo: "MENINO PRODÍGIO", t: "O cartão-postal", x: "Foi a primeira vez que ele leu alguém para devolver alguma coisa, e não para tirar. Ele esqueceria disso por vinte anos. Até uma agente baixinha e brava, num escritório em Sacramento, perguntar por que ele fazia o que fazia." } },
            fimMedio: { l: "noite", fim: { tipo: "medio", selo: "VINTE DÓLARES", t: "A lição do pai", x: "Ele aprendeu a lição que o pai queria. Levaria vinte anos, uma fortuna e uma tragédia para começar a desaprender." } },
        },
    },
    {
        id: "x_teresa", n: 2, extra: true, titulo: "A mais velha", ponto: "Teresa, 12 anos", medidor: "Força",
        resumo: "Chicago. A mãe se foi há uma semana. Três irmãos, uma geladeira quase vazia e uma menina que acorda antes do despertador.", pistas: {},
        nos: {
            inicio: { l: "cozinha", f: [["Narrador", "Chicago, seis da manhã. Faz uma semana do enterro. O pai chegou tarde de novo e ainda dorme."], ["Teresa (pensando)", "Três meninos. Ovos, farinha, meio litro de leite. A mamãe sabia fazer render. Eu vou aprender."]], e: [{ t: "Fazer panquecas, como a mãe fazia", ir: "panqueca", c: 1 }, { t: "Cereal e pronto", ir: "cereal" }] },
            panqueca: { l: "cozinha", f: [["Narrador", "A primeira leva queima. A segunda fica crua no meio. A terceira dá certo, mais ou menos."], ["Tommy", "Tá melhor que a da mamãe."], ["Teresa (pensando)", "É mentira. Ele tem sete anos e mente mal. Eu nunca vou esquecer que ele mentiu para mim desse jeito."]], ir: "escola" },
            cereal: { l: "cozinha", f: [["Narrador", "Quatro tigelas, o resto do leite dividido em partes iguais, e a sua fica com menos. Ninguém repara. Você prefere assim."]], ir: "escola" },
            escola: { l: "casa", f: [["Narrador", "Na porta, Tommy trava. Não quer ir para a escola. Começa a chorar, aquele choro de quem segurou a semana inteira."], ["Tommy", "Eu quero a mamãe."]], e: [{ t: "Ser firme: \"Mochila. Agora.\"", ir: "firme" }, { t: "Sentar no chão com ele", ir: "chao", c: 1 }] },
            firme: { l: "casa", f: [["Teresa", "Mochila. Agora. A gente vai se atrasar."], ["Narrador", "Funciona. Ele vai. Mas não fala com você o caminho inteiro, e isso pesa mais do que a mochila dele, que você acaba carregando."]], ir: "bilhete" },
            chao: { l: "casa", f: [["Narrador", "Você senta no chão da entrada, de uniforme e tudo."], ["Teresa", "Eu também quero. Faz assim: eu te levo até a porta da escola todo dia. E te busco. Combinado?"], ["Tommy", "Todo dia?"], ["Teresa", "Todo dia. Eu prometo."]], ir: "bilhete" },
            bilhete: { l: "cozinha", f: [["Narrador", "À noite, um bilhete da escola: excursão, precisa da assinatura do responsável. O pai está dormindo no sofá, a garrafa no chão ao lado."]], e: [{ t: "Imitar a assinatura do pai", ir: "imita" }, { t: "Assinar com o próprio nome, como responsável", ir: "propria", c: 1 }] },
            imita: { l: "cozinha", f: [["Narrador", "Você treina a assinatura dele numa folha de rascunho, dez vezes. Na décima primeira fica perfeita. Você fica boa nisso. Boa demais."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            propria: { l: "cozinha", f: [["Narrador", "Você escreve com a letra mais caprichada que tem: \"Responsável: Teresa Lisbon.\" Olha para aquilo um tempão. Parece certo e errado ao mesmo tempo."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "RESPONSÁVEL", t: "Pedir ajuda", x: "A professora chama você no fim da aula. Não briga. Pergunta como você está, e espera a resposta. É assim que você descobre que pedir ajuda não é fraqueza. Você vai esquecer isso por vinte e cinco anos, até um consultor loiro e irritante lembrar você." } },
            fimMedio: { l: "casa", fim: { tipo: "medio", selo: "SOZINHA", t: "Ninguém percebeu", x: "Você dá conta de tudo. Sozinha. Ninguém percebe nada. Foi aí que você aprendeu a não deixar ninguém perceber. Demoraria muito até alguém perceber mesmo assim." } },
        },
    },
    {
        id: "x_regra", n: 3, extra: true, titulo: "Regra número doze", ponto: "Cho", medidor: "Paciência de Cho",
        resumo: "No CBI, é proibido namorar alguém da mesma unidade. Rigsby e Van Pelt acham que ninguém sabe. Cho sabe. Cho sempre sabe.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Segunda-feira, oito e meia. Você está lendo na sua mesa. Rigsby chega. Trinta segundos depois, Van Pelt. Os dois com copo da mesma cafeteria, que fica a vinte minutos da casa de qualquer um deles."], ["Jane (passando)", "Bom dia, Cho. Belo dia para observar a natureza, não acha?"]], e: [{ t: "Ignorar e virar a página", ir: "ignora", c: 1 }, { t: "Comentar os copos", ir: "copos" }] },
            ignora: { l: "escritorio", f: [["Narrador", "Você vira a página. Jane parece decepcionado. Você não se importa. Você raramente se importa com o que deixa Jane decepcionado."]], ir: "tocaia" },
            copos: { l: "escritorio", f: [["Cho", "Mesma cafeteria."], ["Rigsby", "Coincidência."], ["Cho", "Duas vezes por semana. Há três meses."], ["Narrador", "Rigsby fica da cor do copo de café. Van Pelt de repente precisa muito ir ao banheiro."]], ir: "tocaia" },
            tocaia: { l: "lanchonete", f: [["Narrador", "Tocaia numa lanchonete. Lisbon mandou Rigsby e Van Pelt se passarem por casal numa mesa. Eles estão convincentes demais."], ["Jane (no carro, ao seu lado)", "Vinte dólares que eles se beijam antes do suspeito chegar."]], e: [{ t: "Apostar contra", ir: "aposta" }, { t: "\"Eu não aposto em colega.\"", ir: "recusa", c: 1 }] },
            aposta: { l: "lanchonete", f: [["Cho", "Fechado."], ["Narrador", "Dez minutos depois, Van Pelt arruma a gola de Rigsby. Demora. Jane estende a mão. Você paga sem tirar os olhos da porta."], ["Cho", "Não foi beijo."], ["Jane", "Foi pior. Foi carinho."]], ir: "chefe" },
            recusa: { l: "lanchonete", f: [["Cho", "Eu não aposto em colega."], ["Jane", "Que nobre. Você sabe que eu ia ganhar."], ["Cho", "Por isso também."]], ir: "chefe" },
            chefe: { l: "escritorio", f: [["Narrador", "No dia seguinte, a chefe da divisão chama você na sala dela. Porta fechada."], ["Hightower", "Agente Cho. Existe algum relacionamento na sua equipe que eu deveria conhecer?"]], e: [{ t: "Mentir com cara de pedra", ir: "pedra", c: 1 }, { t: "Responder com outra pergunta", ir: "pergunta" }] },
            pedra: { l: "escritorio", f: [["Cho", "Não, senhora."], ["Hightower", "Interessante. Você não piscou."], ["Cho", "Eu raramente pisco, senhora."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            pergunta: { l: "escritorio", f: [["Cho", "Por que a senhora quer saber?"], ["Hightower", "Porque metade do prédio já sabe, agente. Só estou vendo quem vai mentir para mim."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "ICEMAN", t: "Não sei do que você está falando", x: "Mais tarde, Rigsby tenta agradecer. \"Não sei do que você está falando\", você diz, sem levantar os olhos. No dia seguinte aparece um livro novo na sua mesa, com um bilhete de Van Pelt: \"Para as tocaias.\" É um bom livro. Você não diz isso para ninguém." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "SEGREDO ABERTO", t: "Metade do prédio", x: "A chefe já sabia. Todo mundo já sabia. O único segredo bem guardado do CBI continua sendo o que Lisbon e Jane fingem que não existe. Esse, nem Hightower pergunta." } },
        },
    },
    {
        id: "x_sofa", n: 4, extra: true, titulo: "Como o sofá chegou", ponto: "Jane", medidor: "Charme",
        resumo: "As primeiras semanas de Jane no CBI. Não tem mesa para ele. Ele decide resolver isso do jeito dele.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Primeiras semanas no CBI. Você não tem mesa, não tem crachá direito e passa o dia sentado na beirada da mesa de Lisbon."], ["Minelli", "Teresa, arruma um lugar para esse homem que não seja a sua mesa."], ["Jane (pensando)", "No depósito de provas tem um sofá de couro apreendido de um advogado corrupto. Vai a leilão no mês que vem. É perfeito. Ele range no lugar certo."]], e: [{ t: "Pedir o sofá para Lisbon", ir: "pede" }, { t: "Convencer Minelli direto", ir: "minelli", c: 1 }] },
            pede: { l: "escritorio", f: [["Lisbon", "Não."], ["Jane", "Você disse não com a boca. O resto de você disse talvez."], ["Lisbon", "O resto de mim disse não também. Mais alto."]], ir: "deposito" },
            minelli: { l: "escritorio", f: [["Jane", "Truta arco-íris. No fim de semana. E perdeu uma grande, pela cara que o senhor faz quando olha a janela."], ["Minelli", "Como você sabe?"], ["Jane", "O senhor tem uma revista de pesca na gaveta e um anzol no paletó. O resto foi a cara."], ["Narrador", "Minelli assina a requisição só para você parar de falar de truta."]], ir: "deposito" },
            deposito: { l: "noite", f: [["Narrador", "Depósito de provas, fim de tarde. O funcionário, um homem chamado Gus, cruza os braços na frente do sofá."], ["Gus", "Isso aí é prova de processo. Não sai daqui sem papel."]], e: [{ t: "Um truque com moeda", ir: "moeda", c: 1 }, { t: "Dizer a verdade", ir: "verdade", c: 2 }] },
            moeda: { l: "noite", f: [["Narrador", "A moeda some da sua mão e aparece atrás da orelha de Gus. Depois no bolso dele. Depois no café dele."], ["Gus (rindo)", "Tá, tá. O processo fechou semana passada mesmo. Leva logo."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            verdade: { l: "noite", f: [["Jane", "Eu não durmo, Gus. Faz tempo. Eu preciso de um lugar onde eu consiga fechar os olhos e ouvir gente trabalhando por perto."], ["Narrador", "Gus olha para você um bom tempo. Depois pega um carrinho de mão."], ["Gus", "Minha mulher morreu faz três anos. Eu durmo com a TV ligada. Leva."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "SOFÁ", t: "O primeiro cochilo", x: "O sofá chega ao andar numa segunda de manhã. Lisbon grita por dez minutos. À noite, ela passa pela sala e vê você dormindo nele, pela primeira vez desde que chegou. Ela apaga a luz e deixa a porta encostada. Nunca mais toca no assunto." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "CADEIRA", t: "Uma cadeira de plástico", x: "Você ganha uma cadeira de plástico e um canto perto da copiadora. Um ano depois o sofá aparece mesmo assim. Ninguém sabe como. Lisbon desiste de perguntar." } },
        },
    },
    {
        id: "x_leitura", n: 5, extra: true, titulo: "Aula de leitura fria", ponto: "Van Pelt", medidor: "Leitura",
        resumo: "Jane promete ensinar Van Pelt a ler pessoas. A aula é numa lanchonete. A prova final é a chefe.", pistas: {},
        nos: {
            inicio: { l: "lanchonete", f: [["Jane", "Leitura fria, Grace, é só prestar atenção no que as pessoas gritam sem abrir a boca. Escolhe alguém."], ["Van Pelt", "A garçonete."], ["Narrador", "Marca branca no dedo anelar. Tênis novo. Um número de telefone escrito a caneta na mão."]], e: [{ t: "Terminou um noivado faz pouco tempo", ir: "certo1", c: 1 }, { t: "É casada há muitos anos", ir: "errado1" }] },
            certo1: { l: "lanchonete", f: [["Jane", "Muito bem. A marca ainda está branca, então o anel saiu faz pouco. Tênis novo: está mudando de vida. O telefone na mão é de um corretor, não de um namorado. Está procurando apartamento."], ["Van Pelt", "Como você sabe que é corretor?"], ["Jane", "Ela escreveu \"2 quartos\" embaixo."]], ir: "q2" },
            errado1: { l: "lanchonete", f: [["Jane", "Quase. Casada há anos o anel não sai, e a marca fica funda. A dela está fresca. Alguém devolveu um anel faz pouco tempo."], ["Van Pelt", "Que triste."], ["Jane", "Ou que alívio. Repara no tênis novo."]], ir: "q2" },
            q2: { l: "lanchonete", f: [["Jane", "Agora o homem de terno no balcão."], ["Narrador", "Terno novo, ainda com a etiqueta do alfaiate no forro. Sapato gasto no calcanhar. Olha o relógio a cada dois minutos."]], e: [{ t: "Ele vai a uma entrevista de emprego e está nervoso", ir: "certo2", c: 1 }, { t: "Ele é um advogado de sucesso", ir: "errado2" }] },
            certo2: { l: "lanchonete", f: [["Jane", "Isso! Terno comprado para hoje, sapato de todo dia. E o relógio: ele não está atrasado, está adiantado e com medo."], ["Narrador", "Jane se levanta, vai até o homem e endireita a gravata dele sem dizer nada. O homem sai sorrindo."]], ir: "prova" },
            errado2: { l: "lanchonete", f: [["Jane", "Advogado de sucesso não usa terno com etiqueta e sapato gasto. Ele comprou o terno para hoje. É uma entrevista."], ["Van Pelt", "Tá, eu entendi. Detalhe que não combina conta uma história."]], ir: "prova" },
            prova: { l: "escritorio", f: [["Jane", "Prova final: a chefe. Ela está de bom humor hoje. Por quê?"], ["Narrador", "Lisbon na sala dela, assinando papelada e cantarolando. Na mesa, uma xícara de chá que não é dela, ainda soltando vapor."]], e: [{ t: "Ela resolveu um caso difícil", ir: "e3" }, { t: "Alguém deixou chá na mesa dela", ir: "c3", c: 1 }, { t: "Ela ganhou alguma coisa", ir: "e3" }] },
            e3: { l: "escritorio", f: [["Jane", "Hum. Não. Olha a mesa. Olha o que tem na mesa que não costuma ter."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            c3: { l: "escritorio", f: [["Van Pelt", "Alguém deixou chá para ela. Ela odeia chá. Mas está bebendo."], ["Jane", "Excelente. Leitura perfeita."], ["Van Pelt", "Espera. Quem deixou o chá?"], ["Jane", "Não faço ideia."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "APROVADA", t: "Alguns segredos não são meus", x: "\"Foi você que deixou o chá\", diz Van Pelt. Jane sorri. \"Leitura fria tem limites, Grace. Alguns segredos não são meus para contar.\" \"Esse é seu.\" \"Por isso mesmo.\"" } },
            fimMedio: { l: "lanchonete", fim: { tipo: "medio", selo: "RECUPERAÇÃO", t: "Lição de casa", x: "Jane passa lição de casa: observar três desconhecidos por dia e anotar o que não combina. Van Pelt faz direitinho por uma semana. Na segunda semana, ela percebe que Rigsby anda comprando dois cafés. Ela já sabia por quê." } },
        },
    },
    {
        id: "x_ilha", n: 6, extra: true, titulo: "Dois anos de areia", ponto: "Jane e Lisbon", medidor: "Coragem",
        resumo: "Uma ilha sem extradição, um chá ruim e uma carta por semana para Washington. Spoiler da 6ª temporada.",
        aviso: "Spoiler da 6ª temporada", requer: () => arcoFeitos() >= 3 ? "" : `termine 3 capítulos de Jane & Lisbon (${arcoFeitos()}/3)`, pistas: {},
        nos: {
            inicio: { l: "praia", f: [["Narrador", "Uma ilha pequena na América do Sul, sem tratado de extradição. Faz um ano e meio que você está aqui. Seu espanhol continua péssimo, e o chá daqui também."], ["Jane (pensando)", "Carta número setenta e dois. Eu nunca sei como começar. Eu sempre começo com o tempo, como um velho."]], e: [{ t: "Escrever sobre o tempo, a pesca, os vizinhos", ir: "tempo" }, { t: "Escrever o que sente", ir: "sente", c: 2 }] },
            tempo: { l: "praia", f: [["Carta", "Querida Lisbon, choveu de novo. O pescador da casa ao lado acha que eu sou espião. Eu deixo ele achar. O peixe é bom. O chá é um crime contra a humanidade."], ["Jane (pensando)", "Seguro. Leve. Covarde."]], ir: "envia" },
            sente: { l: "praia", f: [["Carta", "Querida Lisbon, eu sinto falta da sua voz me mandando parar. Ninguém aqui me manda parar. Eu não sabia que precisava disso."], ["Narrador", "Você amassa o papel. Desamassa. Lê de novo. Não muda nada."]], ir: "envia" },
            envia: { l: "praia", f: [["Narrador", "A carta não vai pelo correio. Vai de mão em mão, por velhos amigos do parque itinerante, que sabem fazer coisas chegarem sem deixar rastro."], ["Amigo do parque", "Essa vai assim mesmo, Patrick? Ou quer trocar por uma mais leve, como da outra vez?"]], e: [{ t: "Mandar como está", ir: "manda", c: 1 }, { t: "Trocar por uma mais leve", ir: "troca" }] },
            manda: { l: "praia", f: [["Jane", "Manda assim."], ["Narrador", "Ele guarda a carta no bolso de dentro. Você fica olhando o barco sumir. Pela primeira vez em um ano e meio, você quer estar no barco."]], ir: "lisbon" },
            troca: { l: "praia", f: [["Narrador", "Você entrega outra, sobre o tempo. A verdadeira fica numa lata de biscoito embaixo da cama, junto com as outras que você nunca mandou."]], ir: "lisbon" },
            lisbon: { l: "casa", f: [["Narrador", "Washington. Uma cidade pequena onde o maior crime é roubo de bicicleta. Lisbon, chefe de polícia, chega em casa e acha um envelope sem remetente embaixo da porta."], ["Lisbon (pensando)", "Ele não deixa endereço. Eu não posso responder. Ele sabe disso. É de propósito, para eu não poder pedir que ele volte."]], e: [{ t: "Ler de novo, devagar", ir: "rele", c: 1 }, { t: "Guardar na caixa de sapatos sem reler", ir: "caixa" }] },
            rele: { l: "casa", f: [["Narrador", "Você lê de novo, sentada no sofá, devagar. Depois guarda na caixa de sapatos, com as outras. Já são muitas. A caixa já não fecha direito."]], se: { conf: 3, sim: "fimBom", nao: "fimMedio" } },
            caixa: { l: "casa", f: [["Narrador", "Você guarda sem reler. Se reler, vai querer responder. E não tem para onde."]], se: { conf: 3, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "praia", fim: { tipo: "bom", selo: "CORREIO", t: "Para onde", x: "A carta termina assim: \"Eu ainda não sei voltar. Mas eu sei para onde.\" Meses depois, quando ele finalmente volta, a primeira coisa que ela entrega a ele não é um abraço. É um par de meias. Ele entende tudo." } },
            fimMedio: { l: "casa", fim: { tipo: "medio", selo: "SEM REMETENTE", t: "A caixa", x: "A caixa de sapatos fica na prateleira de cima do armário, onde ela não precisa olhar. Ela olha mesmo assim. Toda noite." } },
        },
    },
    {
        id: "x_academia", n: 7, extra: true, titulo: "A menor da turma", ponto: "Teresa, 22 anos", medidor: "Determinação",
        resumo: "Academia de polícia. O instrutor diz na frente de todo mundo que ela é pequena demais para o trabalho.", pistas: {},
        nos: {
            inicio: { l: "academia", f: [["Narrador", "Academia de polícia, primeira semana. Quarenta recrutas em fila. Você é a menor, por uns quinze centímetros."], ["Instrutor Briggs", "Lisbon. Você sabe que lá fora ninguém vai esperar você crescer, certo?"], ["Teresa (pensando)", "Eu criei três irmãos. Eu sei exatamente quanto espaço eu ocupo. E sei quanto eu aguento."]], e: [{ t: "Responder à altura", ir: "responde" }, { t: "Ficar calada e provar no treino", ir: "calada", c: 1 }] },
            responde: { l: "academia", f: [["Teresa", "Com todo respeito, senhor, o senhor também não está esperando. Já começou a me subestimar."], ["Narrador", "Alguém ri no fundo da fila. Briggs não ri."], ["Instrutor Briggs", "Vinte voltas. Agora. A turma inteira assiste."]], ir: "pista" },
            calada: { l: "academia", f: [["Teresa", "Sim, senhor."], ["Narrador", "Você engole a resposta. Ela vai virar combustível."]], ir: "pista" },
            pista: { l: "academia", f: [["Narrador", "Teste de corrida com obstáculos. O muro de dois metros derruba metade da turma. Você não tem altura para alcançar o topo de uma vez."]], e: [{ t: "Tomar distância e usar a parede lateral como degrau", ir: "parede", c: 1 }, { t: "Tentar na força, de novo e de novo", ir: "forca" }] },
            parede: { l: "academia", f: [["Narrador", "Você corre na diagonal, pisa na parede lateral e usa o impulso para alcançar a borda. Passa. Não foi bonito. Foi rápido."], ["Instrutor Briggs (anotando)", "Ninguém ensinou isso aqui."], ["Teresa", "Ninguém ensinou nada para mim, senhor. Eu só presto atenção."]], ir: "cola" },
            forca: { l: "academia", f: [["Narrador", "Na quinta tentativa, com as mãos esfoladas, você passa. A turma já tinha ido para o almoço. Briggs ficou para ver."]], ir: "cola" },
            cola: { l: "academia", f: [["Narrador", "Véspera da prova escrita. O colega de quarto do recruta Danvers aparece com as respostas roubadas da sala dos instrutores."], ["Danvers", "Todo mundo vai usar, Lisbon. Se você não usar, fica para trás."]], e: [{ t: "Recusar e estudar a noite toda", ir: "recusa", c: 1 }, { t: "Contar para o instrutor", ir: "conta" }] },
            recusa: { l: "academia", f: [["Narrador", "Você estuda até as quatro da manhã. Na prova, Briggs troca todas as questões na última hora. Metade da turma reprova. Você não."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            conta: { l: "academia", f: [["Narrador", "Você bate na porta de Briggs. Ele escuta tudo, sem expressão nenhuma."], ["Instrutor Briggs", "Eu já sabia. Queria ver quem ia bater nessa porta."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "academia", fim: { tipo: "bom", selo: "PRIMEIRA DA TURMA", t: "Quinze centímetros", x: "Na formatura, você é a primeira da turma. Briggs aperta sua mão e diz baixinho: \"Quinze centímetros, Lisbon. Era só o que faltava para eu errar.\" Anos depois, um consultor loiro vai descobrir essa história e vai usá-la contra você em toda discussão. Você vai deixar." } },
            fimMedio: { l: "academia", fim: { tipo: "medio", selo: "APROVADA", t: "Passou", x: "Você passa. No meio da turma, sem alarde. Mas passa. E aprende a regra que vai seguir pelo resto da carreira: ninguém precisa gostar de você. Precisam confiar." } },
        },
    },
    {
        id: "x_chefia", n: 8, extra: true, titulo: "A primeira equipe", ponto: "Lisbon", medidor: "Comando",
        resumo: "O primeiro dia de Lisbon como chefe de equipe no CBI. Antes de Jane. Antes de tudo ficar complicado.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "CBI, segunda-feira, sete da manhã. Uma sala vazia, uma placa nova na porta: Agente Sênior Teresa Lisbon."], ["Minelli", "Você tem três vagas e uma semana, Teresa. Escolha bem. Uma equipe ruim termina carreiras."], ["Lisbon (pensando)", "Três pastas na mesa. Eu só preciso de uma coisa de cada um: que não minta para mim."]], ir: "cho" },
            cho: { l: "escritorio", f: [["Narrador", "Primeira entrevista: um ex-militar de cara impassível. Na ficha, uma nota sobre uma gangue na adolescência."], ["Lisbon", "Por que eu deveria contratar alguém com esse passado?"], ["Cho", "Porque eu nunca escondi esse passado. Está na ficha porque eu coloquei."]], e: [{ t: "Contratar na hora", ir: "chosim", c: 1 }, { t: "Pedir mais referências", ir: "chotalvez" }] },
            chosim: { l: "escritorio", f: [["Lisbon", "Começa amanhã."], ["Cho", "Ok."], ["Narrador", "Ele sai. Você percebe que ele não sorriu nenhuma vez. Você percebe também que confia nele completamente. As duas coisas nunca mais vão mudar."]], ir: "caso" },
            chotalvez: { l: "escritorio", f: [["Narrador", "As referências chegam em dois dias, todas iguais: o homem mais confiável que eles já conheceram. Você contrata. Ele nunca pergunta por que você demorou."]], ir: "caso" },
            caso: { l: "noite", f: [["Narrador", "Primeiro caso da nova equipe: um assalto que terminou em morte. O promotor quer um culpado até sexta. Há um suspeito fácil: um rapaz com antecedentes que estava perto."], ["Promotor", "Assina o relatório, Lisbon. Todo mundo fica feliz."]], e: [{ t: "Assinar e seguir em frente", ir: "assina", c: -1 }, { t: "Pedir mais uma semana", ir: "semana", c: 2 }] },
            assina: { l: "noite", f: [["Narrador", "Você assina. Na quinta-feira seguinte, Cho põe uma pasta na sua mesa: o álibi do rapaz era verdadeiro. Vocês têm que desfazer tudo."], ["Lisbon (pensando)", "Nunca mais. Nunca mais eu assino por pressa."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            semana: { l: "noite", f: [["Lisbon", "Uma semana. Se eu estiver errada, eu mesma explico ao procurador-geral."], ["Narrador", "Na sexta, Cho acha o verdadeiro culpado: o sócio da vítima. O promotor nunca agradece. Minelli sim."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "EQUIPE", t: "A regra", x: "Naquela noite você escreve num post-it e cola embaixo da gaveta: \"Ninguém é culpado porque é conveniente.\" Dez anos depois, um consultor acha o post-it procurando açúcar na sua mesa. Ele não diz nada. Mas cola outro do lado: \"Concordo. J.\"" } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "APRENDIZADO", t: "Do jeito difícil", x: "A equipe sobrevive ao primeiro caso, mas você aprende do jeito difícil. Cho nunca menciona o erro. Ele só começa a trazer as pastas de álibi antes de você pedir." } },
        },
    },
    {
        id: "x_folga", n: 9, extra: true, titulo: "Dia de folga", ponto: "Lisbon", medidor: "Paciência",
        resumo: "Pela primeira vez em oito meses, Lisbon tirou um sábado de folga. Ela tem planos. Jane também.", pistas: {},
        nos: {
            inicio: { l: "casa", f: [["Narrador", "Sábado, nove da manhã. Você acordou sem despertador. Roupa velha, café, um livro que espera você há um ano."], ["Narrador", "A campainha toca."], ["Jane (do outro lado da porta)", "Lisbon! Eu trouxe croissants. E um problema."]], e: [{ t: "Fingir que não está em casa", ir: "finge" }, { t: "Abrir a porta", ir: "abre", c: 1 }] },
            finge: { l: "casa", f: [["Jane", "Eu ouvi a cafeteira. E você respira mais alto quando está irritada."], ["Narrador", "Você abre a porta só para olhar feio para ele. Ele entra antes que você consiga fechar."]], ir: "problema" },
            abre: { l: "casa", f: [["Lisbon", "Você tem cinco minutos e eu fico com os croissants."], ["Jane", "Justo."]], ir: "problema" },
            problema: { l: "casa", f: [["Jane", "O problema é que você não sabe tirar folga. Eu vim ensinar. Primeira lição: nada de trabalho."], ["Lisbon", "Você está aqui. Você é trabalho."], ["Jane", "Eu sou lazer, Lisbon. Você só ainda não aceitou."]], e: [{ t: "Expulsá-lo com educação", ir: "expulsa" }, { t: "Deixar ele ficar, com regras", ir: "fica", c: 1 }] },
            expulsa: { l: "casa", f: [["Narrador", "Você o empurra para fora com os croissants e tudo. Fecha a porta. Abre o livro. Lê a mesma linha seis vezes."], ["Lisbon (pensando)", "Ótimo. Agora eu estou pensando em onde ele foi."]], ir: "tarde" },
            fica: { l: "casa", f: [["Lisbon", "Você pode ficar se não falar de caso nenhum e não ler a minha estante."], ["Jane", "Você tem três livros de mistério e todos têm o final marcado com caneta. Você lê o final primeiro."], ["Lisbon", "Eu disse para não ler a estante!"], ["Jane", "Desculpa. Desliguei."]], ir: "tarde" },
            tarde: { l: "chuva", f: [["Narrador", "A tarde vira chuva. Seu telefone toca: Cho. Um corpo em Davis. Você olha para o telefone. Olha para a janela."]], e: [{ t: "Atender, claro", ir: "atende" }, { t: "Deixar tocar uma vez, só uma", ir: "deixa", c: 1 }] },
            atende: { l: "chuva", f: [["Lisbon", "Lisbon. Estou indo."], ["Narrador", "No carro da cena do crime, Jane já está lá, encostado na viatura, com um croissant guardado num guardanapo para você."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            deixa: { l: "chuva", f: [["Narrador", "Toca uma vez. Duas. Você atende no terceiro toque. Mas por dois toques inteiros você teve um sábado de folga."], ["Narrador", "No carro da cena do crime, Jane já está lá, com um croissant guardado num guardanapo para você."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "chuva", fim: { tipo: "bom", selo: "FOLGA", t: "Lição dois", x: "\"Segunda lição de folga\", ele diz, entregando o croissant. \"Quando não der para ter o dia, tenha o momento.\" Você come o croissant em pé na chuva, ao lado de um cadáver, e é a melhor parte do seu sábado." } },
            fimMedio: { l: "chuva", fim: { tipo: "medio", selo: "PLANTÃO", t: "Próximo sábado", x: "O caso dura o fim de semana inteiro. Na segunda, aparece na sua mesa um vale-folga desenhado à mão, assinado \"Departamento de Lazer, Patrick Jane, diretor\". Você guarda na gaveta. Ainda não usou." } },
        },
    },
    {
        id: "x_tv", n: 10, extra: true, titulo: "O vidente da TV", ponto: "Jane, antes de tudo", medidor: "Humildade",
        resumo: "Los Angeles, anos antes do CBI. Patrick Jane é o médium mais famoso da televisão. E acha que pode tudo.", pistas: {},
        nos: {
            inicio: { l: "estudio", f: [["Narrador", "Um estúdio de televisão, luzes quentes, plateia cheia. Você é o médium do momento. Ternos caros, sorriso perfeito, uma casa em Malibu."], ["Apresentadora", "Patrick, a senhora da terceira fila perdeu o marido. Ele tem uma mensagem para ela?"], ["Jane (pensando)", "Aliança no dedo errado, foto amassada na bolsa, perfume masculino no cachecol. Ela quer ouvir que ele a perdoa. Eu posso dar isso a ela. Com uma pitada de drama, rende um quadro inteiro."]], e: [{ t: "Fazer o espetáculo completo", ir: "show", c: -1 }, { t: "Dizer só o que ela precisa, sem drama", ir: "simples", c: 1 }] },
            show: { l: "estudio", f: [["Narrador", "Você fecha os olhos, treme a mão, baixa a voz. A plateia prende a respiração. A senhora chora. A audiência sobe dois pontos."], ["Produtor (no seu ouvido)", "Perfeito. Faz de novo na semana que vem."]], ir: "casa" },
            simples: { l: "estudio", f: [["Jane", "Ele diria que não existe nada a perdoar. E que é hora de usar a aliança na mão certa de novo."], ["Narrador", "Ela sorri entre as lágrimas. A plateia aplaude educadamente. O produtor faz careta."]], ir: "casa" },
            casa: { l: "casa", f: [["Narrador", "Malibu, tarde da noite. Sua mulher, Angela, espera na cozinha. Sua filha dorme lá em cima."], ["Angela", "Você podia parar, Patrick. A gente tem o suficiente. Você é bom de verdade em entender as pessoas. Podia fazer alguma coisa honesta com isso."]], e: [{ t: "Rir e dizer que ninguém paga por honestidade", ir: "ri" }, { t: "Prometer pensar no assunto", ir: "pensa", c: 1 }] },
            ri: { l: "casa", f: [["Jane", "Ninguém paga por honestidade, querida. Pagam por esperança."], ["Angela", "E quem paga pela sua?"], ["Narrador", "Ela sobe para dormir. Você fica na cozinha, com a frase dela pendurada no ar."]], ir: "convite" },
            pensa: { l: "casa", f: [["Jane", "Eu vou pensar. De verdade."], ["Angela", "Você diz isso há dois anos."], ["Jane", "Dessa vez eu disse \"de verdade\"."], ["Narrador", "Ela ri e beija sua testa. Você quase acredita em si mesmo."]], ir: "convite" },
            convite: { l: "estudio", f: [["Narrador", "Dias depois, o produtor tem uma proposta: um especial ao vivo sobre um assassino em série que a polícia não consegue pegar. Você daria um perfil dele na TV."], ["Produtor", "Audiência recorde. Você só precisa parecer confiante."]], e: [{ t: "Aceitar", ir: "aceita" }, { t: "Recusar e ir para casa mais cedo", ir: "recusa", c: 2 }] },
            aceita: { l: "estudio", fim: { tipo: "ruim", selo: "AO VIVO", t: "Uma frase a mais", x: "Você aceita. Fala demais, confiante demais, na frente de milhões de pessoas. Você ainda não sabe, mas aquela noite vai custar tudo o que você ama. É a única história desta pasta que não tem um final feliz possível, porque a série já contou como ela termina." } },
            recusa: { l: "casa", se: { conf: 3, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "casa", fim: { tipo: "bom", selo: "UMA NOITE A MAIS", t: "O que poderia ter sido", x: "Neste arquivo, você recusa. Chega em casa cedo, faz panqueca no jantar só para ver sua filha rir, e dorme com a janela aberta. Não é o que aconteceu. É o que ele imagina, às três da manhã, no sofá do CBI, quando não consegue dormir." } },
            fimMedio: { l: "casa", fim: { tipo: "medio", selo: "QUASE", t: "Quase", x: "Você recusa, mas só dessa vez. O produtor volta a ligar na semana seguinte. Você sabe que vai acabar dizendo sim. Ele também sabe." } },
        },
    },
    {
        id: "x_primeira", n: 11, extra: true, titulo: "A primeira vez que ele a viu", ponto: "Jane", medidor: "Curiosidade",
        resumo: "O dia em que Patrick Jane entrou no CBI, contado de dentro da cabeça dele.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Sacramento. Você ainda é um homem que não dorme, não come direito e só pensa numa coisa: encontrar quem destruiu sua família. O CBI investiga o caso. Você precisa entrar."], ["Jane (pensando)", "Eu não preciso de amigos aqui. Eu preciso de acesso."]], ir: "ela" },
            ela: { l: "escritorio", f: [["Narrador", "A agente encarregada atravessa a sala na sua direção. Baixa, rápida, cabelo preso, crucifixo no pescoço, distintivo no cinto."], ["Lisbon", "Você é Patrick Jane. O vidente da TV."], ["Jane (pensando)", "Ela já decidiu que eu sou uma fraude. Ela está certa. É a primeira pessoa em meses que me olha sem pena."]], e: [{ t: "Ler a vida dela em voz alta, para impressionar", ir: "le", c: -1 }, { t: "Admitir que não é vidente", ir: "admite", c: 2 }] },
            le: { l: "escritorio", f: [["Jane", "Irmã mais velha. Criou os irmãos. Católica, não praticante. Toma café puro porque acha que açúcar é fraqueza."], ["Lisbon", "Terminou?"], ["Jane", "Não. Você também está cansada de homens que fazem exatamente o que eu acabei de fazer."], ["Narrador", "Ela não sorri. Mas não vai embora. Você anota isso."]], ir: "caso" },
            admite: { l: "escritorio", f: [["Jane", "Não existe vidente nenhum. Eu só presto atenção nas pessoas. Muito."], ["Lisbon", "Então por que fingiu na TV por anos?"], ["Jane", "Porque pagavam bem. E porque eu era uma pessoa pior."], ["Narrador", "Ela olha para você um tempo longo. Depois estende a mão."]], ir: "caso" },
            caso: { l: "noite", f: [["Narrador", "Primeiro caso juntos. Você resolve em uma tarde, do seu jeito: quebrando três regras e irritando dois suspeitos."], ["Lisbon", "Você não pode fazer isso aqui. Existem procedimentos."]], e: [{ t: "Prometer seguir os procedimentos", ir: "promete" }, { t: "Dizer a verdade: não vai seguir", ir: "verdade", c: 1 }] },
            promete: { l: "noite", f: [["Jane", "Prometo."], ["Lisbon", "Você está mentindo."], ["Jane", "Estou. Mas foi uma mentira educada."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            verdade: { l: "noite", f: [["Jane", "Eu não vou seguir. Mas prometo te avisar antes de quebrar alguma coisa. Quase sempre."], ["Lisbon", "Quase sempre."], ["Jane", "É a promessa mais sincera que eu faço em anos."]], se: { conf: 2, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "PRIMEIRO DIA", t: "Acesso", x: "Naquela noite, no motel, você escreve no caderno: \"CBI: acesso conseguido.\" E embaixo, numa letra menor que você vai negar ter escrito: \"Lisbon: imprevisível. Investigar.\" Você vai levar dez anos nessa investigação." } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "TOLERADO", t: "Uma semana de teste", x: "Ela dá a você uma semana de teste. Você passa por um triz. Ela diz que é por causa dos resultados. Os dois fingem acreditar." } },
        },
    },
    {
        id: "x_natal", n: 12, extra: true, titulo: "Truques de Natal", ponto: "Jane", medidor: "Generosidade",
        resumo: "Véspera de Natal no CBI vazio. Jane decide dar um presente a cada um da equipe, usando a única coisa que sabe fazer.",
        requer: () => today() >= "2026-12-24" ? "" : `chega em ${dataBonita("2026-12-24")}`, pistas: {},
        nos: {
            inicio: { l: "festa", f: [["Narrador", "Vinte e quatro de dezembro, seis da tarde. A festa acabou. O andar está vazio, com restos de enfeite e uma árvore torta."], ["Jane (pensando)", "Todo ano eu passo a noite aqui. Este ano, pelo menos, vou deixar alguma coisa para eles acharem amanhã."]], ir: "cho" },
            cho: { l: "escritorio", f: [["Narrador", "Mesa de Cho. Uma pilha de livros, todos de capa dura, todos com a lombada intacta. Exceto um, gasto de tanto reler."]], e: [{ t: "Um livro novo do mesmo autor", ir: "cholivro", c: 1 }, { t: "Um marcador de páginas com a frase favorita dele", ir: "chomarca", c: 1 }] },
            cholivro: { l: "escritorio", f: [["Narrador", "Você deixa o livro novo em cima da pilha, sem bilhete. Ele vai saber que foi você. Ele vai fingir que não sabe."]], ir: "rv" },
            chomarca: { l: "escritorio", f: [["Narrador", "Você copia à mão a frase sublinhada três vezes no livro gasto e deixa como marcador. Ele vai guardar isso por anos."]], ir: "rv" },
            rv: { l: "escritorio", f: [["Narrador", "Mesas de Rigsby e Van Pelt, lado a lado. Uma caneca de café com batom na borda na mesa dele. Um papel de bala de hortelã na dela."]], e: [{ t: "Dois ingressos de cinema no mesmo envelope", ir: "ingressos", c: 1 }, { t: "Presentes separados, para não entregar o segredo", ir: "separados" }] },
            ingressos: { l: "escritorio", f: [["Narrador", "Um envelope, dois ingressos, sessão de domingo. Escrito na frente: \"Para quem souber usar.\" Eles vão brigar para ver quem deixou. Vão ao cinema juntos mesmo assim."]], ir: "lisbon" },
            separados: { l: "escritorio", f: [["Narrador", "Uma caixa de donuts para ele, um livro de receitas vegetarianas para ela. Discreto. Educado. Um pouco sem graça. Às vezes ser discreto é o presente."]], ir: "lisbon" },
            lisbon: { l: "noite", f: [["Narrador", "A sala de Lisbon. Você para na porta. Faz um ano que você pensa no que dar a ela e nada parece certo."], ["Jane (pensando)", "Ela não quer coisas. Ela quer que as pessoas fiquem."]], e: [{ t: "Deixar um bilhete: \"Ainda estou aqui.\"", ir: "bilhete", c: 2 }, { t: "Deixar um globo de neve caro", ir: "globo" }] },
            bilhete: { l: "noite", f: [["Narrador", "Um papel dobrado, embaixo do teclado dela, onde só ela vai achar: \"Mais um ano e eu ainda estou aqui. Feliz Natal, Teresa.\""]], se: { conf: 4, sim: "fimBom", nao: "fimMedio" } },
            globo: { l: "noite", f: [["Narrador", "Um globo de neve com uma igrejinha dentro. É bonito. Ela vai gostar. Mas você sabe que não era isso."]], se: { conf: 4, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "FELIZ NATAL", t: "Manhã de Natal", x: "De manhã, você acorda no sofá com um cobertor que não estava ali e uma caneca de chá ainda quente. No pires, um bilhete com a letra dela: \"Eu sei. Fica.\"" } },
            fimMedio: { l: "amanhecer", fim: { tipo: "medio", selo: "PRESENTES", t: "Ninguém assinou", x: "Todos acham os presentes. Ninguém comenta quem deixou. Lisbon passa a manhã sorrindo para o computador e brigando com você por qualquer coisa, que é o jeito dela de agradecer." } },
        },
    },
    {
        id: "x_novato", n: 13, extra: true, avatar: true, titulo: "Primeiro dia do novato", ponto: "Você", medidor: "Instinto",
        resumo: "Você é o agente novo da equipe de Lisbon. O seu boneco do Perfil entra em cena. Jane já está te lendo antes de você dizer bom dia.", pistas: {},
        nos: {
            inicio: { l: "escritorio", ex: 0, f: [["Narrador", "CBI, oito da manhã. Seu primeiro dia. Crachá novo, sapato apertado, um café que você não tem coragem de beber."], ["Lisbon", "Bem-vindo à equipe. Regra número um: se Jane mandar você fazer alguma coisa, você me pergunta antes."], ["Jane (do sofá)", "Regra número dois: ela vai dizer não. Faça mesmo assim."]], e: [{ t: "Rir da piada", ir: "ri" }, { t: "\"Sim, chefe. Eu pergunto antes.\"", ir: "chefe", c: 1 }] },
            ri: { l: "escritorio", ex: 0, f: [["Narrador", "Você ri. Lisbon não ri. Jane sorri para você como quem acabou de ganhar um aliado."], ["Lisbon", "Ótimo. Mais um."]], ir: "leitura" },
            chefe: { l: "escritorio", ex: 1, f: [["Você", "Sim, chefe. Eu pergunto antes."], ["Lisbon", "Viu, Jane? É assim que se fala."], ["Jane", "Dá uma semana."]], ir: "leitura" },
            leitura: { l: "escritorio", ex: 3, f: [["Jane", "Deixa eu adivinhar. Você chegou meia hora adiantado, ficou no carro ensaiando o que ia dizer e trocou de camisa duas vezes."], ["Você", "Como você..."], ["Jane", "Você ainda tem a etiqueta da segunda camisa na gola."]], e: [{ t: "Arrancar a etiqueta, sem jeito", ir: "etiqueta" }, { t: "Ler Jane de volta", ir: "devolve", c: 1 }] },
            etiqueta: { l: "escritorio", ex: 3, f: [["Narrador", "Você arranca a etiqueta. Cho, da mesa ao lado, te entrega uma tesoura sem tirar os olhos do livro."], ["Cho", "Acontece com todo mundo."], ["Jane", "Comigo nunca aconteceu."], ["Cho", "Você não usa etiqueta. Você não usa nem meia."]], ir: "cena" },
            devolve: { l: "escritorio", ex: 2, f: [["Você", "E você dormiu nesse sofá, tomou chá frio às seis e já irritou a chefe antes das oito. Tem açúcar na sua manga e ela está te olhando torto."], ["Narrador", "Silêncio. Van Pelt quase engasga com o café. Rigsby bate na mesa."], ["Jane", "Ah, eu gosto desse."], ["Lisbon", "Ótimo. Agora são dois."]], ir: "cena" },
            cena: { l: "vinha", ex: 1, f: [["Narrador", "Uma hora depois, seu primeiro caso: um homem morto no meio das parreiras de um vinhedo. Lisbon manda você olhar a cena antes de todo mundo."], ["Lisbon", "O que você vê?"]], e: [{ t: "\"Os sapatos dele estão limpos. Ele não andou até aqui.\"", ir: "sapatos", c: 2 }, { t: "\"Foi um assalto. A carteira sumiu.\"", ir: "carteira" }] },
            sapatos: { l: "vinha", ex: 0, f: [["Lisbon", "Bom. Então?"], ["Você", "Então ele foi carregado. Alguém quis que parecesse que ele morreu aqui."], ["Jane (baixinho, só para você)", "E a pessoa que carregou mancou na volta. Olha a pegada direita, mais funda. Mas não fala isso ainda. Deixa ela achar."]], ir: "final" },
            carteira: { l: "vinha", ex: 3, f: [["Lisbon", "A carteira está no bolso de trás. Você olhou o bolso de trás?"], ["Você", "...Não, chefe."], ["Jane", "Ninguém olha no primeiro dia. Olha os sapatos agora. Estão limpos. O que isso te diz?"]], ir: "final" },
            final: { l: "amanhecer", ex: 0, se: { conf: 3, sim: "fimBom", nao: "fimMedio" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "NOVATO PROMISSOR", t: "Um lugar na equipe", x: "No fim do dia, há uma caneca na sua mesa com o seu nome escrito à mão, com a letra de Lisbon. Ao lado, uma xícara de chá, com a letra de Jane no pires: \"Bem-vindo. Ela gosta de você. Não conta que eu contei.\"" } },
            fimMedio: { l: "escritorio", fim: { tipo: "medio", selo: "EM TREINAMENTO", t: "Amanhã de novo", x: "Você erra mais do que acerta, mas o caso fecha. Na saída, Lisbon diz: \"Amanhã, oito horas. Sem etiqueta na camisa.\" Você vai voltar. Todo mundo volta." } },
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
        return `<button class="xcard ${reg ? "feito" : "novo"}" data-cap="${c.id}">${ico("clip")}<div><b>${esc(c.titulo)}</b><small>${esc(c.resumo)}</small><span class="xinfo">${esc(c.ponto)} · ${reg ? `${vistos}/${fins} finais` : "Novo"}</span></div></button>`;
    }).join("");
}
$("xLista").onclick = (e) => { const b = e.target.closest("button.xcard"); if (b)
    abrirCapitulo(b.dataset.cap); };
ACH.push(["lado1", "Fora da tela", "Abra seu primeiro arquivo não exibido"], ["lados", "Arquivista", "Termine todos os arquivos não exibidos"]);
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
        c.fillText("O MÉDIUM", 800, 560);
        const on = Math.sin(t * 3) > 0;
        circ(c, 1400, 120, 16, on ? "#ff3a3a" : "#5a1a1a");
        if (on)
            brilho(c, 1400, 120, 70, "rgba(255,60,60,A)", .5);
        c.font = "bold 22px Arial";
        c.fillStyle = on ? "#ff6a6a" : "#6a2a2a";
        c.fillText("NO AR", 1470, 128);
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
        c.fillText("ABERTO", 380, 300);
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
