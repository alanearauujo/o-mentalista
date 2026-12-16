"use strict";
/* ===== Ranking e conta =====
   O ranking deste aparelho funciona sempre. O ranking online precisa de uma conta:
   nome + senha. A senha vai só para o servidor (que guarda apenas uma versão
   protegida dela) e o jogo guarda um token de sessão, nunca a senha.
   Nada disso fica no GitHub: o endereço do servidor (config.js) é público,
   mas os segredos ficam só nas variáveis de ambiente do Render. */
const PLACAR_MODOS = [
    ["surv", "Survival", "pts"], ["camp", "Hunt for Red John", "pts"], ["pend", "Pendulum", "points"],
    ["shell", "Quick hands", "rounds"], ["lis", "Lisbon in charge", "days"],
];
let placarAba = "surv";
let placarOnline = {};
let avisouLogin = false;
const placarUrl = () => String(window.PLACAR_URL || "").replace(/\/+$/, "");
const conta = () => P.conta || null;
/* o nome de login só serve para entrar; no ranking aparece o apelido */
function nomeJogador() { return conta()?.apelido || conta()?.nome || ""; }
let editandoApelido = false;
async function api(caminho, opcoes = {}) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 30000); // 30 s: o servidor grátis pode estar acordando
    try {
        const headers = { "Content-Type": "application/json" };
        if (conta())
            headers.Authorization = "Bearer " + conta().token;
        const r = await fetch(placarUrl() + caminho, { ...opcoes, headers, signal: ctl.signal });
        let dados = {};
        try {
            dados = await r.json();
        }
        catch (e) { /* sem corpo */ }
        if (dados && typeof dados.erro === "string")
            dados.erro = tr(dados.erro);
        return { ok: r.ok, status: r.status, dados };
    }
    catch (e) {
        return { ok: false, status: 0, dados: { erro: "Can't reach the server. It may be waking up, try again in 30 seconds." } };
    }
    finally {
        clearTimeout(t);
    }
}
function sair(msg) { delete P.conta; delete P.syncBase; gravarLocal(); if (typeof nuvemStatus === "function")
    nuvemStatus(""); placarOnline = {}; renderConta(); if (msg)
    toast(msg); }
