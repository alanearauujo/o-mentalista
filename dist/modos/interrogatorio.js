"use strict";
/* ===== Sala de interrogatório (L.A. Noire + Ace Attorney + Disco Elysium) ===== */
const CASES = [
    { id: "vinho", t: "Caso 1 · Safra vermelha",
        intro: "Gordon Hale, dono de uma vinícola em Napa, foi encontrado morto na própria adega. Lisbon quer saber quem estava lá. Jane só quer prestar atenção.",
        ev: [["laudo", "Laudo do legista", "Morte entre 22h e 23h, por uma pancada com garrafa."], ["cam", "Câmera do portão", "O carro de Marco sai às 21h40 e volta às 22h30."], ["recibo", "Recibo do Bella Vista", "Claire paga o jantar às 22h15, a 40 minutos da vinícola."], ["botas", "Botas de Marco", "Lama vermelha, igual à do chão da adega."], ["contrato", "Contrato de venda", "Gordon vendeu a vinícola ontem. O comprador traz o próprio enólogo."]],
        people: [
            { n: "Claire Hale", r: "Viúva da vítima", st: [
                    { s: "Eu estava jantando com uma amiga no Bella Vista.", k: "v", tell: "Ela lembra do prato, do vinho e do nome do garçom. Detalhe demais para ser inventado.", x: "O recibo confirma o jantar às 22h15, longe da vinícola." },
                    { s: "Gordon e eu estávamos ótimos.", k: "d", tell: "Ela gira a aliança e demora a responder.", x: "Há algo mal resolvido no casamento, mas nada que prove mentira." },
                    { s: "Cheguei em casa depois da meia-noite e já encontrei a polícia.", k: "v", tell: "Voz cansada, olhar firme. Ela só está exausta.", x: "Bate com o horário do jantar e com a distância." }
                ] },
            { n: "Marco Ruiz", r: "Enólogo da vinícola", st: [
                    { s: "Trabalho para o Gordon há dez anos. Ele era como um pai para mim.", k: "v", tell: "Os ombros relaxam quando fala do patrão. A saudade parece real.", x: "O carinho era verdadeiro, o que torna o resto mais triste." },
                    { s: "Saí às nove e quarenta e fui direto para casa.", k: "m", e: "cam", tell: "Ele responde rápido demais, como quem ensaiou o horário.", x: "A câmera mostra que ele voltou às 22h30, dentro do horário da morte." },
                    { s: "Eu nunca desço na adega à noite.", k: "m", e: "botas", tell: "Ele esconde os pés embaixo da cadeira.", x: "A lama vermelha nas botas é do chão da adega." },
                    { s: "Se querem um culpado, olhem para a Claire. Ela odiava o marido.", k: "d", tell: "Ele aponta para Claire antes de qualquer pergunta. Quer mudar de assunto.", x: "É uma acusação sem prova, feita para desviar a atenção." }
                ] }
        ],
        acc: [["Quem", ["Marco Ruiz", "Claire Hale", "Um ladrão de vinhos"]], ["Como", ["Com uma garrafa", "Com veneno no vinho", "Empurrado da escada"]], ["Por quê", ["Ia perder o emprego com a venda", "Ciúme da esposa", "Dívida de jogo"]]],
        out: "Marco voltou para implorar pelo emprego. Gordon disse que o novo dono traria outro enólogo, e a discussão terminou com uma garrafa." },
    { id: "medium", t: "Caso 2 · O último espetáculo",
        intro: "Lionel Price, o médium mais famoso de Sacramento, morreu no camarim meia hora antes do show. Jane conhece bem esse tipo de truque.",
        ev: [["copo", "Copo no camarim", "Tinha veneno, e a borda está manchada de batom vermelho."], ["msg", "Celular da vítima", "Às 19h50, de Dana: \"Precisamos falar do testamento. Agora.\""], ["ingresso", "Ingresso de Victor", "Entrada registrada às 20h30. A morte foi por volta das 20h."], ["ponto", "Ponto eletrônico", "Um fone minúsculo no ouvido de Lionel, ligado à mesa de som."], ["foto", "Foto do ensaio", "Dana nos bastidores, de batom vermelho."]],
        people: [
            { n: "Victor Kane", r: "Cético que desmascarava médiuns", st: [
                    { s: "Esse homem era uma fraude, e eu ia provar isso hoje.", k: "v", tell: "Raiva de cético, não de assassino. Ele não esconde nada.", x: "Ele queria expor Lionel, não matá-lo." },
                    { s: "Só cheguei ao teatro às oito e meia.", k: "v", tell: "Ele mostra o ingresso antes que alguém peça.", x: "O registro da entrada confirma: 20h30." }
                ] },
            { n: "Pete Lowe", r: "Técnico de som", st: [
                    { s: "O Lionel tinha um dom de verdade. Eu vi com meus próprios olhos.", k: "m", e: "ponto", tell: "Ele toca a própria orelha sem perceber, bem onde ficaria um fone.", x: "Era Pete quem soprava as informações pelo ponto eletrônico." },
                    { s: "Não vi ninguém entrar no camarim.", k: "d", tell: "Ele olha para Dana antes de responder.", x: "Ele está protegendo alguém, mas ainda não dá para provar." }
                ] },
            { n: "Dana Price", r: "Irmã e assistente da vítima", st: [
                    { s: "Eu não falava com meu irmão desde a manhã.", k: "m", e: "msg", tell: "Ela aperta o celular contra o peito.", x: "Ela mandou uma mensagem urgente às 19h50." },
                    { s: "Eu nem uso batom.", k: "m", e: "foto", tell: "Ela passa a mão na boca, como se limpasse alguma coisa.", x: "A foto do ensaio mostra Dana de batom vermelho." },
                    { s: "O testamento já deixava tudo para mim de qualquer jeito.", k: "d", tell: "Se o dinheiro já era dela, por que a mensagem urgente?", x: "Suspeito, mas o testamento ainda não está nas mãos da polícia." }
                ] }
        ],
        acc: [["Quem", ["Dana Price", "Pete Lowe", "Victor Kane"]], ["Como", ["Veneno no copo", "Estrangulado", "Tiro durante o show"]], ["Por quê", ["Herança do irmão", "Vingança por ser desmascarado", "Salário atrasado"]]],
        out: "Lionel ia mudar o testamento e deixar tudo para uma instituição. Dana descobriu, levou um copo ao camarim e esqueceu o batom." },
    { id: "joia", t: "Caso 3 · Ponto cego",
        intro: "A joalheria Lumen foi roubada de madrugada e o vigia Hank Moss foi encontrado morto. A vitrine está em pedaços. Para Jane, cena bonita demais.",
        ev: [["alarme", "Registro do alarme", "Desligado às 1h55 com o código da gerência."], ["memo", "Memorando", "O código foi trocado na véspera. Só a gerente e o dono sabem o novo."], ["vidro", "Perícia da vitrine", "O vidro foi quebrado de dentro para fora."], ["extrato", "Extrato bancário", "Nina deve 80 mil dólares a um cassino."], ["bar", "Comanda do bar do Sal", "Theo pagou a conta à 1h40 e pediu um táxi."]],
        people: [
            { n: "Theo Vance", r: "Ex-funcionário demitido", st: [
                    { s: "Fui demitido injustamente, mas não sou ladrão.", k: "v", tell: "Ressentido, mas a raiva é com a demissão, não com o vigia.", x: "A mágoa é real, e ele não tinha o código." },
                    { s: "Na hora eu estava no bar do Sal. Todo mundo me viu.", k: "v", tell: "Ele cita o nome do garçom e o placar do jogo na TV.", x: "A comanda mostra que ele estava lá até 1h40." }
                ] },
            { n: "Nina Cole", r: "Gerente da joalheria", st: [
                    { s: "Alguém deve ter descoberto o código do alarme.", k: "m", e: "memo", tell: "Ela fala do código como quem fala de um detalhe sem importância.", x: "O código tinha mudado na véspera, e só ela e o dono sabiam." },
                    { s: "Os ladrões quebraram a vitrine para entrar.", k: "m", e: "vidro", tell: "Ela descreve a cena como quem decorou um roteiro.", x: "O vidro quebrou de dentro para fora. Alguém já estava lá dentro." },
                    { s: "Minha vida financeira está ótima.", k: "m", e: "extrato", tell: "Ela ri alto demais e muda de assunto.", x: "Ela deve 80 mil a um cassino." },
                    { s: "Eu adorava o Hank. Ele era da família.", k: "d", tell: "A tristeza aparece, mas só quando alguém está olhando.", x: "Pode ser verdade ou teatro. Sem prova, fica a dúvida." }
                ] }
        ],
        acc: [["Quem", ["Nina Cole", "Theo Vance", "Um assaltante desconhecido"]], ["Como", ["Usou o próprio código e forjou o arrombamento", "Entrou pelo telhado", "Arrombou a porta dos fundos"]], ["Por quê", ["Dívida de jogo", "Vingança pela demissão", "Ciúme"]]],
        out: "Nina desligou o alarme com o próprio código e quebrou a vitrine por dentro para parecer assalto. Hank chegou na hora errada." }
];
const LBL = { v: "Verdade", d: "Dúvida", m: "Mentira" };
let IV;
function openCase(id) {
    const c = typeof id === "object" ? id : CASES.find(x => x.id === id), q = [];
    c.people.forEach((p, pi) => p.st.forEach((s, si) => q.push([pi, si])));
    IV = { c, q, i: -1, err: 0, obs: 3, lie: false, tries: 2, sel: [null, null, null], accOpts: c.acc.map(a => shuf(a[1])), phase: "intro" };
    fresh = [];
    show("inv");
    ivDraw();
}
function ivEvs() {
    $("evs").className = "evs" + (IV.lie ? " pick" : "");
    $("evs").innerHTML = `<h3>Provas</h3>${IV.c.ev.map(e => `<button class="ev" data-e="${e[0]}" ${IV.lie ? "" : "tabindex=-1"}><b>${esc(e[1])}</b><span>${esc(e[2])}</span></button>`).join("")}`;
}
function ivDraw() {
    const c = IV.c;
    $("ivT").textContent = c.t;
    $("ivObs").textContent = IV.obs;
    ivEvs();
    const sm = `<svg class="smile" id="ismile" viewBox="0 0 200 200" aria-label="Erros">${[["7", "M100 22c44 0 77 32 77 76s-35 79-79 79S22 143 22 99 56 22 100 22z"], ["9", "M73 70v22M128 68v22"], ["7", "M58 118c12 26 70 30 86-2"]].map((g, i) => `<g class="g ${i < IV.err ? "on" : ""}"><path stroke-width="${g[0]}" d="${g[1]}"/></g>`).join("")}</svg>`;
    if (IV.phase === "intro") {
        $("ivStep").textContent = "Briefing";
        $("ivMain").innerHTML = `<div class="who">${sm}<div><b>Briefing</b><span>${c.people.map(p => esc(p.n)).join(", ")}</span></div></div><div class="quote" style="font-weight:400">${esc(c.intro)}</div><p class="ifb">Três erros e o caso é arquivado. As provas ficam ao lado.</p><button class="next" id="ivGo" style="margin:0">Chamar o primeiro depoimento</button>`;
        return;
    }
    if (IV.phase === "q") {
        const [pi, si] = IV.q[IV.i], p = c.people[pi], s = p.st[si];
        $("ivStep").textContent = `Depoimento ${IV.i + 1}/${IV.q.length}`;
        $("ivMain").innerHTML = `<div class="who">${sm}<div><b>${esc(p.n)}</b><span>${esc(p.r)}</span></div></div><div class="quote">${esc(s.s)}</div><div class="voice" id="voice">${IV.read ? IV.read : ""}</div><div class="tdl"><button class="t" data-k="v">Verdade</button><button class="d" data-k="d">Dúvida</button><button class="l ${IV.lie ? "on" : ""}" data-k="m">Mentira</button></div><div class="tools" style="margin-top:10px"><button class="tool" id="ivObsB" ${IV.obs && !IV.read ? "" : "disabled"}>Leitura fria · 2 dados, precisa de 7+</button></div><p class="ifb" id="ifb">${IV.lie ? "Escolha na lista a prova que desmente o depoimento." : ""}</p>`;
        return;
    }
    if (IV.phase === "acc") {
        $("ivStep").textContent = "Acusação";
        $("ivMain").innerHTML = `<div class="who">${sm}<div><b>Hora de apontar</b><span>Você tem ${IV.tries} tentativa${IV.tries > 1 ? "s" : ""}. O mural só diz quantas estão certas.</span></div></div><div class="acc">${c.acc.map((a, g) => `<div><h4>${a[0]}</h4><div class="bank" data-g="${g}">${IV.accOpts[g].map(o => `<button class="word ${IV.sel[g] === o ? "sel" : ""}" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div></div>`).join("")}</div><div class="tools"><button class="next" id="ivAcc" style="margin:0" ${IV.sel.every(Boolean) ? "" : "disabled"}>Acusar</button></div><p class="ifb" id="ifb">${IV.accMsg || ""}</p>`;
        return;
    }
    const s = IV.stars;
    $("ivMain").innerHTML = `<div class="who">${sm}<div><b>${s ? "Caso encerrado" : "Caso arquivado"}</b><span class="stars">${s ? "★".repeat(s) + "☆".repeat(3 - s) : ""}</span></div></div><div class="quote" style="font-weight:400">${esc(s ? c.out : "O culpado escapou desta vez. O que aconteceu de verdade: " + c.out)}</div><div class="row" style="justify-content:flex-start"><button class="again" id="ivNext">${c.rand ? "Outro caso aleatório" : CASES.find(x => !P.inv[x.id]) ? "Próximo caso" : "Jogar de novo"}</button><button class="home" id="ivBack">Menu</button></div>`;
}
function ivAnswer(k, ev) {
    const [pi, si] = IV.q[IV.i], s = IV.c.people[pi].st[si], ok = k === s.k && (k !== "m" || ev === s.e);
    IV.lie = false;
    ivEvs();
    document.querySelectorAll(".tdl button").forEach(b => { b.disabled = true; b.classList.remove("on"); });
    $("ivObsB").disabled = true;
    if (ok) {
        SFX.ok();
        $("ifb").innerHTML = `<b>Certo, ${LBL[s.k].toLowerCase()}.</b> ${esc(s.x)}`;
    }
    else {
        IV.err++;
        SFX.bad();
        const f = $("flash");
        f.classList.remove("go");
        void f.offsetWidth;
        f.classList.add("go");
        setSmile("ismile", IV.err, true);
        const why = k === "m" && s.k === "m" ? "A mentira existe, mas essa prova não a desmente." : `Era ${LBL[s.k].toLowerCase()}.`;
        $("ifb").innerHTML = `<b>Não.</b> ${why} ${esc(s.x)}`;
    }
    const end = IV.err >= 3;
    $("ifb").insertAdjacentHTML("afterend", `<button class="next" id="ivNxt" style="margin:8px 0 0">${end ? "Ver o desfecho" : IV.i === IV.q.length - 1 ? "Ir para a acusação" : "Próximo depoimento"}</button>`);
    $("ivNxt").focus();
}
function ivFinish(stars) {
    IV.stars = stars;
    IV.phase = "end";
    P.stats.games++;
    if (stars) {
        if (IV.c.rand) {
            P.rand++;
            if (P.rand >= 5)
                unlock("rand5");
        }
        else
            P.inv[IV.c.id] = Math.max(P.inv[IV.c.id] || 0, stars);
        track("caso", 1);
        setTimeout(() => gain(50 + stars * 20, 10 + stars * 5, $("ivMain")), 500);
        unlock("caso1");
        if (!IV.err)
            unlock("olho");
        if (CASES.every(c => P.inv[c.id]))
            unlock("casos");
        SFX.win();
        setTimeout(confetti, 300);
    }
    else
        SFX.lose();
    unlock("primeiro");
    save();
    ivDraw();
    if (stars)
        $("ivMain").insertAdjacentHTML("beforeend", falaJL());
    const st = document.createElement("span");
    $("ivMain").prepend(st);
    stamp(st, stars ? "CASO ENCERRADO" : "ARQUIVADO", !!stars);
    st.style.marginBottom = "12px";
}
$("ivMain").onclick = e => {
    const t = e.target.closest("button");
    if (!t || t.disabled)
        return;
    if (t.id === "ivGo") {
        IV.phase = "q";
        IV.i = 0;
        IV.read = "";
        SFX.click();
        return ivDraw();
    }
    if (t.dataset.k) {
        if (t.dataset.k === "m") {
            IV.lie = !IV.lie;
            ivDraw();
            return;
        }
        return ivAnswer(t.dataset.k);
    }
    if (t.id === "ivObsB") {
        const a = 1 + Math.random() * 6 | 0, b = 1 + Math.random() * 6 | 0, [pi, si] = IV.q[IV.i], s = IV.c.people[pi].st[si];
        IV.obs--;
        track("leitura", 1);
        IV.read = a + b >= 7 ? `<i>Leitura fria [${a}+${b}=${a + b}, sucesso]:</i> ${esc(s.tell)}` : `<i>Leitura fria [${a}+${b}=${a + b}, falhou]:</i> O rosto não entrega nada desta vez.`;
        (a + b >= 7 ? SFX.ok : SFX.click)();
        return ivDraw();
    }
    if (t.id === "ivNxt") {
        if (IV.err >= 3)
            return ivFinish(0);
        IV.i++;
        IV.read = "";
        if (IV.i >= IV.q.length)
            IV.phase = "acc";
        return ivDraw();
    }
    if (t.dataset.o !== undefined) {
        const g = +t.closest(".bank").dataset.g;
        IV.sel[g] = t.dataset.o;
        SFX.click();
        return ivDraw();
    }
    if (t.id === "ivAcc") {
        const n = IV.c.acc.reduce((s, a, g) => s + (IV.sel[g] === a[1][0]), 0);
        if (n === 3) {
            if (IV.tries === 2)
                unlock("veredito");
            return ivFinish(Math.max(1, 3 - IV.err - (2 - IV.tries)));
        }
        IV.tries--;
        SFX.bad();
        if (!IV.tries)
            return ivFinish(0);
        IV.accMsg = `${n} de 3 estão certas. Pense de novo.`;
        return ivDraw();
    }
    if (t.id === "ivNext") {
        if (IV.c.rand)
            return openCase(casoAleatorio());
        const n = CASES.find(x => !P.inv[x.id]) || IV.c;
        return openCase(n.id);
    }
    if (t.id === "ivBack") {
        renderMenu();
        show("menu");
    }
};
$("evs").onclick = e => { const b = e.target.closest(".ev"); if (b && IV.lie && IV.phase === "q")
    ivAnswer("m", b.dataset.e); };
$("ivQuit").onclick = () => { renderMenu(); show("menu"); };
$("cases").onclick = e => { const b = e.target.closest(".file"); if (b)
    openCase(b.dataset.c); };
