/* ===== Modo história =====
   Capítulos curtos em formato de romance visual: falas com efeito de máquina
   de escrever, escolhas que mudam a confiança de Lisbon e as pistas anotadas,
   e finais diferentes conforme o que o jogador fez. Um dos capítulos é contado
   do ponto de vista de Teresa Lisbon.
   Os personagens aparecem pelos emblemas, sem retratos. */

interface Escolha { t: string; ir: string; c?: number; p?: string; /** muda o vínculo entre Jane e Lisbon (arco) */ v?: number }
interface Condicao { pistas?: number; conf?: number; /** vínculo acumulado mínimo */ vinc?: number; sim: string; nao: string }
interface NoHistoria { /** expressão do avatar do jogador neste trecho: 0 sorriso, 1 sério, 2 desconfiado, 3 surpreso */ ex?: number; l: string; f?: [string, string][]; e?: Escolha[]; ir?: string; se?: Condicao; fim?: { t: string; x: string; tipo: "bom" | "medio" | "ruim"; selo?: string } }
interface Capitulo { id: string; n: number; titulo: string; resumo: string; ponto: string; pistas: Record<string, string>; nos: Record<string, NoHistoria>; /** arco Jane & Lisbon */ arco?: boolean; /** data de liberação AAAA-MM-DD */ libera?: string; teaser?: string;
  /** arquivo não exibido (side quest) */ extra?: boolean; /** o avatar do jogador entra na cena */ avatar?: boolean; /** nome do medidor no lugar de "Confiança de Lisbon" */ medidor?: string; /** o que falta para liberar; vazio = liberado */ requer?: () => string; aviso?: string }

