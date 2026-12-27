/* Rotas, teclado, título da aba e marcação do grego. */
'use strict';

/* ---------- rotas e teclado ---------- */
var shownHash = null;
function route() {
  var h = location.hash.replace('#', '') || 'quizzes';
  /* guarda a posição da tela do quiz que está sendo deixada */
  if (BY_ID[shownHash] && shownHash !== h && run && run.quiz.id === shownHash && app.querySelector('.meter')) { run.scroll = window.scrollY; saveRun(); }
  shownHash = h;
  setNav(h);
  if (BY_ID[h]) openQuiz(h);
  else if (h.indexOf('p-') === 0) renderWord(h.slice(2));
  else if (h === 'palavras') renderVocab();
  else if (h === 'pronuncia') renderPron();
  else if (h === 'leitura') renderReadList();
  else if (h === 'meu-texto') renderMyText();
  else if (h.indexOf('t-') === 0) renderText(h.slice(2));
  else if (h.indexOf('l-') === 0) renderRead(h.slice(2));
  else if (h === 'referencia') renderRef();
  else if (h === 'perguntas') renderQuestions();
  else { renderHome(); addReset(); }
  var hd = app.querySelector('h2');
  var tt = BY_ID[h] ? BY_ID[h].title : (hd && hd.textContent ? hd.textContent.replace(/\s+/g, ' ').trim() : '');
  document.title = (tt ? tt + ' · ' : '') + 'Grego Ático';
  if (!BY_ID[h]) window.scrollTo(0, 0);
  updateBack(h);
}
function addReset() {
  var any = QUIZZES.some(function (q) { return store.get('best:' + q.id); }) || !!store.get('stats');
  if (!any) return;
  var p = document.createElement('p'); p.className = 'reset';
  p.innerHTML = '<button type="button" class="btn" id="reset">Apagar resultados salvos</button>';
  app.appendChild(p);
  var b = document.getElementById('reset'), armed = false;
  b.addEventListener('click', function () {
    if (!armed) { armed = true; b.textContent = 'Tem certeza? Toque de novo para apagar'; return; }
    QUIZZES.forEach(function (q) { try { localStorage.removeItem('grego:best:' + q.id); } catch (e) {} });
    try { localStorage.removeItem('grego:stats'); } catch (e) {}
    QUIZZES.forEach(function (q) { dropRun(q.id); });
    try { localStorage.removeItem('grego:lastQuiz'); } catch (e) {}
    lastQuizMem = null;
    route();
  });
}
/* marca o trecho grego com lang="grc" (leitores de tela, hifenização e fontes) */
var GREEK_RUN = /[\u0370-\u03FF\u1F00-\u1FFF]+(?:[ \u00A0,.;·’“”?!-]+[\u0370-\u03FF\u1F00-\u1FFF]+)*/g, markQueued = false;
function markGreek() {
  markQueued = false;
  var w = document.createTreeWalker(app, NodeFilter.SHOW_TEXT, null), nodes = [], n;
  while ((n = w.nextNode())) {
    var pe = n.parentElement;
    if (!pe || pe.closest('[lang="grc"],script,style,textarea,input')) continue;
    GREEK_RUN.lastIndex = 0;
    if (GREEK_RUN.test(n.nodeValue)) nodes.push(n);
  }
  nodes.forEach(function (t) {
    var txt = t.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
    GREEK_RUN.lastIndex = 0;
    while ((m = GREEK_RUN.exec(txt))) {
      if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
      var sp = document.createElement('span'); sp.lang = 'grc'; sp.textContent = m[0]; frag.appendChild(sp);
      last = m.index + m[0].length;
    }
    if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
    t.parentNode.replaceChild(frag, t);
  });
}
if (window.MutationObserver) {
  new MutationObserver(function () { if (!markQueued) { markQueued = true; requestAnimationFrame(markGreek); } }).observe(app, { childList: true, subtree: true });
}
window.addEventListener('hashchange', route);
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[data-go]');
  if (!a) return;
  e.preventDefault();
  var t = document.getElementById(a.getAttribute('data-go'));
  if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.addEventListener('keydown', function (e) {
  if (!run || run.answered || !app.querySelector('.opt') || e.ctrlKey || e.metaKey || e.altKey) return;
  var n = parseInt(e.key, 10);
  if (n >= 1 && n <= run.items[run.idx].options.length) answer(n - 1);
});
route();
