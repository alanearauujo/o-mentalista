/* Service worker gerado por ferramentas/build.py. Não edite sw.js direto: edite ferramentas/sw-modelo.js.
   Guarda o jogo no aparelho para abrir sem internet. A versão muda a cada build,
   então quem já instalou recebe a atualização sozinho na próxima abertura. */
const VERSAO = "81f5fb5b2223";
const CACHE = "mentalista-" + VERSAO;
const ARQUIVOS = [
  "./",
  "index.html",
  "manifest.webmanifest?v=ac8ffeb5",
  "icones/favicon.png?v=2c7109e6",
  "icones/icone-apple-180.png?v=7eb10287",
  "css/base.css?v=0a4b8ffe",
  "css/telas.css?v=1473750b",
  "css/skins.css?v=7f91fba2",
  "css/novos.css?v=dac515ca",
  "css/expansao.css?v=0829519a",
  "config.js?v=30c1e24a",
  "dist/dados/perguntas.js?v=4e5ec15a",
  "dist/core/banco.js?v=9602976a",
  "dist/core/estado.js?v=b58e1ec8",
  "dist/core/estatisticas.js?v=c03f88c5",
  "dist/core/som.js?v=28a3e59b",
  "dist/core/conquistas.js?v=584a6adb",
  "dist/core/menu.js?v=4d675a2b",
  "dist/modos/quiz.js?v=5273c4c9",
  "dist/modos/palacio.js?v=47bb36ab",
  "dist/modos/mural.js?v=fca54bdc",
  "dist/modos/interrogatorio.js?v=3bd7fde7",
  "dist/core/emblemas.js?v=f6a28118",
  "dist/core/dossies.js?v=55ea876d",
  "dist/core/progresso.js?v=c05541d2",
  "dist/modos/lisbon.js?v=ed61b191",
  "dist/modos/caso-aleatorio.js?v=ecb5f00a",
  "dist/core/progressao.js?v=86c8c56d",
  "dist/modos/xicaras.js?v=7a65dc87",
  "dist/modos/pendulo.js?v=a66a3f69",
  "dist/core/motor.js?v=e9ceeb03",
  "dist/core/placar.js?v=7889cea6",
  "dist/modos/cena.js?v=d234f3f8",
  "dist/modos/historia-arte.js?v=abdb8041",
  "dist/modos/historia.js?v=2e6693e6",
  "dist/core/trilha.js?v=ece4ed49",
  "dist/modos/extras.js?v=dc524991",
  "dist/modos/arco.js?v=5e11ccbe",
  "dist/core/nuvem.js?v=303369a8",
  "dist/core/avatar.js?v=0f21871b",
  "dist/core/abas.js?v=027adfca",
  "dist/core/app.js?v=cb56e94a",
  "dist/main.js?v=d234274f",
  "wasm/wasm_exec.js",
  "icones/icone-192.png",
  "icones/icone-512.png",
  "icones/icone-mascara-512.png"
];

self.addEventListener("install", (e) => {
  // cache: "reload" busca do servidor de verdade, nunca uma cópia velha guardada pelo navegador
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith("mentalista-") && k !== CACHE && k !== "mentalista-fontes").map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // fontes do Google: usa a guardada e atualiza por trás
  if (url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com") {
    e.respondWith(caches.open("mentalista-fontes").then(async (c) => {
      const guardada = await c.match(req);
      const rede = fetch(req).then((r) => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => guardada);
      return guardada || rede;
    }));
    return;
  }
  if (url.origin !== location.origin) return; // ranking e contas sempre pela rede
  // a página: tenta a rede primeiro para pegar atualizações, e usa a guardada sem internet
  if (req.mode === "navigate") {
    e.respondWith(fetch(req, { cache: "no-store" }).then((r) => { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("./"))));
    return;
  }
  // o resto: guardado primeiro (rápido e sem internet), rede se faltar
  e.respondWith(caches.match(req).then((r) => r || fetch(req).then((resp) => {
    if (resp.ok) { const copia = resp.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
    return resp;
  })));
});
