"use strict";
/* ===== Ranking e conta =====
   O ranking deste aparelho funciona sempre. O ranking online precisa de uma conta:
   nome + senha. A senha vai só para o servidor (que guarda apenas uma versão
   protegida dela) e o jogo guarda um token de sessão, nunca a senha.
   Nada disso fica no GitHub: o endereço do servidor (config.js) é público,
   mas os segredos ficam só nas variáveis de ambiente do Render. */
const PLACAR_MODOS = [
    ["surv", "Supervivencia", "pts"], ["camp", "Caza de Red John", "pts"], ["pend", "Péndulo", "puntos"],
    ["shell", "Mano rápida", "rondas"], ["lis", "Lisbon al mando", "días"],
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
        return { ok: false, status: 0, dados: { erro: "Sin conexión con el servidor. Puede estar despertando, inténtalo en 30 segundos." } };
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
    if (!confirm("¿Cerrar sesión de esta cuenta en todos los dispositivos, incluido este?"))
        return;
    const r = await api("/api/sair-todos", { method: "POST" });
    if (r.ok || r.status === 401) {
        editandoApelido = false;
        sair("Cerraste sesión en todos los dispositivos.");
    }
    else
        toast(esc(r.dados.erro || "Algo salió mal. Inténtalo de nuevo."));
}
function guardarLocal(modo, pontos) {
    P.placarLocal = P.placarLocal || {};
    const lista = P.placarLocal[modo] = P.placarLocal[modo] || [];
    lista.push({ n: nomeJogador() || "Tú", p: pontos, d: today() });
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
            setTimeout(() => toast("Entra en tu cuenta, en <b>Ranking</b>, para que la puntuación cuente en línea"), 1600);
        }
        return;
    }
    const r = await api("/api/placar", { method: "POST", body: JSON.stringify({ modo, pontos: Math.round(pontos) }) });
    if (r.ok) {
        placarOnline[modo] = null;
        toast(`Puntuación enviada. Estás en el puesto <b>${r.dados.posicao}º</b> lugar`);
    }
    else if (r.status === 401)
        sair("Tu sesión caducó. Vuelve a entrar para enviar puntuaciones.");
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
        box.innerHTML = c ? `<div class="rkok"><div><small>Tu nombre en el ranking</small><b>${esc(String(c.apelido || c.nome || ""))}</b></div></div><p class="rkst">Tus puntuaciones en los modos del ranking van directo a la lista en línea.</p><p class="nuvem" id="nuvemSt" aria-live="polite"></p><button class="home" id="rkSair">Cerrar sesión</button>`
            : `<p class="rkst">Não consegui mostrar a conta agora. Recarregue a página.</p>`;
    }
}
function renderContaDentro(box) {
    if (!placarUrl()) {
        box.innerHTML = `<p class="rkst">El ranking en línea no está configurado en esta dirección. El ranking de este dispositivo sigue funcionando.</p>`;
        return;
    }
    const c = conta();
    box.classList.toggle("deslogado", !c);
    if (c) {
        setTimeout(() => { if (typeof nuvemStatus === "function")
            nuvemStatus(nuvemEstado); });
        const ap = nomeJogador(), outro = !!c.nome && ap.toLowerCase() !== String(c.nome).toLowerCase();
        const apelido = editandoApelido
            ? `<form class="rkapform" id="rkApForm" novalidate>\n          <label>Nuevo apodo<input id="rkAp" maxlength="16" value="${esc(ap)}" autocomplete="off" required></label>\n          <div class="rkbtns"><button class="again" type="submit">Guardar</button><button class="home" type="button" id="rkApNao">Cancelar</button></div>\n          <p class="rkmsg" id="rkApMsg" aria-live="polite"></p>\n          <small>De 2 a 16 letras o números. Tus puntuaciones antiguas en el ranking mostrarán el apodo nuevo.</small>\n        </form>`
            : `<button class="chip rkaptrocar" id="rkApTrocar">Cambiar apodo</button>`;
        let mini = "";
        try {
            mini = typeof avatarMini === "function" ? avatarMini(avatarCodigo()) : "";
        }
        catch (e) {
            console.error(e);
        }
        box.innerHTML = `<div class="rkok">${mini}<div><small>Tu nombre en el ranking</small><b>${esc(ap)}</b>${outro ? `<small>Entras con el usuario <b>${esc(String(c.nome))}</b>. Só você vê isso.</small>` : ""}</div></div>
      ${apelido}\n      <p class="rkst">Tus puntuaciones en los modos del ranking van directo a la lista en línea.</p><p class="nuvem" id="nuvemSt" aria-live="polite"></p><button class="home" id="rkSair">Cerrar sesión</button> <button class="home" id="rkSairTodos">Cerrar sesión en todos los dispositivos</button>`;
        if (editandoApelido) {
            const i = $("rkAp");
            i.focus();
            i.select();
        }
        return;
    }
    box.innerHTML = `<form id="rkForm" class="rkform" novalidate>\n    <b>Entra para aparecer en el ranking en línea</b>\n    <small>Con cuenta, tu progreso también se guarda en la nube y sigue en cualquier dispositivo.</small>\n    <label>Nombre<input id="rkNome" maxlength="16" autocomplete="username" required></label>\n    <label>Contraseña<input id="rkSenha" type="password" minlength="6" maxlength="72" autocomplete="current-password" required></label>\n    <div class="rkbtns"><button class="again" type="submit" data-acao="entrar">Entrar</button><button class="home" type="submit" data-acao="criar">Crear cuenta</button></div>\n    <p class="rkmsg" id="rkMsg" aria-live="polite"></p>\n    <small>Usa una contraseña que no uses en otro sitio. No se puede recuperar, así que apúntala.</small>\n  </form>`;
}
async function enviarConta(acao) {
    const nome = String($("rkNome").value).trim(), senha = String($("rkSenha").value);
    const msg = $("rkMsg");
    if (nome.length < 2) {
        msg.textContent = "El nombre necesita al menos 2 letras.";
        return;
    }
    if (senha.length < 6) {
        msg.textContent = "La contraseña necesita al menos 6 caracteres.";
        return;
    }
    msg.textContent = acao === "criar" ? "Creando cuenta..." : "Entrando...";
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
        toast(acao === "criar" ? `Cuenta creada. Bienvenida, <b>${esc(nomeJogador())}</b>` : `Hola de nuevo, <b>${esc(nomeJogador())}</b>`);
        setTimeout(() => nuvemSincronizar(), 1200);
        return;
    }
    msg.textContent = r.dados.erro || "Algo salió mal. Inténtalo de nuevo.";
    [...$("rkForm").querySelectorAll("button")].forEach((b) => b.disabled = false);
}
async function renderPlacar() {
    $("rkAbas").innerHTML = PLACAR_MODOS.map(m => `<button class="rkab ${m[0] === placarAba ? "on" : ""}" data-m="${m[0]}" role="tab" aria-selected="${m[0] === placarAba}">${esc(m[1])}</button>`).join("");
    const unidade = PLACAR_MODOS.find(m => m[0] === placarAba)[2];
    const eu = nomeJogador().toLowerCase();
    const linha = (x, pos, extra = "") => `<li class="${pos <= 3 ? "top" + pos : ""} ${x.n.toLowerCase() === eu ? "eu" : ""} ${extra}" style="--i:${pos}"><span class="pos">${pos}</span><span class="rkquem">${typeof avatarMini === "function" ? avatarMini(x.a ?? (x.n.toLowerCase() === eu ? avatarCodigo() : "")) : ""}<b>${esc(x.n)}</b></span><span class="pts">${x.p} ${unidade}</span></li>`;
    const desenhar = (lista, online, minha) => {
        const total = online ? placarTotal[placarAba] || lista.length : lista.length;
        $("rkStatus").textContent = online ? (total > 10 ? `Ranking en línea · top 10 de ${total} jugadores` : `Ranking en línea · ${total} ${total === 1 ? "jugador" : "jugadores"}`) : placarUrl() ? "Cargando el ranking en línea... (el servidor puede tardar 30 segundos en despertar)" : "Ranking de este dispositivo.";
        const top = lista.slice(0, 10);
        let html = top.length ? top.map((x, i) => linha(x, i + 1)).join("") : `<li class="vazio">Nadie ha puntuado aquí todavía. Sé el primero.</li>`;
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
            html += `<li class="rkdica">Todavía no has puntuado en este modo.</li>`;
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
            $("rkStatus").textContent = "Sin conexión con el servidor ahora. Mostrando el ranking de este dispositivo.";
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
        msg.textContent = "El apodo necesita al menos 2 letras.";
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
        toast(`Ahora apareces en el ranking como <b>${esc(c.apelido)}</b>`);
        return;
    }
    if (r.status === 401) {
        editandoApelido = false;
        sair("Tu sesión caducó. Vuelve a entrar para cambiar el apodo.");
        return;
    }
    msg.textContent = r.dados.erro || "Algo salió mal. Inténtalo de nuevo.";
    [...$("rkApForm").querySelectorAll("button")].forEach((b) => b.disabled = false);
}
/* confere se a sessão salva ainda vale e traz o apelido (pode ter mudado em outro aparelho) */
async function conferirSessao() {
    if (!placarUrl() || !conta())
        return;
    const r = await api("/api/eu");
    if (r.status === 401) {
        sair("Tu sesión caducó. Vuelve a entrar en Ranking.");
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
        sair("Cerraste sesión.");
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
