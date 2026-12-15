/* ===== Ponte com o motor de casos em Go (WebAssembly) =====
   O motor gera casos com solução única garantida. Ele só carrega quando o jogo
   está num servidor (GitHub Pages, Live Server). Abrindo o index.html com dois
   cliques, ou onde o navegador bloqueia WebAssembly, o jogo usa o gerador em
   JavaScript de caso-aleatorio.ts, que continua funcionando. */
type EstadoMotor = "desligado" | "carregando" | "pronto" | "falhou";
let motorEstado: EstadoMotor = "desligado";

function carregarMotor(): void {
  if (motorEstado !== "desligado") return;
  if (location.protocol === "file:" || typeof WebAssembly !== "object") return;
  motorEstado = "carregando";
  renderMotor();
  const sc = document.createElement("script");
  sc.src = RAIZ + "wasm/wasm_exec.js";
  sc.onload = async () => {
    try {
      const go = new window.Go();
      const resp = await fetch(RAIZ + "wasm/motor.wasm");
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const { instance } = await WebAssembly.instantiate(await resp.arrayBuffer(), go.importObject);
      go.run(instance); // o Go dispara o evento "motor-pronto"
    } catch (e) {
      motorEstado = "falhou";
      renderMotor();
    }
  };
  sc.onerror = () => { motorEstado = "falhou"; renderMotor(); };
  document.head.appendChild(sc);
}

addEventListener("motor-pronto", () => { motorEstado = "pronto"; renderMotor(); });

function renderMotor(): void {
  const el = $("motorTag");
  if (!el) return;
  const txt: Record<EstadoMotor, string> = {
    desligado: "Gerador em JavaScript",
    carregando: "Carregando o motor em Go...",
    pronto: `Motor em Go ${window.mentalistaMotor ? window.mentalistaMotor.versao() : ""} · solução única garantida`,
    falhou: "Gerador em JavaScript (o motor em Go não carregou aqui)",
  };
  el.textContent = txt[motorEstado];
  el.dataset.estado = motorEstado;
}

/** Dificuldade sobe a cada 3 casos aleatórios resolvidos: 1 fácil, 2 médio, 3 difícil. */
function dificuldadeAleatoria(): number { return 1 + Math.min(2, Math.floor(P.rand / 3)); }

function casoAleatorio(): Caso {
  if (window.mentalistaMotor) {
    try {
      const semente = Math.floor(Math.random() * 4294967295);
      return JSON.parse(window.mentalistaMotor.gerarCaso(semente, dificuldadeAleatoria())) as Caso;
    } catch (e) { /* cai para o gerador em JS */ }
  }
  return genCase();
}

/* carrega o motor quando o navegador estiver ocioso, para não atrasar a abertura */
setTimeout(() => ("requestIdleCallback" in window ? (window as any).requestIdleCallback(carregarMotor) : carregarMotor()), 2500);