const CAPITULOS: Capitulo[] = [
  {
    id: "safra", n: 1, titulo: "Safra amarga", ponto: "Jane e Lisbon",
    resumo: "Um dono de vinícola aparece morto entre os barris em Napa.",
    pistas: { movido: "O corpo foi movido", venda: "A vinícola ia ser vendida", barril: "O barril 12 foi aberto à noite" },
    nos: {
      inicio: { l: "vinha", f: [["Narrador", "Napa, seis da manhã. Paul Castellan, dono da vinícola Castellan, foi encontrado morto entre os barris."], ["Lisbon", "Jane, sem truques hoje. O xerife daqui já acordou de mau humor."], ["Jane", "Truques? Eu vim pelas uvas. Dizem que o café da manhã aqui é líquido."]], ir: "adega" },
      adega: { l: "adega", f: [["Narrador", "A adega cheira a carvalho e a vinho derramado."], ["Lisbon", "Por onde você quer começar?"]], e: [{ t: "Examinar o corpo com Cho", ir: "corpo" }, { t: "Conversar com a viúva, Elena", ir: "viuva" }, { t: "Provar o vinho dos barris", ir: "vinho", c: -1, p: "barril" }] },
      corpo: { l: "adega", f: [["Cho", "Pancada na nuca. Nenhum sinal de luta aqui."], ["Jane", "Porque não foi aqui. Olhe os sapatos dele: lama vermelha. O chão desta adega é cinza."], ["Lisbon", "Então ele foi trazido para cá depois."]], e: [{ t: "Anotar e seguir", ir: "escritorio", p: "movido" }] },
      viuva: { l: "casa", f: [["Elena", "O Paul era um homem bom. Quem faria uma coisa dessas?"], ["Jane (pensando)", "Ela chora com o rosto, mas os ombros estão relaxados."]], e: [{ t: "Lisbon pressiona Elena", ir: "viuvaDura" }, { t: "Deixar Jane fazer uma leitura fria", ir: "viuvaLeitura", c: 1, p: "venda" }] },
      viuvaDura: { l: "casa", f: [["Lisbon", "Onde a senhora estava ontem à noite, entre dez e meia-noite?"], ["Elena", "Daqui para frente, só falo com o meu advogado."]], ir: "escritorio" },
      viuvaLeitura: { l: "casa", f: [["Jane", "A senhora sabia que ele ia vender a vinícola, não sabia? E que o comprador traria a própria equipe."], ["Elena", "Ele contou ontem, no jantar. O Tom, nosso enólogo, saiu batendo a porta."]], ir: "escritorio" },
      vinho: { l: "adega", f: [["Lisbon", "Sério, Jane? Numa cena de crime?"], ["Jane", "O barril 12 foi aberto ontem à noite. O lacre ainda está úmido, e alguém tentou limpar a torneira."], ["Lisbon", "...Anota isso, Cho."]], ir: "escritorio" },
      escritorio: { l: "escritorio", f: [["Rigsby", "Chefe, o enólogo, Tom Ruiz, diz que passou a noite em casa."], ["Van Pelt", "Mas o celular dele conectou na antena da vinícola às 23h10."], ["Lisbon", "Isso basta para trazer ele."], ["Jane", "Basta para ele chamar um advogado."]], e: [{ t: "Prender Tom agora", ir: "pressa" }, { t: "Deixar Jane armar uma cilada", ir: "cilada", c: 1 }] },
      pressa: { l: "escritorio", f: [["Narrador", "Tom é levado algemado. Na sala de interrogatório, ele só repete que estava em casa."]], se: { pistas: 3, sim: "fimMedio", nao: "fimRuim" } },
      cilada: { l: "adega", f: [["Jane", "Amanhã cedo a perícia vai abrir o barril 12. Disseram que tem algo estranho lá dentro."], ["Lisbon", "Se der errado, é você que explica ao xerife."]], e: [{ t: "Esperar escondidos na adega", ir: "espera" }, { t: "Deixar só Cho de vigia e ir dormir", ir: "cho", c: -1 }] },
      espera: { l: "noite", f: [["Narrador", "Duas da manhã. Passos. O facho de uma lanterna."], ["Narrador", "Tom Ruiz abre a torneira do barril 12 e começa a esvaziá-lo no ralo."], ["Jane", "Ninguém esvazia um barril às duas da manhã por amor ao vinho."], ["Lisbon", "Tom Ruiz, mãos onde eu possa ver."]], se: { pistas: 2, conf: 1, sim: "fimBom", nao: "fimMedio" } },
      cho: { l: "escritorio", f: [["Cho", "Ele apareceu às duas. Eu prendi. Vocês perderam a parte boa."], ["Lisbon", "Da próxima vez eu fico."]], se: { pistas: 2, sim: "fimMedio", nao: "fimRuim" } },
      fimBom: { l: "vinha", fim: { tipo: "bom", t: "Caso encerrado", x: "Tom confessou. Dentro do barril 12 estava a garrafa usada no crime. Paul ia vender a vinícola, e Tom perderia tudo o que construiu ali." } },
      fimMedio: { l: "escritorio", fim: { tipo: "medio", t: "Confissão pela metade", x: "Tom foi preso, mas sem todas as peças o promotor conseguiu só uma acusação menor. Lisbon não disse nada no carro. Jane também não." } },
      fimRuim: { l: "escritorio", fim: { tipo: "ruim", t: "O advogado venceu", x: "Sem provas, Tom saiu pela porta da frente antes do almoço. Jane ofereceu um chá a Lisbon. Ela recusou." } },
    },
  },
  {
    id: "medium", n: 2, titulo: "A médium de Sacramento", ponto: "Jane e Lisbon",
    resumo: "Uma médium famosa sabe onde está o corpo de um empresário. Jane não acredita em visões.",
    pistas: { truque: "Odile usa leitura fria", dinheiro: "Odile recebeu 20 mil dólares", panico: "Gary entrou em pânico" },
    nos: {
      inicio: { l: "escritorio", f: [["Narrador", "CBI, segunda-feira. A médium Madame Odile diz que viu em sonho onde estava o corpo de um empresário desaparecido."], ["Lisbon", "E ela acertou. O corpo estava exatamente onde ela disse."], ["Jane", "Então temos uma suspeita, não uma vidente."]], ir: "salao" },
      salao: { l: "salao", f: [["Odile", "Sinto uma dor antiga em você, senhor Jane. Uma perda."], ["Jane", "Isso funciona com quase todo mundo acima dos trinta. Tente de novo."], ["Odile", "Vejo a letra J."]], e: [{ t: "Devolver a leitura fria", ir: "leitura", p: "truque", c: 1 }, { t: "Fingir que acredita", ir: "finge" }] },
      leitura: { l: "salao", f: [["Jane", "A senhora olhou meu relógio, minha aliança e meus sapatos antes de falar. Eu faço o mesmo: a senhora dorme mal, tem medo de alguém e recebeu dinheiro há pouco tempo."], ["Narrador", "Odile empalidece e derruba a xícara."]], ir: "cbi" },
      finge: { l: "salao", f: [["Lisbon (baixinho)", "Você está se divertindo."], ["Jane", "Estou. E ela também, o que é útil. Gente vaidosa fala demais."]], ir: "cbi" },
      cbi: { l: "escritorio", f: [["Van Pelt", "A conta da Odile recebeu vinte mil dólares de uma empresa de fachada."], ["Rigsby", "E a empresa é do sócio da vítima, Gary Lund."]], e: [{ t: "Confrontar Odile com o extrato", ir: "confronto", p: "dinheiro" }, { t: "Jane organiza uma sessão espírita para Gary", ir: "sessao", p: "dinheiro", c: 1 }] },
      confronto: { l: "salao", f: [["Odile", "Doações acontecem. Os espíritos agradecem."], ["Lisbon", "Isso não vai colar no tribunal."]], se: { pistas: 3, sim: "fimMedio", nao: "fimRuim" } },
      sessao: { l: "velas", f: [["Narrador", "Velas acesas, mãos dadas. Gary Lund está suando frio."], ["Jane", "Gary... o espírito do seu sócio quer saber por que você pagou a médium."]], e: [{ t: "Bater na mesa na hora certa", ir: "panico", p: "panico" }, { t: "Deixar o silêncio trabalhar", ir: "silencio" }] },
      panico: { l: "velas", f: [["Gary", "Eu só paguei para ela dizer onde estava o corpo! Eu não..."], ["Lisbon", "E como você sabia onde estava o corpo, Gary?"]], se: { pistas: 3, conf: 1, sim: "fimBom", nao: "fimMedio" } },
      silencio: { l: "velas", f: [["Narrador", "Trinta segundos de silêncio. Gary aguenta firme."], ["Jane", "Paciência. Os espíritos são lentos."]], ir: "fimMedio" },
      fimBom: { l: "escritorio", fim: { tipo: "bom", t: "Mortos não falam, mas Gary falou", x: "Gary confessou. Pagou Odile para \"encontrar\" o corpo e afastar a suspeita de si. Odile foi acusada de cumplicidade." } },
      fimMedio: { l: "escritorio", fim: { tipo: "medio", t: "Meia verdade", x: "Odile perdeu a clientela, mas Gary ainda não foi acusado. Jane anotou o nome dele num caderno. Lisbon viu." } },
      fimRuim: { l: "salao", fim: { tipo: "ruim", t: "A médium sai sorrindo", x: "Sem provas, Odile deu uma entrevista agradecendo aos espíritos. Jane desligou a TV antes do fim." } },
    },
  },
  {
    id: "lisbon", n: 3, titulo: "Pelos olhos de Lisbon", ponto: "Teresa Lisbon",
    resumo: "Jane sumiu há seis horas. Desta vez, quem decide é você, como Lisbon.",
    pistas: { bilhete: "Bilhete de Jane", placa: "Placa parcial do carro" },
    nos: {
      inicio: { l: "chuva", f: [["Narrador", "Você é Teresa Lisbon. São onze da noite e Jane não atende o telefone há seis horas."], ["Cho", "O carro dele está parado na frente de um motel na estrada 80."]], e: [{ t: "Ir sozinha", ir: "sozinha", c: 1 }, { t: "Levar Cho e Rigsby", ir: "equipe" }] },
      sozinha: { l: "motel", f: [["Narrador", "Quarto 12. A porta está entreaberta. Na mesa, uma xícara de chá ainda morna."], ["Lisbon (pensando)", "Ele esteve aqui há pouco tempo."]], e: [{ t: "Revistar o quarto", ir: "bilhete", p: "bilhete" }, { t: "Chamar reforço pelo rádio", ir: "ponte" }] },
      bilhete: { l: "motel", f: [["Narrador", "Embaixo do pires, um guardanapo dobrado: \"Confie em mim. Rio Vermelho, 6h.\""], ["Lisbon (pensando)", "Típico. Ele pede confiança quando já sumiu."]], ir: "ponte" },
      equipe: { l: "motel", f: [["Rigsby", "Chefe, o recepcionista viu Jane sair com um homem de terno."], ["Cho", "Placa parcial: 7C. A Van Pelt está buscando."]], e: [{ t: "Seguir a pista da placa", ir: "ponte", p: "placa" }] },
      ponte: { l: "madrugada", f: [["Van Pelt", "Achei o carro. Está indo para a ponte do Rio Vermelho."], ["Lisbon (pensando)", "Se eu chegar fazendo barulho, perco a testemunha. Se eu esperar demais, posso perder Jane."]], e: [{ t: "Chegar com a sirene ligada", ir: "sirene", c: -1 }, { t: "Chegar em silêncio e observar", ir: "observa" }] },
      sirene: { l: "madrugada", f: [["Narrador", "O homem de terno foge pela margem. Jane aparece sozinho, molhado e irritado."], ["Jane", "Eu estava a três frases de uma confissão, Lisbon."]], ir: "fimMedio" },
      observa: { l: "madrugada", f: [["Narrador", "Do alto da ponte, você vê Jane conversando com o homem. O homem fala. Jane escuta."]], e: [{ t: "Esperar o sinal de Jane", ir: "sinal" }, { t: "Descer agora", ir: "fimMedio" }] },
      sinal: { l: "madrugada", f: [["Narrador", "Jane coça a orelha. É o sinal que vocês combinaram anos atrás, e que você achava que ele tinha esquecido."], ["Lisbon", "Agora."]], se: { conf: 1, sim: "fimBom", nao: "fimMedio" } },
      fimBom: { l: "amanhecer", fim: { tipo: "bom", t: "Parceiros", x: "O homem era um ex-membro do Visualize, disposto a entregar a seita, e exigia que Jane fosse sozinho. No carro, Jane perguntou como você sabia esperar. Você não respondeu. Ele sorriu mesmo assim." } },
      fimMedio: { l: "amanhecer", fim: { tipo: "medio", t: "Quase", x: "A testemunha fugiu, mas deixou um nome. Jane passou a viagem de volta calado, até dizer: \"Obrigado por ter vindo.\"" } },
    },
  },
];

