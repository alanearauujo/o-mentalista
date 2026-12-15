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
        resumo: "É aniversário da Lisbon. Ela escondeu de todo mundo. Quase todo mundo.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "CBI, sete da noite. O andar quase vazio. Hoje você faz anos e não contou pra ninguém. Do jeito que você gosta."], ["Lisbon (pensando)", "Mais um ano. Mais uma pilha de relatório. Tá ótimo. Tá tudo ótimo."], ["Jane", "Lisbon. Tem um minutinho? Tem uma coisa no estacionamento que precisa muito de você."], ["Lisbon", "Se for outro suspeito trancado no porta-malas do meu carro, eu juro, Jane..."], ["Jane", "Não é. Dessa vez é bem pior. Vem."]], e: [{ t: "Ir atrás dele", ir: "estac" }, { t: "\"Tô ocupada.\"", ir: "ocupada" }] },
            ocupada: { l: "escritorio", f: [["Lisbon", "Tô ocupada."], ["Jane", "Você tá fingindo que tá ocupada. Tá virando a mesma página faz dez minutos. E mordendo a tampa da caneta, que é o que você faz quando tá triste e não quer admitir."], ["Lisbon (pensando)", "Eu odeio quando ele faz isso. Eu odeio mais ainda quando ele acerta."], ["Lisbon", "...Cinco minutos. E tira esse sorriso da cara."]], ir: "estac" },
            estac: { l: "estacionamento", f: [["Narrador", "Debaixo do único poste que funciona, amarrado num cone laranja, um pônei branco mastiga a grama do canteiro. Tem um laço vermelho torto no pescoço."], ["Lisbon", "Jane. Isso é um cavalo."], ["Jane", "É um pônei. Feliz aniversário, Teresa."], ["Lisbon (pensando)", "Teresa. Ele quase nunca diz o meu nome. E como é que ele sabe que é hoje?"], ["Jane", "Uma vez, numa tocaia às duas da manhã, você me contou que pedia um pônei todo aniversário. Todo ano. E todo ano não vinha."]], e: [{ t: "Rir. Rir de verdade.", ir: "riso", v: 1 }, { t: "\"Animal no estacionamento é proibido, Jane.\"", ir: "regra" }, { t: "\"Você lembrou disso?\"", ir: "sabia", v: 2 }] },
            riso: { l: "estacionamento", f: [["Narrador", "Você ri. Não a risada educada de escritório. A outra. A que escapa, que dobra você no meio, que ninguém no CBI ouviu ainda."], ["Jane", "Pronto. Era isso. Era só isso que eu queria ver."], ["Narrador", "Ele não tá olhando pro pônei. Tá olhando pra você. Como se tivesse ganhado alguma coisa."]], ir: "fim" },
            regra: { l: "estacionamento", f: [["Lisbon", "Isso fere umas quatro normas, Jane."], ["Jane", "Cinco. Contei no caminho. Uma delas eu nem sabia que existia."], ["Narrador", "O pônei encosta o focinho no seu ombro. Você tenta manter a cara de chefe. Não dura nem três segundos."], ["Lisbon (pensando)", "Ele lembrou. De uma coisa que eu disse uma vez, quase dormindo, anos atrás."]], ir: "fim" },
            sabia: { l: "estacionamento", f: [["Lisbon", "Eu falei isso UMA vez. Num carro. Às duas da manhã. Eu tava praticamente dormindo."], ["Jane", "Eu sei. Você ronca um pouquinho, aliás."], ["Lisbon", "Jane."], ["Jane", "Eu presto atenção, Lisbon. Em tudo. Mas em você eu presto mais."], ["Narrador", "Ele diz isso olhando pro pônei, do jeito que se comenta a previsão do tempo. Você vai passar a noite inteira repetindo a frase na cabeça."]], ir: "fim" },
            fim: { l: "estacionamento", se: { vinc: 2, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "estacionamento", fim: { tipo: "bom", selo: "GUARDADO", t: "A foto no monitor", x: "O pônei voltou pro dono no dia seguinte, com um bilhete de desculpas pro zelador. A foto dele, não. Ficou presa no canto do seu monitor, do lado do crucifixo. Jane viu. Não falou nada. Só sorriu pro chá dele, o resto da semana." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "ARQUIVADO", t: "Normas e pôneis", x: "O pônei foi devolvido e você escreveu um relatório de duas páginas sobre animais em área do governo. Jane leu tudo em voz alta, imitando a sua voz. Você jogou um grampeador nele. Depois, sozinha, leu de novo e riu." } },
        },
    },
    {
        id: "jlcasados", n: 2, arco: true, libera: "2026-12-16", titulo: "Casados por um fim de semana", ponto: "Lisbon",
        resumo: "Um retiro só pra casais. Um morto no lago. E uma aliança falsa que pesa mais do que devia.", teaser: "Um retiro para casais, uma aliança falsa e uma terapeuta que pergunta demais.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Lago Tahoe. Um homem apareceu boiando no Retiro Harmonia, um lugar caríssimo onde casais em crise vão tentar se salvar."], ["Lisbon", "O retiro só aceita casal. Rigsby e Van Pelt estão... ocupados."], ["Cho", "Eu não caso com ele, chefe."], ["Jane", "Ninguém te pediu, Cho. Bom, Lisbon. Parece que sobrou a gente."], ["Lisbon (pensando)", "Ele tá feliz demais com isso. Por que ele tá feliz demais com isso?"]], e: [{ t: "Topar, mas com regras", ir: "regras", v: 1 }, { t: "\"É trabalho. Só trabalho.\"", ir: "logo" }] },
            regras: { l: "escritorio", f: [["Lisbon", "Regra um: nada de apelidinho. Regra dois: só encosta em mim se tiver alguém olhando. Regra três: nada de hipnose. Em ninguém."], ["Jane", "Combinado, meu bem."], ["Lisbon", "JANE."], ["Jane", "Tava testando a regra um. Ela funciona."]], ir: "chegada" },
            logo: { l: "escritorio", f: [["Lisbon", "Tá. É trabalho. Só trabalho."], ["Jane", "Claro. Trabalho. Vou buscar as alianças."], ["Lisbon", "Como assim você TEM alianças?"], ["Jane", "Eu tenho muitas coisas, Lisbon. Você só nunca pergunta."]], ir: "chegada" },
            chegada: { l: "retiro", f: [["Narrador", "Chalé de madeira, lareira acesa, cheiro de pinho. A aliança no seu dedo é emprestada e mesmo assim parece quente. A terapeuta, doutora Hollis, sorri demais."], ["Hollis", "Pra começar: como vocês se conheceram?"]], e: [{ t: "Deixar o Jane inventar", ir: "inventa" }, { t: "Contar a verdade, disfarçada", ir: "verdade", v: 2 }] },
            inventa: { l: "retiro", f: [["Jane", "Paris. Primavera. Ela me prendeu por roubar um croissant. Foi amor à primeira algema."], ["Narrador", "Os outros casais riem. A doutora anota alguma coisa. Você chuta o tornozelo dele por baixo da mesa. Ele nem pisca."], ["Jane (baixinho)", "Viu? Química."]], ir: "exercicio" },
            verdade: { l: "retiro", f: [["Lisbon", "Ele apareceu no meu trabalho. Irritante, convencido, sem limite nenhum. Bagunçou tudo. E nunca mais foi embora."], ["Hollis", "E você queria que ele fosse?"], ["Lisbon", "No começo? Todo santo dia. Agora..."], ["Narrador", "Você não termina. A sala inteira espera. Do seu lado, pela primeira vez no dia, o Jane parou de sorrir. Ele tá esperando também."]], ir: "exercicio" },
            exercicio: { l: "retiro", f: [["Hollis", "Exercício de confiança. Ela cai pra trás, de olhos fechados. Ele segura."], ["Jane (baixinho)", "Eu te seguro, Lisbon. Sempre."]], e: [{ t: "Cair sem olhar", ir: "cai", v: 1 }, { t: "\"Eu não caio.\"", ir: "recusa" }] },
            cai: { l: "retiro", f: [["Narrador", "Você fecha os olhos e cai. As mãos dele estão lá antes de você chegar no meio do caminho. E ficam. Um segundo a mais do que o exercício pedia. Dois."], ["Jane (no seu ouvido)", "A doutora não piscou quando falou do lago. Quem não pisca ensaiou."], ["Lisbon (pensando)", "Ele usou o exercício pra me passar uma pista. Claro que usou. Então por que o meu coração tá desse jeito?"]], ir: "solucao" },
            recusa: { l: "retiro", f: [["Lisbon", "Eu não caio."], ["Jane", "Então caio eu."], ["Narrador", "Ele se joga pra trás sem aviso. Você segura por reflexo, os dois quase no chão, você rindo de raiva. A sala aplaude de pé."], ["Jane (rindo)", "Olha só. Você me pegou. E daqui de baixo dá pra ver que a aliança da doutora deixou marca, mas ela não usa mais."]], ir: "solucao" },
            solucao: { l: "retiro", f: [["Narrador", "De manhã, a doutora Hollis confessa: o morto tinha descoberto que ela cobrava dos casais por sessões que nunca aconteceram."], ["Narrador", "Caso fechado. Mas ainda falta uma noite no chalé. Um quarto. Uma cama. E um sofá curto demais pra um homem daquele tamanho."], ["Jane", "O sofá é meu. Eu tenho experiência profissional com sofá."], ["Narrador", "No escuro, você tira a aliança emprestada e fica olhando pra ela. Demora pra colocar na mesinha."]], se: { vinc: 4, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "retiro", fim: { tipo: "bom", selo: "RECÉM-CASADOS", t: "O bilhete", x: "De manhã, o sofá tava vazio e tinha chá na mesa. Do lado, um bilhete: \"Melhor casamento que eu já fingi. Pena que acabou. J.\" Você dobrou o papel em quatro e guardou na carteira. Ainda tá lá." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "DIVORCIADOS", t: "Curto e intenso", x: "De volta ao CBI, o Rigsby pergunta como foi o casamento. \"Curto\", você responde. \"Intenso\", o Jane responde ao mesmo tempo. O Cho não tira o olho do livro. Mas vira a página devagar demais." } },
        },
    },
    {
        id: "jl2", n: 3, arco: true, libera: "2026-12-17", titulo: "Chá às três da manhã", ponto: "Lisbon",
        resumo: "Uma tocaia na chuva. O suspeito não aparece. A conversa vai pra onde não devia.", teaser: "Uma tocaia, um carro apertado e a pergunta que você nunca teve coragem de fazer.", pistas: {},
        nos: {
            inicio: { l: "chuva", f: [["Narrador", "Tocaia numa rua vazia de Sacramento. Quatro horas sem o suspeito aparecer. A chuva não para e os vidros do carro estão embaçados de dentro pra fora."], ["Jane", "Você trouxe café, eu trouxe chá. A gente podia fingir que é um encontro."], ["Lisbon", "A gente não podia."], ["Jane", "A gente já tá fingindo que é uma tocaia."]], e: [{ t: "Rir, mesmo sem querer", ir: "piada", v: 1 }, { t: "\"Fica quieto e olha a porta.\"", ir: "quieto" }] },
            piada: { l: "chuva", f: [["Lisbon", "Você é impossível."], ["Jane", "Você me diz isso faz anos. Tô começando a achar que é um elogio."], ["Lisbon (pensando)", "É. É um pouco. Ele não pode saber disso nunca."]], ir: "conversa" },
            quieto: { l: "chuva", f: [["Narrador", "Silêncio. Só a chuva batendo no teto. O cheiro do chá dele misturado com o do seu café. Dez minutos depois, quem quebra o silêncio é você."]], ir: "conversa" },
            conversa: { l: "chuva", f: [["Lisbon", "Jane. Por que você ainda usa a aliança?"], ["Narrador", "Ele demora. Gira o anel no dedo, devagar, do jeito que faz quando acha que ninguém tá vendo. Você sempre vê."]], e: [{ t: "Esperar. Sem pressa nenhuma.", ir: "espera", v: 2 }, { t: "\"Desculpa. Esquece.\"", ir: "desculpa" }] },
            espera: { l: "chuva", f: [["Jane", "Porque tirar seria dizer que acabou. Que elas se foram de vez. E eu ainda não sei se tenho permissão pra isso."], ["Jane", "Ainda."], ["Lisbon (pensando)", "Ainda. Ele disse ainda."], ["Narrador", "Ele vira o rosto pra você. Os olhos dele tão molhados e ele não esconde. A distância entre os bancos parece bem menor do que uma hora atrás."], ["Narrador", "Você não diz nada. Só encosta a mão no braço dele. Ele cobre a sua mão com a dele."]], ir: "interrompe" },
            desculpa: { l: "chuva", f: [["Lisbon", "Desculpa. Não é da minha conta. Esquece."], ["Jane", "Não. Tudo bem. Um dia eu te conto, Lisbon. Prometo. Você vai ser a primeira."]], ir: "interrompe" },
            interrompe: { l: "chuva", f: [["Narrador", "Uma luz acende no prédio da frente. O suspeito sai pela porta lateral, de capuz."], ["Lisbon", "É ele. Vamos."], ["Jane", "Claro. Bem na hora."]], se: { vinc: 5, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "QUASE", t: "Três linhas no relatório", x: "O suspeito foi preso antes do sol nascer. No relatório, a tocaia ocupa três linhas. Na sua memória, ocupa a noite inteira. A mão dele em cima da sua. O \"ainda\"." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "SÓ UMA TOCAIA", t: "Só uma tocaia", x: "O suspeito foi preso. O Jane dormiu no sofá do CBI, como sempre. Você ficou olhando a aliança no dedo dele por muito mais tempo do que devia." } },
        },
    },
    {
        id: "jlcama", n: 4, arco: true, libera: "2026-12-19", titulo: "Uma cama só", ponto: "Jane",
        resumo: "Uma nevasca fecha a estrada na serra. O único motel aberto tem um quarto livre.",
        teaser: "Neve, um motel na serra e um quarto com uma cama só.", pistas: {},
        nos: {
            inicio: { l: "motel", f: [["Narrador", "Serra Nevada, onze da noite. A nevasca fechou a estrada de volta para Sacramento. O motel Pinheiro Azul tem uma vaga."], ["Recepcionista", "Um quarto. Cama de casal. É o último."], ["Lisbon", "Eu durmo no carro."], ["Jane (pensando)", "Está fazendo quatro graus negativos. Ela vai dormir no carro por pura teimosia. E vai conseguir."]], e: [{ t: "Oferecer o chão do quarto", ir: "chao", v: 1 }, { t: "Fazer piada sobre dividir", ir: "piada" }, { t: "Ir você para o carro", ir: "carro", v: 1 }] },
            chao: { l: "motel", f: [["Jane", "Eu durmo no chão. Você fica com a cama. É o meu presente de Natal adiantado."], ["Lisbon", "Você vai reclamar das costas amanhã."], ["Jane", "Vou. Muito. Faz parte do presente."]], ir: "quarto" },
            piada: { l: "motel", f: [["Jane", "Podemos dividir. Eu prometo ficar do meu lado. Eu nem me mexo dormindo. Eu nem durmo."], ["Narrador", "Ela joga a chave no seu peito com força suficiente para doer."], ["Lisbon", "Você fica no chão."]], ir: "quarto" },
            carro: { l: "motel", f: [["Narrador", "Você vai para o carro. Dura vinte minutos. Batidas no vidro embaçado."], ["Lisbon", "Entra, idiota. Você está azul."], ["Jane", "É um azul bonito, pelo menos?"], ["Lisbon", "Entra."]], ir: "quarto" },
            quarto: { l: "motel", f: [["Narrador", "No fim, os dois na cama, porque o chão é de cimento. Ela constrói uma muralha de travesseiros no meio. Com engenharia."], ["Lisbon", "Isso é a fronteira. Atravessou, levou um tiro."], ["Narrador", "Luz apagada. Neve batendo na janela. Muito tempo depois, a voz dela no escuro."], ["Lisbon", "Jane. Você dorme? De verdade, quero dizer."]], e: [{ t: "Contar a verdade", ir: "verdade", v: 2 }, { t: "Desviar com uma história do parque", ir: "historia" }] },
            verdade: { l: "motel", f: [["Jane", "Não muito. Desde a minha família... o silêncio é alto demais. Eu fico ouvindo."], ["Jane", "As únicas noites em que eu durmo de verdade são no sofá do CBI. Tem barulho de gente. Tem você digitando na sua sala, xingando a impressora."], ["Narrador", "Ela não responde. Mas, por cima da muralha, aparece uma mão. Só a mão, aberta, esperando."]], ir: "manha" },
            historia: { l: "motel", f: [["Jane", "No parque tinha uma mulher barbada que roncava tão alto que o leão reclamava. Uma vez o leão fugiu só para dormir em paz."], ["Narrador", "Ela ri no escuro. Ri de novo. Depois a respiração fica lenta. Ela dormiu."], ["Jane (pensando)", "Eu fico acordado vendo a neve cair. Não é ruim. É a primeira insônia de que eu não quero fugir."]], ir: "manha" },
            manha: { l: "amanhecer", f: [["Narrador", "Manhã. O sol na neve. A muralha de travesseiros está inteira no chão. Ninguém sabe quem derrubou. Os dois sabem."]], e: [{ t: "Fingir que não viu", ir: "finge", v: 1 }, { t: "Comentar a queda da muralha", ir: "comenta" }] },
            finge: { l: "amanhecer", f: [["Jane", "Café? Quer dizer, chá para mim, café para você. Vou ver se a máquina da recepção funciona."], ["Lisbon (aliviada)", "Pode ser."]], se: { vinc: 8, sim: "fimBom", nao: "fimLeve" } },
            comenta: { l: "amanhecer", f: [["Jane", "A fronteira caiu durante a noite. Eu exijo uma investigação."], ["Lisbon", "Mais uma palavra e você volta a pé."]], se: { vinc: 8, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "SEIS HORAS", t: "Ele dormiu", x: "Seis horas seguidas. Fazia anos. Ele não conta para ela. No carro, na volta, ela sorri para a estrada e também não diz nada. Ela sabe." } },
            fimLeve: { l: "chuva", fim: { tipo: "medio", selo: "NEVE", t: "Volta em silêncio", x: "A estrada reabre ao meio-dia. Vocês voltam em silêncio. Em algum ponto da serra, ela tira o cachecol e coloca no seu pescoço sem dizer nada." } },
        },
    },
    {
        id: "jl3", n: 5, arco: true, libera: "2026-12-20", titulo: "De guarda", ponto: "Jane",
        resumo: "Uma batida dá errado e Lisbon vai parar no hospital. Desta vez, quem não sabe o que fazer é Jane.", teaser: "Um tiro de raspão. Um corredor de hospital. Jane, sem nenhum truque na manga.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Batida num depósito em West Sacramento. Lisbon entra primeiro, como sempre."], ["Cho", "Tiros! A Lisbon foi atingida!"]], ir: "hosp" },
            hosp: { l: "hospital", f: [["Narrador", "Hospital Mercy, onze da noite. O braço dela está enfaixado. Nada grave, disse o médico. Jane não ouviu metade do que o médico disse."], ["Lisbon", "Para de me olhar assim. Foi de raspão."], ["Jane", "Você entrou antes do reforço."]], e: [{ t: "Brigar com ela", ir: "briga" }, { t: "Ficar em silêncio ao lado da cama", ir: "silencio", v: 1 }, { t: "Admitir que teve medo", ir: "medo", v: 2 }] },
            briga: { l: "hospital", f: [["Jane", "Você podia ter morrido por causa de um traficante de segunda."], ["Lisbon", "É o meu trabalho, Jane. Você não manda em mim."], ["Narrador", "Ele sai do quarto. Volta cinco minutos depois com duas xícaras de chá."]], ir: "depois" },
            silencio: { l: "hospital", f: [["Narrador", "Ele senta na cadeira ao lado da cama e não diz nada por um bom tempo. Ela também não. É estranhamente confortável."]], ir: "depois" },
            medo: { l: "hospital", f: [["Jane", "Eu tive medo, Teresa."], ["Narrador", "É a primeira vez em muito tempo que ele a chama pelo nome. Ela percebe. Ele também."], ["Lisbon", "Eu estou bem. Promete que não vai fazer nenhuma loucura por causa disso."], ["Jane", "Não prometo o que não consigo cumprir."]], ir: "depois" },
            depois: { l: "hospital", f: [["Narrador", "Passa da meia-noite. A enfermeira avisa que o horário de visitas acabou."]], e: [{ t: "Jane vai embora", ir: "embora" }, { t: "Jane convence a enfermeira a deixá-lo ficar", ir: "fica", v: 1 }] },
            embora: { l: "hospital", f: [["Narrador", "Ele vai. Na porta, para, volta e diz:"], ["Jane", "Boa noite, Lisbon."], ["Narrador", "Como se fosse mais do que boa noite."]], ir: "final" },
            fica: { l: "hospital", f: [["Narrador", "Ninguém sabe o que ele disse para a enfermeira. Ele dorme na poltrona, de terno, com a cabeça caída no ombro."], ["Lisbon (pensando)", "Ele vai acordar com dor no pescoço. Eu não vou acordar ele."]], ir: "final" },
            final: { l: "hospital", se: { vinc: 10, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "DE GUARDA", t: "Café para três", x: "Cho apareceu de manhã com café. Encontrou Jane dormindo na poltrona e Lisbon fingindo que lia um relatório. Cho não disse nada. Cho nunca diz nada. Mas sorriu, o que é raro." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "RECADO", t: "Um bilhete na mesa", x: "Lisbon teve alta no dia seguinte. Na mesa dela havia um pacote de chá e um bilhete: \"Da próxima vez, espere o reforço. J.\"" } },
        },
    },
    {
        id: "jlirmaos", n: 6, arco: true, libera: "2026-12-22", titulo: "O irmão caçula", ponto: "Lisbon",
        resumo: "Tommy aparece no CBI com a filha, dias antes do Natal. Lisbon tem certeza de que ele está encrencado.",
        teaser: "Um irmão, uma sobrinha curiosa e uma pergunta que Jane responde quando acha que Lisbon não está ouvindo.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "Três dias para o Natal. O elevador abre e sai Tommy Lisbon, de jaqueta de couro, com Annie, de catorze anos, atrás."], ["Tommy", "Oi, mana. Surpresa."], ["Lisbon (pensando)", "Tommy não faz surpresas. Tommy faz problemas."], ["Jane", "Você deve ser o irmão. Eu sou o Jane. Ela fala muito de você."], ["Lisbon", "Eu nunca falo dele."], ["Jane", "Exatamente."]], e: [{ t: "Abraçar o irmão", ir: "abraco" }, { t: "Perguntar logo qual é o problema", ir: "problema" }] },
            abraco: { l: "escritorio", f: [["Narrador", "Ele é mais alto que você há vinte anos, e mesmo assim você ainda dá um jeito de abraçar como se ele fosse pequeno."]], ir: "conversa" },
            problema: { l: "escritorio", f: [["Lisbon", "Quanto você deve e pra quem?"], ["Tommy", "Viu, Annie? Eu te disse que ela ia dizer isso."], ["Annie", "Você disse que ela ia dizer isso antes do oi."]], ir: "conversa" },
            conversa: { l: "lanchonete", f: [["Narrador", "Lanchonete da esquina. Você sai para atender o telefone. Quando volta, Tommy está contando tudo para Jane."], ["Tommy", "Ela tinha doze anos e fazia panqueca para três moleques antes da escola. Cortava nosso cabelo. Assinava nosso boletim melhor do que o meu pai."], ["Jane", "E as panquecas eram boas?"], ["Tommy", "Terríveis. A gente comia todas."]], e: [{ t: "Ficar brava por ele contar", ir: "brava" }, { t: "Rir junto", ir: "riso", v: 1 }] },
            brava: { l: "lanchonete", f: [["Lisbon", "Tommy, chega."], ["Jane", "Desculpa, foi culpa minha, eu perguntei. Eu sempre pergunto."], ["Lisbon (pensando)", "Ele não perguntou. Ele escutou. É diferente, e é pior."]], ir: "annie" },
            riso: { l: "lanchonete", f: [["Lisbon", "As panquecas eram ótimas, seu ingrato."], ["Tommy", "Eram cimento com melado."], ["Narrador", "Você ri. Faz tempo que não ri com ele. Jane olha para você como quem descobre uma sala nova numa casa que achava que conhecia."]], ir: "annie" },
            annie: { l: "lanchonete", f: [["Narrador", "Você vai ao balcão buscar milk-shakes. Da fila, ouve Annie, sem filtro nenhum."], ["Annie", "Você e a tia Teresa estão juntos?"]], e: [{ t: "Voltar correndo e interromper", ir: "interrompe" }, { t: "Ficar quieta atrás da jukebox e escutar", ir: "escuta", v: 2 }] },
            interrompe: { l: "lanchonete", f: [["Lisbon", "Milk-shake! Chocolate pra todo mundo!"], ["Narrador", "Jane pisca para você. Annie revira os olhos. Você nunca vai saber o que ele ia responder. Isso vai te incomodar a noite inteira."]], ir: "despedida" },
            escuta: { l: "lanchonete", f: [["Jane", "Sua tia é a pessoa mais corajosa que eu conheço. Eu ainda não estou à altura dela."], ["Annie", "Ainda?"], ["Jane", "Não conta pra ela que eu disse ainda."], ["Narrador", "Atrás da jukebox, segurando três milk-shakes, você esquece de respirar por um momento."]], ir: "despedida" },
            despedida: { l: "noite", f: [["Narrador", "No fim, Tommy não devia dinheiro a ninguém. Ele só estava com saudade. Jane tinha lido isso no primeiro minuto e não disse nada, para você descobrir sozinha."], ["Tommy (para Jane)", "Cuida dela, tá?"]], e: [{ t: "\"Eu me cuido sozinha.\"", ir: "sozinha" }, { t: "Não dizer nada, só olhar para Jane", ir: "olha", v: 1 }] },
            sozinha: { l: "noite", f: [["Lisbon", "Eu me cuido sozinha, Tommy."], ["Tommy", "Eu sei, mana. Esse é o problema."]], se: { vinc: 12, sim: "fimBom", nao: "fimLeve" } },
            olha: { l: "noite", f: [["Narrador", "Você não responde. Olha para Jane. Ele olha de volta e faz que sim com a cabeça, sério, como quem assina um contrato."]], se: { vinc: 12, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "escritorio", fim: { tipo: "bom", selo: "FAMÍLIA", t: "Tia Teresa e Patrick", x: "Uma semana depois chega um cartão de Natal de Annie, endereçado a \"Tia Teresa e Patrick\". Você deixa em cima da mesa. Jane repara na ordem dos nomes, e no fato de você não ter riscado nenhum." } },
            fimLeve: { l: "noite", fim: { tipo: "medio", selo: "VISITA", t: "Uma ligação", x: "Depois que eles vão embora, você liga para os seus outros dois irmãos pela primeira vez em um ano. Jane fica do lado de fora da sala, fingindo que não está ouvindo, para você não ter que fingir que não está chorando." } },
        },
    },
    {
        id: "jl4", n: 7, arco: true, libera: "2026-12-24", titulo: "Sob o visco", ponto: "Lisbon",
        resumo: "Festa de fim de ano do CBI. Luzes, ponche ruim e um ramo de visco no lugar errado.", teaser: "Especial de Natal. Alguém pendurou um visco bem em cima da mesa do ponche.", pistas: {},
        nos: {
            inicio: { l: "festa", f: [["Narrador", "Festa de fim de ano do CBI. Luzes piscando, ponche ruim, Rigsby na terceira fatia de torta."], ["Van Pelt", "Chefe, você veio! E de vestido!"], ["Lisbon", "Era o único limpo."], ["Rigsby", "Ela está mentindo, Grace. Conheço essa cara."]], ir: "jane" },
            jane: { l: "festa", f: [["Narrador", "Jane aparece com dois copos de ponche e um sorriso suspeito."], ["Jane", "Você está bonita, Lisbon. Não é leitura fria. É só uma constatação."]], e: [{ t: "Agradecer, sem graça", ir: "obrig", v: 1 }, { t: "Devolver o elogio", ir: "elogio", v: 2 }, { t: "Perguntar o que ele aprontou", ir: "aprontou" }] },
            obrig: { l: "festa", f: [["Lisbon", "...Obrigada."], ["Jane", "Viu? Não doeu."]], ir: "visco" },
            elogio: { l: "festa", f: [["Lisbon", "Você também não está nada mal, Jane."], ["Narrador", "Ele fica sem resposta. Pela primeira vez na história do CBI, Patrick Jane fica sem resposta."]], ir: "visco" },
            aprontou: { l: "festa", f: [["Lisbon", "O que você aprontou?"], ["Jane", "Eu? Nada. Talvez eu tenha trocado o ponche do diretor por suco de uva."]], ir: "visco" },
            visco: { l: "festa", f: [["Narrador", "Van Pelt aponta para o teto, rindo. Vocês dois estão exatamente embaixo de um ramo de visco."], ["Rigsby", "Regras são regras, chefe!"]], e: [{ t: "Dar um beijo no rosto dele", ir: "rosto", v: 2 }, { t: "Sair de baixo do visco, vermelha", ir: "sair" }, { t: "Deixar que ele decida", ir: "decide", v: 1 }] },
            rosto: { l: "festa", f: [["Narrador", "Você se inclina e dá um beijo rápido no rosto dele. A sala inteira aplaude. Jane, pela segunda vez na noite, não tem nada a dizer."]], ir: "final" },
            sair: { l: "festa", f: [["Lisbon", "Ninguém vai beijar ninguém. Rigsby, mais uma palavra e você faz plantão no Natal."], ["Jane (baixinho)", "Covarde."], ["Lisbon (baixinho)", "Cala a boca, Jane."]], ir: "final" },
            decide: { l: "festa", f: [["Narrador", "Jane olha para o visco. Depois para você. Ele segura sua mão e beija os seus dedos, como num filme antigo."], ["Jane", "Feliz Natal, Teresa."]], ir: "final" },
            final: { l: "festa", se: { vinc: 14, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "festa", fim: { tipo: "bom", selo: "SOB O VISCO", t: "O melhor silêncio do ano", x: "Na saída, ele te acompanhou até o carro. Vocês ficaram um tempo parados no estacionamento, sem dizer nada. Foi o melhor silêncio do ano." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "PONCHE RUIM", t: "Ninguém comentou", x: "A festa acabou cedo, como sempre. No dia seguinte, ninguém comentou o visco. Todo mundo pensou nele." } },
        },
    },
    {
        id: "jlxicara", n: 8, arco: true, libera: "2026-12-27", titulo: "Cacos", ponto: "Lisbon",
        resumo: "Jane usou Lisbon como isca num golpe sem contar para ela. O caso foi resolvido. Ela não perdoou.",
        teaser: "Ele resolveu o caso. Ela não perdoou. E uma coisa se quebra no escritório.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "O falsificador de quadros foi preso. Graças a uma informação falsa que saiu do seu telefone. Que você não mandou."], ["Cho", "Chefe. Foi o Jane. Ele usou o seu celular ontem à noite."], ["Lisbon (pensando)", "Ele me usou de isca. De novo. E, de novo, funcionou. Isso é o que mais me irrita."]], e: [{ t: "Confrontar Jane na frente de todos", ir: "publico", v: -1 }, { t: "Chamá-lo na sua sala", ir: "sala" }] },
            publico: { l: "escritorio", f: [["Lisbon", "Jane! Você mexeu no meu telefone?"], ["Narrador", "A sala inteira para. Rigsby finge interesse súbito num grampeador. Van Pelt olha para o chão."], ["Jane", "Lisbon, podemos falar disso..."], ["Lisbon", "Aqui. Agora."]], ir: "cacos" },
            sala: { l: "escritorio", f: [["Lisbon", "Na minha sala. Agora."], ["Narrador", "Ele entra com a xícara na mão, como se fosse um escudo. Você fecha a porta. As persianas tremem."]], ir: "cacos" },
            cacos: { l: "escritorio", f: [["Jane", "Se eu tivesse te contado, você não teria deixado."], ["Lisbon", "É claro que não teria deixado! É pra isso que serve me contar!"], ["Narrador", "Você bate a mão na mesa. A xícara azul dele, que estava na beirada, voa. O barulho é pequeno. O silêncio depois é enorme."]], e: [{ t: "Pedir desculpas pela xícara", ir: "desculpa", v: 1 }, { t: "Sair sem dizer nada", ir: "sai", v: -1 }] },
            desculpa: { l: "escritorio", f: [["Lisbon", "Jane, eu... desculpa. A xícara."], ["Jane", "Era só uma xícara."], ["Lisbon (pensando)", "Não era. Ele toma chá nela há anos. Eu sei disso. Ele sabe que eu sei."]], ir: "noite" },
            sai: { l: "escritorio", f: [["Narrador", "Você sai da sala e deixa Jane ajoelhado no chão, recolhendo os pedaços com cuidado, um por um."]], ir: "noite" },
            noite: { l: "escritorio", f: [["Narrador", "Dez da noite. O andar está vazio. Na lixeira ao lado do sofá dele, embrulhados num guardanapo, os cacos azuis."]], e: [{ t: "Guardar os cacos na sua gaveta", ir: "guarda", v: 2 }, { t: "Deixar onde estão", ir: "lixo" }] },
            guarda: { l: "escritorio", f: [["Narrador", "Você leva o guardanapo para a sua sala e guarda na gaveta de baixo, a que tranca. Não sabe o que vai fazer com aquilo. Ainda."]], se: { vinc: 16, sim: "fimBom", nao: "fimLeve" } },
            lixo: { l: "escritorio", f: [["Narrador", "Você vai embora. De manhã a lixeira está vazia. Não foi a faxina. A faxina só vem às quintas."]], se: { vinc: 16, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "COLA", t: "Sem truque", x: "Na manhã seguinte ele pede desculpas sem truque nenhum, pela primeira vez. \"Você é a única pessoa de quem eu não quero esconder nada. E é de quem eu mais escondo.\" \"Por quê?\" \"Porque você é a única que importa se descobrir.\"" } },
            fimLeve: { l: "chuva", fim: { tipo: "ruim", selo: "TRINCADO", t: "Profissionais", x: "Vocês trabalham o caso seguinte em silêncio. Educados. Profissionais. Dói mais do que se tivessem gritado. Ele passa a tomar chá num copo de papel, e você passa a odiar copos de papel." } },
        },
    },
    {
        id: "jldanca", n: 9, arco: true, libera: "2026-12-29", titulo: "Dois pra lá, dois pra cá", ponto: "Jane",
        resumo: "Um baile beneficente, um suspeito na pista de dança e uma agente que jura que não dança.",
        teaser: "Um baile de gala. Ela jura que não dança. Ele jura que ensina.", pistas: {},
        nos: {
            inicio: { l: "baile", f: [["Narrador", "Baile beneficente num hotel de Sacramento. Lustres, orquestra, champanhe. Em algum lugar do salão, um homem que talvez tenha matado o sócio."], ["Narrador", "Lisbon desce a escada de vestido verde-escuro e salto alto, com cara de quem vai prender o salto por desacato."], ["Lisbon", "Nem uma palavra."]], e: [{ t: "Elogiar o vestido", ir: "elogio", v: 1 }, { t: "Elogiar a arma escondida na bolsa", ir: "arma" }] },
            elogio: { l: "baile", f: [["Jane", "Você está linda, Lisbon. Não é leitura fria. É constatação."], ["Lisbon", "Eu disse nem uma palavra."], ["Jane", "Foram sete. Desculpa."], ["Jane (pensando)", "Ela ficou vermelha. Ela vai negar até a morte que ficou vermelha."]], ir: "pista" },
            arma: { l: "baile", f: [["Jane", "Bela bolsa. Pesa uns oitocentos gramas a mais do que deveria. Glock?"], ["Lisbon", "Sig. E está carregada, se você continuar."]], ir: "pista" },
            pista: { l: "baile", f: [["Narrador", "O suspeito, Gordon Ash, está na pista, dançando com a viúva do sócio. Para chegar perto sem chamar atenção, só dançando também."], ["Lisbon", "Eu não danço."], ["Jane", "Todo mundo dança. Alguns só ainda não descobriram."]], e: [{ t: "Ensinar devagar, contando os passos", ir: "ensina", v: 2 }, { t: "Dizer que ela só precisa seguir você", ir: "segue" }] },
            ensina: { l: "baile", f: [["Jane", "Um, dois, três. Um, dois, três. Olha para mim, não para os pés."], ["Narrador", "Ela pisa no seu pé três vezes. Na quarta música, para de contar. Na quinta, para de olhar para os pés."], ["Jane (pensando)", "Eu devia estar lendo o suspeito. Eu estou lendo ela."]], ir: "suspeito" },
            segue: { l: "baile", f: [["Jane", "É só me seguir."], ["Lisbon", "Eu não sigo ninguém."], ["Narrador", "Ela conduz. Mal, com força, e de um jeito que funciona. Você ri tanto que quase esquece o suspeito."]], ir: "suspeito" },
            suspeito: { l: "baile", f: [["Narrador", "Por cima do ombro dela, você vê: Ash segura a viúva pela cintura do lado errado, o lado da cicatriz que ela esconde. Eles se conhecem há muito mais tempo do que dizem."], ["Jane (no ouvido dela)", "Os dois estavam juntos antes do sócio morrer. O motivo é ela."], ["Narrador", "A música termina. Vocês não se soltam na mesma hora."]], e: [{ t: "Soltar e voltar ao caso", ir: "caso" }, { t: "Pedir mais uma música", ir: "outra", v: 1 }] },
            caso: { l: "baile", f: [["Lisbon", "Cho, pode chegar. Os dois."], ["Narrador", "Ash e a viúva saem algemados pela porta lateral. Ela tira os sapatos na escada e desce descalça, segurando os saltos na mão."]], se: { vinc: 19, sim: "fimBom", nao: "fimLeve" } },
            outra: { l: "baile", f: [["Jane", "Mais uma?"], ["Narrador", "Ela não responde. Só não solta. No rádio, a voz de Cho."], ["Cho", "Chefe, o suspeito está indo para a saída."], ["Lisbon", "Deixa ele ir."], ["Cho", "...Chefe?"], ["Lisbon", "Quer dizer, pega ele! Pega! Estou indo!"]], se: { vinc: 19, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "baile", fim: { tipo: "bom", selo: "MAIS UMA MÚSICA", t: "Contando passos", x: "Na segunda-feira você passa pela sala dela e a escuta cantarolando baixinho, batendo a caneta na mesa: um, dois, três. Ela para quando te vê. Você finge que não ouviu. Os dois sabem." } },
            fimLeve: { l: "baile", fim: { tipo: "medio", selo: "PÉS DOLORIDOS", t: "Bolhas", x: "O caso fecha antes da meia-noite. Ela reclama das bolhas no pé a semana inteira. Você manda entregar na mesa dela um par de chinelos de hotel. Ela usa, escondido, embaixo da mesa." } },
        },
    },
    {
        id: "jl5", n: 10, arco: true, libera: "2026-12-31", titulo: "O que não foi dito", ponto: "Lisbon",
        resumo: "Véspera de Ano Novo. O CBI vazio, um telhado e uma frase que Jane ensaia há anos.", teaser: "Especial de Ano Novo. Meia-noite no telhado do CBI. Um telefone vai tocar.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "31 de dezembro, 23h40. O CBI está vazio. Quase vazio."], ["Lisbon (pensando)", "Achei que eu era a única sem lugar para ir."], ["Jane", "Tem uma vista melhor lá em cima. Confia em mim?"]], e: [{ t: "Subir para o telhado", ir: "telhado" }, { t: "Dizer que vai para casa", ir: "casa", v: -1 }] },
            casa: { l: "escritorio", f: [["Lisbon", "Vou para casa, Jane. Feliz Ano Novo."], ["Narrador", "Você chega até o elevador. As portas se abrem. Você não entra."]], ir: "telhado" },
            telhado: { l: "telhado", f: [["Narrador", "No telhado, a cidade inteira espera a meia-noite. Jane trouxe um bule e duas xícaras, em vez de champanhe."], ["Jane", "Preciso te dizer uma coisa, Lisbon. Faz tempo que eu ensaio."]], e: [{ t: "Deixar ele falar", ir: "fala", v: 2 }, { t: "Dizer que já sabe", ir: "sabe", v: 1 }, { t: "Fazer uma piada para fugir", ir: "piada" }] },
            fala: { l: "telhado", f: [["Jane", "Durante muito tempo eu achei que o que me mantinha de pé era a vingança. Não era. Era você, me puxando de volta, todo santo dia."]], ir: "fogos" },
            sabe: { l: "telhado", f: [["Lisbon", "Eu sei, Jane."], ["Jane", "Sabe o quê?"], ["Lisbon", "O que você vai dizer. Não precisa dizer ainda."]], ir: "fogos" },
            piada: { l: "telhado", f: [["Lisbon", "Se for outra confissão sobre o ponche, eu já sei."], ["Jane", "Não era isso."], ["Narrador", "Ele ri, mas os olhos não riem. Você percebe que fugiu de algo importante."]], ir: "fogos" },
            fogos: { l: "telhado", f: [["Narrador", "Dez, nove, oito... A cidade conta junto. Ele chega mais perto."]], e: [{ t: "Fechar os olhos", ir: "olhos", v: 2 }, { t: "Segurar a mão dele", ir: "mao", v: 1 }] },
            olhos: { l: "telhado", f: [["Narrador", "Três, dois... O celular de Jane toca. Número desconhecido."]], ir: "telefone" },
            mao: { l: "telhado", f: [["Narrador", "Os dedos de vocês se encontram. Três, dois... O celular de Jane toca. Número desconhecido."]], ir: "telefone" },
            telefone: { l: "telhado", f: [["Jane", "...Alô?"], ["Narrador", "Ele escuta por cinco segundos. O sorriso some. Os fogos explodem sobre Sacramento, e ele nem olha para cima."], ["Jane", "Era ele. Ele sabe onde a gente está, Lisbon."]], se: { vinc: 21, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "telhado", fim: { tipo: "bom", selo: "CONTINUA", t: "Ele não soltou a sua mão", x: "Vocês não chegaram a dizer. Mas, enquanto desciam as escadas correndo, ele não soltou a sua mão. O próximo capítulo chega em janeiro." } },
            fimLeve: { l: "telhado", fim: { tipo: "medio", selo: "CONTINUA", t: "Ficou no telhado", x: "Vocês desceram correndo, cada um com o celular na mão. O que ia ser dito ficou no telhado, esperando. O próximo capítulo chega em janeiro." } },
        },
    },
    {
        id: "jl6", n: 11, arco: true, libera: "2027-01-10", titulo: "Tyger, tyger", ponto: "Jane",
        resumo: "Quem ligou à meia-noite conhece o passado de Jane. E sabe onde Lisbon mora.",
        teaser: "Quem ligou à meia-noite? E o que Jane ia dizer no telhado?", pistas: {},
        nos: {
            inicio: { l: "noite", f: [["Narrador", "Primeiro de janeiro, três da manhã. Você está no sofá do CBI, repetindo a ligação de cabeça."], ["Narrador", "A voz recitou um verso de William Blake: \"Tyger Tyger, burning bright, in the forests of the night.\" E depois disse uma coisa só: \"Ela fica bonita quando ri.\""], ["Jane (pensando)", "Ela. Lisbon. Ele quer que eu faça o que eu sempre faço: afaste ela, minta, proteja sozinho. É o meu pior hábito. Ele conhece o meu pior hábito."]], e: [{ t: "Contar tudo para Lisbon", ir: "conta", v: 2 }, { t: "Esconder dela e protegê-la sozinho", ir: "esconde", v: -2 }] },
            conta: { l: "escritorio", f: [["Narrador", "Você liga às três e dez. Ela atende no primeiro toque, como se estivesse acordada também."], ["Lisbon", "Conta tudo. Devagar."], ["Narrador", "Você conta. Ela escuta sem interromper. No fim, só uma frase."], ["Lisbon", "A gente pega ele junto. Junto, Jane."]], ir: "pista" },
            esconde: { l: "escritorio", f: [["Narrador", "Você pede para Cho vigiar a casa dela em segredo. Às oito da manhã, ela entra no CBI com o celular na mão."], ["Lisbon", "Por que o carro do Cho passou a noite na minha rua?"], ["Lisbon", "De novo, Jane? Depois de tudo? De novo?"]], ir: "pista" },
            pista: { l: "escritorio", f: [["Van Pelt", "A ligação saiu de um telefone público na Biblioteca Lowell, no centro. Está fechada para reforma há seis meses."], ["Jane", "Blake. Tinha um livro de Blake no trailer do meu pai, no parque. E tinha um homem que lia esse livro para mim. O contrarregra do meu show, anos depois: Martin Greer. Eu o demiti na frente de todo mundo."], ["Lisbon", "Então isso é sobre você."], ["Jane", "Tudo que é perigoso para você é sobre mim. É isso que eu nunca consegui consertar."]], e: [{ t: "Ir à biblioteca com Lisbon", ir: "juntos", v: 1 }, { t: "Ir sozinho na frente", ir: "sozinho" }] },
            juntos: { l: "madrugada", f: [["Narrador", "No carro, ela dirige. Você olha para as mãos dela no volante, firmes."], ["Lisbon", "Se você fizer alguma loucura lá dentro, eu mesma te prendo."], ["Jane", "É o mais perto de um \"eu me importo\" que você já disse."], ["Lisbon", "Não abusa."]], ir: "biblioteca" },
            sozinho: { l: "madrugada", f: [["Narrador", "Você pega um táxi antes de ela perceber. Na porta da biblioteca, um carro freia atrás de você."], ["Lisbon", "Você não aprende. Você não aprende nunca."], ["Jane", "Como você..."], ["Lisbon", "Eu te conheço, Jane. Essa é a parte que você esquece."]], ir: "biblioteca" },
            biblioteca: { l: "velas", f: [["Narrador", "Lá dentro, velas acesas entre as estantes cobertas de plástico. No meio do salão, Martin Greer, mais velho, magro, com uma arma apontada para você."], ["Greer", "Você me fez de palhaço na frente de mil pessoas. Eu perdi tudo. Agora você vai saber o que é perder."], ["Narrador", "Atrás dele, nas sombras, Lisbon se move sem fazer barulho. Ele ainda não a viu. Você sim."]], e: [{ t: "Ler o homem e desarmá-lo com palavras", ir: "ler" }, { t: "Olhar para Lisbon e confiar", ir: "confia", v: 1 }] },
            ler: { l: "velas", f: [["Jane", "Martin, a sua mão está tremendo há dez minutos. Você não quer atirar. Você quer que alguém finalmente peça desculpas."], ["Jane", "Desculpa. Eu fui cruel. Eu era cruel com todo mundo naquela época."], ["Narrador", "Ele hesita. É o segundo de que Lisbon precisava. Ela tira a arma da mão dele com um golpe seco."]], ir: "escada" },
            confia: { l: "velas", f: [["Narrador", "Você não fala nada. Só olha para Lisbon por cima do ombro dele. Um olhar. Ela entende tudo."], ["Narrador", "Você dá um passo para a esquerda. Greer acompanha. Lisbon sai das sombras pelo lado cego e o derruba antes que ele termine de virar."], ["Lisbon", "Martin Greer, você está preso."]], ir: "escada" },
            escada: { l: "amanhecer", f: [["Narrador", "Amanhecer. Os dois sentados na escada da biblioteca, esperando a viatura. Ela tira um fio de plástico do seu cabelo."], ["Lisbon", "No telhado, você ia dizer uma coisa. Antes do telefone."]], e: [{ t: "Terminar a frase", ir: "frase" }, { t: "\"Ainda não.\"", ir: "ainda" }] },
            frase: { l: "amanhecer", f: [["Jane", "Eu passei dez anos achando que a única coisa que me restava era a vingança."]], se: { vinc: 24, sim: "fimBom", nao: "fimMeio" } },
            ainda: { l: "amanhecer", fim: { tipo: "medio", selo: "AINDA NÃO", t: "Inteiro", x: "\"Ainda não\", ele diz. \"Quando eu disser, quero estar inteiro.\" Ela olha para o sol nascendo atrás dos prédios. \"Então anda logo, Jane. Eu não sou uma pessoa paciente.\" Os dois sabem que isso é mentira. Ela é a pessoa mais paciente do mundo. Com ele." } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "QUASE", t: "Restava você", x: "\"Eu estava errado. Restava você.\" Ela não responde. Pega a mão dele em cima do degrau frio e não solta, nem quando a viatura chega, nem quando Cho desce do carro e finge, com muito esforço, que não viu nada." } },
            fimMeio: { l: "amanhecer", fim: { tipo: "medio", selo: "DEPOIS", t: "Interrompido de novo", x: "Ele abre a boca para continuar e o rádio dela chia: a viatura chegou, a imprensa também. \"Depois\", ela diz, levantando. \"Você me deve o resto dessa frase, Jane.\" Ele está começando a achar que sempre vai dever." } },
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
function dataBonita(d) {
    const [a, m, dia] = d.split("-").map(Number), local = { en: "en-US", es: "es-ES" }[IDIOMA] || "pt-BR";
    return new Date(a, m - 1, dia).toLocaleDateString(local, a !== new Date().getFullYear() ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "long" });
}
function faltaPara(d) {
    const [a, m, dia] = d.split("-").map(Number), alvo = new Date(a, m - 1, dia).getTime(), ms = alvo - Date.now();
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
    { id: "domingo", t: "Ligação de domingo", cond: "Termine \"O irmão caçula\"", ok: () => feitoArco("jlirmaos"), f: [["Annie (ao telefone)", "Oi, tia. O Patrick tá aí?"], ["Lisbon", "Por que o Patrick estaria aqui num domingo?"], ["Annie", "Eu só perguntei se ele tá aí. Não perguntei por quê. Interessante você ter pensado no porquê."], ["Lisbon (pensando)", "Ela passou uma tarde com ele. Uma tarde. E já fala igual."]] },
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
        const aberto = !c.libera || c.libera <= today(), feito = a[c.id] !== undefined, tem = !!c.nos.inicio;
        const fins = P.historia?.[c.id] ? Object.keys(P.historia[c.id].fins).map(f => c.nos[f]?.fim?.selo).filter(Boolean) : [];
        if (!aberto || !tem)
            return `<div class="jlcap tranc"><span class="jln">${c.n}</span><div><b>${esc(c.titulo)}</b><small>${esc(c.teaser || c.resumo)}</small></div><span class="jlquando" data-libera="${c.libera}">${aberto ? "em breve" : "Chega " + faltaPara(c.libera)}</span></div>`;
        return `<button class="jlcap ${feito ? "feito" : "novo"}" data-cap="${c.id}"><span class="jln">${c.n}</span><div><b>${esc(c.titulo)}</b><small>${esc(c.resumo)} Ponto de vista: ${esc(c.ponto)}.</small></div><span class="jlquando">${feito ? esc(fins.join(" · ") || "Lido") : "Novo"}</span></button>`;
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
        return { ok, h: ok ? `<button class="jlmom" data-m="${m.id}">${ico("tea")}<b>${esc(m.t)}</b></button>` : `<div class="jlmom tranc">${ico("lock")}<b>${esc(m.t)}</b><small>${esc(m.cond)}</small></div>` };
    });
    /* os já abertos vêm primeiro */
    $("jlMom").innerHTML = gaveta([...moms.filter(m => m.ok), ...moms.filter(m => !m.ok)].map(m => m.h), 4, "moms", n => n === 1 ? "Ver mais 1 momento" : `Ver mais ${n} momentos`);
    $("jlMomN").textContent = `${MOMENTOS.filter(m => m.ok()).length}/${MOMENTOS.length}`;
    if (typeof renderExtras === "function")
        renderExtras();
    if (novos) {
        save();
        toast(novos > 1 ? `${novos} momentos novos de Jane & Lisbon` : "Momento novo de Jane & Lisbon desbloqueado");
    }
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
    return; document.querySelectorAll(".jlquando[data-libera]").forEach(el => { const d = el.dataset.libera; if (d <= today())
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
