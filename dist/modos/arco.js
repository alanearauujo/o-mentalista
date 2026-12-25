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
        id: "jl1", n: 1, arco: true, libera: "2026-12-15", titulo: "Um pônei no estacionamento", ponto: "Lisbon",
        resumo: "É aniversário de Lisbon. Ela escondeu de todo mundo. Quase todo mundo.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "CBI, sete da noite. O andar quase vazio. Hoje você faz anos e não contou pra ninguém. Do jeito que você gosta."], ["Lisbon (pensando)", "Mais um ano. Mais uma pilha de relatório. Está ótimo. Está tudo ótimo."], ["Jane", "Lisbon. Tem um minutinho? Tem uma coisa no estacionamento que precisa muito de você."], ["Lisbon", "Se for outro suspeito trancado no porta-malas do meu carro, eu juro, Jane..."], ["Jane", "Não é. Dessa vez é bem pior. Vem."]], e: [{ t: "Ir atrás dele", ir: "estac" }, { t: "\"Estou ocupada.\"", ir: "ocupada" }] },
            ocupada: { l: "escritorio", f: [["Lisbon", "Estou ocupada."], ["Jane", "Você está fingindo que está ocupada. Está virando a mesma página faz dez minutos. E mordendo a tampa da caneta, que é o que você faz quando está triste e não quer admitir."], ["Lisbon (pensando)", "Eu odeio quando ele faz isso. Eu odeio mais ainda quando ele acerta."], ["Lisbon", "...Cinco minutos. E tira esse sorriso da cara."]], ir: "estac" },
            estac: { l: "estacionamento", f: [["Narrador", "Debaixo do único poste que funciona, amarrado num cone laranja, um pônei branco mastiga a grama do canteiro. Tem um laço vermelho torto no pescoço."], ["Lisbon", "Jane. Isso é um cavalo."], ["Jane", "É um pônei. Feliz aniversário, Teresa."], ["Lisbon (pensando)", "Teresa. Ele quase nunca diz o meu nome. E como é que ele sabe que é hoje?"], ["Jane", "Uma vez, numa tocaia às duas da manhã, você me contou que pedia um pônei todo aniversário. Todo ano. E todo ano não vinha."]], e: [{ t: "Rir. Rir de verdade.", ir: "riso", v: 1 }, { t: "\"Animal no estacionamento é proibido, Jane.\"", ir: "regra" }, { t: "\"Você lembrou disso?\"", ir: "sabia", v: 2 }] },
            riso: { l: "estacionamento", f: [["Narrador", "Você ri. Não a risada educada de escritório. A outra. A que escapa, que dobra você no meio, que ninguém no CBI ouviu ainda."], ["Jane", "Pronto. Era isso. Era só isso que eu queria ver."], ["Narrador", "Ele não está olhando pro pônei. Está olhando pra você. Como se tivesse ganhado alguma coisa."]], ir: "fim" },
            regra: { l: "estacionamento", f: [["Lisbon", "Isso fere umas quatro normas, Jane."], ["Jane", "Cinco. Contei no caminho. Uma delas eu nem sabia que existia."], ["Narrador", "O pônei encosta o focinho no seu ombro. Você tenta manter a cara de chefe. Não dura nem três segundos."], ["Lisbon (pensando)", "Ele lembrou. De uma coisa que eu disse uma vez, quase dormindo, anos atrás."]], ir: "fim" },
            sabia: { l: "estacionamento", f: [["Lisbon", "Eu falei isso UMA vez. Num carro. Às duas da manhã. Eu estava praticamente dormindo."], ["Jane", "Eu sei. Você ronca um pouco, aliás."], ["Lisbon", "Jane."], ["Jane", "Eu presto atenção, Lisbon. Em tudo. Mas em você eu presto mais."], ["Narrador", "Ele diz isso olhando pro pônei, do jeito que se comenta a previsão do tempo. Você vai passar a noite inteira repetindo a frase na cabeça."]], ir: "fim" },
            fim: { l: "estacionamento", se: { vinc: 2, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "estacionamento", fim: { tipo: "bom", selo: "GUARDADO", t: "A foto no monitor", x: "O pônei voltou pro dono no dia seguinte, com um bilhete de desculpas pro zelador. A foto dele, não. Ficou presa no canto do seu monitor, do lado do crucifixo. Jane viu. Não falou nada. Só sorriu pro chá dele, o resto da semana." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "ARQUIVADO", t: "Normas e pôneis", x: "O pônei foi devolvido e você escreveu um relatório de duas páginas sobre animais em área do governo. Jane leu tudo em voz alta, imitando a sua voz. Você jogou um grampeador nele. Depois, sozinha, leu de novo e riu." } },
        },
    },
    {
        id: "jlcasados", n: 2, arco: true, libera: "2026-12-16", titulo: "Casados por um fim de semana", ponto: "Lisbon",
        resumo: "Um retiro só pra casais. Um morto no lago. E uma aliança falsa que pesa mais do que devia.", teaser: "Um retiro para casais, uma aliança falsa e uma terapeuta que pergunta demais.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Lago Tahoe. Um homem apareceu boiando no Retiro Harmonia, um lugar caríssimo onde casais em crise vão tentar se salvar."], ["Lisbon", "O retiro só aceita casal. Rigsby e Van Pelt estão... ocupados."], ["Cho", "Eu não caso com ele, chefe."], ["Jane", "Ninguém te pediu, Cho. Bom, Lisbon. Parece que sobrou a gente."], ["Lisbon (pensando)", "Ele está feliz demais com isso. Por que ele está feliz demais com isso?"]], e: [{ t: "Topar, mas com regras", ir: "regras", v: 1 }, { t: "\"É trabalho. Só trabalho.\"", ir: "logo" }] },
            regras: { l: "escritorio", f: [["Lisbon", "Regra um: nada de apelidinho. Regra dois: só encosta em mim se tiver alguém olhando. Regra três: nada de hipnose. Em ninguém."], ["Jane", "Combinado, querida."], ["Lisbon", "JANE."], ["Jane", "Estava testando a regra um. Ela funciona."]], ir: "chegada" },
            logo: { l: "escritorio", f: [["Lisbon", "Está. É trabalho. Só trabalho."], ["Jane", "Claro. Trabalho. Vou buscar as alianças."], ["Lisbon", "Como assim você TEM alianças?"], ["Jane", "Eu tenho muitas coisas, Lisbon. Você só nunca pergunta."]], ir: "chegada" },
            chegada: { l: "retiro", f: [["Recepcionista", "Bem-vindos ao Harmonia. Nome do casal, pra ficha?"], ["Jane", "Senhor e senhora Jane."], ["Lisbon (pensando)", "Ele nem hesitou. Nem meio segundo. Como se já tivesse ensaiado."], ["Narrador", "Na ficha, com a letra caprichada dele: \"P. & T. Jane\". Você fica olhando o \"T\" mais tempo do que devia."], ["Narrador", "Chalé de madeira, lareira acesa, cheiro de pinho. A aliança no seu dedo é emprestada e mesmo assim parece quente. A terapeuta, doutora Hollis, sorri demais."], ["Hollis", "Pra começar: como vocês se conheceram?"]], e: [{ t: "Deixar Jane inventar", ir: "inventa" }, { t: "Contar a verdade, disfarçada", ir: "verdade", v: 2 }] },
            inventa: { l: "retiro", f: [["Jane", "Paris. Primavera. Ela me prendeu por roubar um croissant. Foi amor à primeira algema."], ["Narrador", "Os outros casais riem. A doutora anota alguma coisa. Você chuta o tornozelo dele por baixo da mesa. Ele nem pisca."], ["Jane (baixinho)", "Viu? Química."]], ir: "exercicio" },
            verdade: { l: "retiro", f: [["Lisbon", "Ele apareceu no meu trabalho. Irritante, convencido, sem limite nenhum. Bagunçou tudo. E nunca mais foi embora."], ["Hollis", "E você queria que ele fosse?"], ["Lisbon", "No começo? Todo santo dia. Agora..."], ["Narrador", "Você não termina. A sala inteira espera. Do seu lado, pela primeira vez no dia, Jane parou de sorrir. Ele está esperando também."]], ir: "exercicio" },
            exercicio: { l: "retiro", f: [["Hollis", "Exercício de confiança. Ela cai pra trás, de olhos fechados. Ele segura."], ["Jane (baixinho)", "Eu te seguro, Lisbon. Sempre."]], e: [{ t: "Cair sem olhar", ir: "cai", v: 1 }, { t: "\"Eu não caio.\"", ir: "recusa" }] },
            cai: { l: "retiro", f: [["Narrador", "Você fecha os olhos e cai. As mãos dele estão lá antes de você chegar no meio do caminho. E ficam. Um segundo a mais do que o exercício pedia. Dois."], ["Jane (no seu ouvido)", "A doutora não piscou quando falou do lago. Quem não pisca ensaiou."], ["Lisbon (pensando)", "Ele usou o exercício pra me passar uma pista. Claro que usou. Então por que o meu coração está desse jeito?"]], ir: "pier" },
            recusa: { l: "retiro", f: [["Lisbon", "Eu não caio."], ["Jane", "Então caio eu."], ["Narrador", "Ele se joga pra trás sem aviso. Você segura por reflexo, os dois quase no chão, você rindo de raiva. A sala aplaude de pé."], ["Jane (rindo)", "Olha só. Você me pegou. E daqui de baixo dá pra ver que a aliança da doutora deixou marca, mas ela não usa mais."]], ir: "pier" },
            pier: { l: "noite", f: [["Narrador", "Meia-noite. Todo mundo dormindo. Vocês dois descem até o píer de lanterna na mão, onde o corpo de Richard Allen foi achado boiando."], ["Lisbon", "O legista disse que ele bateu a cabeça antes de cair na água. A polícia de Tahoe acha que foi a esposa. Eles brigaram no jantar, todo mundo viu."], ["Jane", "Todo mundo viu. É exatamente por isso que não foi ela. Quem vai matar alguém não briga com ele na frente de vinte testemunhas três horas antes."], ["Narrador", "A sua lanterna para numa coisa: a canoa do píer está amarrada com um nó de marinheiro perfeito. As outras três estão amarradas de qualquer jeito."], ["Narrador", "Na proa, uma mancha escura. E, presa na lasca da madeira, uma linha de lã cor de vinho."], ["Lisbon (pensando)", "Vinho. A doutora Hollis estava com um cardigã vinho no jantar. E hoje de manhã estava de blazer azul, num lugar onde faz cinco graus."]], e: [{ t: "Olhar a sala da doutora", ir: "agenda" }, { t: "Perguntar o que Jane já sabe", ir: "sabe", v: 1 }] },
            agenda: { l: "retiro", f: [["Narrador", "A sala da doutora está trancada. Jane abre com um grampo em quatro segundos. Você finge que não viu. Você sempre finge que não viu."], ["Narrador", "Na agenda, a última linha de ontem, com a letra dela: \"22h, R. Allen, píer.\" Ela disse pra polícia que foi dormir às nove."], ["Narrador", "Na gaveta de baixo, os recibos do retiro. Doze sessões cobradas do casal Allen. Na lista de presença, só três."], ["Lisbon", "Ele descobriu que ela cobrava por sessão que não existia. E marcou com ela no píer pra resolver."]], ir: "confronto" },
            sabe: { l: "noite", f: [["Lisbon", "Você já sabe quem foi. Você sabe desde o almoço."], ["Jane", "Desde o café da manhã, na verdade. Mas eu queria ver você chegar lá. Você fica linda quando acha a peça que falta."], ["Lisbon", "Jane. Foco."], ["Jane", "A marca da aliança no dedo dela. O marido foi embora e levou metade de tudo. Esse retiro é a única coisa que sobrou pra ela. E alguém ameaçou tirar."], ["Narrador", "Na agenda dela, que ele \"pegou emprestada\" no jantar: \"22h, R. Allen, píer.\" Ela disse pra polícia que foi dormir às nove."], ["Narrador", "Dobrado dentro da agenda, um recibo do retiro. Doze sessões cobradas do casal Allen. Na lista de presença, só três."]], ir: "confronto" },
            confronto: { l: "retiro", f: [["Narrador", "Manhã. Sessão em grupo. A doutora Hollis sorri pra roda de casais como se nada tivesse acontecido. Até ver o fio de lã vinho num saquinho de provas, em cima da mesa."], ["Hollis", "Vocês acham que eu não percebi? Vocês dois não são casados."], ["Hollis", "Mas também não estão fingindo. É isso que me incomoda."], ["Narrador", "Silêncio na sala. Ninguém responde. Nem ele. Principalmente ele. Ela tentou virar o jogo. Quase conseguiu."]], e: [{ t: "Mostrar as provas, uma por uma", ir: "provas" }, { t: "Deixar Jane fazer do jeito dele", ir: "truque" }] },
            provas: { l: "retiro", f: [["Lisbon", "Doutora, a senhora foi dormir às nove. Mas a sua agenda diz píer, dez da noite. Os seus recibos dizem doze sessões. A lista diz três. E a sua canoa tem um nó de marinheiro e um fio do seu cardigã."], ["Lisbon", "Onde está o cardigã, doutora?"], ["Narrador", "Ela olha pro lago. Não precisa responder. O cardigã está lá no fundo, com uma pedra dentro."]], ir: "confissao" },
            truque: { l: "retiro", f: [["Jane", "Doutora, a gente devia fazer o exercício da cadeira vazia. A senhora conversa com quem não está mais aqui. Que tal Richard?"], ["Narrador", "Ele puxa uma cadeira pro meio da roda. Coloca em cima dela, devagar, o fio de lã vinho. A doutora não consegue tirar os olhos da cadeira."], ["Jane", "Fala com ele. Ele está esperando desde as dez da noite. No píer."]], ir: "confissao" },
            confissao: { l: "retiro", f: [["Hollis", "Eu montei esse lugar depois que o meu marido foi embora. Eu ensino gente a salvar casamento e não consegui salvar o meu. Isso aqui era tudo que eu tinha."], ["Hollis", "O retiro estava falindo. Eu cobrei umas sessões a mais. Só pra fechar o mês. Richard viu. Marcou comigo no píer e riu na minha cara. Disse: \"Você vende casamento e nem o seu deu certo.\""], ["Hollis", "Eu empurrei. Só uma vez. Ele bateu a cabeça na canoa. Eu fiquei olhando a água... e não pulei. Eu podia ter pulado."], ["Narrador", "Você algema a doutora Hollis na frente da roda de casais. Ninguém fala nada. Uma das esposas segura a mão do marido. Com força."], ["Lisbon (pensando)", "Ela também tinha uma aliança. E o que sobrou dela foi uma marca no dedo e um lago."]], ir: "quarto" },
            quarto: { l: "retiro", f: [["Narrador", "Caso fechado. Mas a estrada só reabre amanhã. Ainda falta uma noite no chalé. Um quarto. Uma cama. E um sofá curto demais pra um homem daquele tamanho."], ["Jane", "O sofá é meu. Eu tenho experiência profissional com sofá."], ["Narrador", "Você entra no quarto. A cama é enorme, de madeira escura, com uma colcha de retalhos e travesseiros demais. Do tipo que foi feita pra dois. Do tipo que lembra o tempo todo que foi feita pra dois."], ["Narrador", "Pela porta entreaberta, você vê ele tentando caber no sofá. Os pés pra fora. Um braço pendurado. Ele dobra o paletó como travesseiro, com o cuidado de quem faz isso há anos."], ["Lisbon (pensando)", "Ele dorme num sofá todas as noites. Até aqui. Até com uma cama a cinco metros."]], e: [{ t: "Oferecer metade da cama", ir: "oferece", v: 1 }, { t: "Jogar um travesseiro nele e apagar a luz", ir: "travesseiro" }] },
            oferece: { l: "retiro", f: [["Lisbon", "Jane. A cama é grande. Você pode... A gente é adulto."], ["Narrador", "Silêncio do outro lado da porta. Tão longo que você acha que ele dormiu."], ["Jane", "Se eu deitar aí, Lisbon, eu não durmo. E você também não."], ["Narrador", "Ele não diz isso como piada. É a primeira vez que ele não diz uma coisa dessas como piada."], ["Lisbon", "...Boa noite, Jane."], ["Jane", "Boa noite, Teresa."], ["Narrador", "Você deita ocupando só a metade da cama. A outra metade parece maior do que o quarto inteiro."]], ir: "deitada" },
            travesseiro: { l: "retiro", f: [["Narrador", "Você pega o travesseiro mais fofo da pilha e joga pela porta. Acerta ele em cheio, bem na cara."], ["Jane", "Isso foi uma agressão ou um carinho?"], ["Lisbon", "Uma doação. Dorme."], ["Narrador", "Você apaga a luz. No escuro, ouve ele abraçar o travesseiro e suspirar, satisfeito, feito um gato. Você sorri pro teto, onde ninguém pode ver."]], ir: "deitada" },
            deitada: { l: "noite", f: [["Narrador", "Você tira a aliança emprestada e fica olhando pra ela à luz da lua. Ainda está quente. Demora pra colocar na mesinha. Quando coloca, sente falta do peso."], ["Narrador", "A colcha tem cheiro de lavanda e de madeira. Do outro lado da parede, ele vira no sofá. Você conta. Uma vez. Três. Sete. Ele também não está dormindo."], ["Lisbon (pensando)", "Cinco metros. Uma porta entreaberta. E a gente fingindo que é a distância mais segura do mundo."]], ir: "madrugada" },
            madrugada: { l: "retiro", f: [["Narrador", "Três da manhã. Você acorda com a voz dele vindo da sala. Uma palavra só, baixinho, quase um gemido. Um nome."], ["Lisbon", "Jane? O que você disse?"], ["Narrador", "Silêncio. Você vai até a sala. À luz do que sobrou da lareira, Jane está sentado no sofá, acordado, como se nunca tivesse dormido. De pijama."], ["Lisbon (pensando)", "Pijama. Azul, listrado, abotoado até o pescoço. Em todos esses anos eu nunca vi Jane de pijama. Eu achava que ele dormia de terno. De colete, inclusive."], ["Narrador", "Na mesinha do lado do sofá, em cima de um guardanapo dobrado, tem uma aliança. Não a falsa. A dele. A de verdade."], ["Lisbon (pensando)", "Ele tirou. Pra usar a falsa, comigo, ele tirou a dele. Em todos esses anos eu nunca vi a mão dele sem aquela aliança."], ["Jane", "Lisbon? Por que você está acordada?"], ["Narrador", "Você fica parada no meio da sala. Um segundo. Dois. Tempo demais. Ele percebe. Claro que ele percebe."], ["Lisbon", "Não é da sua conta."], ["Narrador", "Você vira as costas, volta pro quarto e fecha a porta. Depois encosta nela, de olhos fechados, o coração batendo no ouvido."], ["Lisbon (pensando)", "Isso é demais. Ele é só o meu consultor. Meu parceiro. Só isso. Eu devo estar na crise dos trinta, completamente maluca, perdendo a cabeça por causa de um pijama listrado às três da manhã."], ["Narrador", "Do outro lado da porta, bem baixinho, a voz dele: \"Boa noite, Lisbon.\" Ele sabia que você ainda estava ali."]], se: { vinc: 4, sim: "manhaBoa", nao: "manhaLeve" } },
            manhaBoa: { l: "retiro", f: [["Narrador", "De manhã, o sofá está vazio e tem chá na mesa. Do lado, um bilhete: \"Melhor casamento que eu já fingi. Pena que acabou. J.\""], ["Narrador", "A aliança de verdade já voltou pro dedo dele. Você dobra o bilhete em quatro e guarda na carteira."]], ir: "segunda" },
            manhaLeve: { l: "retiro", f: [["Narrador", "De manhã, ele já está no carro, buzinando, com a aliança de verdade de volta no dedo. Ninguém fala da madrugada. Nenhum dos dois."]], ir: "segunda" },
            segunda: { l: "escritorio", f: [["Narrador", "Segunda-feira, CBI. A aliança emprestada não sai do seu dedo. Inchou com o frio da serra. Você passa a manhã com a mão escondida no bolso."], ["Rigsby", "Chefe... isso é uma aliança?"], ["Lisbon", "É uma investigação em andamento, Rigsby."], ["Narrador", "Na sua mesa, um envelope sem remetente. Dentro, uma foto: a sala do chalé, de noite, tirada de fora, pela janela. Você parada no meio da sala. Ele no sofá, de pijama. O relógio da parede marca três da manhã."], ["Narrador", "No verso, escrito à mão: \"Felicidades aos noivos.\" E embaixo, desenhado em vermelho, um sorriso."], ["Lisbon (pensando)", "Alguém estava lá fora. Olhando. Exatamente naquela hora. No único momento que era só nosso."]], se: { vinc: 4, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "CONTINUA", t: "Felicidades aos noivos", x: "Você não mostrou a foto pra Jane. Ainda. Guardou na carteira, do lado do bilhete dele. Dois papéis juntos: um que te faz sorrir, outro que não te deixa dormir. E a pergunta que ninguém respondeu: que nome ele disse às três da manhã?" } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "CONTINUA", t: "Ele ficou branco", x: "Você mostrou a foto pra Jane. Ele ficou branco. Pela primeira vez desde que você conhece ele, Patrick Jane não teve nenhuma piada pra fazer. Só disse, baixinho: \"Não sai sozinha hoje.\"" } },
        },
    },
    {
        id: "jl2", n: 3, arco: true, libera: "2026-12-16T22:00", titulo: "Chá às três da manhã", ponto: "Lisbon",
        resumo: "Uma tocaia na chuva. O suspeito não aparece. A conversa vai pra onde não devia.", teaser: "Uma tocaia, um carro apertado e a pergunta que você nunca teve coragem de fazer.", pistas: {},
        nos: {
            inicio: { l: "carro", f: [["Narrador", "Tocaia numa rua vazia de Sacramento. Quatro horas sem o suspeito aparecer. A chuva não para e os vidros do carro estão embaçados de dentro pra fora."], ["Jane", "Você trouxe café, eu trouxe chá. A gente podia fingir que é um encontro."], ["Lisbon", "Não podia. E não vai."], ["Jane", "A gente já está fingindo que é uma tocaia."]], e: [{ t: "Rir, mesmo sem querer", ir: "piada", v: 1 }, { t: "\"Fica quieto e olha a porta.\"", ir: "quieto" }] },
            piada: { l: "carro", f: [["Lisbon", "Você é impossível."], ["Jane", "Você me diz isso faz anos. Estou começando a achar que é um elogio."], ["Lisbon (pensando)", "Talvez. Ele nunca vai saber disso."], ["Lisbon", "Alguém já te disse que você é muito presunçoso?"], ["Jane", "Você. Toda semana. Às vezes duas vezes no mesmo dia."]], ir: "conversa" },
            quieto: { l: "carro", f: [["Narrador", "Ele ri sozinho e olha pela janela. Silêncio. Só a chuva batendo no teto. O cheiro do chá dele misturado com o do seu café. Dez minutos depois, quem quebra o silêncio é você."]], ir: "conversa" },
            conversa: { l: "carro", f: [["Lisbon", "Jane. Você tirou a aliança no Tahoe. Por que colocou de volta?"], ["Narrador", "Ele demora. Gira o anel no dedo, devagar, do jeito que faz quando acha que ninguém está vendo. Você sempre vê."]], e: [{ t: "Esperar. Sem pressa nenhuma.", ir: "espera", v: 2 }, { t: "\"Desculpa. Esquece.\"", ir: "desculpa", v: 1 }] },
            espera: { l: "carro", f: [["Jane", "Porque tirar seria dizer que acabou. Que elas se foram de vez. E eu ainda não sei se tenho permissão pra isso."], ["Jane", "Ainda."], ["Lisbon (pensando)", "Ainda. Ele disse ainda."], ["Narrador", "Ele vira o rosto pra você. Os olhos dele estão molhados e ele não esconde. A distância entre os bancos parece bem menor do que uma hora atrás."], ["Narrador", "Você não diz nada. Só encosta a mão no braço dele. Ele cobre a sua mão com a dele."]], ir: "luzA" },
            desculpa: { l: "carro", f: [["Lisbon", "Desculpa. Não é da minha conta. Esquece."], ["Jane", "Não. Tudo bem. Um dia eu te conto, Lisbon. Prometo. Você sabe que vai ser a primeira."], ["Narrador", "Ele olha pra você. Não pro anel, não pra rua. Pra você."], ["Jane", "Eu me importo muito com você, Teresa. Mas eu ainda não consigo deixar elas irem. Eu ainda estou quebrado."], ["Lisbon", "Você sabe que somos parceiros. Pode contar comigo. É pra isso que servem parceiros."], ["Jane", "Sim. Parceiros."], ["Narrador", "Ele desvia o olhar pra janela."], ["Lisbon (pensando)", "Eu queria sair desse carro agora. Abrir a porta e andar na chuva até isso passar."], ["Narrador", "Ele se vira de repente. Abre a boca. Hesita. Você olha nos olhos dele."], ["Jane", "Teresa..."]], ir: "luzB" },
            luzA: { l: "carro", f: [["Narrador", "Uma luz acende no prédio da frente. O suspeito sai pela porta lateral, de capuz."], ["Lisbon", "É ele. Vamos."], ["Jane", "Claro. Bem na hora."]], ir: "tiroA" },
            tiroA: { l: "chuva", f: [["Narrador", "Vocês saem do carro. A chuva gelada bate na cara. Você grita \"CBI!\" e o suspeito se vira."], ["Narrador", "Ele não corre. Ele atira."], ["Narrador", "Antes de você alcançar a arma, Jane te puxa pelo casaco pra trás do carro. O vidro de trás explode em cima de vocês dois."], ["Jane", "Lisbon! Você está bem?"], ["Lisbon", "Fica abaixado!"], ["Narrador", "Você dá a volta pelo capô e derruba o suspeito na calçada molhada. A arma dele sai rodando pela água. As sirenes de Cho e de Rigsby dobram a esquina."], ["Narrador", "Na hora de algemar, a sua mão treme. A algema não fecha. Você tenta de novo. Não fecha."], ["Narrador", "Jane se abaixa do seu lado e segura o seu pulso. Não diz nada. Só segura, até a sua mão parar."], ["Narrador", "Clique. A algema fecha."]], ir: "bilheteA" },
            bilheteA: { l: "parabrisa", f: [["Narrador", "Com o suspeito já na viatura, você volta pro carro pra pegar o rádio. Cacos de vidro no banco de trás. E, preso no limpador do para-brisa, encharcado, um papel dobrado."], ["Narrador", "A letra é a mesma do verso da foto do Tahoe."], ["Narrador", "\"Ainda, Teresa?\""], ["Lisbon (pensando)", "Ainda. A palavra dele. Dita baixinho, dentro do carro, com os vidros fechados e a chuva batendo. Alguém estava perto o bastante pra ouvir."], ["Narrador", "Você olha pra rua. Vazia. Só a chuva. Lá do outro lado, Jane conversa com Cho e procura você com os olhos."], ["Narrador", "Você amassa o papel e enfia no bolso antes que ele veja."]], se: { vinc: 5, sim: "fimBom", nao: "fimLeve" } },
            luzB: { l: "carro", f: [["Narrador", "Uma luz acende no prédio da frente. O suspeito sai pela porta lateral, de capuz."], ["Lisbon", "É ele. Vamos."], ["Jane", "Claro. Bem na hora."]], ir: "tiroB" },
            tiroB: { l: "chuva", f: [["Narrador", "Vocês saem do carro. A chuva gelada bate na cara. Você grita \"CBI!\" e o suspeito se vira."], ["Narrador", "Ele não corre. Ele atira."], ["Narrador", "Antes de você alcançar a arma, Jane te puxa pelo casaco pra trás do carro. O vidro de trás explode em cima de vocês dois."], ["Jane", "Lisbon! Você está bem?"], ["Lisbon", "Fica abaixado!"], ["Narrador", "Você dá a volta pelo capô e derruba o suspeito na calçada molhada. A arma dele sai rodando pela água. As sirenes de Cho e de Rigsby dobram a esquina."], ["Narrador", "Na hora de algemar, a sua mão treme. A algema não fecha. Você tenta de novo. Não fecha."], ["Narrador", "Jane se abaixa do seu lado e segura o seu pulso. Não diz nada. Só segura, até a sua mão parar."], ["Narrador", "Clique. A algema fecha."]], ir: "bilheteB" },
            bilheteB: { l: "parabrisa", f: [["Narrador", "Com o suspeito já na viatura, você volta pro carro pra pegar o rádio. Cacos de vidro no banco de trás. E, preso no limpador do para-brisa, encharcado, um papel dobrado."], ["Narrador", "A letra é a mesma do verso da foto do Tahoe."], ["Narrador", "\"O que ele ia dizer, Teresa?\""], ["Lisbon (pensando)", "Ele disse o meu nome dentro do carro. Com os vidros fechados e a chuva batendo. Alguém estava perto o bastante pra ouvir."], ["Narrador", "Você olha pra rua. Vazia. Só a chuva. Lá do outro lado, Jane conversa com Cho e procura você com os olhos."], ["Narrador", "Você amassa o papel e enfia no bolso antes que ele veja."]], se: { vinc: 5, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "QUASE", t: "Três linhas no relatório", x: "O suspeito foi preso antes do sol nascer. No relatório, a tocaia ocupa três linhas, e o tiro, uma. Na sua memória, ocupa a noite inteira: a mão dele no seu pulso até a algema fechar. E um papel molhado no seu bolso, que você não mostrou pra ninguém. Nem pra ele." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "SÓ UMA TOCAIA", t: "Só uma tocaia", x: "O suspeito foi preso. Jane dormiu no sofá do CBI, como sempre. Você passou a noite acordada na sua sala, com o papel secando em cima da mesa, olhando a letra. Não contou pra ele." } },
        },
    },
    {
        id: "jlcama", n: 4, arco: true, libera: "2026-12-19", titulo: "Uma cama só", ponto: "Jane",
        resumo: "Nevasca na serra, estrada fechada, um motel com um quarto livre. E uma cama.", teaser: "Neve, um motel na serra e um quarto com uma cama só.", pistas: {},
        nos: {
            inicio: { l: "motel", f: [["Narrador", "Serra Nevada, onze da noite. A nevasca fechou a estrada pra Sacramento. O motel Pinheiro Azul tem uma vaga, uma luz piscando e um recepcionista com cara de quem já viu de tudo."], ["Recepcionista", "Um quarto. Cama de casal. É o último. Querem ou não?"], ["Lisbon", "Eu durmo no carro."], ["Jane (pensando)", "Está fazendo quatro graus negativos e ela vai dormir no carro por pura teimosia. E o pior é que ela consegue."], ["Narrador", "Pela janela da recepção, você vê o estacionamento. Três carros cobertos de neve. E mais um, escuro, com o para-brisa limpo. Alguém chegou faz pouco tempo. Ninguém desceu."]], e: [{ t: "Oferecer o chão", ir: "chao", v: 1 }, { t: "Fazer piada sobre dividir", ir: "piada" }, { t: "Ir você pro carro", ir: "carro", v: 1 }] },
            chao: { l: "motel", f: [["Jane", "Eu fico no chão. Você fica com a cama. É meu presente de Natal adiantado."], ["Lisbon", "Você vai reclamar das costas a semana inteira."], ["Jane", "Vou. Muito. Com detalhes. Faz parte do presente."], ["Narrador", "Ela não responde. Só pega o travesseiro mais macio da cama e joga no chão, do seu lado. Sem olhar."]], ir: "quarto" },
            piada: { l: "motel", f: [["Jane", "A gente pode dividir. Eu prometo ficar do meu lado. Eu nem me mexo dormindo. Eu nem durmo, na verdade."], ["Narrador", "Ela joga a chave no seu peito com força suficiente pra doer."], ["Lisbon", "Você fica no chão."], ["Narrador", "Mas dois minutos depois o cobertor extra aparece dobrado no chão, do seu lado. Ninguém comenta."]], ir: "quarto" },
            carro: { l: "motel", f: [["Narrador", "Você vai pro carro. Aguenta vinte minutos. Aí alguém bate no vidro embaçado."], ["Lisbon", "Entra, idiota. Você está azul."], ["Jane", "É um azul bonito, pelo menos?"], ["Lisbon", "Entra. Agora. Antes que eu te prenda por burrice."], ["Narrador", "Ela tira o próprio cachecol e enrola no seu pescoço, com força, como se estivesse algemando alguém."], ["Lisbon", "Se você morrer congelado, quem vai me irritar de manhã?"], ["Jane (pensando)", "Vindo dela, isso é quase uma declaração de amor. Eu guardo a frase junto com o cachecol."]], ir: "quarto" },
            quarto: { l: "motel", f: [["Narrador", "Ninguém trouxe mala. Você tem uma camisa social reserva no carro, amassada. Ela olha pra camisa. Olha pra você. Pega sem dizer nada e some no banheiro."], ["Narrador", "Quando ela volta, a camisa vai até o meio das coxas, as mangas dobradas três vezes, o cabelo solto. Descalça no tapete."], ["Jane (pensando)", "Teresa Lisbon com a minha camisa. Eu preciso de um minuto. Ou de uma vida inteira."], ["Lisbon", "Para de olhar."], ["Jane", "Eu não estou olhando. Estou observando. É diferente. É meu trabalho."]], e: [{ t: "Dizer que fica melhor nela", ir: "elogia", v: 1 }, { t: "Olhar pro teto com muita dedicação", ir: "teto" }, { t: "Jogar o seu colete de lã pra ela", ir: "colete", v: 1 }] },
            elogia: { l: "motel", f: [["Jane", "Fica melhor em você."], ["Lisbon", "Jane."], ["Jane", "Só constatando um fato. Eu sou um homem da ciência."], ["Narrador", "Ela vira pra parede depressa. Mas não depressa o bastante."], ["Jane (pensando)", "Vermelha até a ponta da orelha. Eu vou lembrar disso no meu leito de morte."]], ir: "maos" },
            teto: { l: "motel", f: [["Narrador", "Você encontra um interesse profundo e repentino nas manchas do teto."], ["Lisbon", "Você está contando as manchas?"], ["Jane", "Quarenta e duas. Uma parece o Cho."], ["Narrador", "Ela ri. Aquela risada curta, pelo nariz, que ela tenta engolir e nunca consegue."]], ir: "maos" },
            colete: { l: "motel", f: [["Narrador", "Você tira o colete de lã e joga pra ela. Ela pega no ar, por reflexo de policial."], ["Jane", "Esse motel tem o aquecimento de um iglu."], ["Narrador", "Ela veste por cima da camisa. Fica ridícula. Fica perfeita. Ela fecha os botões até o pescoço e cheira a gola quando acha que você não está vendo."], ["Jane (pensando)", "Eu estava vendo."]], ir: "maos" },
            maos: { l: "motel", f: [["Narrador", "Ela esfrega as mãos, tremendo. Estão roxas de frio. Ela sopra os dedos e finge que não está com frio nenhum."]], e: [{ t: "Segurar as mãos dela e aquecer", ir: "sopra", v: 1 }, { t: "Fazer um chá quente pra ela", ir: "cha", v: 1 }] },
            sopra: { l: "motel", f: [["Narrador", "Você segura as duas mãos dela entre as suas e sopra, devagar, como quem acende uma fogueira."], ["Narrador", "Ela deixa. Por cinco segundos inteiros, ela deixa. Depois puxa as mãos de volta e vai fazer a muralha."]], ir: "muralha" },
            cha: { l: "motel", f: [["Narrador", "A chaleira do motel é velha e faz um barulho de trem. Você acha dois saquinhos de chá na gaveta, de uma marca que você desaprova profundamente."], ["Jane", "Isso é um crime contra o chá. Mas é quente."], ["Narrador", "Ela pega a xícara com as duas mãos. Os dedos dela cobrem os seus por um segundo a mais do que precisavam."], ["Lisbon", "Você odeia esse chá."], ["Jane", "Odeio. Fiz mesmo assim."], ["Lisbon", "Por quê?"], ["Jane", "Porque você estava com frio."], ["Narrador", "Ela fica olhando o chá por muito tempo, como se ele tivesse dito alguma coisa importante."]], ir: "muralha" },
            muralha: { l: "motel", f: [["Narrador", "No fim, os dois na cama, porque o chão é cimento puro. Ela levanta uma muralha de travesseiros no meio. Com engenharia. Com régua, quase."], ["Lisbon", "Isso aqui é a fronteira. Atravessou, levou tiro."], ["Narrador", "Ela tira o casaco pra pendurar na cadeira. Um papel dobrado escorrega do bolso e cai no tapete. Ela não vê. Você vê."], ["Jane (pensando)", "Uma letra que eu não conheço. Uma frase que eu conheço bem demais. \"O que ele ia dizer, Teresa?\""], ["Jane (pensando)", "Alguém estava perto do carro naquela noite. E ela carregou isso no bolso por dois dias sem me contar."]], e: [{ t: "Devolver o papel pra ela", ir: "devolve", v: 1 }, { t: "Guardar e não dizer nada", ir: "guarda" }] },
            devolve: { l: "motel", f: [["Jane", "Caiu do seu casaco."], ["Narrador", "Ela fica branca. Pega o papel rápido demais, como quem esconde uma arma."], ["Lisbon", "Não é nada."], ["Jane", "Lisbon."], ["Lisbon", "Amanhã. Por favor. Hoje não."], ["Narrador", "A voz dela treme no \"por favor\". Ela vira de costas pra guardar o papel, e você vê os ombros dela subindo e descendo rápido demais."], ["Jane (pensando)", "Ela não está com medo do papel. Está com medo de eu saber o que ele pergunta. E de eu responder."], ["Jane (pensando)", "Ela disse por favor. Teresa Lisbon não diz por favor. Eu deixo pra amanhã."], ["Lisbon (baixinho)", "Se alguém está vigiando a gente, é por sua causa ou por minha. Eu não sei qual das duas me assusta mais."], ["Jane", "Ninguém vai chegar perto de você."], ["Lisbon (baixinho)", "Não é de mim que eu tenho medo, Jane."]], ir: "escuro" },
            guarda: { l: "motel", f: [["Narrador", "Você põe o papel no bolso da sua calça, devagar, sem barulho."], ["Jane (pensando)", "Mais um segredo entre nós dois. A gente está colecionando."]], ir: "escuro" },
            escuro: { l: "motel", f: [["Narrador", "Luz apagada. A neve batendo no vidro. Muito tempo depois, a voz dela no escuro, baixinho."], ["Lisbon", "Jane. Você dorme? De verdade, digo."]], e: [{ t: "Contar a verdade", ir: "verdade", v: 2 }, { t: "Fugir com uma história do circo", ir: "historia" }] },
            verdade: { l: "motel", f: [["Jane", "Pouco. Desde que elas se foram... o silêncio é alto demais. Eu fico ouvindo. Esperando um barulho que não vem."], ["Jane", "As únicas noites que eu durmo de verdade são no sofá do CBI. Tem barulho de gente. Tem você na sua sala, xingando a impressora."], ["Narrador", "Silêncio. Comprido. Aí, do outro lado da muralha, um barulho de tecido. Ela tirou um travesseiro. Um só. Abriu uma janela na fronteira."], ["Lisbon", "Não se acostuma."], ["Narrador", "A mão dela aparece no buraco. Aberta. Esperando."], ["Jane (pensando)", "Eu seguro. Claro que eu seguro. E pela primeira vez em anos, o silêncio não grita."], ["Narrador", "A sua aliança encosta nos dedos dela. Fria. Ela sente. Você sente ela sentir."], ["Jane (pensando)", "Eu espero ela soltar. Seria justo. Ela não solta. Ela segura a minha mão com aliança e tudo. Com elas e tudo."], ["Lisbon (baixinho)", "Eu também não durmo direito, sabia? Desde aquela tocaia."], ["Jane", "Eu sei."], ["Lisbon", "Como você sabe?"], ["Jane", "Quando você não dorme, você assina os relatórios com tanta força que a caneta rasga o papel."], ["Lisbon", "Cala a boca, Jane."], ["Narrador", "Mas ela não solta a sua mão. E o polegar dela, bem devagar, desenha um círculo nas costas da sua."], ["Jane (pensando)", "Eu podia dizer agora. A frase inteira que eu não disse no carro. Ela está a um travesseiro de distância."], ["Narrador", "Você não diz. Só aperta a mão dela. Ela aperta de volta. Às vezes, é a mesma coisa."]], e: [{ t: "Dizer o nome dela", ir: "nome", v: 2 }, { t: "Esperar ela decidir", ir: "espera", v: 1 }] },
            nome: { l: "motel", f: [["Jane", "Teresa."], ["Narrador", "Só isso. Baixo. Você nunca diz o nome dela assim. Ela ouve a diferença. Você sente a mão dela ficar imóvel, como se ela tivesse esquecido de respirar."], ["Narrador", "Aí ela tira o segundo travesseiro. E o terceiro. A fronteira inteira vai pro chão, sem barulho."]], ir: "quase" },
            espera: { l: "motel", f: [["Narrador", "Você espera. Um minuto. Dois. A neve batendo no vidro. O polegar dela parado nas costas da sua mão, pensando."], ["Narrador", "Aí, um travesseiro de cada vez, como quem desarma uma bomba, ela desmonta a fronteira inteira."]], ir: "quase" },
            quase: { l: "motel", f: [["Narrador", "Ela vira de frente pra você. No escuro, só a luz da neve no rosto dela. Um palmo de distância. Menos."], ["Lisbon (baixinho)", "Jane..."], ["Narrador", "A respiração dela bate na sua boca. Ninguém se mexe. Ninguém recua."]], e: [{ t: "Encostar a testa na dela", ir: "testa", v: 2 }, { t: "Não se mexer e deixar ela chegar", ir: "parado", v: 1 }] },
            testa: { l: "motel", f: [["Narrador", "Você encosta a testa na dela. Ela fecha os olhos. O nariz dela roça o seu, e a mão dela sobe até a sua nuca, os dedos no seu cabelo."], ["Lisbon (baixinho)", "A gente não pode."], ["Jane", "Eu sei."], ["Narrador", "Nenhum dos dois se afasta. Uma lágrima dela escorre pelo nariz e cai no seu rosto. Você não pergunta. Ela não explica."]], ir: "janela" },
            parado: { l: "motel", f: [["Narrador", "Você não se mexe. É ela que chega. Um centímetro. Outro. Os dedos dela tocam o seu rosto como se estivessem lendo uma coisa escrita ali."], ["Lisbon (baixinho)", "Você está tremendo."], ["Jane", "Você também."], ["Lisbon (baixinho)", "Eu passei anos fingindo que você era só um problema que eu tinha que administrar."], ["Jane", "E eu sou?"], ["Lisbon (baixinho)", "Você é o meu problema preferido."]], ir: "janela" },
            historia: { l: "motel", f: [["Jane", "No circo tinha uma mulher barbada que roncava tão alto que o leão reclamava. Uma vez o leão fugiu só pra conseguir dormir."], ["Narrador", "Ela ri no escuro. Ri de novo. Depois a respiração fica lenta, pesada. Dormiu."], ["Narrador", "Lá pelas duas, a muralha perde a guerra. Ela vira dormindo, atravessa a fronteira inteira e a testa dela encosta no seu ombro."], ["Jane (pensando)", "Eu não me mexo. Mal respiro. Quatro graus negativos lá fora e eu nunca senti tanto calor na vida."], ["Narrador", "Ela murmura alguma coisa dormindo, com a boca encostada no seu pijama. Parece o seu nome. O primeiro, não o sobrenome."], ["Jane (pensando)", "Patrick. Ela nunca me chama de Patrick. Eu vou fingir que não ouvi pelo resto da vida."]], ir: "janela" },
            janela: { l: "motel", f: [["Narrador", "Três da manhã. Um motor ronca lá fora e um farol acende por um segundo, cortando o quarto ao meio. O momento quebra feito vidro. Você se solta dela com todo o cuidado do mundo e vai até a janela."], ["Narrador", "O carro escuro continua lá. Farol apagado. Motor ligado. Parado de frente pra porta do quarto de vocês."], ["Jane (pensando)", "Ninguém espera numa nevasca às três da manhã por acaso. Alguém está esperando a gente. Ou esperando ela."]], e: [{ t: "Ficar de guarda na janela", ir: "vigia", v: 1 }, { t: "Acordar Lisbon", ir: "acorda" }] },
            vigia: { l: "motel", f: [["Narrador", "Você fica na janela até o céu clarear. Às cinco, o carro vai embora devagar, de farol apagado, sem deixar placa pra ler."], ["Narrador", "Quando você se vira, ela está acordada. Sentada na cama, com o cobertor nos ombros, olhando pra você."], ["Lisbon", "Você ficou de guarda. A noite inteira."], ["Jane", "Alguém tinha que ficar."], ["Lisbon", "Seus olhos estão vermelhos. Você chorou?"], ["Jane", "Foi a neve."], ["Narrador", "Ela não acredita. Levanta, vem até você descalça e passa o polegar embaixo do seu olho, devagar, como quem apaga uma prova."], ["Narrador", "Ela abre o cobertor do lado dela, sem dizer nada. Só espera."], ["Lisbon", "Dez minutos. Você está gelado. E isso é uma ordem."], ["Narrador", "Você deita. Ela puxa o cobertor até o seu queixo, como quem cuida de uma criança teimosa. E a mão dela fica ali, no seu peito. Bem em cima do coração."], ["Lisbon (baixinho)", "Seu coração está disparado."], ["Jane", "É o frio."], ["Lisbon (baixinho)", "Mentiroso."]], ir: "manha" },
            acorda: { l: "motel", f: [["Narrador", "Ela acorda com a mão já na arma. Você aponta a janela. Os dois olham juntos. O carro vai embora devagar, de farol apagado."], ["Lisbon", "Você viu a placa?"], ["Jane", "Não. Mas vi que ele esperou a gente apagar a luz."], ["Narrador", "Ela não volta pra cama. Senta do seu lado no parapeito, puxa o cobertor por cima dos ombros de vocês dois e fica."], ["Lisbon (baixinho)", "Obrigada por ficar acordado."], ["Jane", "Eu sempre fico."], ["Lisbon (baixinho)", "Eu sei. Eu só nunca agradeci."], ["Narrador", "A cabeça dela pesa no seu ombro, devagar, até ficar."]], ir: "manha" },
            manha: { l: "amanhecer", f: [["Narrador", "Manhã. Sol na neve. Você acorda devagar, sem saber onde está. Depois sabe."], ["Narrador", "Ela está enroscada em você. O rosto no seu pescoço. A mão fechada na sua camisa, como se você fosse fugir."], ["Narrador", "Ela abre os olhos. Os dois se olham. Três segundos que duram um ano. Ninguém solta."], ["Lisbon", "Isso não aconteceu."], ["Jane", "O quê?"], ["Lisbon", "Exato."]], e: [{ t: "Pedir pra ela ficar mais um pouco", ir: "fica", v: 2 }, { t: "Abrir os braços e deixar ela ir", ir: "deixa" }] },
            fica: { l: "amanhecer", f: [["Jane", "Cinco minutos."], ["Lisbon", "...Três."], ["Narrador", "Ela deita de volta, o rosto escondido no seu ombro pra você não ver que está sorrindo. Fica dez. Você não reclama da matemática."]], ir: "cafe" },
            deixa: { l: "amanhecer", f: [["Narrador", "Você abre os braços. Ela demora mais dez segundos pra levantar. Você conta. Ela sabe que você contou."]], ir: "cafe" },
            cafe: { l: "amanhecer", f: [["Narrador", "O sol bate na neve lá fora e entra no quarto inteiro. Os dois se vestem de costas um pro outro, em silêncio, sorrindo pra parede."], ["Narrador", "A muralha de travesseiros está inteira no chão. Ninguém sabe quem derrubou. Os dois sabem."]], e: [{ t: "Fingir que não viu", ir: "finge", v: 1 }, { t: "Comentar a queda da muralha", ir: "comenta" }] },
            finge: { l: "amanhecer", f: [["Jane", "Café? Quer dizer... chá pra mim, café pra você. Vou ver se a máquina da recepção ainda está viva."], ["Lisbon", "Pode ser."], ["Narrador", "Ela não olha pra você. Mas está sorrindo pro teto."]], se: { vinc: 10, sim: "fimBom", nao: "fimLeve" } },
            comenta: { l: "amanhecer", f: [["Jane", "A fronteira caiu durante a noite. Eu exijo uma investigação completa."], ["Lisbon", "Mais uma palavra e você volta a pé. Na neve. Sem sapato."], ["Narrador", "Mas o travesseiro que ela joga na sua cara vem junto com uma risada que ela não consegue segurar."]], se: { vinc: 10, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "SEIS HORAS", t: "Você dormiu", x: "Seis horas seguidas. Fazia anos. Você não conta pra ela. Na volta, ela sorri pra estrada o caminho inteiro e também não diz nada. Ela sabe. Foi a mão dela. A culpa chega no meio da estrada, como sempre chega. Mas desta vez ela chega pequena, do tamanho certo, porque a mão dela está no banco, perto da sua. Na garagem do CBI, antes de descer, ela beija o seu rosto. Rápido. Perto demais da boca pra ser sem querer. No retrovisor, nenhum carro escuro. Por enquanto." } },
            fimLeve: { l: "serra", fim: { tipo: "medio", selo: "NEVE", t: "Volta em silêncio", x: "A estrada reabre ao meio-dia. Vocês voltam calados. Em algum ponto da serra, ela tira o cachecol e enrola no seu pescoço sem dizer uma palavra. Ainda tem o cheiro dela. Você diz \"obrigado\", baixinho. Ela aumenta o rádio pra fingir que não ouviu. Ouviu. Lá atrás, longe, um carro escuro. Quando você olha de novo, sumiu." } },
        },
    },
    {
        id: "jl3", n: 5, arco: true, libera: "2026-12-20", titulo: "De guarda", ponto: "Jane",
        resumo: "Uma batida dá errado e Lisbon vai parar no hospital. Desta vez quem não sabe o que fazer é Jane.", teaser: "Um tiro de raspão. Um corredor de hospital. Jane, sem nenhum truque na manga.", pistas: {},
        nos: {
            inicio: { l: "estacionamento", f: [["Narrador", "Batida num depósito em West Sacramento, dez da noite, três dias depois da neve. Ninguém tocou no assunto do motel desde então."], ["Lisbon", "Você fica no carro, Jane."], ["Jane", "Eu nunca fico no carro."], ["Lisbon", "Hoje fica. Por favor."], ["Jane (pensando)", "Segunda vez na semana que ela me pede por favor. Tem alguma coisa assustando Lisbon que vai muito além desse traficante."]], e: [{ t: "Ficar no carro, como ela pediu", ir: "obedece", v: 1 }, { t: "Ir atrás dela mesmo assim", ir: "segue" }] },
            obedece: { l: "estacionamento", f: [["Narrador", "Você fica e vê ela sumir pela porta lateral, de colete, com a arma na mão. Começa a contar os segundos sem perceber."], ["Narrador", "Lá pelo quarenta, um carro escuro passa devagar pela rua, de farol apagado, colado no meio-fio. É o mesmo carro do motel, você tem certeza."], ["Narrador", "Três segundos depois, o tiro."], ["Jane (pensando)", "Logo hoje, que eu resolvi obedecer."]], ir: "tiro" },
            segue: { l: "estacionamento", f: [["Narrador", "Você vai atrás, claro. Ela te vê no corredor e a raiva no rosto dela vira pavor em meio segundo."], ["Lisbon", "Jane, abaixa!"], ["Narrador", "Ela te empurra pra trás de uma pilastra com o corpo inteiro e acaba parada exatamente onde você estava."], ["Jane (pensando)", "Aquela bala era pra mim, e ela percebeu antes de mim."]], ir: "tiro" },
            tiro: { l: "estacionamento", f: [["Rigsby", "Tiro! Acertaram a chefe!"], ["Jane (pensando)", "Eu não lembro de ter corrido. Lembro do chão e de procurar o rosto dela no meio da poeira."], ["Narrador", "Ela está sentada contra a parede, apertando o braço, com sangue escorrendo entre os dedos. Pálida, furiosa e, graças a Deus, viva."], ["Lisbon", "Estou bem. Foi de raspão. Para de me olhar assim."]], e: [{ t: "Apertar o ferimento e fazer ela falar com você", ir: "aperta", v: 1 }, { t: "Gritar por uma ambulância", ir: "grita" }] },
            aperta: { l: "estacionamento", f: [["Narrador", "Você tira o colete e aperta contra o braço dela. Suas mãos tremem tanto que ela precisa segurar o colete por cima delas."], ["Jane", "Olha pra mim. Fala comigo, qualquer coisa."], ["Lisbon", "Seu colete vai sujar."], ["Jane", "Eu tenho outro. Você sabe, você usou."], ["Narrador", "Ela ri, mesmo doendo, e por um instante parece que vocês voltaram pro quarto do motel."]], ir: "cho" },
            grita: { l: "estacionamento", f: [["Narrador", "Você grita. Cho chega primeiro, se ajoelha e faz tudo certo, rápido e calmo, enquanto você fica atrás dele com as mãos sujas de sangue, sem saber o que fazer com elas."], ["Jane (pensando)", "De que adianta ler as pessoas se eu não sei estancar um sangramento?"]], ir: "cho" },
            cho: { l: "estacionamento", f: [["Cho", "O tiro veio do estacionamento, e ninguém lá dentro tinha rifle."], ["Cho", "E o atirador sabia que ela ia entrar pela porta lateral. Isso só estava no plano da operação."], ["Jane (pensando)", "O plano ficou numa pasta em cima da mesa dela, no CBI. Quem atirou hoje leu aquela pasta."]], e: [{ t: "Ir com ela na ambulância", ir: "ambulancia", v: 1 }, { t: "Ficar e examinar o estacionamento", ir: "examina" }] },
            ambulancia: { l: "estacionamento", f: [["Narrador", "Na ambulância, ela segura a sua mão com a mão boa e aperta com força cada vez que o carro passa num buraco."], ["Lisbon (baixinho)", "Alguém leu o plano, Jane. Alguém lá de dentro."], ["Jane", "Eu sei."], ["Lisbon (baixinho)", "Então não conta pra ninguém o que você descobrir. Nem pro Cho, nem pro Rigsby. Só pra mim."]], ir: "hosp" },
            examina: { l: "estacionamento", f: [["Narrador", "Você deixa Cho ir com ela e fica no estacionamento com uma lanterna. Leva dez minutos pra achar o lugar de onde atiraram: atrás de uma caçamba, com visão direta da porta lateral."], ["Narrador", "No chão, uma bituca de cigarro mentolado, ainda morna, e uma tampa de lente de câmera, de uma marca cara e antiga."], ["Jane (pensando)", "Quem tirou aquela foto às três da manhã no Tahoe estava aqui hoje, com um rifle. Ele passou de olhar pra atirar."]], ir: "hosp" },
            hosp: { l: "hospital", f: [["Narrador", "Hospital Mercy, onze da noite. O braço dela está enfaixado. O médico explicou tudo e você não guardou nem metade. Sua camisa ainda está suja de poeira e de sangue."], ["Lisbon", "Para de me olhar assim. Foi de raspão."], ["Jane", "Você entrou antes do reforço."]], e: [{ t: "Brigar com ela", ir: "briga" }, { t: "Ficar em silêncio do lado da cama", ir: "silencio", v: 1 }, { t: "Admitir que teve medo", ir: "medo", v: 2 }] },
            briga: { l: "hospital", f: [["Jane", "Você podia ter morrido por causa de um traficante de quinta."], ["Lisbon", "É o meu trabalho, Jane. Você não manda em mim."], ["Narrador", "Você sai batendo a porta. No corredor, encosta a testa na parede gelada e fica ali respirando até as mãos pararem de tremer."], ["Narrador", "Cinco minutos depois você volta com duas xícaras de chá e os olhos vermelhos. Ela pega a dela sem dizer nada, e isso vale como pedido de desculpas pros dois."]], ir: "neve" },
            silencio: { l: "hospital", f: [["Narrador", "Você senta na cadeira ao lado da cama e fica muito tempo sem dizer nada. Ela também não fala. Hoje esse silêncio parece um abrigo."], ["Narrador", "Em algum momento seus dedos encostam nos dela em cima do lençol e ficam por ali."]], ir: "neve" },
            medo: { l: "hospital", f: [["Jane", "Eu tive medo, Teresa."], ["Narrador", "É a segunda vez que você diz o nome dela desse jeito. A primeira foi no escuro, naquela noite de neve, e pela cara dela ela também lembra. Sua voz falha no meio da frase."], ["Jane", "Eu já perdi gente demais. Eu não sobrevivo a perder você."], ["Lisbon", "Ei, olha pra mim. Eu estou aqui e não vou a lugar nenhum."], ["Narrador", "Ela puxa a sua mão com o braço bom e coloca em cima do coração dela, como fez com você no motel. Ele bate forte e teimoso, do jeitinho dela."]], ir: "neve" },
            neve: { l: "hospital", f: [["Lisbon (baixinho)", "Jane, sobre a neve..."], ["Narrador", "Ela para e olha pro teto. Você conhece esse olhar, é o mesmo que ela faz antes de assinar alguma coisa difícil."]], e: [{ t: "Dizer que não precisa falar disso", ir: "nada" }, { t: "Dizer que lembra de cada segundo", ir: "lembra", v: 2 }] },
            nada: { l: "hospital", f: [["Jane", "Não precisa. Foi uma noite estranha, a neve deixa todo mundo meio fora de si."], ["Lisbon", "Claro. A neve."], ["Jane (pensando)", "O rosto dela se fechou na mesma hora, e a culpa foi toda minha."]], ir: "papel" },
            lembra: { l: "hospital", f: [["Jane", "Eu lembro de cada segundo. Da camisa, do chá horrível, da sua mão aparecendo por cima da muralha."], ["Jane", "Eu não sei o que isso faz da gente. Só não quero que você ache que eu esqueci."], ["Narrador", "Os olhos dela se enchem d'água. Ela ri e chora ao mesmo tempo e enxuga o rosto no ombro, porque o braço bom está segurando o seu."], ["Lisbon", "Você é um idiota."], ["Jane", "Eu sei."], ["Lisbon", "Eu também lembro."]], ir: "papel" },
            papel: { l: "hospital", f: [["Narrador", "Ela pede a bolsa e tira dois papéis dobrados. O primeiro você já viu no motel. O segundo é novo."], ["Lisbon", "Esse apareceu dentro do meu carro ontem, com as portas trancadas. Ninguém forçou a fechadura."], ["Narrador", "A mesma letra de sempre: \"Ele ainda não disse, Teresa?\""], ["Lisbon", "Eu mandei os dois pra perícia escondido. Nenhuma digital. O papel é de um bloco de hotel, do resort do Tahoe."], ["Jane (pensando)", "Quem escreveu isso estava no Tahoe com a gente, leu o plano da operação e tem a chave do carro dela. E agora quer que eu fale."], ["Lisbon", "O que você ia dizer, Jane? No carro, naquela noite."]], e: [{ t: "Contar uma parte da verdade", ir: "parte", v: 2 }, { t: "Prometer que vai descobrir quem é", ir: "promete", v: 1 }] },
            parte: { l: "hospital", f: [["Jane", "Que se um dia você fosse embora, do CBI, de Sacramento, eu ia sentir a sua falta de um jeito que eu não ia saber explicar."], ["Lisbon", "Isso não é tudo."], ["Jane", "Não é."], ["Narrador", "Ela deixa o resto pra depois e aperta a sua mão com mais força, como quem guarda uma promessa."]], ir: "depois" },
            promete: { l: "hospital", f: [["Jane", "Eu vou descobrir quem é. E quando descobrir, ninguém nunca mais escreve o seu nome num papel."], ["Lisbon", "Isso não responde a minha pergunta."], ["Jane", "Eu sei."]], ir: "depois" },
            depois: { l: "hospital", f: [["Narrador", "Passa da meia-noite e a enfermeira avisa que o horário de visita acabou faz tempo."]], e: [{ t: "Ir embora", ir: "embora" }, { t: "Convencer a enfermeira a te deixar ficar", ir: "fica", v: 1 }] },
            embora: { l: "hospital", f: [["Narrador", "Você vai. Na porta, para, olha pra trás e diz baixinho:"], ["Jane", "Boa noite, Lisbon."], ["Lisbon (pensando)", "Aquele boa noite carregava muito mais do que duas palavras."], ["Narrador", "Você passa a noite no carro, no estacionamento do hospital, de olho na janela dela, com a arma reserva que Cho deixou no porta-luvas \"por via das dúvidas\"."]], se: { vinc: 12, sim: "fimBom", nao: "fimLeve" } },
            fica: { l: "hospital", f: [["Narrador", "Você conversa um pouco com a enfermeira, ela sai rindo e ainda volta com um cobertor extra."], ["Narrador", "Você dorme na poltrona, de terno, com a cabeça tombada no ombro. Lá pelas três da manhã ela acorda e fica olhando você dormir."], ["Lisbon (pensando)", "Ele vai acordar com torcicolo. Vou deixar ele dormir e ficar olhando só mais um pouquinho."], ["Lisbon (pensando)", "Ele me disse na neve que quase não dorme, e olha ele aí, apagado do meu lado na poltrona mais desconfortável do hospital."], ["Narrador", "Ela estica o braço bom, ajeita o cobertor no seu ombro e deixa os dedos no seu cabelo por mais tempo do que precisava."]], se: { vinc: 12, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "DE GUARDA", t: "Café pra três", x: "De manhã, Cho aparece com café e encontra Jane dormindo com a mão esticada até a cama, enquanto Lisbon finge ler um relatório de cabeça pra baixo. Cho dá um sorriso de canto e deixa o café na mesinha. Na saída, entrega a Jane um envelope que estava preso no para-brisa do carro dele: uma foto dos dois, tirada pela janela do hospital durante a noite. Atrás, a mesma letra dos bilhetes: \"Da próxima vez eu não erro.\"" } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "RECADO", t: "Um bilhete na mesa", x: "Lisbon tem alta no dia seguinte e encontra na mesa uma caixa de chá com um bilhete: \"Da próxima vez, espera o reforço. Por favor. J.\" Ela lê o \"por favor\" umas dez vezes. Só depois vê que embaixo da caixa tem outro papel, com a letra que ela já aprendeu a temer: \"Ele tem medo de te perder, Teresa. Ontem eu errei de propósito.\"" } },
        },
    },
    {
        id: "jlirmaos", n: 6, arco: true, libera: "2026-12-22", titulo: "O irmão caçula", ponto: "Lisbon",
        resumo: "Tommy aparece no CBI com a filha, dias antes do Natal. Lisbon tem certeza de que ele está encrencado.", teaser: "Um irmão, uma sobrinha curiosa e uma resposta que Jane dá quando acha que Lisbon não está ouvindo.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Três dias pro Natal. O elevador abre e sai Tommy Lisbon, de jaqueta de couro e com o sorriso de quem aprontou alguma. Atrás dele vem Annie, catorze anos, com o fone pendurado no pescoço."], ["Tommy", "Oi, T. Surpresa."], ["Lisbon (pensando)", "Quando Tommy aparece sem avisar, é porque se meteu em alguma encrenca. E ele está olhando direto pra tipoia no meu braço."], ["Tommy", "Que braço é esse, Teresa?"]], e: [{ t: "Deixar Jane responder por você", ir: "jane_responde", v: 1 }, { t: "Mentir que caiu da escada", ir: "mente" }] },
            jane_responde: { l: "escritorio", f: [["Jane", "Ela pegou um suspeito e levou um tombo feio no caminho. Você deve ser o irmão."], ["Lisbon (pensando)", "Ele mentiu por mim sem eu pedir, e mentiu melhor do que eu teria mentido. Fico devendo essa."]], ir: "apresenta" },
            mente: { l: "escritorio", f: [["Lisbon", "Caí da escada. Bobeira."], ["Tommy", "Você nunca caiu de escada na vida. Você subia no telhado pra tirar a gente de lá."], ["Narrador", "Jane olha pro teto e não diz nada, o que pra ele é praticamente um discurso."]], ir: "apresenta" },
            apresenta: { l: "escritorio", f: [["Jane", "Eu sou Jane. Ela fala muito de você."], ["Lisbon", "Eu nunca falo dele."], ["Jane", "Exatamente. É assim que eu sei que importa."]], e: [{ t: "Abraçar o irmão", ir: "abraco" }, { t: "\"Quanto você deve e pra quem?\"", ir: "problema" }] },
            abraco: { l: "escritorio", f: [["Narrador", "Ele é mais alto que você faz vinte anos e, mesmo com um braço só, você dá um jeito de abraçar como se ele ainda tivesse sete. Ele deixa e até fecha os olhos."]], ir: "conversa" },
            problema: { l: "escritorio", f: [["Lisbon", "Quanto você deve e pra quem?"], ["Tommy", "Viu, Annie? Eu falei que ela ia dizer isso."], ["Annie", "Você falou que ela ia dizer isso antes do oi. Ela nem disse oi."]], ir: "conversa" },
            conversa: { l: "lanchonete", f: [["Narrador", "Lanchonete da esquina. Você sai pra atender o telefone e, quando volta, Tommy está contando a sua infância inteira pra Jane."], ["Tommy", "Ela tinha doze anos e fazia panqueca pra três moleques antes da escola. Cortava o nosso cabelo e assinava o nosso boletim melhor que o nosso pai."], ["Jane", "E as panquecas eram boas?"], ["Tommy", "Horríveis. A gente comia todas."]], e: [{ t: "Ficar brava por ele contar", ir: "brava" }, { t: "Rir junto", ir: "riso", v: 1 }] },
            brava: { l: "lanchonete", f: [["Lisbon", "Tommy, chega."], ["Jane", "A culpa é minha, eu perguntei. Eu sempre pergunto."], ["Lisbon (pensando)", "Ele quase não perguntou nada, só deixou o Tommy falar. Ninguém nunca tinha ficado tanto tempo ouvindo essa parte da minha vida."]], ir: "carta" },
            riso: { l: "lanchonete", f: [["Lisbon", "As panquecas eram ótimas, seu ingrato."], ["Tommy", "Eram cimento com melado, T."], ["Narrador", "Você ri. Fazia tempo que não ria assim com ele. Jane olha pra você como quem encontra um cômodo novo numa casa que achava que já conhecia inteira."]], ir: "carta" },
            carta: { l: "lanchonete", f: [["Annie", "Pai, mostra pra ela a carta."], ["Narrador", "Tommy chuta a filha por baixo da mesa. Tarde demais. Você já viu a mão dele indo pro bolso da jaqueta."], ["Tommy", "Não é nada. Eu ia te contar depois do Natal."]], e: [{ t: "Exigir ver a carta", ir: "exige" }, { t: "Olhar pra Jane e deixar ele ler o Tommy", ir: "le", v: 1 }] },
            exige: { l: "lanchonete", f: [["Lisbon", "Agora, Tommy. Na mesa."], ["Narrador", "É a voz que você usava quando ele tinha dez anos e quebrava a janela dos vizinhos. Ainda funciona."]], ir: "envelope" },
            le: { l: "lanchonete", f: [["Jane", "Alguém mandou ele vir. E ele está morrendo de medo de você descobrir quem."], ["Tommy", "Como é que ele faz isso?"], ["Lisbon", "Eu me pergunto todo dia."]], ir: "envelope" },
            envelope: { l: "lanchonete", f: [["Narrador", "Ele coloca o envelope na mesa. Sem remetente, carimbo de Sacramento, e dentro uma folha que você reconhece antes de ler, porque é do bloco do resort do Tahoe."], ["Narrador", "\"Sua irmã vai precisar de você neste Natal, Tommy. Vá enquanto ainda dá tempo.\""], ["Lisbon (pensando)", "Esse desgraçado sabe onde o meu irmão mora e agora está mandando carta pra minha família."], ["Narrador", "Por baixo da mesa, a perna de Jane encosta na sua e fica ali, firme."]], e: [{ t: "Mandar Tommy e Annie saírem da cidade hoje mesmo", ir: "manda" }, { t: "Segurar a mão de Jane por baixo da mesa", ir: "segura", v: 2 }] },
            manda: { l: "lanchonete", f: [["Lisbon", "Vocês vão embora hoje. Eu compro as passagens."], ["Annie", "Mas é Natal, tia."], ["Lisbon (pensando)", "Por isso mesmo."], ["Narrador", "Jane pega o celular e manda uma mensagem pro Cho pedindo uma viatura na porta do hotel deles."]], ir: "pistas" },
            segura: { l: "lanchonete", f: [["Narrador", "Você procura a mão dele por baixo da mesa. Ela já estava lá, aberta, esperando a sua, como no motel."], ["Jane", "Ninguém encosta na sua família, Teresa. Eu prometo."], ["Narrador", "Annie olha de um pro outro e dá um sorrisinho que você vai fingir que não viu pelo resto do almoço."]], ir: "pistas" },
            pistas: { l: "lanchonete", f: [["Narrador", "Enquanto Tommy paga o almoço, Jane levanta o envelope contra a luz da janela e cheira o papel."], ["Jane", "Carimbo de segunda-feira, da agência dos correios a duas quadras do CBI. E o papel cheira a cigarro mentolado."], ["Lisbon (pensando)", "Mentolado. Jane me contou da bituca que achou atrás da caçamba na noite do tiro. Quem escreveu essa carta passou pela porta do meu trabalho pra postar."]], e: [{ t: "Ligar pro resort do Tahoe e pedir a lista de hóspedes", ir: "resort" }, { t: "Pedir pro Cho ver quem abriu a pasta da operação", ir: "pasta" }] },
            resort: { l: "lanchonete", f: [["Narrador", "Você liga ali mesmo, da mesa. O gerente reclama de privacidade dos hóspedes e muda de ideia quando você fala a palavra \"homicídio\"."], ["Gerente", "No fim de semana em que vocês ficaram aqui, um hóspede pagou tudo em dinheiro. Quarto 12, bem em frente ao de vocês. Fez o check-out às três e dez da manhã."], ["Jane", "Três e dez. Dez minutos depois da foto. Qual é o nome na ficha?"], ["Gerente", "John Smith."], ["Jane", "Ninguém se chama John Smith num resort desse preço. Pede as fitas do estacionamento, Teresa. Ele chegou de carro."]], ir: "carro" },
            pasta: { l: "lanchonete", f: [["Narrador", "Você pega o celular e fica um tempo com o polegar parado em cima do nome do Cho."], ["Lisbon (pensando)", "Eu mesma pedi pro Jane não contar nada pra ninguém de dentro. É o Cho. Se eu não puder confiar no Cho, não sobra ninguém."], ["Narrador", "Você manda a mensagem. A resposta chega antes do milk-shake."], ["Cho (mensagem)", "Pasta aberta seis vezes. Cinco pela equipe. A sexta às duas da manhã de sábado, com a senha do Minelli."], ["Lisbon (pensando)", "Minelli se aposentou faz um ano e mora na Flórida. Alguém de dentro do CBI está usando a senha dele de madrugada."], ["Jane", "Quem tem acesso ao prédio às duas da manhã e sabia a senha de um chefe aposentado? A lista é curta, e eu não gosto de nenhum nome dela."]], ir: "carro" },
            carro: { l: "lanchonete", f: [["Annie", "Tia, aquele cara de boné no carro preto tirou foto da gente quando a gente entrou."], ["Narrador", "Você e Jane viram ao mesmo tempo. Pela janela, um carro escuro sai devagar do estacionamento, sem placa traseira."]], e: [{ t: "Correr atrás do carro", ir: "corre" }, { t: "Ficar e proteger Annie e Tommy", ir: "protege", v: 1 }] },
            corre: { l: "estacionamento", f: [["Narrador", "Você sai correndo com a mão na arma e só lembra da tipoia quando o braço reclama. O carro dobra a esquina antes de você chegar no meio-fio. No chão, onde ele estava parado, tem uma bituca de cigarro mentolado ainda acesa."], ["Jane", "Teresa, você está com um braço só."], ["Lisbon", "E ele está com os dois olhos em cima da minha sobrinha."], ["Narrador", "Jane pega a bituca com um guardanapo e guarda no bolso do paletó, junto com a tampa de lente da noite do tiro."]], ir: "annie" },
            protege: { l: "lanchonete", f: [["Narrador", "Você puxa Annie pra trás de você sem pensar, do mesmo jeito que fazia com os meninos quando o seu pai chegava bêbado em casa. Jane já está na porta, olhando o carro sumir e decorando cada detalhe."], ["Jane", "Sedã escuro, sem placa traseira, um amassado no para-choque esquerdo. Ele dirige com a janela aberta nesse frio, porque não aguenta ficar sem fumar."], ["Narrador", "Annie ainda está agarrada no seu braço bom. Você deixa."]], ir: "annie" },
            annie: { l: "lanchonete", f: [["Narrador", "Quando o susto passa, você vai até o balcão buscar milk-shake pra todo mundo, porque Annie ainda tem catorze anos e as mãos dela estão tremendo. Da fila, você ouve ela perguntar, sem filtro nenhum:"], ["Annie", "Você e a tia Teresa estão juntos?"]], e: [{ t: "Voltar correndo e interromper", ir: "interrompe" }, { t: "Ficar escondida atrás da jukebox e ouvir", ir: "escuta", v: 2 }] },
            interrompe: { l: "lanchonete", f: [["Lisbon", "Milk-shake! Chocolate pra todo mundo!"], ["Narrador", "Jane pisca pra você, Annie revira os olhos e você nunca vai saber o que ele ia responder. Isso vai te perseguir a noite inteira."]], ir: "despedida" },
            escuta: { l: "lanchonete", f: [["Jane", "A sua tia é a pessoa mais corajosa que eu conheço. Ela segura o mundo inteiro nas costas e ninguém percebe o peso. Eu ainda não estou à altura dela."], ["Annie", "Ainda?"], ["Jane", "Não conta pra ela que eu disse \"ainda\"."], ["Narrador", "Atrás da jukebox, com três milk-shakes na mão, você esquece de respirar. O chocolate escorre pelo seu pulso e você nem sente."]], ir: "despedida" },
            despedida: { l: "noite", f: [["Narrador", "De noite, na porta do hotel, a viatura do Cho já está estacionada. Annie acena pros policiais. Tommy olha pro chão."], ["Tommy (para Jane)", "Cuida dela, viu?"]], e: [{ t: "\"Eu me cuido sozinha.\"", ir: "sozinha" }, { t: "Não dizer nada, só olhar pra Jane", ir: "olha", v: 1 }] },
            sozinha: { l: "noite", f: [["Lisbon", "Eu me cuido sozinha, Tommy."], ["Tommy", "Eu sei, T. Esse sempre foi o problema."]], ir: "estacionamento" },
            olha: { l: "noite", f: [["Narrador", "Você olha pra Jane. Ele te olha de volta e faz que sim com a cabeça, bem sério."]], ir: "estacionamento" },
            estacionamento: { l: "noite", f: [["Narrador", "No estacionamento, só vocês dois. Está frio, e a tipoia não deixa você fechar o casaco direito. Jane fecha pra você, botão por botão."], ["Jane", "Você quer que eu fique na sua casa hoje? No sofá. De guarda."]], e: [{ t: "Aceitar", ir: "aceita", v: 2 }, { t: "Dizer que está bem sozinha", ir: "recusa" }] },
            aceita: { l: "noite", f: [["Lisbon", "O sofá é curto. Você vai reclamar."], ["Jane", "Muito. Com detalhes."], ["Narrador", "Na sua casa, ele dorme encolhido no sofá com o paletó de cobertor. Às duas da manhã você levanta, cobre ele com a sua manta e fica um tempo parada na porta da sala, olhando."]], se: { vinc: 14, sim: "fimBom", nao: "fimLeve" } },
            recusa: { l: "noite", f: [["Lisbon", "Eu fico bem. Vai pra casa, Jane."], ["Narrador", "Ele vai embora. Às duas da manhã, quando você olha pela janela, o carro dele está parado na frente do seu prédio, com a luz do painel acesa."]], se: { vinc: 14, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "FAMÍLIA", t: "Tia Teresa e Patrick", x: "Uma semana depois chega um cartão de Natal de Annie, endereçado a \"Tia Teresa e Patrick\". Você deixa em cima da mesa, bem à vista. Jane repara na ordem dos nomes e sorri. Na mesma pilha de correspondência tem um envelope sem selo, de papel do Tahoe. Você guarda esse na gaveta, fechado." } },
            fimLeve: { l: "noite", fim: { tipo: "medio", selo: "VISITA", t: "Uma ligação", x: "Depois que eles vão embora, você liga pros seus outros dois irmãos pela primeira vez em um ano, só pra ouvir a voz deles e saber que estão bem. Jane espera do lado de fora da sala, de costas pra porta, até você terminar." } },
        },
    },
    {
        id: "jl4", n: 7, arco: true, libera: "2026-12-25T20:00", titulo: "Sob o visco", ponto: "Lisbon",
        resumo: "Festa de Natal do CBI. Um vestido verde, um presente escondido na bolsa e um fotógrafo que chegou cedo demais.", teaser: "Especial de Natal. Alguém pendurou um visco na porta do salão antes de todo mundo chegar.", pistas: {},
        nos: {
            inicio: { l: "casa", f: [["Narrador", "Vinte e três de dezembro, sete da noite. Você está na frente do espelho com um vestido verde que comprou ontem e ainda não teve coragem de tirar do cabide."], ["Annie (mensagem)", "Tia T, o papai disse que hoje tem festa no seu trabalho. Usa o verde. O tio Patrick vai ficar bobo."], ["Lisbon (pensando)", "Ela tem catorze anos e chantageia melhor que metade dos meus suspeitos."], ["Narrador", "Em cima da cama, o terninho preto de sempre, passado e seguro."]], e: [{ t: "Ir de vestido verde", ir: "vestido", v: 1 }, { t: "Ir de terninho, como sempre", ir: "terninho" }] },
            vestido: { l: "festa", f: [["Narrador", "O salão do quarto andar virou festa: luzinha no teto, ponche cor de xarope e Rigsby na terceira fatia de torta."], ["Van Pelt", "Chefe! Você veio de vestido!"], ["Lisbon", "Era a única roupa limpa."], ["Jane", "Ela está mentindo, Grace. Comprou ontem. A etiqueta está aparecendo."], ["Narrador", "Você arranca a etiqueta da nuca, vermelha até a orelha. Jane chega com dois copos de ponche e fica um segundo a mais olhando para você antes de entregar o seu."], ["Jane", "Você está linda, Lisbon. Fazia tempo que eu queria dizer isso, e hoje ficou fácil."]], e: [{ t: "Aceitar o ponche e o elogio", ir: "obrig", v: 1 }, { t: "Devolver: ele também se arrumou", ir: "elogio", v: 2 }, { t: "Perguntar o que ele aprontou", ir: "aprontou" }] },
            terninho: { l: "festa", f: [["Narrador", "O salão do quarto andar virou festa: luzinha no teto, ponche cor de xarope e Rigsby na terceira fatia de torta."], ["Van Pelt", "Chefe, você veio! Eu apostei com o Rigsby que você não vinha."], ["Lisbon", "Dez minutos. Depois eu vou embora."], ["Narrador", "Jane chega com dois copos de ponche, olha o terninho de cima a baixo e sorri como quem ganhou uma aposta."], ["Jane", "Preto, de novo. Você é a única pessoa que eu conheço que vem fantasiada de si mesma numa festa de Natal. E fica linda assim mesmo."]], e: [{ t: "Aceitar o ponche e o elogio", ir: "obrig", v: 1 }, { t: "Devolver: ele também se arrumou", ir: "elogio", v: 2 }, { t: "Perguntar o que ele aprontou", ir: "aprontou" }] },
            obrig: { l: "festa", f: [["Lisbon", "Obrigada. Eu acho."], ["Jane", "Viu? Não doeu nada."], ["Lisbon", "Doeu um pouco."]], ir: "presente" },
            elogio: { l: "festa", f: [["Lisbon", "Você também caprichou, Jane. Gravata nova. Combina com os seus olhos."], ["Narrador", "Ele abre a boca e fecha de novo. Patrick Jane, sem resposta, no meio da festa do CBI. As orelhas dele ficam cor-de-rosa."], ["Lisbon (pensando)", "Eu vou lembrar disso pelo resto da vida."]], ir: "presente" },
            aprontou: { l: "festa", f: [["Lisbon", "O que você aprontou?"], ["Jane", "Troquei o ponche do diretor por suco de uva. Ele está ficando bêbado de placebo há meia hora. É a coisa mais linda que eu já vi."]], ir: "presente" },
            presente: { l: "festa", f: [["Narrador", "Na sua bolsa tem um pacote pequeno, embrulhado em papel vermelho. Você passou três sábados procurando aquilo nos sebos de Sacramento."], ["Jane", "Isso aí na sua bolsa tem o meu nome. Dá para ver o laço."]], e: [{ t: "Entregar agora", ir: "entrega", v: 2 }, { t: "Dizer que não é pra ele", ir: "esconde" }] },
            entrega: { l: "festa", f: [["Narrador", "Ele desfaz o laço com cuidado, como quem desarma uma bomba. Dentro tem um baralho de 1931, com o desenho de um circo nas costas das cartas."], ["Jane", "Onde você achou isso?"], ["Lisbon", "Num sebo em Folsom. O dono disse que era de um parque de diversões que passava pelo vale."], ["Narrador", "Ele embaralha uma vez, devagar. Os dedos tremem um pouco. Depois tira do bolso uma caixinha e coloca na sua mão."], ["Narrador", "É um globo de neve. Lá dentro tem um pônei branco, igual ao do seu aniversário."], ["Jane", "Esse não come e não faz sujeira no estacionamento."], ["Lisbon (pensando)", "Eu vou deixar isso na minha mesa. Todo mundo vai perguntar, e eu não vou responder."]], ir: "fotografo" },
            esconde: { l: "festa", f: [["Lisbon", "Não é pra você. É pro Cho."], ["Jane", "O Cho odeia presente. E o papel está com cheiro do seu perfume."], ["Narrador", "Você fecha a bolsa. Ele ri e deixa do lado do seu copo um bombom embrulhado em papel dourado, sem dizer nada."], ["Lisbon (pensando)", "Mais tarde. Eu entrego quando ninguém estiver olhando."]], ir: "fotografo" },
            fotografo: { l: "festa", f: [["Narrador", "Um flash estoura na sua cara. O fotógrafo contratado para a festa abaixa a câmera, pede desculpas e some no meio do pessoal do RH."], ["Jane (baixinho)", "A lente dele está sem tampa. E ele tem cheiro de cigarro de menta."], ["Lisbon (pensando)", "Tampa de lente no lugar do tiro. Bituca de menta no estacionamento. Eu preciso ficar calma, eu sou a chefe da unidade."]], e: [{ t: "Ir atrás dele agora", ir: "corre" }, { t: "Pedir pro Cho vigiar, sem alarde", ir: "discreto", v: 1 }] },
            corre: { l: "festa", f: [["Narrador", "Você atravessa o salão abrindo caminho com o cotovelo. Jane vem logo atrás pedindo desculpas por você."], ["Narrador", "No corredor, a porta da escada de incêndio ainda está balançando. Lá embaixo, passos descendo depressa, e depois mais nada."], ["Lisbon", "Droga."], ["Jane", "Ele fugiu porque não esperava ser reconhecido. Ele erra quando fica com pressa. Isso é bom pra gente."]], ir: "cho" },
            discreto: { l: "festa", f: [["Narrador", "Você encontra o olhar do Cho do outro lado do salão e aponta o fotógrafo com o queixo. Ele larga o prato de torta e começa a andar sem pressa, rente à parede."], ["Jane", "Você confia nele de olhos fechados."], ["Lisbon", "Desde o primeiro dia."], ["Jane", "Que bom. Eu confio em você desse jeito também."]], ir: "cho" },
            cho: { l: "festa", f: [["Narrador", "Dez minutos depois, Cho volta com a cara fechada e uma câmera na mão."], ["Cho", "Ele saiu pela escada de incêndio e largou isto na chapelaria. E tem mais. Pedi pra TI olhar de novo o acesso com a senha do Minelli."], ["Cho", "Às duas da manhã de sábado, a porta do arquivo foi aberta com o crachá de um funcionário temporário do bufê."], ["Lisbon", "O bufê desta festa?"], ["Cho", "O mesmo. Eles trabalham no prédio desde novembro."], ["Lisbon (pensando)", "Faz um mês que ele está aqui dentro. Ele serviu café no nosso andar."]], e: [{ t: "Olhar as fotos da câmera agora, com Jane", ir: "fotos", v: 1 }, { t: "Mandar a câmera direto pra perícia", ir: "pericia" }] },
            pericia: { l: "festa", f: [["Lisbon", "Ninguém mexe nisso. Vai direto pra perícia."], ["Cho", "Chefe, a perícia só volta dia 26."], ["Narrador", "Você fica olhando a câmera na mão dele. Jane não diz nada e espera."], ["Lisbon", "Me dá aqui."]], ir: "fotos" },
            fotos: { l: "escritorio", f: [["Narrador", "Sua sala, porta fechada. O barulho da festa chega abafado. Jane senta no braço da sua cadeira, e você passa as fotos uma por uma."], ["Narrador", "Vocês dois no estacionamento do motel, com neve. Vocês dois na lanchonete com Tommy e Annie. Você sozinha na janela do seu apartamento, de pijama, com uma caneca na mão."], ["Narrador", "A última foi tirada hoje, meia hora atrás: a porta do salão vazia, antes da festa começar. Em cima do batente, um ramo de visco que ninguém tinha visto ainda."], ["Lisbon (pensando)", "Ele pendurou o visco. Ele quer ver a gente embaixo dele."], ["Narrador", "Sua mão treme em cima do botão da câmera. Jane percebe."]], e: [{ t: "Deixar Jane segurar a sua mão", ir: "mao", v: 2 }, { t: "Largar a câmera e dar ordens", ir: "chefe" }] },
            mao: { l: "escritorio", f: [["Narrador", "Ele cobre a sua mão com a dele e deixa ficar. A mão dele está quente, e a sua para de tremer aos poucos."], ["Jane", "Ele quer que você tenha medo. Cada foto é um recado pra você."], ["Lisbon", "Está funcionando."], ["Jane", "Eu sei. Eu estou aqui."]], ir: "visco" },
            chefe: { l: "escritorio", f: [["Narrador", "Você levanta e começa a dar ordens com a voz de sempre: Cho no bufê, Rigsby no estacionamento, Van Pelt nas câmeras do prédio."], ["Jane", "Você fica brava quando está com medo."], ["Lisbon", "Eu fico brava quando alguém fotografa a minha janela."], ["Narrador", "Ele não discute. Abre a porta e espera você passar."]], ir: "visco" },
            visco: { l: "festa", f: [["Narrador", "Quando vocês voltam, Van Pelt aponta pro batente da porta, rindo. Vocês dois pararam bem embaixo do visco."], ["Rigsby", "Regra é regra, chefe!"], ["Jane (baixinho)", "A gente pode sair daqui agora. Ou pode não deixar ele estragar o seu Natal."]], e: [{ t: "Dar um beijo no rosto dele", ir: "rosto", v: 2 }, { t: "Sair de baixo do visco", ir: "sair" }, { t: "Deixar que ele decida", ir: "decide", v: 1 }] },
            rosto: { l: "festa", f: [["Narrador", "Você fica na ponta dos pés e beija o rosto dele, perto da boca. Dura meio segundo. A sala aplaude, e Rigsby assobia."], ["Narrador", "Jane leva a mão até o lugar do beijo e deixa ela lá."], ["Jane", "Isso foi pra ele ver?"], ["Lisbon", "Foi pra você."]], ir: "noite" },
            sair: { l: "festa", f: [["Lisbon", "Ninguém vai beijar ninguém. Rigsby, mais uma palavra e você faz plantão no dia 25."], ["Jane (baixinho)", "Covarde."], ["Lisbon (baixinho)", "Cala a boca, Jane."], ["Narrador", "No corredor escuro, na saída, a sua mão procura a dele e aperta uma vez. Ele aperta de volta."]], ir: "noite" },
            decide: { l: "festa", f: [["Narrador", "Jane olha pro visco e depois pra você. Pega a sua mão devagar, como quem pede licença, e beija os seus dedos, como num filme antigo."], ["Jane", "Feliz Natal, Teresa."], ["Lisbon (pensando)", "Ele segurou a minha mão até o fim da música. Ninguém da equipe teve coragem de fazer piada."]], ir: "noite" },
            noite: { l: "estacionamento", f: [["Narrador", "Onze e meia. O estacionamento do CBI está coberto de gelo. Rigsby e Van Pelt revistaram o prédio inteiro e não acharam ninguém."], ["Jane", "Você não vai dormir sozinha naquele apartamento hoje. Não depois daquela foto da janela."]], e: [{ t: "Aceitar Jane no seu sofá", ir: "sofa", v: 2 }, { t: "Dormir na casa da Van Pelt", ir: "vanpelt" }, { t: "Passar a noite trabalhando no CBI", ir: "trabalho", v: 1 }] },
            sofa: { l: "casa", f: [["Lisbon", "O sofá é curto. Você vai reclamar."], ["Jane", "Eu trago o meu travesseiro."], ["Lisbon", "Você tem travesseiro?"], ["Jane", "A partir de hoje, tenho."], ["Narrador", "No seu apartamento, ele confere as janelas uma por uma, fecha as cortinas que dão pra rua e só depois tira o paletó."], ["Narrador", "Meia-noite. O relógio da cozinha marca o Natal. Você está de pijama na outra ponta do sofá, com os pés quase encostando no joelho dele."], ["Jane", "Feliz Natal, Lisbon."], ["Lisbon", "Feliz Natal, Patrick."], ["Narrador", "Ele vira o rosto pra você bem devagar. Você quase nunca usa esse nome."]], ir: "fim" },
            vanpelt: { l: "estacionamento", f: [["Lisbon", "Eu vou pra casa da Grace. Ela já ofereceu duas vezes."], ["Jane", "Boa ideia. Ela anda armada e o namorado dela tem o tamanho de uma geladeira."], ["Narrador", "Ele abre a porta do carro pra você e fica parado no gelo até as suas lanternas sumirem na esquina."], ["Narrador", "Meia-noite. No sofá da Van Pelt, o celular vibra. Uma mensagem dele: \"Feliz Natal. Passei na sua rua agora. Está tudo calmo.\""]], ir: "fim" },
            trabalho: { l: "escritorio", f: [["Lisbon", "Eu não vou dormir. Eu vou achar esse homem."], ["Jane", "Então eu faço o chá."], ["Narrador", "Vocês passam a noite na sua sala, com as fotos impressas espalhadas na mesa e o aquecedor estalando. Ele olha cada foto como quem lê a mão de alguém."], ["Jane", "Ele fotografa sempre do lado esquerdo e nunca antes das nove da noite. Ele tem outro emprego de dia."], ["Narrador", "Meia-noite. Lá fora, alguém solta um rojão atrasado. Jane coloca uma xícara de chá quente do lado do seu teclado."], ["Jane", "Feliz Natal, Lisbon."]], ir: "fim" },
            fim: { l: "casa", se: { vinc: 15, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "SOB O VISCO", t: "Onze corações", x: "O Natal amanheceu com neve fina. O fotógrafo continua solto, e a câmera dele está trancada na sua gaveta, com a foto do visco lá dentro. Antes de levantar, você escreveu pra Annie: \"Ele ficou bobo.\" Ela respondeu com onze corações e um \"EU SABIA\"." } },
            fimLeve: { l: "casa", fim: { tipo: "medio", selo: "PONCHE RUIM", t: "Uma foto a mais", x: "Você quase não dormiu. Às seis da manhã, apagou do celular a foto que tinha tirado escondida da equipe na festa, com Jane no canto, rindo. Dez minutos depois, foi na lixeira e restaurou." } },
        },
    },
    {
        id: "jlxicara", n: 8, arco: true, libera: "2026-12-27", titulo: "Cacos", ponto: "Lisbon",
        resumo: "Jane usou Lisbon como isca sem contar pra ela. O caso foi resolvido. Ela não perdoou.", teaser: "Ele resolveu o caso. Ela não perdoou. E uma coisa se quebra no escritório.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "O falsificador de quadros está preso. Graças a uma informação falsa que saiu do seu celular. Que você não mandou."], ["Cho", "Chefe. Foi Jane. Ele pegou o seu celular ontem à noite."], ["Lisbon (pensando)", "Ele me usou de isca. De novo. E de novo funcionou. É isso que me deixa louca: ele sempre tem razão quando faz a coisa errada."]], e: [{ t: "Confrontar Jane na frente de todo mundo", ir: "publico", v: -1 }, { t: "Chamar ele na sua sala", ir: "sala" }] },
            publico: { l: "escritorio", f: [["Lisbon", "JANE! Você mexeu no meu celular?"], ["Narrador", "O andar inteiro congela. Rigsby descobre um interesse súbito num grampeador. Van Pelt olha pro chão."], ["Jane", "Lisbon, a gente pode conversar sobre isso..."], ["Lisbon", "Aqui. Agora."]], ir: "cacos" },
            sala: { l: "escritorio", f: [["Lisbon", "Na minha sala. Agora."], ["Narrador", "Ele entra segurando a xícara azul com as duas mãos, como um escudo. Você bate a porta. As persianas tremem."]], ir: "cacos" },
            cacos: { l: "escritorio", f: [["Jane", "Se eu tivesse te contado, você não ia deixar."], ["Lisbon", "É CLARO que eu não ia deixar! É pra isso que serve me contar! É pra isso que serve confiar em alguém, Jane!"], ["Narrador", "Você bate a mão na mesa. A xícara azul dele, que estava na beirada, voa. O barulho é pequeno. O silêncio depois é enorme."]], e: [{ t: "Pedir desculpa pela xícara", ir: "desculpa", v: 1 }, { t: "Sair sem dizer nada", ir: "sai", v: -1 }] },
            desculpa: { l: "escritorio", f: [["Lisbon", "Jane, eu... desculpa. A xícara."], ["Jane", "Era só uma xícara."], ["Lisbon (pensando)", "Não era. Ele toma chá nela há anos. Eu sei disso. Ele sabe que eu sei. E mesmo assim ele mentiu pra me poupar."]], ir: "noite" },
            sai: { l: "escritorio", f: [["Narrador", "Você sai da sala e deixa Jane ajoelhado no chão, recolhendo os pedaços com cuidado, um por um. Ele não levanta a cabeça."]], ir: "noite" },
            noite: { l: "escritorio", f: [["Narrador", "Dez da noite. O andar vazio. Na lixeira do lado do sofá dele, embrulhados num guardanapo, os cacos azuis. Ele embrulhou com cuidado. Como quem enterra alguma coisa."]], e: [{ t: "Guardar os cacos na sua gaveta", ir: "guarda", v: 2 }, { t: "Deixar onde estão", ir: "lixo" }] },
            guarda: { l: "escritorio", f: [["Narrador", "Você leva o guardanapo pra sua sala e guarda na gaveta de baixo, a que tem chave. Não sabe o que vai fazer com aquilo. Ainda."]], se: { vinc: 16, sim: "fimBom", nao: "fimLeve" } },
            lixo: { l: "escritorio", f: [["Narrador", "Você vai embora. De manhã a lixeira está vazia. Não foi a faxina. A faxina só vem às quintas."]], se: { vinc: 16, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "COLA", t: "Sem truque", x: "Na manhã seguinte ele pede desculpa sem truque nenhum. Pela primeira vez. \"Você é a única pessoa de quem eu não quero esconder nada. E é de quem eu mais escondo.\" \"Por quê?\" \"Porque você é a única que, se descobrir, me destrói.\"" } },
            fimLeve: { l: "chuva", fim: { tipo: "ruim", selo: "TRINCADO", t: "Profissionais", x: "Vocês trabalham o caso seguinte em silêncio. Educados. Profissionais. Dói mais do que se tivessem gritado. Ele passa a tomar chá em copo de papel. E você passa a odiar copo de papel." } },
        },
    },
    {
        id: "jldanca", n: 9, arco: true, libera: "2026-12-29", titulo: "Dois pra lá, dois pra cá", ponto: "Jane",
        resumo: "Um baile beneficente, um suspeito na pista e uma agente que jura que não dança.", teaser: "Um baile de gala. Ela jura que não dança. Ele jura que ensina.", pistas: {},
        nos: {
            inicio: { l: "baile", f: [["Narrador", "Baile beneficente num hotel de Sacramento. Lustre, orquestra, champanhe. Em algum lugar do salão, um homem que talvez tenha matado o sócio."], ["Narrador", "A Lisbon desce a escada de vestido verde-escuro e salto alto, com cara de quem vai prender o salto por desacato."], ["Jane (pensando)", "Eu esqueço o suspeito. Eu esqueço o meu nome. Por uns três segundos, eu esqueço que eu sou Patrick Jane."], ["Lisbon", "Nem uma palavra."]], e: [{ t: "Elogiar o vestido", ir: "elogio", v: 1 }, { t: "Elogiar a arma escondida na bolsa", ir: "arma" }] },
            elogio: { l: "baile", f: [["Jane", "Você está deslumbrante. Não é leitura fria. É constatação. É fato científico."], ["Lisbon", "Eu disse nem uma palavra."], ["Jane", "Foram doze. Desculpa. Não deu pra segurar."], ["Jane (pensando)", "Ela ficou vermelha. Ela vai negar até a morte que ficou vermelha. Eu vou lembrar disso até a minha."]], ir: "pista" },
            arma: { l: "baile", f: [["Jane", "Bolsa bonita. Pesa uns oitocentos gramas a mais do que devia. Glock?"], ["Lisbon", "Sig. E está carregada, se você continuar."]], ir: "pista" },
            pista: { l: "baile", f: [["Narrador", "O suspeito, Gordon Ash, está na pista dançando com a viúva do sócio. Pra chegar perto sem chamar atenção, só dançando também."], ["Lisbon", "Eu não danço."], ["Jane", "Todo mundo dança. Alguns só ainda não descobriram com quem."]], e: [{ t: "Ensinar devagar, contando os passos", ir: "ensina", v: 2 }, { t: "\"É só me seguir.\"", ir: "segue" }] },
            ensina: { l: "baile", f: [["Jane", "Um, dois, três. Um, dois, três. Olha pra mim, não pros pés. Os pés vão sozinhos."], ["Narrador", "Ela pisa no seu pé três vezes. Na quarta música, para de contar. Na quinta, para de olhar pros pés. Na sexta, encosta a cabeça no seu ombro por meio compasso."], ["Jane (pensando)", "Eu devia estar lendo o suspeito. Eu estou lendo ela. E o que eu leio me assusta mais do que qualquer assassino."]], ir: "suspeito" },
            segue: { l: "baile", f: [["Lisbon", "Eu não sigo ninguém."], ["Narrador", "Ela conduz. Mal, com força, do jeito dela. E funciona. Você ri tanto que quase esquece o suspeito."]], ir: "suspeito" },
            suspeito: { l: "baile", f: [["Narrador", "Por cima do ombro dela, você vê: o Ash segura a viúva pelo lado errado da cintura, o lado da cicatriz que ela esconde. Eles se conhecem há muito mais tempo do que dizem."], ["Jane (baixinho)", "Eles estavam juntos antes do sócio morrer. O motivo é ela."], ["Narrador", "A música termina. Vocês não se soltam na hora."]], e: [{ t: "Soltar e voltar pro caso", ir: "caso" }, { t: "\"Mais uma?\"", ir: "outra", v: 1 }] },
            caso: { l: "baile", f: [["Lisbon", "Cho, pode vir. Os dois."], ["Narrador", "O Ash e a viúva saem algemados pela porta lateral. Ela tira o sapato na escada e desce descalça, segurando o salto na mão. Você fica olhando até ela sumir."]], se: { vinc: 19, sim: "fimBom", nao: "fimLeve" } },
            outra: { l: "baile", f: [["Jane", "Mais uma?"], ["Narrador", "Ela não responde. Só não solta. A testa dela encosta no seu queixo. No rádio, a voz de Cho."], ["Cho", "Chefe, o suspeito está indo pra saída."], ["Lisbon (baixinho)", "Deixa ele ir."], ["Lisbon", "Quer dizer, PEGA ELE! Pega! Estou indo!"]], se: { vinc: 19, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "baile", fim: { tipo: "bom", selo: "MAIS UMA MÚSICA", t: "Contando passos", x: "Na segunda-feira você passa pela sala dela e ouve ela cantarolando baixinho, batendo a caneta na mesa: um, dois, três. Ela para quando te vê. Você finge que não ouviu. Os dois sabem." } },
            fimLeve: { l: "baile", fim: { tipo: "medio", selo: "PÉS DOLORIDOS", t: "Bolhas", x: "O caso fecha antes da meia-noite. Ela reclama das bolhas a semana inteira. Você manda entregar na mesa dela um par de chinelos de hotel. Ela usa, escondido, embaixo da mesa. Você sabe porque olha." } },
        },
    },
    {
        id: "jl5", n: 10, arco: true, libera: "2026-12-31", titulo: "O que não foi dito", ponto: "Lisbon",
        resumo: "Véspera de Ano Novo. O CBI vazio, um telhado e uma frase que Jane ensaia faz anos.", teaser: "Especial de Ano Novo. Meia-noite no telhado do CBI. Um telefone vai tocar.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "31 de dezembro, 23h40. O CBI vazio. Quase vazio. Tem uma luz acesa perto do sofá."], ["Lisbon", "Achei que eu era a única sem lugar nenhum pra ir."], ["Jane", "Você tem lugar pra ir. Você só escolheu vir pra cá. Eu também."], ["Jane", "Lá em cima a vista é melhor. Confia em mim?"]], e: [{ t: "Subir pro telhado", ir: "telhado" }, { t: "\"Vou pra casa, Jane.\"", ir: "casa", v: -1 }] },
            casa: { l: "escritorio", f: [["Lisbon", "Vou pra casa, Jane. Feliz Ano Novo."], ["Narrador", "Você chega até o elevador. As portas abrem. Você fica olhando pra dentro. Não entra."], ["Lisbon (pensando)", "Quem eu estou enganando."]], ir: "telhado" },
            telhado: { l: "telhado", f: [["Narrador", "No telhado, a cidade inteira espera a meia-noite. Jane trouxe um bule e duas xícaras em vez de champanhe. Uma delas tem uma rachadura colada com cuidado."], ["Jane", "Eu preciso te dizer uma coisa, Lisbon. Faz tempo que eu ensaio. Toda vez eu perco a coragem."]], e: [{ t: "Deixar ele falar", ir: "fala", v: 2 }, { t: "\"Eu sei.\"", ir: "sabe", v: 1 }, { t: "Fazer uma piada pra fugir", ir: "piada" }] },
            fala: { l: "telhado", f: [["Jane", "Durante muito tempo eu achei que o que me mantinha de pé era a vingança. Não era. Era você. Me puxando de volta. Todo santo dia. Sem nem perceber."], ["Lisbon (pensando)", "Eu percebia, Jane. Eu sempre percebi."]], ir: "fogos" },
            sabe: { l: "telhado", f: [["Lisbon", "Eu sei, Jane."], ["Jane", "Sabe o quê?"], ["Lisbon", "O que você vai dizer. Não precisa dizer ainda. Eu espero. Eu sou boa nisso."]], ir: "fogos" },
            piada: { l: "telhado", f: [["Lisbon", "Se for outra confissão sobre o ponche, eu já sei."], ["Jane", "Não era isso."], ["Narrador", "Ele ri. Os olhos não riem. Você percebe que acabou de fugir de alguma coisa importante. E se arrepende antes de terminar de respirar."]], ir: "fogos" },
            fogos: { l: "telhado", f: [["Narrador", "Dez, nove, oito... A cidade conta junto. Ele chega mais perto. Você sente o cheiro do chá e do frio no casaco dele."]], e: [{ t: "Fechar os olhos", ir: "olhos", v: 2 }, { t: "Segurar a mão dele", ir: "mao", v: 1 }] },
            olhos: { l: "telhado", f: [["Narrador", "Você fecha os olhos. Sente a respiração dele a centímetros. Três, dois... O celular de Jane toca. Número desconhecido."]], ir: "telefone" },
            mao: { l: "telhado", f: [["Narrador", "Os dedos de vocês se encontram e se entrelaçam, como se já soubessem o caminho. Três, dois... O celular de Jane toca. Número desconhecido."]], ir: "telefone" },
            telefone: { l: "telhado", f: [["Narrador", "Ele atende. Escuta por cinco segundos. O sorriso some do rosto dele inteiro de uma vez. Os fogos explodem sobre Sacramento e ele nem olha pra cima."], ["Jane", "Era ele. Ele sabe onde a gente está, Lisbon."]], se: { vinc: 21, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "telhado", fim: { tipo: "bom", selo: "CONTINUA", t: "Ele não soltou a sua mão", x: "Vocês não chegaram a dizer. Mas enquanto desciam as escadas correndo, ele não soltou a sua mão. Nem uma vez. O próximo capítulo chega em janeiro." } },
            fimLeve: { l: "telhado", fim: { tipo: "medio", selo: "CONTINUA", t: "Ficou no telhado", x: "Vocês desceram correndo, cada um com o celular na mão. O que ia ser dito ficou lá em cima, no frio, esperando. O próximo capítulo chega em janeiro." } },
        },
    },
    {
        id: "jl6", n: 11, arco: true, libera: "2027-01-10", titulo: "Tyger, tyger", ponto: "Jane",
        resumo: "Quem ligou à meia-noite conhece o passado de Jane. E sabe onde Lisbon mora.", teaser: "Quem ligou à meia-noite? E o que Jane ia dizer no telhado?", pistas: {},
        nos: {
            inicio: { l: "noite", f: [["Narrador", "Primeiro de janeiro, três da manhã. Você está no sofá do CBI repetindo a ligação na cabeça, palavra por palavra."], ["Narrador", "A voz recitou um verso de William Blake: \"Tyger Tyger, burning bright, in the forests of the night.\" E depois disse uma coisa só: \"Ela fica bonita quando ri.\""], ["Jane (pensando)", "Ela. Lisbon. Ele quer que eu faça o que eu sempre faço: afastar, mentir, proteger sozinho. É o meu pior hábito. E ele conhece o meu pior hábito."]], e: [{ t: "Contar tudo pra Lisbon", ir: "conta", v: 2 }, { t: "Esconder e proteger ela sozinho", ir: "esconde", v: -2 }] },
            conta: { l: "escritorio", f: [["Narrador", "Você liga às três e dez. Ela atende no primeiro toque, como se também estivesse acordada. Como se estivesse esperando."], ["Lisbon", "Conta tudo. Devagar."], ["Narrador", "Você conta. Ela ouve sem interromper. No fim, só uma frase."], ["Lisbon", "A gente pega ele junto. Junto, Jane. Ouviu?"]], ir: "pista" },
            esconde: { l: "escritorio", f: [["Narrador", "Você pede pra Cho vigiar a casa dela escondido. Às oito da manhã, ela entra no CBI com o celular na mão e fogo nos olhos."], ["Lisbon", "Por que o carro de Cho passou a noite na minha rua?"], ["Lisbon", "De novo, Jane? Depois de tudo? DE NOVO?"]], ir: "pista" },
            pista: { l: "escritorio", f: [["Narrador", "A ligação saiu de um orelhão na Biblioteca Lowell, no centro. Fechada pra reforma faz seis meses."], ["Jane", "Blake. Tinha um livro de Blake no trailer do meu pai, no circo. E tinha um homem que lia esse livro pra mim. Anos depois, ele foi contrarregra do meu programa: Martin Greer. Eu demiti ele na frente de todo mundo. Rindo."], ["Lisbon", "Então isso é sobre você."], ["Jane", "Tudo que é perigoso pra você é sobre mim. É isso que eu nunca consegui consertar."]], e: [{ t: "Ir à biblioteca com Lisbon", ir: "juntos", v: 1 }, { t: "Ir sozinho na frente", ir: "sozinho" }] },
            juntos: { l: "madrugada", f: [["Narrador", "No carro, ela dirige. Você olha pras mãos dela no volante. Firmes. Elas sempre são firmes quando as suas não são."], ["Lisbon", "Se você fizer alguma loucura lá dentro, eu mesma te prendo."], ["Jane", "Isso é o mais perto de um \"eu me importo\" que você já disse."], ["Lisbon", "Não abusa."]], ir: "biblioteca" },
            sozinho: { l: "madrugada", f: [["Narrador", "Você pega um táxi antes dela perceber. Na porta da biblioteca, um carro freia atrás de você. Forte."], ["Lisbon", "Você não aprende. Você NUNCA aprende."], ["Jane", "Como você..."], ["Lisbon", "Eu te conheço, Jane. Essa é a parte que você sempre esquece."]], ir: "biblioteca" },
            biblioteca: { l: "velas", f: [["Narrador", "Lá dentro, velas acesas entre as estantes cobertas de plástico. No meio do salão, Martin Greer, mais velho, magro, com uma arma apontada pra você."], ["Greer", "Você me fez de palhaço na frente de mil pessoas. Eu perdi tudo. Agora você vai saber o que é perder."], ["Narrador", "Atrás dele, nas sombras, a Lisbon se move sem fazer barulho. Ele ainda não viu. Você viu."]], e: [{ t: "Ler o homem e desarmar ele com palavras", ir: "ler" }, { t: "Olhar pra Lisbon e confiar", ir: "confia", v: 1 }] },
            ler: { l: "velas", f: [["Jane", "Martin, a sua mão está tremendo faz dez minutos. Você não quer atirar. Você quer que alguém finalmente peça desculpa."], ["Jane", "Desculpa. Eu fui cruel. Eu era cruel com todo mundo naquela época. Eu era um homem pior."], ["Narrador", "Ele hesita. É o segundo que Lisbon precisava. Ela tira a arma da mão dele com um golpe seco."]], ir: "escada" },
            confia: { l: "velas", f: [["Narrador", "Você não diz nada. Só olha pra Lisbon por cima do ombro dele. Um olhar. Ela entende tudo. Ela sempre entende."], ["Narrador", "Você dá um passo pra esquerda. O Greer acompanha. Lisbon sai das sombras pelo lado cego e derruba ele antes que ele termine de virar."], ["Lisbon", "Martin Greer, você está preso."]], ir: "escada" },
            escada: { l: "amanhecer", f: [["Narrador", "Amanhecer. Os dois sentados na escadaria da biblioteca, esperando a viatura. Ela tira um fiapo de plástico do seu cabelo. A mão dela fica ali um segundo a mais."], ["Lisbon", "No telhado, você ia dizer uma coisa. Antes do telefone."]], e: [{ t: "Terminar a frase", ir: "frase" }, { t: "\"Ainda não.\"", ir: "ainda" }] },
            frase: { l: "amanhecer", f: [["Jane", "Eu passei dez anos achando que a única coisa que me restava era a vingança."]], se: { vinc: 24, sim: "fimBom", nao: "fimMeio" } },
            ainda: { l: "amanhecer", fim: { tipo: "medio", selo: "AINDA NÃO", t: "Inteiro", x: "\"Ainda não\", ele diz. \"Quando eu disser, quero estar inteiro. Você merece alguém inteiro.\" Ela olha pro sol nascendo atrás dos prédios. \"Então anda logo, Jane. Eu não sou uma pessoa paciente.\" Os dois sabem que é mentira. Ela é a pessoa mais paciente do mundo. Com ele." } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "INEVITÁVEL", t: "Restava você", x: "\"Eu estava errado. Restava você.\" Ela não responde. Pega a mão dele em cima do degrau gelado e não solta. Nem quando a viatura chega. Nem quando Cho desce do carro e finge, com muito esforço, que não está vendo nada." } },
            fimMeio: { l: "amanhecer", fim: { tipo: "medio", selo: "DEPOIS", t: "Interrompido de novo", x: "Ele abre a boca pra continuar e o rádio dela chia: a viatura chegou, a imprensa também. \"Depois\", ela diz, levantando. \"Você me deve o resto dessa frase, Jane.\" Ele começa a achar que vai dever pra sempre. E que talvez não se importe." } },
        },
    },
    {
        id: "jl7", n: 12, arco: true, libera: "2027-01-24", titulo: "Meias de lã", ponto: "?",
        resumo: "Ele não usa meias. Ela decidiu resolver isso.", teaser: "Ele não usa meias. Ela decidiu resolver isso. E Cho decidiu não ver nada.", pistas: {}, nos: {},
    },
];
/* ----- vínculo ----- */
function vinculoTotal() { const a = P.arco || {}; return Object.values(a).reduce((s, v) => s + (Number(v) || 0), 0); }
function nivelVinculo(v) { return v >= VINC_INEVITAVEL ? "Inevitável" : v >= 15 ? "Quase" : v >= 6 ? "Parceiros" : "Colegas"; }
function dataLibera(d) { const [dt, hr] = d.split("T"), [a, m, dia] = dt.split("-").map(Number), [h, mi] = (hr || "0:0").split(":").map(Number); return new Date(a, m - 1, dia, h, mi); }
function dataBonita(d) {
    const x = dataLibera(d), local = { en: "en-US", es: "es-ES" }[IDIOMA] || "pt-BR";
    const dia = x.toLocaleDateString(local, x.getFullYear() !== new Date().getFullYear() ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "long" });
    return d.includes("T") ? `${dia}, ${x.toLocaleTimeString(local, { hour: "2-digit", minute: "2-digit" })}` : dia;
}
function faltaPara(d) {
    const alvo = dataLibera(d).getTime(), ms = alvo - Date.now();
    if (ms <= 0)
        return "disponível";
    const dd = Math.floor(ms / 864e5), hh = Math.floor(ms % 864e5 / 36e5), mm = Math.floor(ms % 36e5 / 6e4);
    return dd ? `em ${dd}d ${hh}h` : hh ? `em ${hh}h ${mm}min` : `em ${mm}min`;
}
const feitoArco = (id) => (P.arco || {})[id] !== undefined;
/* ----- momentos: cenas curtas desbloqueadas jogando os outros modos ----- */
const MOMENTOS = [
    { id: "sofa", t: "O sofá", cond: "Jogue qualquer partida", ok: () => P.stats.games >= 1, f: [["Narrador", "Duas da manhã. Jane dorme no sofá de couro do CBI, de sapato e tudo."], ["Lisbon (pensando)", "Ele vai pegar um resfriado."], ["Narrador", "Você joga o seu casaco por cima dele e apaga a luz. De manhã, o casaco está dobrado na sua cadeira, com um chá ao lado."]] },
    { id: "casos", t: "Ele resolve casos", cond: "Resolva um caso na sala de interrogatório", ok: () => Object.keys(P.inv || {}).length > 0 || P.rand > 0, f: [["Minelli", "Teresa, por que esse homem ainda trabalha aqui?"], ["Lisbon", "Ele resolve casos, senhor."], ["Narrador", "Do outro lado do vidro, Jane faz um joinha. Você finge que não viu."]] },
    { id: "cafe", t: "Café ou chá", cond: "Receba a recompensa de uma missão do dia", ok: () => (P.stats.missions || 0) >= 1, f: [["Jane", "Você toma o café sem açúcar porque acha que açúcar é fraqueza."], ["Lisbon", "Eu tomo sem açúcar porque gosto."], ["Narrador", "No dia seguinte, tem um sachê de açúcar ao lado da sua xícara. Você usa. Não conta para ninguém."]] },
    { id: "trinta", t: "Trinta dias no comando", cond: "Fique 30 dias como Lisbon no comando", ok: () => !!P.ach.lis30, f: [["Jane", "Trinta dias sem eu ser suspenso. Isso é um recorde, não é?"], ["Lisbon", "É. E a culpa é minha."], ["Jane", "Eu sei. Obrigado."]] },
    { id: "pistas", t: "Caderno de pistas", cond: "Resolva uma cena do crime", ok: () => Object.keys(P.cenas || {}).length > 0, f: [["Narrador", "No caderno de Jane, entre anotações sobre o caso, tem uma linha fora de lugar."], ["Lisbon", "\"L. odeia quando eu toco nas provas. Tocar menos.\" Jane, o que é isso?"], ["Jane", "Uma lista de melhorias pessoais. Está indo bem, não acha?"]] },
    { id: "moeda", t: "A moeda", cond: "Vença 5 rodadas da Mão rápida", ok: () => (P.best.shell || 0) >= 5, f: [["Jane", "Escolha uma xícara."], ["Narrador", "Você escolhe. A moeda está lá. Ele não estava esperando que você acertasse."], ["Jane", "Ninguém nunca acerta."], ["Lisbon", "Eu presto atenção, Jane. Principalmente em você."]] },
    { id: "alianca", t: "A aliança", cond: "Chegue a 8 de vínculo no arco", ok: () => vinculoTotal() >= 8, f: [["Narrador", "Numa manhã qualquer, Jane gira a aliança no dedo enquanto lê o jornal. Ele percebe que você está olhando."], ["Jane", "Ainda não, Lisbon."], ["Lisbon", "Eu não disse nada."], ["Jane", "Eu sei. Obrigado por isso também."]] },
    { id: "fogos", t: "Meia-noite", cond: "Termine o capítulo 10 do arco", ok: () => (P.arco || {}).jl5 !== undefined, f: [["Lisbon (pensando)", "Eu queria ter ouvido o resto da frase."], ["Narrador", "Na sua mesa, uma xícara de chá. No pires, um papel dobrado, com a letra dele:"], ["Jane", "\"Eu termino a frase. Prometo.\""]] },
    { id: "bilhete", t: "O bilhete", cond: "Termine \"Casados por um fim de semana\"", ok: () => feitoArco("jlcasados"), f: [["Narrador", "Almoço de equipe. Lisbon abre a carteira para pagar e um papel dobrado em quatro escorrega para a mesa."], ["Jane", "Isso é o que eu acho que é?"], ["Lisbon", "É uma lista de compras."], ["Jane", "Com a minha letra."], ["Lisbon", "Come a sua salada, Jane."]] },
    { id: "muralha", t: "A muralha", cond: "Termine \"Uma cama só\"", ok: () => feitoArco("jlcama"), f: [["Narrador", "Meses depois, Lisbon acha um travesseiro de motel na gaveta do sofá do CBI. Preso nele, um bilhete."], ["Lisbon (lendo)", "\"Para emergências de fronteira.\""], ["Narrador", "Ela devia jogar fora. Ela não joga."]] },
    { id: "domingo", t: "Ligação de domingo", cond: "Termine \"O irmão caçula\"", ok: () => feitoArco("jlirmaos"), f: [["Annie (ao telefone)", "Oi, tia. Patrick está aí?"], ["Lisbon", "Por que Patrick estaria aqui num domingo?"], ["Annie", "Eu só perguntei se ele está aí. Não perguntei por quê. Interessante você ter pensado no porquê."], ["Lisbon (pensando)", "Ela passou uma tarde com ele. Uma tarde. E já fala igual."]] },
    { id: "cola", t: "Cola e paciência", cond: "Termine \"Cacos\"", ok: () => feitoArco("jlxicara"), f: [["Narrador", "Onze da noite, sala dela, porta trancada. Uma lupa, um tubo de cola e trinta e um cacos azuis espalhados num pano."], ["Lisbon (pensando)", "Faltam três pedaços. Eu vou achar. Nem que eu tenha que revirar o lixo do prédio inteiro."], ["Narrador", "Do lado de fora, no escuro do corredor, alguém vê a luz acesa por baixo da porta e decide não bater."]] },
    { id: "passos", t: "Um, dois, três", cond: "Termine \"Dois pra lá, dois pra cá\"", ok: () => feitoArco("jldanca"), f: [["Narrador", "Elevador do CBI, só os dois. Toca uma música ambiente qualquer."], ["Jane", "Um, dois, três..."], ["Lisbon", "Nem pense nisso."], ["Narrador", "Ela não dança. Mas o pé dela marca o tempo até o elevador abrir."]] },
    { id: "postal", t: "O cartão-postal", cond: "Termine o arquivo \"O menino prodígio\"", ok: () => !!P.historia?.x_menino, f: [["Jane", "Quando eu tinha onze anos, li uma mulher só para dizer a ela que podia ir ver o filho. Não cobrei nada. Meu pai ficou uma semana sem falar comigo."], ["Lisbon", "Por que você está me contando isso agora?"], ["Jane", "Porque foi a última vez que eu usei isso para o bem, antes de vir trabalhar com você."], ["Lisbon", "Então você está atrasado uns trinta anos. Melhor correr."]] },
    { id: "panquecas", t: "Panquecas", cond: "Termine o arquivo \"A mais velha\"", ok: () => !!P.historia?.x_teresa, f: [["Narrador", "Copa do CBI, sete da manhã. Fumaça. Jane, de avental, segurando uma frigideira com uma coisa preta dentro."], ["Jane", "Era para ser uma panqueca. Ouvi dizer que você fazia."], ["Lisbon", "Sai daí. Fogo mais baixo. E espera as bolhas, Jane. Você nunca espera nada."], ["Jane", "Eu estou esperando, Lisbon. Você não faz ideia de quanto."]] },
    { id: "caixa", t: "A caixa de sapatos", cond: "Termine o arquivo \"Dois anos de areia\"", ok: () => !!P.historia?.x_ilha, f: [["Narrador", "Anos depois, ajudando numa mudança, Jane pega uma caixa de sapatos na prateleira de cima. Ela não fecha direito. Está cheia de envelopes sem remetente."], ["Jane", "Você guardou todas."], ["Lisbon", "Me dá isso."], ["Jane", "Todas, Lisbon."], ["Lisbon", "Eu disse me dá isso."]] },
    { id: "quinze", t: "Quinze centímetros", cond: "Termine o arquivo \"A menor da turma\"", ok: () => !!P.historia?.x_academia, f: [["Jane", "Primeira da turma na academia. Quem diria."], ["Lisbon", "Quem te contou isso?"], ["Jane", "Ninguém. Você endireita as costas toda vez que alguém mais alto entra na sala. Isso se aprende cedo e na marra."], ["Lisbon", "Vai trabalhar, Jane."]] },
    { id: "postit", t: "O post-it", cond: "Termine o arquivo \"A primeira equipe\"", ok: () => !!P.historia?.x_chefia, f: [["Narrador", "Embaixo da gaveta de Lisbon, dois post-its lado a lado. Um amarelado pelo tempo. Outro novo, com outra letra."], ["Lisbon (pensando)", "Ele mexeu na minha gaveta. De novo. Eu devia ficar brava."], ["Narrador", "Ela não tira nenhum dos dois."]] },
    { id: "investigar", t: "Investigar", cond: "Termine o arquivo \"A primeira vez que ele a viu\"", ok: () => !!P.historia?.x_primeira, f: [["Narrador", "Lisbon acha um caderno velho de Jane esquecido no sofá. Primeira página: \"CBI: acesso conseguido. Lisbon: imprevisível. Investigar.\""], ["Lisbon", "Investigar?"], ["Jane", "Ainda em andamento."], ["Lisbon", "Faz dez anos, Jane."], ["Jane", "É um caso complicado."]] },
];
/* ----- falas entre os dois depois de fechar um caso, conforme o vínculo ----- */
const FALAS = {
    baixo: [["Lisbon", "Bom trabalho. Agora vai lá pedir desculpas para o suspeito que você hipnotizou."], ["Jane", "Mais um caso, Lisbon. Você me deve um chá."], ["Lisbon", "Da próxima vez, avisa antes de fingir que é vidente."], ["Jane", "Você ficou com a parte chata do relatório de novo. Que pena."], ["Lisbon", "Não sorria assim, Jane. Ainda estou brava com você."]],
    medio: [["Jane", "Você viu a pista antes de mim. Não conte para ninguém."], ["Lisbon", "Jantar? Não, Jane. Hambúrguer na esquina, que é diferente."], ["Jane", "Formamos uma boa dupla. Você bate na porta, eu entro pela janela."], ["Lisbon", "Obrigada por hoje. Não se acostuma."], ["Jane", "Chá? Já está pronto. Na sua mesa. Do jeito que você não admite que gosta."]],
    alto: [["Jane", "Quando isso tudo acabar, Lisbon, eu tenho uma pergunta para te fazer."], ["Lisbon", "Você não precisa me esperar terminar o relatório. Mas eu gosto quando espera."], ["Jane", "Caso encerrado. Agora só falta um."], ["Lisbon", "Se você sumir de novo sem avisar, eu mesma te prendo."], ["Jane", "Você me olhou desse jeito na sala de interrogatório. O suspeito achou que era para ele."]],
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
            return `<div class="jlcap tranc"><span class="jln">${c.n}</span><div><b>${esc(c.titulo)}</b><small>${esc(c.teaser || c.resumo)}</small>${c === proximoCap() ? `<button class="chip jllembra" data-lembrar="${c.id}">${esc(LEMBRE)}</button>` : ""}</div><span class="jlquando" data-libera="${c.libera}">${aberto ? "em breve" : "Chega " + faltaPara(c.libera)}</span></div>`;
        return `<button class="jlcap ${feito ? "feito" : "novo"}" data-cap="${c.id}"><span class="jln">${c.n}</span><div><b>${esc(c.titulo)}</b><small>${esc(c.resumo)} Ponto de vista: ${esc(c.ponto)}.</small></div><span class="jlquando">${emPrevia(c.libera) ? "Prévia" : feito ? esc(fins.join(" · ") || "Lido") : "Novo"}</span></button>`;
    });
    $("jlCaps").innerHTML = gaveta(caps, 3, "caps", n => n === 1 ? "Ver mais 1 capítulo" : `Ver mais ${n} capítulos`);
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
            return { ok: true, h: `<button class="jlmom" data-m="${m.id}">${ico("tea")}<b>${esc(m.t)}</b><small>Prévia</small></button>` };
        return { ok, h: ok ? `<button class="jlmom" data-m="${m.id}">${ico("tea")}<b>${esc(m.t)}</b></button>` : `<div class="jlmom tranc">${ico("lock")}<b>${esc(m.t)}</b><small>${esc(m.cond)}</small></div>` };
    });
    /* os já abertos vêm primeiro */
    $("jlMom").innerHTML = gaveta([...moms.filter(m => m.ok), ...moms.filter(m => !m.ok)].map(m => m.h), 4, "moms", n => n === 1 ? "Ver mais 1 momento" : `Ver mais ${n} momentos`);
    $("jlMomN").textContent = `${MOMENTOS.filter(m => m.ok()).length}/${MOMENTOS.length}`;
    if (typeof renderExtras === "function")
        renderExtras();
    renderDestaque();
    if (novos) {
        save();
        toast(novos > 1 ? `${novos} momentos novos de Jane & Lisbon` : "Momento novo de Jane & Lisbon desbloqueado");
    }
}
/* ----- destaque na aba Jogar: o capítulo novo para ler ou o próximo, com lembrete ----- */
const LEMBRE = "Me lembre no dia";
const proximoCap = () => ARCO.find(c => c.libera && !liberado(c.libera));
function renderDestaque() {
    const el = $("jlDestaque"), novo = ARCO.find(c => c.nos.inicio && liberado(c.libera) && !feitoArco(c.id)), prox = proximoCap();
    el.hidden = !novo && !prox;
    if (novo)
        el.innerHTML = `<button class="jldest" data-cap="${novo.id}"><small>Jane &amp; Lisbon · capítulo novo</small><b>${novo.n}. ${esc(novo.titulo)}</b><span>${esc(novo.resumo)}</span></button>`;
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
    toast("Abra o arquivo baixado para pôr o capítulo na sua agenda.");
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
    $("momTxt").innerHTML = `<p><b>${esc(f.t)}.</b> ${esc(f.x)}</p><p class="momvinc">Vínculo entre os dois: <b>${esc(nivelVinculo(vinculoTotal()))}</b></p>`;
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
    $("momOk").textContent = "Fechar";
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
    el.textContent = "Chega " + faltaPara(d); }); }, 30000);
ACH.push(["arco1", "Começou", "Leia o primeiro capítulo de Jane & Lisbon"], ["arcoall", "Em dia", "Leia todos os capítulos já liberados do arco"], ["vinc12", "Inevitável", "Chegue ao nível Inevitável entre Jane e Lisbon"]);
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
