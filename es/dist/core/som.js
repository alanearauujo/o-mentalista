"use strict";
/* ===== Som ===== */
let AC;
function tone(f, d = .12, type = "sine", v = .12, delay = 0) {
    if (!P.sound)
        return;
    try {
        AC = AC || new (window.AudioContext || window.webkitAudioContext)();
        const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
        o.type = type;
        o.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(v, t);
        g.gain.exponentialRampToValueAtTime(.001, t + d);
        o.connect(g).connect(AC.destination);
        o.start(t);
        o.stop(t + d);
    }
    catch (e) { }
}
const SFX = { ok: () => { tone(660, .1); tone(880, .16, "sine", .12, .09); }, bad: () => { tone(150, .35, "sawtooth", .09); }, tick: () => tone(1200, .04, "square", .04), ach: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .2, "triangle", .1, i * .1)), win: () => [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, .25, "triangle", .1, i * .12)), lose: () => [300, 240, 180].forEach((f, i) => tone(f, .4, "sawtooth", .07, i * .2)), click: () => tone(500, .04, "square", .03) };
function setSound(on) { P.sound = on; save(); $("snd").setAttribute("aria-pressed", on); $("snd").textContent = on ? "Sonido activado" : "Sonido desactivado"; $("sndBox").checked = on; }
