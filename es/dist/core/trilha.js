"use strict";
/* ===== Trilha sonora do modo história =====
   Música original composta na hora pelo navegador (WebAudio): nada é gravado e nada
   vem da série. Cada lugar tem um clima (tom, acordes, timbre e um ambiente, como
   chuva, lareira ou mar) e a tensão sobe e desce conforme o que acontece nas falas:
   pulsação, coração batendo, impacto no tiro, silêncio antes de uma frase importante. */
const trM = (n) => 440 * Math.pow(2, (n - 69) / 12);
const TR_MENOR = [[0, 3, 7], [-4, 0, 3], [-7, -4, 0], [-5, -1, 2]]; /* i  VI  iv  V  */
const TR_MAIOR = [[0, 4, 7], [-5, -1, 2], [-3, 0, 4], [-7, -3, 0]]; /* I  V   vi  IV */
const TR_NOIR = [[0, 3, 7, 10], [-4, 0, 3, 7], [-7, -4, 0, 3], [-6, -2, 1]]; /* sétimas, um trítono no fim */
const TR_ETEREO = [[0, 7, 14], [1, 8, 13], [0, 7, 15], [-2, 5, 12]]; /* frígio, quintas abertas */
const CLIMAS = {
    escritorio: { raiz: 57, acordes: TR_MENOR, bpm: 66, pad: "triangle", piano: .35, amb: "cidade", base: .1, brilho: 1400 },
    chuva: { raiz: 50, acordes: TR_MENOR, bpm: 54, pad: "sawtooth", piano: .3, amb: "chuva", base: .3, brilho: 700 },
    carro: { raiz: 50, acordes: TR_NOIR, bpm: 52, pad: "triangle", piano: .45, amb: "chuva", base: .22, brilho: 900 },
    parabrisa: { raiz: 49, acordes: TR_ETEREO, bpm: 48, pad: "sawtooth", piano: .2, amb: "chuva", base: .7, brilho: 600 },
    noite: { raiz: 52, acordes: TR_MENOR, bpm: 50, pad: "sawtooth", piano: .25, amb: "noite", base: .3, brilho: 650 },
    madrugada: { raiz: 46, acordes: TR_NOIR, bpm: 48, pad: "triangle", piano: .3, amb: "noite", base: .3, brilho: 800 },
    casa: { raiz: 53, acordes: TR_MAIOR, bpm: 62, pad: "triangle", piano: .4, amb: "", base: .05, brilho: 1600 },
    cozinha: { raiz: 53, acordes: TR_MAIOR, bpm: 64, pad: "triangle", piano: .4, amb: "", base: .05, brilho: 1700 },
    retiro: { raiz: 55, acordes: TR_MAIOR, bpm: 56, pad: "triangle", piano: .45, amb: "lareira", base: .12, brilho: 1200 },
    lanchonete: { raiz: 48, acordes: TR_NOIR, bpm: 72, pad: "triangle", piano: .55, amb: "cidade", base: .05, brilho: 1800 },
    festa: { raiz: 58, acordes: TR_MAIOR, bpm: 84, pad: "triangle", piano: .55, amb: "festa", base: .05, brilho: 2200 },
    baile: { raiz: 58, acordes: TR_NOIR, bpm: 80, pad: "triangle", piano: .6, amb: "festa", base: .12, brilho: 2000 },
    carnaval: { raiz: 60, acordes: TR_MAIOR, bpm: 92, pad: "square", piano: .5, amb: "festa", base: .08, brilho: 2200 },
    academia: { raiz: 55, acordes: TR_MENOR, bpm: 70, pad: "triangle", piano: .3, amb: "cidade", base: .1, brilho: 1500 },
    telhado: { raiz: 51, acordes: TR_NOIR, bpm: 58, pad: "sawtooth", piano: .35, amb: "vento", base: .2, brilho: 1000 },
    hospital: { raiz: 57, acordes: TR_ETEREO, bpm: 50, pad: "sine", piano: .2, amb: "hospital", base: .3, brilho: 900 },
    praia: { raiz: 50, acordes: TR_MAIOR, bpm: 56, pad: "triangle", piano: .35, amb: "mar", base: .08, brilho: 1300 },
    estacionamento: { raiz: 53, acordes: TR_NOIR, bpm: 60, pad: "sawtooth", piano: .2, amb: "cidade", base: .35, brilho: 700 },
    motel: { raiz: 48, acordes: TR_NOIR, bpm: 58, pad: "sawtooth", piano: .25, amb: "cidade", base: .35, brilho: 800 },
    serra: { raiz: 52, acordes: TR_MENOR, bpm: 54, pad: "triangle", piano: .4, amb: "vento", base: .15, brilho: 1300 },
    estudio: { raiz: 57, acordes: TR_MAIOR, bpm: 76, pad: "square", piano: .3, amb: "", base: .1, brilho: 1600 },
    salao: { raiz: 50, acordes: TR_ETEREO, bpm: 50, pad: "sine", piano: .25, amb: "", base: .3, brilho: 1000 },
    velas: { raiz: 50, acordes: TR_ETEREO, bpm: 46, pad: "sine", piano: .2, amb: "lareira", base: .35, brilho: 900 },
    vinha: { raiz: 55, acordes: TR_MAIOR, bpm: 60, pad: "triangle", piano: .4, amb: "vento", base: .05, brilho: 1500 },
    adega: { raiz: 52, acordes: TR_MENOR, bpm: 54, pad: "triangle", piano: .25, amb: "", base: .25, brilho: 900 },
    amanhecer: { raiz: 60, acordes: TR_MAIOR, bpm: 58, pad: "triangle", piano: .45, amb: "vento", base: 0, brilho: 2000 },
    estacao: { raiz: 52, acordes: TR_MENOR, bpm: 60, pad: "triangle", piano: .3, amb: "cidade", base: .15, brilho: 1100 },
};
const TRL = {
    ac: null, mestre: null, filtro: null,
    musica: null, ambGain: null, ruido: null,
    clima: CLIMAS.escritorio, lugar: "", tensao: 0, alvo: 0, proxBat: 0, compasso: 0, timer: 0,
    ambNos: [], pensando: false, silencioAte: 0, relogioAte: 0, coracaoAte: 0, proxRaio: 0,
};
function trilhaLigada() { return P.sound !== false && P.musica !== false; }
function trilhaAudio() {
    try {
        if (!TRL.ac) {
            AC = AC || new (window.AudioContext || window.webkitAudioContext)();
            TRL.ac = AC;
            const ac = TRL.ac, comp = ac.createDynamicsCompressor();
            comp.threshold.value = -18;
            comp.ratio.value = 4;
            TRL.mestre = ac.createGain();
            TRL.mestre.gain.value = 0;
            TRL.filtro = ac.createBiquadFilter();
            TRL.filtro.type = "lowpass";
            TRL.filtro.frequency.value = 18000;
            TRL.musica = ac.createGain();
            TRL.musica.gain.value = .9;
            TRL.ambGain = ac.createGain();
            TRL.ambGain.gain.value = .8;
            TRL.musica.connect(TRL.filtro);
            TRL.ambGain.connect(TRL.filtro);
            TRL.filtro.connect(TRL.mestre);
            TRL.mestre.connect(comp).connect(ac.destination);
            const n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
            let ult = 0;
            for (let i = 0; i < n; i++) {
                const w = Math.random() * 2 - 1;
                ult = (ult + .02 * w) / 1.02;
                d[i] = i % 2 ? w * .6 : ult * 3;
            }
            TRL.ruido = b;
        }
        /* iPhone: sem isso o WebAudio fica mudo com a chave de silencioso */
        try {
            const ses = navigator.audioSession;
            if (ses && ses.type !== "playback")
                ses.type = "playback";
        }
        catch (e) { }
        if (TRL.ac.state !== "running")
            TRL.ac.resume();
        return TRL.ac;
    }
    catch (e) {
        return null;
    }
}
/* ---- instrumentos ---- */
function trNota(freq, ini, dur, tipo, vol, ataque = .02, destino, corte = 0) {
    const ac = TRL.ac, o = ac.createOscillator(), g = ac.createGain();
    o.type = tipo;
    o.frequency.setValueAtTime(freq, ini);
    g.gain.setValueAtTime(0, ini);
    g.gain.linearRampToValueAtTime(vol, ini + ataque);
    g.gain.exponentialRampToValueAtTime(.0008, ini + dur);
    let saida = g;
    if (corte) {
        const f = ac.createBiquadFilter();
        f.type = "lowpass";
        f.frequency.value = corte;
        g.connect(f);
        saida = f;
    }
    o.connect(g);
    saida.connect(destino || TRL.musica);
    o.start(ini);
    o.stop(ini + dur + .05);
}
function trPad(freqs, ini, dur) {
    const c = TRL.clima, corte = c.brilho + TRL.tensao * 900;
    for (const f of freqs)
        for (const det of [-6, 6]) {
            const ac = TRL.ac, o = ac.createOscillator(), g = ac.createGain(), fl = ac.createBiquadFilter();
            o.type = c.pad;
            o.frequency.value = f;
            o.detune.value = det;
            fl.type = "lowpass";
            fl.frequency.value = corte;
            const v = (c.pad === "sawtooth" || c.pad === "square" ? .016 : .03) / freqs.length * 3;
            g.gain.setValueAtTime(0, ini);
            g.gain.linearRampToValueAtTime(v, ini + dur * .3);
            g.gain.setValueAtTime(v, ini + dur * .75);
            g.gain.linearRampToValueAtTime(0, ini + dur + .4);
            o.connect(fl).connect(g).connect(TRL.musica);
            o.start(ini);
            o.stop(ini + dur + .5);
        }
}
function trPiano(freq, ini, vol = .07) { trNota(freq, ini, 2.4, "triangle", vol, .005); trNota(freq * 2, ini, 1.2, "sine", vol * .35, .005); }
function trBumbo(ini, vol) {
    const ac = TRL.ac, o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(90, ini);
    o.frequency.exponentialRampToValueAtTime(38, ini + .18);
    g.gain.setValueAtTime(vol, ini);
    g.gain.exponentialRampToValueAtTime(.001, ini + .35);
    o.connect(g).connect(TRL.musica);
    o.start(ini);
    o.stop(ini + .4);
}
function trRuido(ini, dur, vol, tipo, freq, q = 1, destino) {
    const ac = TRL.ac, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = TRL.ruido;
    s.loop = true;
    f.type = tipo;
    f.frequency.value = freq;
    f.Q.value = q;
    g.gain.setValueAtTime(vol, ini);
    g.gain.exponentialRampToValueAtTime(.0005, ini + dur);
    s.connect(f).connect(g).connect(destino || TRL.musica);
    s.start(ini, Math.random());
    s.stop(ini + dur + .05);
}
/* ---- ambientes contínuos ---- */
function trAmbLoop(tipo, freq, vol, q = .7, lfo = 0, lfoProf = 0) {
    const ac = TRL.ac, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = TRL.ruido;
    s.loop = true;
    f.type = tipo;
    f.frequency.value = freq;
    f.Q.value = q;
    g.gain.value = vol;
    s.connect(f).connect(g).connect(TRL.ambGain);
    s.start(0, Math.random() * 2);
    TRL.ambNos.push(s);
    if (lfo) {
        const o = ac.createOscillator(), og = ac.createGain();
        o.frequency.value = lfo;
        og.gain.value = lfoProf;
        o.connect(og).connect(g.gain);
        o.start();
        TRL.ambNos.push(o);
    }
}
function trAmbiente(a) {
    for (const n of TRL.ambNos)
        try {
            n.stop();
        }
        catch (e) { }
    TRL.ambNos = [];
    if (a === "chuva") {
        trAmbLoop("bandpass", 1600, .05, .5);
        trAmbLoop("lowpass", 400, .05);
    }
    if (a === "lareira")
        trAmbLoop("lowpass", 250, .03);
    if (a === "cidade")
        trAmbLoop("lowpass", 180, .05, .7, .07, .02);
    if (a === "mar")
        trAmbLoop("lowpass", 600, .05, .7, .09, .045);
    if (a === "vento")
        trAmbLoop("bandpass", 500, .035, 2, .13, .025);
    if (a === "festa")
        trAmbLoop("bandpass", 700, .025, .8, .3, .01);
    if (a === "noite" || a === "hospital")
        trAmbLoop("lowpass", 160, .03);
}
/* detalhes do ambiente que caem de vez em quando, dentro do compasso */
function trDetalhes(ini, dur) {
    const a = TRL.clima.amb;
    for (let t = 0; t < dur; t += .25) {
        const r = Math.random(), x = ini + t + Math.random() * .2;
        if (a === "chuva" && r < .35)
            trNota(2500 + Math.random() * 2500, x, .04, "sine", .012, .002, TRL.ambGain);
        if (a === "lareira" && r < .3)
            trRuido(x, .03 + Math.random() * .05, .04 + Math.random() * .05, "highpass", 2000 + Math.random() * 3000, 1, TRL.ambGain);
        if (a === "noite" && t % 1 === 0 && r < .7)
            for (let k = 0; k < 3; k++)
                trNota(4300 + Math.random() * 200, x + k * .06, .04, "sine", .006, .004, TRL.ambGain);
        if (a === "festa" && r < .04)
            trNota(2600 + Math.random() * 800, x, .5, "sine", .02, .002, TRL.ambGain);
    }
    if (a === "hospital")
        for (let t = 0; t < dur; t += 60 / (62 + TRL.tensao * 50))
            trNota(988, ini + t, .14, "sine", .028, .005, TRL.ambGain);
}
/* ---- o compositor: agenda um compasso de cada vez um pouco à frente ---- */
function trCompor() {
    const ac = TRL.ac;
    if (!ac)
        return;
    if ($("hist").hidden || !trilhaLigada()) {
        trilhaParar();
        return;
    }
    TRL.tensao += (TRL.alvo - TRL.tensao) * .25;
    TRL.alvo += (TRL.clima.base - TRL.alvo) * .06;
    const agora = ac.currentTime;
    if (TRL.proxBat > agora + .6)
        return;
    const c = TRL.clima, bat = 60 / c.bpm, ini = Math.max(TRL.proxBat, agora + .05), dur = bat * 4;
    TRL.proxBat = ini + dur;
    TRL.compasso++;
    if (TRL.silencioAte > ini)
        return;
    const ac0 = c.acordes[Math.floor(TRL.compasso / 2) % c.acordes.length], raiz = c.raiz;
    if (TRL.compasso % 2 === 1)
        trPad(ac0.map(s => trM(raiz + s)), ini, dur * 2);
    /* baixo */
    trNota(trM(raiz - 12 + ac0[0]), ini, dur * .95, "sine", .05 + TRL.tensao * .04, .08);
    /* piano: notas soltas do acorde, mais esparso quanto mais calma a cena */
    for (let b = 0; b < 8; b++)
        if (Math.random() < c.piano * (b % 2 ? .35 : .6) * (1 - TRL.tensao * .5)) {
            const s = ac0[Math.floor(Math.random() * ac0.length)] + (Math.random() < .5 ? 12 : 24);
            trPiano(trM(raiz + s), ini + b * bat / 2 + Math.random() * .03, .05);
        }
    /* tensão: pulsação de cordas, zumbido grave, coração, relógio */
    if (TRL.tensao > .3)
        for (let b = 0; b < 8; b++)
            trNota(trM(raiz - 12 + ac0[0]), ini + b * bat / 2, bat * .4, "sawtooth", .012 + TRL.tensao * .02, .01, undefined, 500 + TRL.tensao * 800);
    if (TRL.tensao > .5)
        trNota(trM(raiz - 24), ini, dur, "sawtooth", .02 * TRL.tensao, dur * .4, undefined, 220);
    if (TRL.tensao > .62 || TRL.coracaoAte > ini) {
        const bpmC = 60 / (64 + TRL.tensao * 60);
        for (let t = 0; t < dur; t += bpmC) {
            trBumbo(ini + t, .16);
            trBumbo(ini + t + .17, .09);
        }
    }
    if (TRL.relogioAte > ini)
        for (let t = 0; t < dur; t += 1)
            trNota(t % 2 ? 1900 : 1500, ini + t, .03, "square", .012, .002);
    trDetalhes(ini, dur);
}
function trilhaLugar(lugar) {
    if (!trilhaLigada())
        return;
    const ac = trilhaAudio();
    if (!ac)
        return;
    const c = CLIMAS[lugar] || CLIMAS.escritorio;
    if (lugar !== TRL.lugar) {
        const trocouClima = c !== TRL.clima || !TRL.timer;
        TRL.lugar = lugar;
        TRL.clima = c;
        if (trocouClima) {
            trAmbiente(c.amb);
            TRL.alvo = Math.max(TRL.alvo, c.base);
            TRL.proxBat = Math.min(TRL.proxBat, ac.currentTime + .3);
        }
    }
    TRL.mestre.gain.cancelScheduledValues(ac.currentTime);
    TRL.mestre.gain.linearRampToValueAtTime(.55, ac.currentTime + 2.5);
    if (!TRL.timer) {
        TRL.proxBat = ac.currentTime + .1;
        TRL.timer = setInterval(trCompor, 150);
        trCompor();
    }
}
function trilhaParar() {
    if (TRL.timer) {
        clearInterval(TRL.timer);
        TRL.timer = 0;
    }
    if (TRL.ac && TRL.mestre) {
        const t = TRL.ac.currentTime;
        TRL.mestre.gain.cancelScheduledValues(t);
        TRL.mestre.gain.setValueAtTime(TRL.mestre.gain.value, t);
        TRL.mestre.gain.linearRampToValueAtTime(0, t + 1.2);
    }
    setTimeout(() => { if (!TRL.timer) {
        trAmbiente("");
        TRL.lugar = "";
    } }, 1400);
}
/* ---- momentos: efeitos sonoros e mudanças bruscas de tensão ---- */
const TRILHA_MOMENTOS = {
    impacto() { const ac = TRL.ac, t = ac.currentTime; trRuido(t, 1.2, .5, "lowpass", 3000, .5); trBumbo(t, .5); trNota(trM(TRL.clima.raiz - 24), t, 3, "sawtooth", .07, .01, undefined, 300); TRL.alvo = 1; TRL.tensao = 1; },
    vidro() { const t = TRL.ac.currentTime + .05; for (let i = 0; i < 14; i++)
        trNota(3000 + Math.random() * 5000, t + Math.random() * .5, .25 + Math.random() * .4, "triangle", .03, .001); trRuido(t, .5, .25, "highpass", 4000, .7); },
    trovao() { const t = TRL.ac.currentTime + .4 + Math.random() * .8; trRuido(t, .25, .25, "lowpass", 2500, .5, TRL.ambGain); trRuido(t + .1, 3.5, .22, "lowpass", 160, .6, TRL.ambGain); },
    dissonancia() { const t = TRL.ac.currentTime, r = TRL.clima.raiz; for (const s of [0, 1, 6, 11])
        trNota(trM(r + s), t, 4, "sawtooth", .018, 1.2, undefined, 1200); TRL.alvo = Math.max(TRL.alvo, .85); },
    silencio(seg) { const ac = TRL.ac, t = ac.currentTime; TRL.silencioAte = t + seg; TRL.musica.gain.cancelScheduledValues(t); TRL.musica.gain.setValueAtTime(TRL.musica.gain.value, t); TRL.musica.gain.linearRampToValueAtTime(0, t + .35); TRL.musica.gain.setValueAtTime(0, t + seg); TRL.musica.gain.linearRampToValueAtTime(.9, t + seg + 1.5); TRL.proxBat = t + seg; },
    ternura() { const t = TRL.ac.currentTime, r = TRL.clima.raiz; [0, 4, 7, 11, 14].forEach((s, i) => trPiano(trM(r + 12 + s), t + i * .22, .05)); TRL.alvo = Math.min(TRL.alvo, .15); },
    coracao(seg) { TRL.coracaoAte = TRL.ac.currentTime + seg; TRL.alvo = Math.max(TRL.alvo, .45); TRL.proxBat = Math.min(TRL.proxBat, TRL.ac.currentTime + .2); },
    relogio(seg) { TRL.relogioAte = TRL.ac.currentTime + seg; },
    foco() { const t = TRL.ac.currentTime; trNota(trM(TRL.clima.raiz + 13), t, 3.5, "sine", .04, .8); trNota(trM(TRL.clima.raiz + 24), t + .3, 3.5, "sine", .02, 1); TRL.alvo = Math.max(TRL.alvo, .7); },
};
/* lê cada fala e decide o que a música (e a cena) fazem */
const DEIXAS = [
    [/\b(atira|atirou|atiram|tiro|tiros|disparo|dispara|disparou)\b/i, "tiro"],
    [/(explode|estilha|vidro quebra)/i, "vidro"],
    [/(sorriso vermelho|sorriso de sangue|red john|desenhado em vermelho|em vermelho, um sorriso)/i, "sangue"],
    [/(bilhete|papel dobrado|a letra é a mesma|um envelope|uma foto|sem remetente)/i, "foco"],
    [/(trovão|relâmpago|raio )/i, "raio"],
    [/luz acende/i, "janela"],
    [/(coração|batendo no ouvido|prende a respiração)/i, "coracao"],
    [/(três da manhã|3h da manhã|relógio)/i, "relogio"],
    [/(mão dele|mão dela|sua mão|o seu pulso|segura o seu|encosta a mão|abraç|os dedos dele|testa dela)/i, "toque"],
];
function trilhaFala(quem, texto) {
    const fx = [];
    for (const [re, nome] of DEIXAS)
        if (re.test(texto))
            fx.push(nome);
    if (/^jane/i.test(quem) && /teresa\.\.\.$/i.test(texto.trim()))
        fx.push("corte");
    const pensando = /pensando/i.test(quem);
    if (TRL.timer && TRL.ac && TRL.filtro) {
        const t = TRL.ac.currentTime;
        if (pensando !== TRL.pensando) {
            TRL.pensando = pensando;
            TRL.filtro.frequency.cancelScheduledValues(t);
            TRL.filtro.frequency.setTargetAtTime(pensando ? 900 : 18000, t, .4);
        }
        for (const f of fx) {
            if (f === "tiro")
                TRILHA_MOMENTOS.impacto();
            if (f === "vidro")
                TRILHA_MOMENTOS.vidro();
            if (f === "sangue")
                TRILHA_MOMENTOS.dissonancia();
            if (f === "foco")
                TRILHA_MOMENTOS.foco();
            if (f === "raio")
                TRILHA_MOMENTOS.trovao();
            if (f === "coracao")
                TRILHA_MOMENTOS.coracao(10);
            if (f === "relogio")
                TRILHA_MOMENTOS.relogio(16);
            if (f === "toque" && !fx.includes("tiro"))
                TRILHA_MOMENTOS.ternura();
            if (f === "corte")
                TRILHA_MOMENTOS.silencio(3.5);
        }
    }
    if (pensando)
        fx.push("pensando");
    return fx;
}
function trilhaFim(tipo, continua) {
    if (!TRL.timer || !TRL.ac)
        return;
    const t = TRL.ac.currentTime + .1, r = TRL.clima.raiz;
    TRL.silencioAte = t + 6;
    TRL.proxBat = t + 6;
    if (continua) {
        for (const s of [0, 1, 6])
            trNota(trM(r - 12 + s), t, 5, "sawtooth", .025, .05, undefined, 900);
        trBumbo(t, .4);
    }
    else if (tipo === "bom")
        [0, 4, 7, 12, 16].forEach((s, i) => { trPiano(trM(r + s), t + i * .18, .06); trNota(trM(r + s), t, 5, "triangle", .02, 1); });
    else
        [0, 5, 7, 14].forEach((s, i) => trPiano(trM(r + s), t + i * .3, .05));
}
function trilhaRaio() { if (TRL.timer && TRL.ac)
    TRILHA_MOMENTOS.trovao(); }
