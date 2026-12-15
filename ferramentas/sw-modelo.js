/* Service worker gerado por ferramentas/build.py. Não edite sw.js direto: edite ferramentas/sw-modelo.js.
   Guarda o jogo no aparelho para abrir sem internet. A versão muda a cada build,
   então quem já instalou recebe a atualização sozinho na próxima abertura. */
const VERSAO = "__VERSAO__";
const CACHE = "mentalista-" + VERSAO;
const ARQUIVOS = __ARQUIVOS__;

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