/* derruba o login em todos os aparelhos (útil se a senha vazou ou um aparelho sumiu) */
async function sairTodos() {
    if (!confirm("Sign out of this account on every device, including this one?"))
        return;
    const r = await api("/api/sair-todos", { method: "POST" });
    if (r.ok || r.status === 401) {
        editandoApelido = false;
        sair("You signed out on every device.");
    }
    else
        toast(esc(r.dados.erro || "Something went wrong. Try again."));
}
function guardarLocal(modo, pontos) {
    P.placarLocal = P.placarLocal || {};
    const lista = P.placarLocal[modo] = P.placarLocal[modo] || [];
    lista.push({ n: nomeJogador() || "You", p: pontos, d: today() });
    lista.sort((a, b) => b.p - a.p);
    lista.splice(10);
    save();
}
async function enviarPlacar(modo, pontos) {
    if (!(pontos > 0))
        return;
    guardarLocal(modo, pontos);
    if (!placarUrl())
        return;
    if (!conta()) {
        if (!avisouLogin) {
            avisouLogin = true;
            setTimeout(() => toast("Sign in to your account, under <b>Leaderboard</b>, so your score counts online"), 1600);
        }
        return;
    }
    const r = await api("/api/placar", { method: "POST", body: JSON.stringify({ modo, pontos: Math.round(pontos) }) });
    if (r.ok) {
        placarOnline[modo] = null;
        toast(`Score sent. You're in place <b>${r.dados.posicao}º</b> lugar`);
    }
    else if (r.status === 401)
        sair("Your session expired. Sign in again to send scores.");
}
async function carregarOnline(modo) {
    if (!placarUrl())
        return null;
    const r = await api(`/api/placar?modo=${encodeURIComponent(modo)}&limite=10`);
    if (!r.ok)
        return null;
    const itens = (r.dados.itens || []).map((x) => ({ n: String(x.nome), p: Number(x.pontos), d: String(x.data || ""), a: String(x.avatar || "") }));
    placarTotal[modo] = Number(r.dados.total) || itens.length;
    return itens;
}
let placarTotal = {};
/* posição de quem está logado, para quando não aparece no top 10 */
async function minhaPosicao(modo) {
    if (!placarUrl() || !conta())
        return null;
    const r = await api(`/api/placar/eu?modo=${encodeURIComponent(modo)}`);
    return r.ok ? { pos: Number(r.dados.pos), pontos: Number(r.dados.pontos), total: Number(r.dados.total) } : null;
}
function renderConta() {
    const box = $("rkConta");
    if (!box)
        return;
    try {
        renderContaDentro(box);
    }
    catch (err) {
        /* nunca deixa a caixa vazia: sem enfeite, mas com o nome e o botão de sair */
        console.error("renderConta", err);
        const c = conta();
        box.innerHTML = c ? `<div class="rkok"><div><small>Your leaderboard name</small><b>${esc(String(c.apelido || c.nome || ""))}</b></div></div><p class="rkst">Your scores in leaderboard modes go straight to the online list.</p><p class="nuvem" id="nuvemSt" aria-live="polite"></p><button class="home" id="rkSair">Sign out</button>`
            : `<p class="rkst">Não consegui mostrar a conta agora. Recarregue a página.</p>`;
    }
}
function renderContaDentro(box) {
    if (!placarUrl()) {
        box.innerHTML = `<p class="rkst">The online leaderboard isn't set up on this address. This device's leaderboard still works.</p>`;
        return;
    }
    const c = conta();
    box.classList.toggle("deslogado", !c);
    if (c) {
        setTimeout(() => { if (typeof nuvemStatus === "function")
            nuvemStatus(nuvemEstado); });
        const ap = nomeJogador(), outro = !!c.nome && ap.toLowerCase() !== String(c.nome).toLowerCase();
        const apelido = editandoApelido
            ? `<form class="rkapform" id="rkApForm" novalidate>\n          <label>New nickname<input id="rkAp" maxlength="16" value="${esc(ap)}" autocomplete="off" required></label>\n          <div class="rkbtns"><button class="again" type="submit">Save</button><button class="home" type="button" id="rkApNao">Cancel</button></div>\n          <p class="rkmsg" id="rkApMsg" aria-live="polite"></p>\n          <small>2 to 16 letters or numbers. Your old leaderboard scores will show the new nickname.</small>\n        </form>`
            : `<button class="chip rkaptrocar" id="rkApTrocar">Change nickname</button>`;
        let mini = "";
        try {
            mini = typeof avatarMini === "function" ? avatarMini(avatarCodigo()) : "";
        }
        catch (e) {
            console.error(e);
        }
        box.innerHTML = `<div class="rkok">${mini}<div><small>Your leaderboard name</small><b>${esc(ap)}</b>${outro ? `<small>You sign in with the username <b>${esc(String(c.nome))}</b>. Só você vê isso.</small>` : ""}</div></div>
      ${apelido}\n      <p class="rkst">Your scores in leaderboard modes go straight to the online list.</p><p class="nuvem" id="nuvemSt" aria-live="polite"></p><button class="home" id="rkSair">Sign out</button> <button class="home" id="rkSairTodos">Sign out everywhere</button>`;
        if (editandoApelido) {
            const i = $("rkAp");
            i.focus();
            i.select();
        }
        return;
    }
    box.innerHTML = `<form id="rkForm" class="rkform" novalidate>\n    <b>Sign in to appear on the online leaderboard</b>\n    <small>With an account, your progress is also saved to the cloud and carries over to any device.</small>\n    <label>Name<input id="rkNome" maxlength="16" autocomplete="username" required></label>\n    <label>Password<input id="rkSenha" type="password" minlength="6" maxlength="72" autocomplete="current-password" required></label>\n    <div class="rkbtns"><button class="again" type="submit" data-acao="entrar">Sign in</button><button class="home" type="submit" data-acao="criar">Create account</button></div>\n    <p class="rkmsg" id="rkMsg" aria-live="polite"></p>\n    <small>Use a password you don't use anywhere else. There's no way to recover it, so write it down.</small>\n  </form>`;
}
async function enviarConta(acao) {
    const nome = String($("rkNome").value).trim(), senha = String($("rkSenha").value);
    const msg = $("rkMsg");
    if (nome.length < 2) {
        msg.textContent = "The name needs at least 2 letters.";
        return;
    }
    if (senha.length < 6) {
        msg.textContent = "The password needs at least 6 characters.";
        return;
    }
    msg.textContent = acao === "criar" ? "Creating account..." : "Entrando...";
    [...$("rkForm").querySelectorAll("button")].forEach((b) => b.disabled = true);
    const r = await api(acao === "criar" ? "/api/conta" : "/api/entrar", { method: "POST", body: JSON.stringify({ nome, senha }) });
    if (r.ok && r.dados.token) {
        P.conta = { nome: r.dados.nome, token: r.dados.token, apelido: r.dados.apelido || r.dados.nome, avatar: r.dados.avatar || "" };
        placarOnline = {};
        if (!avatarCodigo() && r.dados.avatar)
            P.avatar = r.dados.avatar;
        else
            avatarEnviar();
        gravarLocal();
        renderAvatar();
        renderConta();
        renderPlacar();
        SFX.ach();
        toast(acao === "criar" ? `Account created. Welcome, <b>${esc(nomeJogador())}</b>` : `Welcome back, <b>${esc(nomeJogador())}</b>`);
        setTimeout(() => nuvemSincronizar(), 1200);
        return;
    }
    msg.textContent = r.dados.erro || "Something went wrong. Try again.";
    [...$("rkForm").querySelectorAll("button")].forEach((b) => b.disabled = false);
}
async function renderPlacar() {
    $("rkAbas").innerHTML = PLACAR_MODOS.map(m => `<button class="rkab ${m[0] === placarAba ? "on" : ""}" data-m="${m[0]}" role="tab" aria-selected="${m[0] === placarAba}">${esc(m[1])}</button>`).join("");
    const unidade = PLACAR_MODOS.find(m => m[0] === placarAba)[2];
    const eu = nomeJogador().toLowerCase();
    const linha = (x, pos, extra = "") => `<li class="${pos <= 3 ? "top" + pos : ""} ${x.n.toLowerCase() === eu ? "eu" : ""} ${extra}" style="--i:${pos}"><span class="pos">${pos}</span><span class="rkquem">${typeof avatarMini === "function" ? avatarMini(x.a ?? (x.n.toLowerCase() === eu ? avatarCodigo() : "")) : ""}<b>${esc(x.n)}</b></span><span class="pts">${x.p} ${unidade}</span></li>`;
    const desenhar = (lista, online, minha) => {
        const total = online ? placarTotal[placarAba] || lista.length : lista.length;
        $("rkStatus").textContent = online ? (total > 10 ? `Online leaderboard · top 10 of ${total} players` : `Online leaderboard · ${total} ${total === 1 ? "player" : "players"}`) : placarUrl() ? "Loading the online leaderboard... (the server may take 30 seconds to wake up)" : "This device's leaderboard.";
        const top = lista.slice(0, 10);
        let html = top.length ? top.map((x, i) => linha(x, i + 1)).join("") : `<li class="vazio">Nobody has scored here yet. Be the first.</li>`;
        /* fora do top 10: só a própria pessoa vê a linha dela, separada */
        const noTop = top.some(x => x.n.toLowerCase() === eu);
        if (!noTop && eu) {
            if (online && minha && minha.pos > 0)
                html += `<li class="rksep" aria-hidden="true">···</li>` + linha({ n: nomeJogador(), p: minha.pontos }, minha.pos, "fora");
            else if (!online) {
                const i = lista.findIndex(x => x.n.toLowerCase() === eu);
                if (i >= 10)
                    html += `<li class="rksep" aria-hidden="true">···</li>` + linha(lista[i], i + 1, "fora");
            }
        }
        if (eu && !noTop && online && minha && minha.pos === 0)
            html += `<li class="rkdica">You haven't scored in this mode yet.</li>`;
        $("rkLista").innerHTML = html;
    };
    desenhar((P.placarLocal || {})[placarAba] || [], false);
    if (placarUrl()) {
        const aba = placarAba;
        if (!placarOnline[aba])
            placarOnline[aba] = await carregarOnline(aba);
        if (aba !== placarAba)
            return;
        if (!placarOnline[aba]) {
            $("rkStatus").textContent = "Can't reach the server right now. Showing this device's leaderboard.";
            return;
        }
        const lista = placarOnline[aba], dentro = lista.some(x => x.n.toLowerCase() === eu);
        desenhar(lista, true, null);
        if (conta() && !dentro) {
            const m = await minhaPosicao(aba);
            if (aba === placarAba)
                desenhar(lista, true, m);
        }
    }
}
async function salvarApelido() {
    const novo = String($("rkAp").value).trim().replace(/\s+/g, " "), msg = $("rkApMsg"), c = conta();
    if (!c)
        return;
    if (novo.length < 2) {
        msg.textContent = "The nickname needs at least 2 letters.";
        return;
    }
    if (novo === nomeJogador()) {
        editandoApelido = false;
        renderConta();
        return;
    }
    msg.textContent = "Salvando...";
    [...$("rkApForm").querySelectorAll("button")].forEach((b) => b.disabled = true);
    const r = await api("/api/apelido", { method: "POST", body: JSON.stringify({ apelido: novo }) });
    if (r.ok) {
        const antigo = nomeJogador();
        c.apelido = r.dados.apelido;
        for (const lista of Object.values(P.placarLocal || {}))
            for (const x of lista)
                if (x.n === antigo)
                    x.n = c.apelido;
        gravarLocal();
        editandoApelido = false;
        placarOnline = {};
        renderConta();
        renderPlacar();
        SFX.ach();
        toast(`You now appear on the leaderboard as <b>${esc(c.apelido)}</b>`);
        return;
    }
    if (r.status === 401) {
        editandoApelido = false;
        sair("Your session expired. Sign in again to change your nickname.");
        return;
    }
    msg.textContent = r.dados.erro || "Something went wrong. Try again.";
    [...$("rkApForm").querySelectorAll("button")].forEach((b) => b.disabled = false);
}
/* confere se a sessão salva ainda vale e traz o apelido (pode ter mudado em outro aparelho) */
async function conferirSessao() {
    if (!placarUrl() || !conta())
        return;
    const r = await api("/api/eu");
    if (r.status === 401) {
        sair("Your session expired. Sign in again under Leaderboard.");
        return;
    }
    if (r.ok && r.dados.apelido && r.dados.apelido !== conta().apelido) {
        conta().apelido = r.dados.apelido;
        gravarLocal();
        if (!editandoApelido)
            renderConta();
        placarOnline = {};
    }
    if (r.ok) {
        conta().avatar = r.dados.avatar || "";
        if (!avatarCodigo() && r.dados.avatar) {
            P.avatar = r.dados.avatar;
            gravarLocal();
            renderAvatar();
            renderConta();
        }
        else
            avatarEnviar();
    }
}
$("rkAbas").onclick = (e) => { const b = e.target.closest(".rkab"); if (b) {
    placarAba = b.dataset.m;
    renderPlacar();
} };
$("rkConta").addEventListener("submit", (e) => {
    e.preventDefault();
    if (e.target.id === "rkApForm")
        salvarApelido();
    else
        enviarConta(e.submitter?.dataset.acao || "entrar");
});
$("rkConta").addEventListener("click", (e) => {
    const id = e.target.id;
    if (id === "rkSair") {
        editandoApelido = false;
        sair("You signed out.");
    }
    else if (id === "rkSairTodos")
        sairTodos();
    else if (id === "rkApTrocar") {
        editandoApelido = true;
        renderConta();
    }
    else if (id === "rkApNao") {
        editandoApelido = false;
        renderConta();
    }
});
$("rkConta").addEventListener("keydown", (e) => { if (e.key === "Escape" && editandoApelido) {
    editandoApelido = false;
    renderConta();
} });
/* espera os outros scripts (o avatar.js vem depois deste) */
setTimeout(renderConta);
setTimeout(conferirSessao, 1500);
