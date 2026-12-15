"use strict";
/* ===== Conquistas ===== */
const ACH = [
    ["primeiro", "Primeiro caso", "Termine qualquer partida"],
    ["perfeito", "Ele resolve casos", "Acerte 10 de 10 num interrogatório"],
    ["lendario", "Mentalista de verdade", "Acerte 7 ou mais no nível Mentalista"],
    ["purista", "Sem truques", "Acerte 8+ sem usar nenhuma ajuda"],
    ["combo10", "Leitura a frio", "Acerte 10 seguidas"],
    ["raio", "Olho de raio X", "Acerte em menos de 3 segundos"],
    ["redjohn", "Tyger, tyger", "Complete a caça ao Red John"],
    ["intacto", "Parede limpa", "Complete a caça sem nenhum erro"],
    ["palacio", "Palácio de mestre", "Lembre 20 evidências no palácio"],
    ["diario", "Plantão do dia", "Termine o caso do dia"],
    ["sequencia", "Três plantões", "Faça o caso do dia 3 dias seguidos"],
    ["arquivo", "Arquivo completo", "Veja 90% das perguntas do jogo"],
    ["cha", "Bule cheio", "Use o chá do Jane 10 vezes"],
    ["todos", "Todos os níveis", "Termine um interrogatório em cada nível"],
    ["mural1", "Primeiro carimbo", "Resolva um arquivo do mural"],
    ["muralall", "Mural completo", "Resolva todos os arquivos do mural"],
    ["semdica", "Dedução pura", "Resolva um arquivo sem pedir dica"],
    ["caso1", "Confissão", "Resolva um caso da sala de interrogatório"],
    ["olho", "Olho clínico", "Resolva um caso sem nenhum erro"],
    ["veredito", "Veredito na primeira", "Acerte quem, como e por quê na primeira tentativa"],
    ["casos", "Delegacia limpa", "Resolva todos os casos da sala"],
    ["lis30", "Mão firme", "Fique 30 dias no comando como Lisbon"],
    ["finais", "Já vi esse filme", "Veja 4 finais diferentes no modo Lisbon"],
    ["surv25", "Fôlego de Cho", "Acerte 25 na sobrevivência"],
    ["rand5", "Plantão infinito", "Resolva 5 casos aleatórios"],
    ["dossies", "Fichário completo", "Desbloqueie todos os dossiês"],
    ["epilogo", "Arquivo fechado", "Veja o epílogo"]
];
let fresh = [];
function unlock(id) {
    if (P.ach[id])
        return;
    P.ach[id] = Date.now();
    save();
    fresh.push(id);
    const a = ACH.find(x => x[0] === id);
    toast(`Conquista: <b>${a[1]}</b>`);
    SFX.ach();
}
let toastT;
function toast(h) { const t = $("toast"); t.innerHTML = h; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600); }
