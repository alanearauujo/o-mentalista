"use strict";
/* ===== Conquistas ===== */
const ACH = [
    ["primeiro", "Primer caso", "Termina cualquier partida"],
    ["perfeito", "Él resuelve casos", "Acierta 10 de 10 en un interrogatorio"],
    ["lendario", "Mentalista de verdad", "Acierta 7 o más en el nivel Mentalista"],
    ["purista", "Sin trucos", "Acierta 8+ sin usar ninguna ayuda"],
    ["combo10", "Lectura en frío", "Acierta 10 seguidas"],
    ["raio", "Ojo de rayos X", "Acierta en menos de 3 segundos"],
    ["redjohn", "Tyger, tyger", "Completa la caza de Red John"],
    ["intacto", "Pared limpia", "Completa la caza sin ningún error"],
    ["palacio", "Palacio de maestro", "Recuerda 20 pruebas en el palacio"],
    ["diario", "Guardia del día", "Termina el caso del día"],
    ["sequencia", "Tres guardias", "Haz el caso del día 3 días seguidos"],
    ["arquivo", "Archivo completo", "Ve el 90% de las preguntas del juego"],
    ["cha", "Tetera llena", "Usa el té de Jane 10 veces"],
    ["todos", "Todos los niveles", "Termina un interrogatorio en cada nivel"],
    ["mural1", "Primer sello", "Resuelve un archivo del mural"],
    ["muralall", "Mural completo", "Resuelve todos los archivos del mural"],
    ["semdica", "Deducción pura", "Resuelve un archivo sin pedir pistas"],
    ["caso1", "Confesión", "Resuelve un caso de la sala de interrogatorios"],
    ["olho", "Ojo clínico", "Resuelve un caso sin ningún error"],
    ["veredito", "Veredicto a la primera", "Acierta quién, cómo y por qué al primer intento"],
    ["casos", "Comisaría limpia", "Resuelve todos los casos de la sala"],
    ["lis30", "Mano firme", "Aguanta 30 días al mando como Lisbon"],
    ["finais", "Esta película ya la vi", "Ve 4 finales distintos en el modo Lisbon"],
    ["surv25", "Aguante de Cho", "Acierta 25 en Supervivencia"],
    ["rand5", "Guardia infinita", "Resuelve 5 casos aleatorios"],
    ["dossies", "Fichero completo", "Desbloquea todos los expedientes"],
    ["epilogo", "Archivo cerrado", "Ve el epílogo"]
];
let fresh = [];
function unlock(id) {
    if (P.ach[id])
        return;
    P.ach[id] = Date.now();
    save();
    fresh.push(id);
    const a = ACH.find(x => x[0] === id);
    toast(`Logro: <b>${a[1]}</b>`);
    SFX.ach();
}
let toastT;
function toast(h) { const t = $("toast"); t.innerHTML = h; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600); }
