/* Textos por seção e "Meu texto": leitura com tradução e significado de cada palavra ao tocar. */
'use strict';

function wordButtons(line) {
  var out = '', last = 0, m;
  GREEK_WORD.lastIndex = 0;
  while ((m = GREEK_WORD.exec(line))) {
    out += esc(line.slice(last, m.index)) + '<button type="button" class="w" lang="grc">' + esc(m[0]) + '</button>';
    last = m.index + m[0].length;
  }
  return out + esc(line.slice(last));
}
function glossHtml(word) {
  var hits = lookupWord(word);
  if (!hits.length) return '<p class="muted">Esta palavra ainda não está no vocabulário das seções 1A–G. <a href="https://logeion.uchicago.edu/' + encodeURIComponent(word.replace(/[’ʼ'᾽]$/, '')) + '" target="_blank" rel="noopener">Procurar no Logeion</a></p>';
  return hits.map(function (h) {
    return '<div class="ghit"><p class="gpt">' + esc(h.pt) + '</p><p class="gmeta">' + esc(h.forma) + '</p><p class="gmeta">Verbete: <b class="greek">' + esc(h.lemma) + '</b>' + (h.pt !== h.dict ? ' · ' + esc(h.dict) : '') + ' · <a href="#p-' + h.id + '">ver análise</a></p></div>';
  }).join('');
}
/* liga o toque nas palavras ao painel fixo de significado */
function bindGloss(root) {
  var panel = document.createElement('div');
  panel.className = 'gloss'; panel.hidden = true; panel.setAttribute('role', 'status');
  root.appendChild(panel);
  var cur = null;
  function close() { panel.hidden = true; if (cur) cur.classList.remove('on'); cur = null; }
  root.addEventListener('click', function (e) {
    if (e.target.closest('.gclose')) { close(); return; }
    var b = e.target.closest('.w');
    if (!b) return;
    if (b === cur) { close(); return; }
    if (cur) cur.classList.remove('on');
    cur = b; b.classList.add('on');
    panel.innerHTML = '<div class="ghead"><span class="greek">' + esc(b.textContent) + '</span><button type="button" class="gclose" aria-label="Fechar">×</button></div>' + glossHtml(b.textContent);
    panel.hidden = false;
    var over = b.getBoundingClientRect().bottom - panel.getBoundingClientRect().top + 12;
    if (over > 0) window.scrollBy({ top: over, behavior: 'smooth' });
  });
}
function textWords(lines) {
  var seen = {}, out = [];
  lines.forEach(function (l) {
    (l.match(GREEK_WORD) || []).forEach(function (w) {
      lookupWord(w).slice(0, 1).forEach(function (h) { if (!seen[h.id]) { seen[h.id] = true; out.push(h); } });
    });
  });
  return out;
}
function wordListHtml(lines) {
  var ws = textWords(lines);
  if (!ws.length) return '';
  return '<details class="alts twords"><summary>Palavras deste texto (' + ws.length + ')</summary><ul class="exs">' + ws.map(function (h) {
    return '<li><a href="#p-' + h.id + '"><span class="greek">' + esc(h.lemma) + '</span></a> · ' + esc(h.dict) + '</li>';
  }).join('') + '</ul></details>';
}
function trToggle(body) {
  var box = document.getElementById('ttr');
  box.addEventListener('change', function () { store.set('textPt', box.checked); body.classList.toggle('no-pt', !box.checked); });
}
function trTools(show) { return '<div class="tools"><label for="ttr"><input type="checkbox" id="ttr"' + (show ? ' checked' : '') + '> Mostrar tradução</label></div>'; }

function renderText(id) {
  var t = TBY[id];
  if (!t) { location.hash = 'leitura'; return; }
  var show = store.get('textPt') !== false, i = TEXTS.indexOf(t);
  var lines = t.lines.map(function (l) {
    return '<div class="rline"><p class="rg greek">' + wordButtons(l[0]) + '</p><p class="rp">' + esc(l[1]) + '</p><button type="button" class="peek">ver tradução</button></div>';
  }).join('');
  app.innerHTML =
    '<div class="qbar"><a href="#leitura">← Leitura</a><span></span></div>' +
    '<article class="card reader"><p class="tag">Seção ' + esc(t.sec.replace('-', '–')) + '</p><h2 class="wtitle">' + esc(t.title) + '</h2>' +
    '<p class="wsub">' + esc(t.intro) + '</p><p class="hint">Toque em uma palavra para ver o significado.</p>' + trTools(show) +
    '<div id="rbody"' + (show ? '' : ' class="no-pt"') + '>' + lines + '</div>' +
    wordListHtml(t.lines.map(function (l) { return l[0]; })) +
    '<p class="note">Texto escrito para este app com o vocabulário e a gramática da seção. Não é o texto do <i>Reading Greek</i>.</p></article>' +
    '<div class="pn">' + (i > 0 ? '<a href="#t-' + TEXTS[i - 1].id + '">← ' + esc(TEXTS[i - 1].title) + '</a>' : '<span></span>') + (i < TEXTS.length - 1 ? '<a href="#t-' + TEXTS[i + 1].id + '">' + esc(TEXTS[i + 1].title) + ' →</a>' : '<span></span>') + '</div>';
  var body = document.getElementById('rbody');
  trToggle(body);
  body.addEventListener('click', function (e) { if (e.target.closest('.peek')) e.target.closest('.rline').classList.toggle('shown'); });
  bindGloss(app.querySelector('.reader'));
}

/* "Meu texto": o que o usuário cola fica só neste navegador */
function renderMyText() {
  var saved = store.get('myText') || { gr: '', pt: '' };
  app.innerHTML =
    '<div class="qbar"><a href="#leitura">← Leitura</a><span></span></div>' +
    '<article class="card reader"><h2 class="wtitle">Meu texto</h2>' +
    '<p class="wsub">Cole ou digite um trecho em grego, do seu exemplar, por exemplo. Ele fica salvo só neste navegador.</p>' +
    '<form id="myform"><label class="flabel" for="mygr">Texto grego</label><textarea id="mygr" class="greek" rows="5" lang="grc">' + esc(saved.gr) + '</textarea>' +
    '<label class="flabel" for="mypt">Sua tradução (opcional)</label><textarea id="mypt" rows="4">' + esc(saved.pt) + '</textarea>' +
    '<p><button type="submit" class="btn primary">Ler</button> <button type="button" class="btn" id="myclear">Apagar</button></p></form>' +
    '<div id="myread"></div></article>';
  var out = document.getElementById('myread'), gr = document.getElementById('mygr'), pt = document.getElementById('mypt');
  function read() {
    var lines = (gr.value.replace(/\s*\n\s*/g, ' ').match(/[^.;·!\u037E\u0387]+[.;·!\u037E\u0387]*/g) || []).map(function (x) { return x.trim(); }).filter(Boolean);
    if (!lines.length) { out.innerHTML = ''; return; }
    if (!(gr.value.match(GREEK_WORD) || []).length) { out.innerHTML = '<p class="hint">Não encontrei letras gregas. Se o texto colado de um PDF saiu com símbolos estranhos, será preciso digitá-lo.</p>'; return; }
    out.innerHTML = '<p class="hint">Toque em uma palavra para ver o significado.</p>' + lines.map(function (l) { return '<div class="rline"><p class="rg greek">' + wordButtons(l) + '</p></div>'; }).join('') +
      (pt.value.trim() ? '<h3 class="sub">Sua tradução</h3><p class="mytr">' + esc(pt.value.trim()) + '</p>' : '') + wordListHtml(lines);
  }
  function save() { store.set('myText', { gr: gr.value, pt: pt.value }); }
  gr.addEventListener('input', save); pt.addEventListener('input', save);
  document.getElementById('myform').addEventListener('submit', function (e) { e.preventDefault(); save(); read(); out.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  var armed = false, clr = document.getElementById('myclear');
  clr.addEventListener('click', function () {
    if (!armed && (gr.value || pt.value)) { armed = true; clr.textContent = 'Toque de novo para apagar'; return; }
    armed = false; clr.textContent = 'Apagar'; gr.value = ''; pt.value = ''; out.innerHTML = ''; save();
  });
  bindGloss(app.querySelector('.reader'));
  read();
}
