/* Service worker gerado por ferramentas/build.py. Não edite sw.js direto: edite ferramentas/sw-modelo.js.
   Guarda o jogo no aparelho para abrir sem internet. A versão muda a cada build,
   então quem já instalou recebe a atualização sozinho na próxima abertura. */
const VERSAO = "60ad97718e99";
const CACHE = "mentalista-" + VERSAO;
const ARQUIVOS = [
  "./",
  "index.html",
  "config.js",
  "manifest.webmanifest",
  "wasm/wasm_exec.js",
  "css/base.css",
  "css/expansao.css",
  "css/novos.css",
  "css/skins.css",
  "css/telas.css",
  "dist/core/abas.js",
  "dist/core/app.js",
  "dist/core/banco.js",
  "dist/core/conquistas.js",
  "dist/core/dossies.js",
  "dist/core/emblemas.js",
  "dist/core/estado.js",
  "dist/core/menu.js",
  "dist/core/motor.js",
  "dist/core/nuvem.js",
  "dist/core/placar.js",
  "dist/core/progressao.js",
  "dist/core/progresso.js",
  "dist/core/som.js",
  "dist/dados/perguntas.js",
  "dist/main.js",
  "dist/modos/arco.js",
  "dist/modos/caso-aleatorio.js",
  "dist/modos/cena.js",
  "dist/modos/historia-arte.js",
  "dist/modos/historia.js",
  "dist/modos/interrogatorio.js",
  "dist/modos/lisbon.js",
  "dist/modos/mural.js",
  "dist/modos/palacio.js",
  "dist/modos/pendulo.js",
  "dist/modos/quiz.js",
  "dist/modos/xicaras.js",
  "dist/tipos.js",
  "icones/favicon.png",
  "icones/icone-192.png",
  "icones/icone-512.png",
  "icones/icone-apple-180.png",
  "icones/icone-mascara-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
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
    e.respondWith(fetch(req).then((r) => { const copia = r.clone(); caches.open(CACHE).then((c) => c.put("./", copia)); return r; })
      .catch(() => caches.match("./").then((r) => r || caches.match("index.html"))));
    return;
  }
  // o resto: guardado primeiro (rápido e sem internet), rede se faltar
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req).then((resp) => {
    if (resp.ok) { const copia = resp.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
    return resp;
  })));
});
