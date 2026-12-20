/* Tela de análise individual de uma palavra. */
'use strict';

function tbl(head, rows, hlRow) {
  var h = '<thead><tr>' + head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead>';
  var b = '<tbody>' + rows.map(function (r, i) {
    return '<tr' + (i === hlRow ? ' class="hl"' : '') + '>' + r.map(function (c, j) { return j === 0 ? '<th scope="row">' + esc(c) + '</th>' : '<td' + (/[\u0370-\u03FF\u1F00-\u1FFF]/.test(c) && !/[a-záéíóúâêôãõç]{3,}/i.test(c.replace(/[\u0370-\u03FF\u1F00-\u1FFF]/g, '')) ? ' class="g"' : '') + '>' + esc(c) + '</td>'; }).join('') + '</tr>';
  }).join('') + '</tbody>';
  return '<div class="scroll-x"><table>' + h + b + '</table></div>';
}
function nounTables(e) {
  var cs = ['nom', 'acc', 'gen', 'dat'];
  var rows = CASES4.map(function (name, i) {
    return [name, e.sg ? ART.sg[e.gender][cs[i]] + ' ' + e.sg[i] : '—', e.pl ? ART.pl[e.gender][cs[i]] + ' ' + e.pl[i] : '—'];
  });
  rows.push(['vocativo', e.sg ? e.sg[4] : '—', e.pl ? e.pl[4] : '—']);
  return tbl(['', 'singular', 'plural'], rows);
}

function renderWord(id) {
  var e = AN[id];
  if (!e) { location.hash = 'palavras'; return; }
  var base = e.hidden ? e : WORD[id];
  var lemma = e.of ? AN[e.of] : e;
  var lemBase = e.of ? (AN[e.of].hidden ? AN[e.of] : WORD[e.of]) : base;
  var facts = e.facts;
  if (!facts) {
    facts = [];
    if (e.kind === 'form') {
      facts.push(['Esta forma', e.what]);
      facts.push(['Verbo de origem', lemma.dict]);
    } else {
      facts.push(['Forma de dicionário', e.dict]);
      facts.push(['Classe', base.cls + (e.gender ? ' · ' + GEN[e.gender] : '')]);
      if (e.decl) facts.push([e.kind === 'verb' ? 'Conjugação' : e.kind === 'noun' ? 'Declinação' : 'Flexão', e.decl]);
    }
  }
  var note = e.kind === 'form' ? lemma.note : e.note;
  var body = '';
  if (e.kind === 'noun') body += nounTables(e);
  else if (e.kind === 'form') body += tbl(lemma.head, lemma.rows, e.hl);
  else if (e.kind === 'verb') body += tbl(e.head, e.rows);
  else if (e.tables) body += e.tables.map(function (t) { return '<h3 class="sub">' + esc(t.title) + '</h3>' + tbl(t.head, t.rows); }).join('');
  var lookTerm = e.look || (lemma && lemma.look) || base.g;
  var dl = '<dl class="facts">' + facts.map(function (f) { return '<dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd>'; }).join('') + '</dl>';
  var exs = (e.ex || []).map(function (x) {
    return '<li><span class="greek">' + esc(x[0]) + '</span><br>' + esc(x[1]) + (x[2] ? ' <span class="muted">(exemplo construído)</span>' : '') + '</li>';
  }).join('');
  var i = ORDER.indexOf(id);
  var nav = '';
  if (i >= 0) {
    nav = (i > 0 ? '<a href="#p-' + ORDER[i - 1] + '">← ' + esc(WORD[ORDER[i - 1]].g) + '</a>' : '<span></span>') +
      (i < ORDER.length - 1 ? '<a href="#p-' + ORDER[i + 1] + '">' + esc(WORD[ORDER[i + 1]].g) + ' →</a>' : '<span></span>');
  }
  var lemLink = e.kind === 'form' ? '<p class="note">Veja o verbo completo: <a href="#p-' + e.of + '">' + esc(lemBase.g) + '</a>.</p>' : '';
  app.innerHTML =
    '<div class="qbar"><a href="#palavras">← Vocabulário</a><span></span></div>' +
    '<article class="card word"><p class="tag">Análise da palavra</p>' +
    '<h2 class="wtitle greek">' + esc(base.g) + '</h2>' +
    '<p class="wsub"><span class="pr">' + esc(base.pr) + '</span> · ' + esc(base.pt) + '<span class="chip">' + esc(base.cls) + '</span></p>' +
    dl + body + lemLink +
    (note ? '<p class="note">' + esc(note) + '</p>' : '') +
    (exs ? '<h3 class="sub">Exemplos</h3><ul class="exs">' + exs + '</ul>' : '') +
    '<p class="links">Consultar: <a href="https://logeion.uchicago.edu/' + encodeURIComponent(lookTerm) + '" target="_blank" rel="noopener">Logeion</a> · <a href="https://en.wiktionary.org/wiki/' + encodeURIComponent(lookTerm) + '#Ancient_Greek" target="_blank" rel="noopener">Wiktionary</a></p>' +
    '</article>' + (nav ? '<div class="pn">' + nav + '</div>' : '');
  window.scrollTo(0, 0);
}