const FALANTE: Record<string, string> = { "Jane": "tea", "Lisbon": "cross", "Cho": "book", "Rigsby": "flame", "Van Pelt": "laptop", "Narrador": "clip", "Patrick": "eye", "Teresa": "cross", "Tommy": "people", "Annie": "smile", "Alex": "star", "Hightower": "shield", "Minelli": "building", "Carta": "clip", "Você": "eye" };
interface EstadoHistoria { cap: Capitulo; no: string; conf: number; vinc: number; ganho: number; pistas: string[]; fila: [string, string][]; digitando: boolean; timer: number; texto: string }
let HS: EstadoHistoria | null = null;

const todosCapitulos = (): Capitulo[] => [...CAPITULOS, ...(typeof ARCO !== "undefined" ? ARCO : []), ...(typeof EXTRAS !== "undefined" ? EXTRAS : [])];
function abrirCapitulo(id: string) {
  const cap = todosCapitulos().find(c => c.id === id)!;
  if (!liberado(cap.libera)) { toast(`Este capítulo chega em <b>${dataBonita(cap.libera)}</b>`); return; }
  const falta = cap.requer?.(); if (falta) { toast(`Arquivo trancado: ${esc(falta)}`); return; }
  if (typeof statCap === "function" && !emPrevia(cap.libera)) statCap(cap.id);
  const anterior = cap.arco ? ((P as any).arco || {})[cap.id] || 0 : 0;
  HS = { cap, no: "inicio", conf: 0, vinc: vinculoTotal() - anterior, ganho: 0, pistas: [], fila: [], digitando: false, timer: 0, texto: "" };
  fresh = []; show("hist"); $("hsCap").textContent = cap.arco ? `Jane & Lisbon · ${cap.n}. ${cap.titulo}` : cap.extra ? `Arquivo não exibido · ${cap.titulo}` : `Capítulo ${cap.n} · ${cap.titulo}`;
  $("hsConfL").textContent = cap.arco ? "Vínculo" : cap.medidor || "Confiança de Lisbon"; irPara("inicio");
  if (cap.arco) anteriormente(cap);
}
function irPara(id: string) {
  if (!HS) return; HS.no = id; const no = HS.cap.nos[id];
  $("hsCena").className = "hcena l-" + no.l + (PINTURA() ? " pintura" : ""); arteHistoria(no.l); if (typeof trilhaLugar === "function") trilhaLugar(no.l); $("hsEsc").innerHTML = ""; $("hsFim").hidden = true; $("hsCaixa").hidden = false;
  const av = $("hsAv"); av.hidden = !HS.cap.avatar;
  if (HS.cap.avatar) { const nova = (HS as any).avLugar !== no.l; (HS as any).avLugar = no.l; av.innerHTML = avatarCorpo(avatarCodigo(), no.ex); if (nova) { av.classList.remove("entra"); void av.offsetWidth; av.classList.add("entra"); } }
  if (no.fim) return fimCapitulo(no);
  HS.fila = [...(no.f || [])]; proxFala(); hudHist();
}
function hudHist() {
  if (!HS) return; $("hsPis").textContent = String(HS.pistas.length);
  if (HS.cap.arco) { $("hsConf").textContent = String(HS.vinc); $("hsConfBar").style.width = Math.max(0, Math.min(100, HS.vinc / VINCULO_MAX * 100)) + "%"; }
  else { $("hsConf").textContent = (HS.conf > 0 ? "+" : "") + HS.conf; $("hsConfBar").style.width = Math.max(0, Math.min(100, 50 + HS.conf * 20)) + "%"; }
}
function proxFala() {
  if (!HS) return; const no = HS.cap.nos[HS.no];
  if (HS.digitando) { clearInterval(HS.timer); HS.digitando = false; $("hsTexto").textContent = HS.texto; $("hsTexto").classList.remove("cursor"); return; }
  const fala = HS.fila.shift();
  if (!fala) return depoisDasFalas(no);
  const [quem, texto] = fala, base = quem.split(" (")[0];
  /* a trilha e a cena reagem ao que está sendo dito (tiro, bilhete, toque, pensamento...) */
  if (typeof trilhaFala === "function") { const fx = trilhaFala(quem, texto); cenaFx(fx); pinturaFala(quem, texto, fx); }
  $("hsNome").textContent = quem; $("hsEmb").innerHTML = base === "Você" ? avatarSVG(avatarCodigo()) : ico(FALANTE[base] || "people");
  if (HS.cap.avatar) $("hsAv").classList.toggle("falando", base === "Você");
  $("hsCaixa").dataset.quem = base === "Narrador" ? "narr" : "fala";
  const caixa = $("hsCaixa"); caixa.classList.remove("hentra"); void caixa.offsetWidth; caixa.classList.add("hentra");
  HS.texto = texto;
  if (RM) { $("hsTexto").textContent = texto; return; }
  let i = 0; HS.digitando = true; $("hsTexto").textContent = ""; $("hsTexto").classList.add("cursor");
  HS.timer = setInterval(() => {
    i += 2; $("hsTexto").textContent = texto.slice(0, i); if (i % 6 === 0) tone(1000 + Math.random() * 300, .015, "square", .01);
    if (i >= texto.length) { clearInterval(HS!.timer); HS!.digitando = false; $("hsTexto").classList.remove("cursor"); }
  }, 22) as unknown as number;
  $("hsMais").textContent = HS.fila.length || no.ir || no.se ? "Continuar ▸" : no.e ? "Decidir ▸" : "Continuar ▸";
}
function depoisDasFalas(no: NoHistoria) {
  if (!HS) return;
  if (no.e) {
    $("hsMais").hidden = true;
    $("hsEsc").innerHTML = no.e.map((e, i) => `<button class="hesc" data-i="${i}" style="animation-delay:${i * 90}ms">${esc(e.t)}</button>`).join("");
    ($("hsEsc").querySelector("button") as HTMLButtonElement)?.focus();
    return;
  }
  if (no.se) {
    const s = no.se, ok = (s.pistas === undefined || HS.pistas.length >= s.pistas) && (s.conf === undefined || HS.conf >= s.conf) && (s.vinc === undefined || HS.vinc >= s.vinc);
    return irPara(ok ? s.sim : s.nao);
  }
  if (no.ir) irPara(no.ir);
}
function escolher(i: number) {
  if (!HS) return; const e = HS.cap.nos[HS.no].e![i];
  if (e.v) { HS.vinc += e.v; HS.ganho += e.v; if (e.v > 0) track("vinculo", e.v); const fv = $("hsVinc"); fv.textContent = e.v > 0 ? "♥" : "·"; fv.className = "hvinc " + (e.v > 0 ? "sobe" : "desce"); void fv.offsetWidth; fv.classList.add("go"); tone(e.v > 0 ? 880 : 300, .3, "sine", .05); }
  if (e.c) { HS.conf += e.c; const m = HS.cap.medidor; toast(m ? `${esc(m)} ${e.c > 0 ? "▲" : "▼"}` : e.c > 0 ? "Lisbon confia mais em você." : "Lisbon não gostou disso."); (e.c > 0 ? SFX.ok : SFX.bad)(); }
  if (e.p && !HS.pistas.includes(e.p)) { HS.pistas.push(e.p); setTimeout(() => toast(`Pista anotada: <b>${esc(HS!.cap.pistas[e.p!])}</b>`), e.c ? 900 : 0); SFX.click(); }
  $("hsMais").hidden = false;
  if (HS.cap.avatar) { const av = $("hsAv"); av.classList.remove("pula"); void av.offsetWidth; av.classList.add("pula"); }
  irPara(e.ir);
}
function fimCapitulo(no: NoHistoria) {
  if (!HS) return; const f = no.fim!, cap = HS.cap;
  $("hsCaixa").hidden = true; $("hsEsc").innerHTML = ""; $("hsFim").hidden = false;
  if (typeof trilhaFim === "function") trilhaFim(f.tipo, f.selo === "CONTINUA");
  if (emPrevia(cap.libera)) {
    /* prévia: mostra o final e não grava nada (nem vínculo, nem conquista, nem XP) */
    $("hsFimT").textContent = f.t; $("hsFimX").textContent = f.x;
    $("hsFimInfo").textContent = `Prévia: nada deste capítulo foi salvo. Vínculo que você teria: ${HS.vinc} (${HS.ganho >= 0 ? "+" : ""}${HS.ganho} neste capítulo).`;
    stamp($("hsStamp"), f.selo || "PRÉVIA", f.tipo === "bom"); $("hsProx").hidden = true; return;
  }
  P.historia = P.historia || {}; const reg = P.historia[cap.id] = P.historia[cap.id] || { fins: {} }; reg.fins[HS.no] = 1; reg.ult = HS.no; P.stats.games++;
  if (cap.arco) { (P as any).arco = (P as any).arco || {}; (P as any).arco[cap.id] = HS.ganho; unlock("arco1"); if (ARCO.filter(c => c.nos.inicio).every(c => (P as any).arco[c.id] !== undefined)) unlock("arcoall"); if (vinculoTotal() >= VINC_INEVITAVEL) unlock("vinc12"); }
  if (cap.extra) { unlock("lado1"); if (EXTRAS.every(c => P.historia![c.id])) unlock("lados"); }
  save();
  const finsTotal = Object.values(cap.nos).filter(n => n.fim).length, vistos = Object.keys(reg.fins).length;
  $("hsFimT").textContent = f.t; $("hsFimX").textContent = f.x;
  $("hsFimInfo").textContent = cap.arco ? `Vínculo: ${HS.vinc} (${HS.ganho >= 0 ? "+" : ""}${HS.ganho} neste capítulo) · ${nivelVinculo(HS.vinc)} · Finais vistos: ${vistos}/${finsTotal}` : `${cap.medidor || "Confiança de Lisbon"}: ${HS.conf > 0 ? "+" : ""}${HS.conf}${Object.keys(cap.pistas).length ? ` · Pistas: ${HS.pistas.length}/${Object.keys(cap.pistas).length}` : ""} · Finais vistos: ${vistos}/${finsTotal}`;
  stamp($("hsStamp"), f.selo || (f.tipo === "bom" ? "FINAL BOM" : f.tipo === "medio" ? "FINAL INCERTO" : "FINAL RUIM"), f.tipo === "bom");
  unlock("primeiro"); unlock("hist1"); track("historia", 1);
  if (CAPITULOS.every(c => P.historia![c.id])) unlock("histall");
  if (vistos === finsTotal) unlock("histfins");
  if (f.tipo === "bom") { SFX.win(); confetti(); } else SFX.lose();
  setTimeout(() => gain(f.tipo === "bom" ? 120 : 70, f.tipo === "bom" ? 30 : 15, $("hsFim")), 500);
  const prox = (cap.arco ? ARCO : cap.extra ? [] : CAPITULOS).find(c => c.n === cap.n + 1 && c.nos.inicio && !(c.libera && c.libera > agora()));
  $("hsProx").hidden = !prox; if (prox) $("hsProx").dataset.c = prox.id;
  if (cap.arco) { const seguinte = ARCO.find(c => c.n === cap.n + 1); if (seguinte && !prox) $("hsFimInfo").textContent += ` · Próximo capítulo: ${dataBonita(seguinte.libera!)}`; }
}
function renderHistMenu() {
  $("histLista").innerHTML = CAPITULOS.map(c => {
    const reg = (P.historia || {})[c.id], fins = Object.values(c.nos).filter(n => n.fim).length, v = reg ? Object.keys(reg.fins).length : 0;
    return `<button class="file cap" data-cap="${c.id}"><b>${c.n}. ${esc(c.titulo)}<small>${esc(c.resumo)} Ponto de vista: ${esc(c.ponto)}.</small></b><span class="${v ? "ok" : ""}">${v ? `${v}/${fins} finais` : "Novo"}</span></button>`;
  }).join("");
}
$("hsMais").onclick = () => proxFala();
$("hsCaixa").addEventListener("click", (e: MouseEvent) => { if ((e.target as HTMLElement).id !== "hsMais") proxFala(); });
$("hsEsc").onclick = (e: MouseEvent) => { const b = (e.target as HTMLElement).closest<HTMLElement>(".hesc"); if (b) escolher(+b.dataset.i!); };
$("hsDenovo").onclick = () => { if (HS) abrirCapitulo(HS.cap.id); };
$("hsProx").onclick = () => abrirCapitulo($("hsProx").dataset.c);
$("hsSair").onclick = $("hsMenu").onclick = () => { if (HS) clearInterval(HS.timer); if (typeof trilhaParar === "function") trilhaParar(); renderMenu(); show("menu"); };
$("hsMus").onclick = () => setMusica((P as any).musica === false);

$("histLista").onclick = (e: MouseEvent) => { const b = (e.target as HTMLElement).closest<HTMLElement>(".file"); if (b) abrirCapitulo(b.dataset.cap!); };
document.addEventListener("keydown", e => {
  if ($("hist").hidden || !HS) return;
  if ((e.key === "Enter" || e.key === " ") && !$("hsCaixa").hidden && !$("hsMais").hidden && document.activeElement?.tagName !== "BUTTON") { e.preventDefault(); proxFala(); }
  const n = +e.key; if (n >= 1 && n <= 4) { const b = $("hsEsc").children[n - 1] as HTMLElement; if (b) b.click(); }
});
ACH.push(["hist1", "Primeiro capítulo", "Termine um capítulo do modo história"], ["histall", "Temporada completa", "Termine todos os capítulos"], ["histfins", "Todos os caminhos", "Veja todos os finais de um capítulo"]);
$("hsAv").addEventListener("animationend", (e: AnimationEvent) => { if (e.target === $("hsAv")) $("hsAv").classList.remove("entra", "pula"); });
