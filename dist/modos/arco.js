"use strict";
/* ===== Arco Jane & Lisbon: slow burn em capítulos liberados por data =====
   Cada escolha pode mudar o VÍNCULO entre os dois, que vale de um capítulo para o
   outro. Os finais de cada capítulo dependem do vínculo acumulado.
   Para publicar uma atualização: escreva um capítulo novo em ARCO com a data em
   "libera". Antes da data, ele aparece trancado, com contagem regressiva e teaser. */
const VINCULO_MAX = 16;
const ARCO = [
    {
        id: "jl1", n: 1, arco: true, libera: "2026-12-15", titulo: "Um pônei no estacionamento", ponto: "Lisbon",
        resumo: "É o aniversário de Lisbon, e ela fez questão de que ninguém soubesse.", pistas: {},
        nos: {
            inicio: { l: "escritorio", f: [["Narrador", "CBI, fim de expediente. É o seu aniversário, e você fez questão de que ninguém soubesse."], ["Lisbon (pensando)", "Mais um ano. Mais uma pilha de relatórios. Perfeito."], ["Jane", "Lisbon, tem um minuto? Uma coisa no estacionamento precisa da sua atenção."], ["Lisbon", "Se for outro suspeito trancado no meu carro, Jane..."]], e: [{ t: "Ir até o estacionamento", ir: "estac" }, { t: "Dizer que está ocupada", ir: "ocupada" }] },
            ocupada: { l: "escritorio", f: [["Lisbon", "Estou ocupada."], ["Jane", "Você está fingindo que está ocupada. É diferente. Está virando a mesma página há dez minutos."], ["Lisbon", "...Cinco minutos."]], ir: "estac" },
            estac: { l: "estacionamento", f: [["Narrador", "No meio do estacionamento, amarrado num poste, um pônei branco mastiga a grama do canteiro."], ["Lisbon", "Jane. Isso é um cavalo."], ["Jane", "É um pônei. Você me contou uma vez que pedia um pônei todo aniversário quando era criança. E nunca ganhou."]], e: [{ t: "Rir, apesar de tudo", ir: "riso", v: 1 }, { t: "Lembrar que é proibido animal no estacionamento", ir: "regra" }, { t: "Perguntar como ele lembrou disso", ir: "sabia", v: 2 }] },
            riso: { l: "estacionamento", f: [["Narrador", "Você ri. Não a risada educada do escritório: a outra, que ninguém do CBI ouviu ainda."], ["Jane", "Pronto. Era só isso que eu queria."]], ir: "fim" },
            regra: { l: "estacionamento", f: [["Lisbon", "Isso fere umas quatro normas."], ["Jane", "Cinco. Contei no caminho."], ["Lisbon (pensando)", "Ele lembrou. De uma coisa que eu disse uma vez, anos atrás, quase sem querer."]], ir: "fim" },
            sabia: { l: "estacionamento", f: [["Lisbon", "Eu contei isso uma única vez. Num carro, às duas da manhã, quase dormindo."], ["Jane", "Eu presto atenção, Lisbon. Principalmente em você."], ["Narrador", "Ele diz isso como quem comenta o tempo. Você passa o resto da noite pensando na frase."]], ir: "fim" },
            fim: { l: "estacionamento", se: { vinc: 2, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "estacionamento", fim: { tipo: "bom", selo: "GUARDADO", t: "A foto no monitor", x: "O pônei foi devolvido no dia seguinte, com um bilhete de desculpas para o zelador. A foto dele, porém, ficou presa no canto do seu monitor. Jane notou. Não disse nada. Sorriu." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "ARQUIVADO", t: "Normas e pôneis", x: "O pônei foi devolvido e você escreveu um relatório de duas páginas sobre animais em área federal. Jane leu o relatório inteiro, rindo. Você também, depois, sozinha." } },
        },
    },
    {
        id: "jl2", n: 2, arco: true, libera: "2026-12-17", titulo: "Chá às três da manhã", ponto: "Lisbon",
        resumo: "Uma tocaia na chuva. O suspeito não aparece. A conversa vai para onde não devia.", teaser: "Uma tocaia, um carro apertado e uma pergunta que você nunca teve coragem de fazer.", pistas: {},
        nos: {
            inicio: { l: "chuva", f: [["Narrador", "Tocaia numa rua vazia de Sacramento. O suspeito não aparece há quatro horas, e a chuva não para."], ["Jane", "Você trouxe café, eu trouxe chá. Podíamos fingir que é um encontro."], ["Lisbon", "Não podíamos."], ["Jane", "Já estamos fingindo que é uma tocaia."]], e: [{ t: "Rir da piada", ir: "piada", v: 1 }, { t: "Mandar ele ficar quieto e vigiar a porta", ir: "quieto" }] },
            piada: { l: "chuva", f: [["Lisbon", "Você é impossível."], ["Jane", "Você me diz isso há anos. Começo a achar que é um elogio."]], ir: "conversa" },
            quieto: { l: "chuva", f: [["Narrador", "Silêncio. Só a chuva no teto do carro. Dez minutos depois, é você quem fala primeiro."]], ir: "conversa" },
            conversa: { l: "chuva", f: [["Lisbon", "Por que você ainda usa a aliança, Jane?"], ["Narrador", "Ele demora para responder. Gira o anel no dedo, devagar."]], e: [{ t: "Esperar a resposta, sem pressa", ir: "espera", v: 2 }, { t: "Pedir desculpas e mudar de assunto", ir: "desculpa" }] },
            espera: { l: "chuva", f: [["Jane", "Porque tirar seria dizer que acabou. E eu não sei se tenho permissão para isso. Ainda."], ["Lisbon (pensando)", "Ainda. Ele disse ainda."], ["Narrador", "Ele vira o rosto para você. A distância entre os bancos parece menor do que era uma hora atrás."]], ir: "interrompe" },
            desculpa: { l: "chuva", f: [["Lisbon", "Desculpa. Não é da minha conta."], ["Jane", "Tudo bem. Um dia eu te conto. Prometo."]], ir: "interrompe" },
            interrompe: { l: "chuva", f: [["Narrador", "Uma luz acende no prédio da frente. O suspeito sai pela porta lateral."], ["Lisbon", "É ele. Vamos."], ["Jane", "Claro. Bem na hora."]], se: { vinc: 4, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "QUASE", t: "Três linhas no relatório", x: "O suspeito foi preso antes do amanhecer. No relatório, a tocaia ocupa três linhas. Na sua memória, ocupa muito mais." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "SÓ UMA TOCAIA", t: "Só uma tocaia", x: "O suspeito foi preso. Jane dormiu no sofá do CBI, como sempre. Você ficou olhando para a aliança dele mais tempo do que devia." } },
        },
    },
    {
        id: "jl3", n: 3, arco: true, libera: "2026-12-20", titulo: "De guarda", ponto: "Jane",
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
            final: { l: "hospital", se: { vinc: 6, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "amanhecer", fim: { tipo: "bom", selo: "DE GUARDA", t: "Café para três", x: "Cho apareceu de manhã com café. Encontrou Jane dormindo na poltrona e Lisbon fingindo que lia um relatório. Cho não disse nada. Cho nunca diz nada. Mas sorriu, o que é raro." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "RECADO", t: "Um bilhete na mesa", x: "Lisbon teve alta no dia seguinte. Na mesa dela havia um pacote de chá e um bilhete: \"Da próxima vez, espere o reforço. J.\"" } },
        },
    },
    {
        id: "jl4", n: 4, arco: true, libera: "2026-12-24", titulo: "Sob o visco", ponto: "Lisbon",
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
            final: { l: "festa", se: { vinc: 8, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "festa", fim: { tipo: "bom", selo: "SOB O VISCO", t: "O melhor silêncio do ano", x: "Na saída, ele te acompanhou até o carro. Vocês ficaram um tempo parados no estacionamento, sem dizer nada. Foi o melhor silêncio do ano." } },
            fimLeve: { l: "escritorio", fim: { tipo: "medio", selo: "PONCHE RUIM", t: "Ninguém comentou", x: "A festa acabou cedo, como sempre. No dia seguinte, ninguém comentou o visco. Todo mundo pensou nele." } },
        },
    },
    {
        id: "jl5", n: 5, arco: true, libera: "2026-12-31", titulo: "O que não foi dito", ponto: "Lisbon",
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
            telefone: { l: "telhado", f: [["Jane", "...Alô?"], ["Narrador", "Ele escuta por cinco segundos. O sorriso some. Os fogos explodem sobre Sacramento, e ele nem olha para cima."], ["Jane", "Era ele. Ele sabe onde a gente está, Lisbon."]], se: { vinc: 12, sim: "fimBom", nao: "fimLeve" } },
            fimBom: { l: "telhado", fim: { tipo: "bom", selo: "CONTINUA", t: "Ele não soltou a sua mão", x: "Vocês não chegaram a dizer. Mas, enquanto desciam as escadas correndo, ele não soltou a sua mão. O próximo capítulo chega em janeiro." } },
            fimLeve: { l: "telhado", fim: { tipo: "medio", selo: "CONTINUA", t: "Ficou no telhado", x: "Vocês desceram correndo, cada um com o celular na mão. O que ia ser dito ficou no telhado, esperando. O próximo capítulo chega em janeiro." } },
        },
    },
    {
        id: "jl6", n: 6, arco: true, libera: "2027-01-10", titulo: "Tyger, tyger", ponto: "?",
        resumo: "Quem ligou à meia-noite?", teaser: "Quem ligou à meia-noite? E o que Jane ia dizer no telhado?", pistas: {}, nos: {},
    },
];
/* ----- vínculo ----- */
function vinculoTotal() { const a = P.arco || {}; return Object.values(a).reduce((s, v) => s + (Number(v) || 0), 0); }
function nivelVinculo(v) { return v >= 12 ? "Inevitável" : v >= 8 ? "Quase" : v >= 4 ? "Parceiros" : "Colegas"; }
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
function dataBonita(d) { const [a, m, dia] = d.split("-").map(Number); return `${dia} de ${MESES[m - 1]}${a !== new Date().getFullYear() ? " de " + a : ""}`; }
function faltaPara(d) {
    const [a, m, dia] = d.split("-").map(Number), alvo = new Date(a, m - 1, dia).getTime(), ms = alvo - Date.now();
    if (ms <= 0)
        return "disponível";
    const dd = Math.floor(ms / 864e5), hh = Math.floor(ms % 864e5 / 36e5), mm = Math.floor(ms % 36e5 / 6e4);
    return dd ? `em ${dd}d ${hh}h` : hh ? `em ${hh}h ${mm}min` : `em ${mm}min`;
}
/* ----- momentos: cenas curtas desbloqueadas jogando os outros modos ----- */
const MOMENTOS = [
    { id: "sofa", t: "O sofá", cond: "Jogue qualquer partida", ok: () => P.stats.games >= 1, f: [["Narrador", "Duas da manhã. Jane dorme no sofá de couro do CBI, de sapato e tudo."], ["Lisbon (pensando)", "Ele vai pegar um resfriado."], ["Narrador", "Você joga o seu casaco por cima dele e apaga a luz. De manhã, o casaco está dobrado na sua cadeira, com um chá ao lado."]] },
    { id: "casos", t: "Ele resolve casos", cond: "Resolva um caso na sala de interrogatório", ok: () => Object.keys(P.inv || {}).length > 0 || P.rand > 0, f: [["Minelli", "Teresa, por que esse homem ainda trabalha aqui?"], ["Lisbon", "Ele resolve casos, senhor."], ["Narrador", "Do outro lado do vidro, Jane faz um joinha. Você finge que não viu."]] },
    { id: "cafe", t: "Café ou chá", cond: "Receba a recompensa de uma missão do dia", ok: () => (P.stats.missions || 0) >= 1, f: [["Jane", "Você toma o café sem açúcar porque acha que açúcar é fraqueza."], ["Lisbon", "Eu tomo sem açúcar porque gosto."], ["Narrador", "No dia seguinte, tem um sachê de açúcar ao lado da sua xícara. Você usa. Não conta para ninguém."]] },
    { id: "trinta", t: "Trinta dias no comando", cond: "Fique 30 dias como Lisbon no comando", ok: () => !!P.ach.lis30, f: [["Jane", "Trinta dias sem eu ser suspenso. Isso é um recorde, não é?"], ["Lisbon", "É. E a culpa é minha."], ["Jane", "Eu sei. Obrigado."]] },
    { id: "pistas", t: "Caderno de pistas", cond: "Resolva uma cena do crime", ok: () => Object.keys(P.cenas || {}).length > 0, f: [["Narrador", "No caderno de Jane, entre anotações sobre o caso, tem uma linha fora de lugar."], ["Lisbon", "\"L. odeia quando eu toco nas provas. Tocar menos.\" Jane, o que é isso?"], ["Jane", "Uma lista de melhorias pessoais. Está indo bem, não acha?"]] },
    { id: "moeda", t: "A moeda", cond: "Vença 5 rodadas da Mão rápida", ok: () => (P.best.shell || 0) >= 5, f: [["Jane", "Escolha uma xícara."], ["Narrador", "Você escolhe. A moeda está lá. Ele não estava esperando que você acertasse."], ["Jane", "Ninguém nunca acerta."], ["Lisbon", "Eu presto atenção, Jane. Principalmente em você."]] },
    { id: "alianca", t: "A aliança", cond: "Chegue a 5 de vínculo no arco", ok: () => vinculoTotal() >= 5, f: [["Narrador", "Numa manhã qualquer, Jane gira a aliança no dedo enquanto lê o jornal. Ele percebe que você está olhando."], ["Jane", "Ainda não, Lisbon."], ["Lisbon", "Eu não disse nada."], ["Jane", "Eu sei. Obrigado por isso também."]] },
    { id: "fogos", t: "Meia-noite", cond: "Termine o capítulo 5 do arco", ok: () => (P.arco || {}).jl5 !== undefined, f: [["Lisbon (pensando)", "Eu queria ter ouvido o resto da frase."], ["Narrador", "Na sua mesa, uma xícara de chá. No pires, um papel dobrado, com a letra dele:"], ["Jane", "\"Eu termino a frase. Prometo.\""]] },
];
/* ----- falas entre os dois depois de fechar um caso, conforme o vínculo ----- */
const FALAS = {
    baixo: [["Lisbon", "Bom trabalho. Agora vai lá pedir desculpas para o suspeito que você hipnotizou."], ["Jane", "Mais um caso, Lisbon. Você me deve um chá."], ["Lisbon", "Da próxima vez, avisa antes de fingir que é vidente."], ["Jane", "Você ficou com a parte chata do relatório de novo. Que pena."], ["Lisbon", "Não sorria assim, Jane. Ainda estou brava com você."]],
    medio: [["Jane", "Você viu a pista antes de mim. Não conte para ninguém."], ["Lisbon", "Jantar? Não, Jane. Hambúrguer na esquina, que é diferente."], ["Jane", "Formamos uma boa dupla. Você bate na porta, eu entro pela janela."], ["Lisbon", "Obrigada por hoje. Não se acostuma."], ["Jane", "Chá? Já está pronto. Na sua mesa. Do jeito que você não admite que gosta."]],
    alto: [["Jane", "Quando isso tudo acabar, Lisbon, eu tenho uma pergunta para te fazer."], ["Lisbon", "Você não precisa me esperar terminar o relatório. Mas eu gosto quando espera."], ["Jane", "Caso encerrado. Agora só falta um."], ["Lisbon", "Se você sumir de novo sem avisar, eu mesma te prendo."], ["Jane", "Você me olhou desse jeito na sala de interrogatório. O suspeito achou que era para ele."]],
};
function falaJL() {
    const v = vinculoTotal(), lista = FALAS[v >= 10 ? "alto" : v >= 4 ? "medio" : "baixo"], [q, t] = lista[Math.random() * lista.length | 0];
    return `<div class="jlfala">${ico(q === "Jane" ? "tea" : "cross")}<p><b>${esc(q)}</b> ${esc(t)}</p></div>`;
}
/* ----- tela do arco no menu ----- */
function renderArco() {
    const v = vinculoTotal(), a = P.arco || {};
    $("jlVinc").textContent = String(v);
    $("jlNivel").textContent = nivelVinculo(v);
    requestAnimationFrame(() => $("jlFio").style.width = Math.min(100, v / VINCULO_MAX * 100) + "%");
    $("jlCaps").innerHTML = ARCO.map(c => {
        const aberto = !c.libera || c.libera <= today(), feito = a[c.id] !== undefined, tem = !!c.nos.inicio;
        const fins = P.historia?.[c.id] ? Object.keys(P.historia[c.id].fins).map(f => c.nos[f]?.fim?.selo).filter(Boolean) : [];
        if (!aberto || !tem)
            return `<div class="jlcap tranc"><span class="jln">${c.n}</span><div><b>${esc(c.titulo)}</b><small>${esc(c.teaser || c.resumo)}</small></div><span class="jlquando" data-libera="${c.libera}">${aberto ? "em breve" : "Chega " + faltaPara(c.libera)}</span></div>`;
        return `<button class="jlcap ${feito ? "feito" : "novo"}" data-cap="${c.id}"><span class="jln">${c.n}</span><div><b>${esc(c.titulo)}</b><small>${esc(c.resumo)} Ponto de vista: ${esc(c.ponto)}.</small></div><span class="jlquando">${feito ? esc(fins.join(" · ") || "Lido") : "Novo"}</span></button>`;
    }).join("");
    let novos = 0;
    P.momentos = P.momentos || {};
    $("jlMom").innerHTML = MOMENTOS.map(m => {
        const ok = m.ok();
        if (ok && !P.momentos[m.id]) {
            P.momentos[m.id] = 1;
            novos++;
        }
        return ok ? `<button class="jlmom" data-m="${m.id}">${ico("tea")}<b>${esc(m.t)}</b></button>` : `<div class="jlmom tranc">${ico("lock")}<b>${esc(m.t)}</b><small>${esc(m.cond)}</small></div>`;
    }).join("");
    $("jlMomN").textContent = `${MOMENTOS.filter(m => m.ok()).length}/${MOMENTOS.length}`;
    if (novos) {
        save();
        toast(novos > 1 ? `${novos} momentos novos de Jane & Lisbon` : "Momento novo de Jane & Lisbon desbloqueado");
    }
}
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
ACH.push(["arco1", "Começou", "Leia o primeiro capítulo de Jane & Lisbon"], ["arcoall", "Em dia", "Leia todos os capítulos já liberados do arco"], ["vinc12", "Inevitável", "Chegue a 12 de vínculo entre Jane e Lisbon"]);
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
