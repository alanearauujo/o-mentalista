"use strict";
/* ===== Gerador de casos aleatórios ===== */
const NM = [["Adam Holt", "m"], ["Brenda Shaw", "f"], ["Caleb Ross", "m"], ["Diane Mercer", "f"], ["Ethan Ward", "m"], ["Fiona Lake", "f"], ["Gavin Price", "m"], ["Helen Ortega", "f"], ["Ivan Cole", "m"], ["Julia Banks", "f"], ["Kevin Doyle", "m"], ["Laura Quinn", "f"], ["Miles Grant", "m"], ["Nora Pike", "f"], ["Oscar Lane", "m"], ["Paula Reyes", "f"], ["Ryan Stone", "m"], ["Sofia Marsh", "f"], ["Trent Hale", "m"], ["Vera Knox", "f"]];
const RL = [["sócio da vítima", "sócia da vítima"], ["sobrinho da vítima", "sobrinha da vítima"], ["motorista particular", "motorista particular"], ["chef da casa", "chef da casa"], ["assistente pessoal", "assistente pessoal"], ["ex-marido da vítima", "ex-mulher da vítima"], ["vizinho da vítima", "vizinha da vítima"], ["contador da família", "contadora da família"], ["personal trainer", "personal trainer"], ["jardineiro da propriedade", "jardineira da propriedade"]];
const PL = ["uma mansão em Napa", "um hotel em Lake Tahoe", "uma fazenda de amêndoas no vale", "um iate em San Diego", "uma galeria de arte em Sacramento", "um rancho perto de Fresno", "um cassino em Reno", "uma casa de praia em Malibu"];
const RMS = ["biblioteca", "adega", "estufa", "escritório", "garagem", "cozinha", "sala de música"];
const MT = [["Com um castiçal", "pancada na cabeça com objeto de metal. O castiçal do salão sumiu."], ["Com veneno no chá", "envenenamento. A xícara da vítima tinha resíduo de cianeto."], ["Com uma corda", "estrangulamento. Há marcas de corda no pescoço."], ["Com um tiro", "disparo à queima-roupa. A arma não foi encontrada."], ["Empurrado da escada", "queda da escada, com marcas de empurrão nas costas."], ["Com uma faca de cozinha", "ferimento de faca. Falta uma faca no faqueiro."]];
const MV = [["Herança", "Testamento novo: {c} fica com quase tudo."], ["Dívida", "Notas promissórias: {c} devia uma fortuna à vítima."], ["Chantagem", "Cartas da vítima ameaçando contar um segredo de {c}."], ["Ciúme", "Fotos de {c} seguindo a vítima e o novo par dela."], ["Vingança", "Processo antigo: a vítima levou {c} à falência."], ["Demissão", "E-mail da vítima: {c} seria demitido na segunda-feira."]];
const ELS = ["num bar no centro", "na casa da minha mãe", "no cinema", "na academia", "num jantar de negócios"];
const TR = ["um fio de cabelo", "uma pegada de sapato", "uma impressão digital", "um botão do casaco"];
const TL = { m: ["Responde rápido demais, como quem ensaiou.", "Cruza os braços e desvia o olhar para a porta.", "Repete a pergunta antes de responder, ganhando tempo.", "Toca o pescoço sem perceber.", "Sorri na hora errada."], d: ["Faz uma pausa longa antes de falar.", "Muda de assunto rápido demais.", "Olha para outro suspeito antes de responder.", "Mexe no relógio sem parar."], v: ["Lembra de detalhes pequenos sem esforço.", "Ombros soltos, olhar firme.", "A voz falha de cansaço, não de medo.", "Responde e espera a próxima pergunta, tranquilo."] };
function genCase() {
    const r = a => a[Math.random() * a.length | 0], [v, c, a, b] = shuf(NM).slice(0, 4), roles = shuf(RL).slice(0, 4).map((x, i) => x[[v, c, a, b][i][1] === "f" ? 1 : 0]);
    const place = r(PL), room = r(RMS), h = 19 + (Math.random() * 4 | 0), mt = shuf(MT), mv = shuf(MV), meth = mt[0], mot = mv[0];
    const fn = p => p[0].split(" ")[0], cn = c[0], an = a[0], bn = b[0], tl = k => r(TL[k]);
    const ev = [["laudo", "Laudo do legista", `Morte entre ${h}h e ${h + 1}h: ${meth[1]}`], ["cam", "Câmera da entrada", `${cn} entra às ${h}h05 e sai às ${h}h50.`], ["trace", `Perícia na ${room}`, `${(t => t[0].toUpperCase() + t.slice(1))(r(TR))} de ${cn}.`], ["motivo", "Documento achado", mot[1].replace("{c}", cn)], ["recibo", "Recibo", `${an} pagou uma conta ${r(["num restaurante", "numa farmácia", "num posto"])} da cidade às ${h}h30.`], ["janela", `Janela da ${room}`, "Aberta, sem nenhuma marca de arrombamento."]];
    const cst = shuf([
        { s: `Passei a noite toda ${r(ELS)}. Nem apareci aqui.`, k: "m", e: "cam", x: `A câmera mostra ${fn(c)} entrando às ${h}h05.` },
        { s: `Nunca entrei na ${room}.`, k: "m", e: "trace", x: `A perícia achou vestígios de ${fn(c)} na ${room}.` },
        { s: `Eu não ganhava nada com a morte de ${fn(v)}.`, k: "m", e: "motivo", x: "O documento mostra exatamente o que ganhava." },
        { s: `${fn(a)} vivia brigando com ${fn(v)}.`, k: "d", x: "Acusação solta, sem nada que confirme ou desminta." }
    ]).slice(0, 3);
    if (!cst.some(s => s.k === "m"))
        cst[0] = { s: `Nunca entrei na ${room}.`, k: "m", e: "trace", x: `A perícia achou vestígios de ${fn(c)} na ${room}.` };
    const people = shuf([
        { n: cn, r: roles[1], st: cst },
        { n: an, r: roles[2], st: shuf([{ s: `Às ${h}h30 eu estava resolvendo umas coisas na cidade.`, k: "v", x: "O recibo confirma onde estava." }, { s: `${fn(v)} e eu éramos muito próximos.`, k: "d", x: "Pode ser verdade, pode ser teatro. Não há prova." }]) },
        { n: bn, r: roles[3], st: [{ s: "Cheguei depois que a polícia já estava aqui.", k: "v", x: "Os policiais confirmam a chegada." }, { s: `Ouvi uma discussão vindo da ${room}.`, k: "v", x: `Bate com a hora e o lugar do crime.` }] }
    ]);
    people.forEach(p => p.st.forEach(s => s.tell = tl(s.k)));
    return { id: "rand", rand: true, t: `Caso aleatório · ${place.replace(/^uma? /, "")}`,
        intro: `A vítima é ${v[0]}, ${roles[0]}. O corpo foi encontrado na ${room} de ${place}. Três pessoas estavam por perto.`,
        ev: shuf(ev), people,
        acc: [["Quem", [cn, an, bn]], ["Como", [meth[0], mt[1][0], mt[2][0]]], ["Por quê", [mot[0], mv[1][0], mv[2][0]]]],
        out: `${cn} cometeu o crime. Motivo: ${mot[0].toLowerCase()}. ${fn(a)} e ${fn(b)} só estavam no lugar errado.` };
}
$("goRand").onclick = () => openCase(casoAleatorio());
$("goSurv").onclick = () => { last = "surv"; newGame("surv"); };