function setMusica(on) {
    P.musica = on;
    save();
    const b = document.getElementById("hsMus");
    if (b) {
        b.setAttribute("aria-pressed", String(on));
        b.classList.toggle("off", !on);
    }
    const box = document.getElementById("musBox");
    if (box)
        box.checked = on;
    if (on && HS && !$("hist").hidden) {
        TRL.lugar = "";
        trilhaLugar(HS.cap.nos[HS.no].l);
    }
    else if (!on)
        trilhaParar();
}
function trilhaUI() {
    const on = P.musica !== false, b = document.getElementById("hsMus"), box = document.getElementById("musBox");
    if (b) {
        b.setAttribute("aria-pressed", String(on));
        b.classList.toggle("off", !on);
    }
    if (box)
        box.checked = on;
}
trilhaUI();
/* alguns celulares só liberam o som num toque: qualquer toque na história destrava */
document.addEventListener("pointerdown", () => { if (!$("hist").hidden && trilhaLigada()) {
    const ac = trilhaAudio();
    if (ac && HS && !TRL.timer)
        trilhaLugar(HS.cap.nos[HS.no].l);
} }, { passive: true });
/* botão "Testar som" nos Ajustes: toca um acorde e diz o que pode estar impedindo */
document.getElementById("testeSom")?.addEventListener("click", () => {
    const r = $("testeSomR");
    r.textContent = "";
    if (P.sound === false) {
        r.textContent = "Los efectos de sonido están apagados. Marca \"Efectos de sonido\" arriba y prueba de nuevo.";
        return;
    }
    const ac = trilhaAudio();
    if (!ac) {
        r.textContent = "Este navegador no dejó que el juego reprodujera sonido.";
        return;
    }
    const t = ac.currentTime + .05;
    TRL.mestre.gain.cancelScheduledValues(t);
    TRL.mestre.gain.setValueAtTime(.55, t);
    TRL.musica.gain.setValueAtTime(.9, t);
    [0, 4, 7, 12].forEach((s, i) => trPiano(trM(60 + s), t + i * .15, .09));
    setTimeout(() => {
        if (!$("hist").hidden)
            return;
        TRL.mestre.gain.setValueAtTime(0, TRL.ac.currentTime);
        r.textContent = ac.state === "running"
            ? "El juego acaba de tocar 4 notas. Si no las oíste, sube el volumen multimedia del móvil (es distinto del volumen del timbre) y comprueba que no haya auriculares ni Bluetooth conectados."
            : `El navegador está reteniendo el sonido (estado: ${ac.state}). Toca en cualquier parte de la página y prueba de nuevo.`;
    }, 900);
});
