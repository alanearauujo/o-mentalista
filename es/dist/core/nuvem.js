"use strict";
/* ===== Progresso na nuvem =====
   Com conta, o progresso vai para o servidor alguns segundos depois de cada
   mudança e volta ao entrar em outro aparelho.

   Cada envio diz em cima de qual versão do servidor foi feito (syncBase). Se
   outro aparelho salvou no meio do caminho, o servidor recusa e devolve a
   versão dele. O jogo junta as duas (o maior recorde, todas as conquistas,
   todas as perguntas vistas...) e envia de novo. Nada se perde. */
let nuvemTimer = 0, nuvemOcupada = false, nuvemDeNovo = false;
let nuvemEstado = "";
let nuvemQuando = 0;
const NUVEM_FORA = ["conta", "syncBase", "salvoEm"];
function dadosParaNuvem() { const d = { ...P }; for (const k of NUVEM_FORA)
    delete d[k]; return d; }
const gravarLocal = () => { try {
    localStorage.setItem(KEY, JSON.stringify(P));
}
catch (e) { /* cheio */ } };
function nuvemStatus(e) {
    nuvemEstado = e;
    if (e === "ok")
        nuvemQuando = Date.now();
    const el = $("nuvemSt");
    if (!el)
        return;
    const txt = { "": "", pendente: "Cambios esperando para subir...", salvando: "Guardando en la nube...", erro: "Sin conexión. Tu progreso está guardado en este dispositivo y se subirá cuando vuelva el servidor.", ok: "Progreso guardado en la nube. Entra con esta cuenta en otro dispositivo para seguir donde lo dejaste." }[e];
    el.textContent = txt;
    el.className = "nuvem " + e;
}
/* junta dois progressos sem perder nada: números ficam com o maior, listas de
   coisas feitas se somam, e o resto fica com a versão mais nova */
