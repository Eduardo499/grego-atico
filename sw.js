/* Cache simples para uso offline: rede primeiro, cache como reserva. */
var CACHE = 'grego-atico-v5';
var CORE = ['./', 'index.html', 'css/estilo.css', 'js/utilidades.js', 'js/dados/artigo.js', 'js/dados/palavras.js', 'js/dados/perguntas.js', 'js/quizzes.js', 'js/rodada.js', 'js/telas/quiz.js', 'js/telas/referencia.js', 'js/dados/leituras.js', 'js/telas/leitura.js', 'js/dados/textos.js', 'js/lexico.js', 'js/telas/textos.js', 'js/telas/vocabulario.js', 'js/telas/perguntas.js', 'js/telas/pronuncia.js', 'js/analises/base.js', 'js/analises/secao-1cd.js', 'js/analises/secao-1ef.js', 'js/analises/extras.js', 'js/analises/vocabulario-corrente.js', 'js/analises/secao-1g.js', 'js/telas/palavra.js', 'js/app.js', 'favicon/favicon.ico', 'favicon/favicon-32x32.png', 'favicon/apple-touch-icon.png', 'favicon/site.webmanifest'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var u = new URL(e.request.url);
  if (u.origin !== location.origin && u.hostname.indexOf('fonts.g') !== 0) return;
  e.respondWith(fetch(e.request).then(function (r) {
    var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); return r;
  }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
