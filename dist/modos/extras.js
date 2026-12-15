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
        id: "x_regra", n: 3, extra: true, titulo: "Regra número doze", ponto: "Cho", medidor: "Paciência do Cho",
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
            fimMedio: { l: "lanchonete", fim: { tipo: "medio", selo: "RECUPERAÇÃO", t: "Lição de casa", x: "Jane passa lição de casa: observar três desconhecidos por dia e anotar o que não combina. Van Pelt faz direitinho por uma semana. Na segunda semana, ela percebe que o Rigsby anda comprando dois cafés. Ela já sabia por quê." } },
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