function fundir(a, b, bMaisNovo) {
    if (typeof a === "number" && typeof b === "number")
        return Math.max(a, b);
    if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
        const r = {};
        for (const k of new Set([...Object.keys(a), ...Object.keys(b)]))
            r[k] = !(k in a) ? b[k] : !(k in b) ? a[k] : fundir(a[k], b[k], bMaisNovo);
        return r;
    }
    if (a === undefined)
        return b;
    if (b === undefined)
        return a;
    return bMaisNovo ? b : a;
}
/* progresso que vem de fora (nuvem ou link #importar, que qualquer um monta) não pode virar HTML na tela */
const PERIGO = /[<>"'&`]/g;
function limparDados(v) {
    if (typeof v === "string")
        return v.replace(PERIGO, "");
    if (typeof v === "number" || typeof v === "boolean")
        return v;
    if (Array.isArray(v))
        return v.map(limparDados);
    if (!v || typeof v !== "object")
        return null;
    const r = {};
    for (const k of Object.keys(v))
        if (k !== "__proto__" && !/[<>"'&`]/.test(k))
            r[k] = limparDados(v[k]);
    return r;
}
function trocarP(novo) {
    const conta = P.conta;
    for (const k of Object.keys(P))
        delete P[k];
    Object.assign(P, structuredClone(DEF), limparDados(novo));
    if (conta)
        P.conta = conta;
}
function redesenhar() { applySkin(); setSound(P.sound); if (!$("menu").hidden)
    renderMenu();
else
    hudTop(); }
/* decide o que fazer com a versão do servidor. Devolve true se é preciso enviar. */
function conciliar(remoto, avisar) {
    const base = P.syncBase || 0, local = P.salvoEm || 0;
    if (!remoto.salvoEm)
        return true; // servidor vazio: sobe o daqui
    if (remoto.salvoEm === base)
        return local > base; // servidor igual ao último que vimos
    if (remoto.salvoEm === local) {
        P.syncBase = local;
        gravarLocal();
        return false;
    }
    if (base && local <= base) { // aqui nada mudou: fica o do servidor
        trocarP(remoto.dados);
        P.syncBase = P.salvoEm = remoto.salvoEm;
        gravarLocal();
        redesenhar();
        if (avisar)
            toast("Progreso actualizado con lo que jugaste en otro dispositivo");
        return false;
    }
    const junto = fundir(dadosParaNuvem(), remoto.dados || {}, remoto.salvoEm > local); // os dois mudaram: junta
    trocarP(junto);
    P.syncBase = remoto.salvoEm;
    P.salvoEm = Date.now();
    gravarLocal();
    redesenhar();
    if (avisar)
        toast("He unido el progreso de este dispositivo con el de tu cuenta");
    return true;
}
function nuvemAgendar() {
    if (!conta() || !placarUrl())
        return;
    clearTimeout(nuvemTimer);
    nuvemTimer = setTimeout(() => nuvemEnviar(), 4000);
    nuvemStatus("pendente");
}
async function nuvemEnviar(tentativa = 0) {
    if (!conta() || !placarUrl())
        return;
    if (nuvemOcupada) {
        nuvemDeNovo = true;
        return;
    }
    clearTimeout(nuvemTimer);
    nuvemOcupada = true;
    nuvemStatus("salvando");
    const base = P.syncBase || 0, salvoEm = P.salvoEm || Date.now();
    const r = await api("/api/progresso", { method: "PUT", body: JSON.stringify({ base, salvoEm, dados: dadosParaNuvem() }) });
    nuvemOcupada = false;
    if (r.ok) {
        P.syncBase = salvoEm;
        gravarLocal();
        nuvemStatus("ok");
    }
    else if (r.status === 409 && tentativa < 3) {
        if (conciliar(r.dados, false))
            return nuvemEnviar(tentativa + 1);
        nuvemStatus("ok");
    }
    else if (r.status === 401) {
        sair("Tu sesión caducó. Vuelve a entrar en Ranking para guardar en la nube.");
        return;
    }
    else
        nuvemStatus("erro");
    if (nuvemDeNovo) {
        nuvemDeNovo = false;
        nuvemAgendar();
    }
}
async function nuvemSincronizar(avisar = true) {
    if (!conta() || !placarUrl())
        return;
    const r = await api("/api/progresso");
    if (r.status === 401) {
        sair("Tu sesión caducó. Vuelve a entrar en Ranking.");
        return;
    }
    if (!r.ok) {
        nuvemStatus("erro");
        return;
    }
    if (conciliar(r.dados, avisar))
        await nuvemEnviar();
    else
        nuvemStatus("ok");
}
/* ao sair da aba ou fechar o app, manda o que faltou sem esperar o atraso */
document.addEventListener("visibilitychange", () => {
    if (!conta() || !placarUrl())
        return;
    if (document.visibilityState === "hidden" && nuvemEstado === "pendente") {
        clearTimeout(nuvemTimer);
        const salvoEm = P.salvoEm, corpo = JSON.stringify({ base: P.syncBase || 0, salvoEm, dados: dadosParaNuvem() });
        if (corpo.length < 60000)
            fetch(placarUrl() + "/api/progresso", { method: "PUT", keepalive: true, headers: { "Content-Type": "application/json", Authorization: "Bearer " + conta().token }, body: corpo }).catch(() => { });
    }
    else if (document.visibilityState === "visible" && !$("menu").hidden)
        nuvemSincronizar();
});
/* chegou do endereço antigo com o progresso de lá: junta com o daqui */
if (location.hash.startsWith("#importar=")) {
    try {
        const veio = JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(10)))));
        /* qualquer um pode montar um link desses: nunca entra numa conta por ele e não troca o que já existe aqui */
        const tinhaConta = !!veio.conta;
        delete veio.conta;
        delete veio.syncBase;
        delete veio.salvoEm;
        trocarP(fundir(dadosParaNuvem(), veio, false));
        P.salvoEm = Date.now();
        gravarLocal();
        setTimeout(() => { redesenhar(); renderConta(); toast(tinhaConta && !P.conta ? "El juego cambió de dirección y tu progreso vino contigo. ¡Vuelve a entrar en tu cuenta y guarda este enlace!" : "El juego cambió de dirección y tu progreso vino contigo. ¡Guarda este enlace!"); }, 600);
    }
    catch (e) { /* link quebrado: segue com o que tem aqui */ }
    try {
        history.replaceState(null, "", location.pathname + location.search);
    }
    catch (e) { /* sem histórico */ }
}
setTimeout(() => nuvemSincronizar(), 1800);
