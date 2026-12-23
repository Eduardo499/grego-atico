/* Aba Perguntas: todas as perguntas, com resposta, explicação, acertos/erros e onde aparecem. */
'use strict';

/* ---------- contagem de acertos e erros por pergunta ---------- */
function qKey(q) { return q.key || q.id; }
function getStats() { return store.get('stats') || {}; }
function recordAnswer(q, ok) {
  var s = getStats(), k = qKey(q), c = s[k] || [0, 0];
  c[ok ? 0 : 1]++;
  s[k] = c;
  store.set('stats', s);
}

/* junta o banco e as perguntas geradas do vocabulário, anotando em quais quizzes cada uma pode aparecer */
function allQuestions() {
  var list = [], byKey = {};
  function entry(q) {
    var k = qKey(q);
    if (!byKey[k]) {
      var secs = q.word ? [q.word.home].concat(q.word.core ? [q.word.core] : []) : [q.secao];
      byKey[k] = { q: q, key: k, secs: secs, area: q.word ? 'vocabulário' : q.area, quizzes: [] };
      list.push(byKey[k]);
    }
    return byKey[k];
  }
  QDB.forEach(entry);
  QUIZZES.forEach(function (quiz) {
    var qs = quiz.sel ? poolOf(quiz) : quiz.bank().filter(function (q) { return quiz.mix[q.kind]; });
    qs.forEach(function (q) { entry(q).quizzes.push(quiz); });
  });
  return list;
}

var QF = { text: '', sec: '', area: '', quiz: '', status: '', sort: '' };
var QPAGE = 30;

function renderQuestions() {
  var all = allQuestions(), stats = getStats(), shown = QPAGE;
  function count(e) { return stats[e.key] || [0, 0]; }
  function options(pairs, cur) {
    return pairs.map(function (p) { return '<option value="' + esc(p[0]) + '"' + (p[0] === cur ? ' selected' : '') + '>' + esc(p[1]) + '</option>'; }).join('');
  }
  function select(id, label, pairs) {
    return '<label class="fsel"><span>' + label + '</span><select id="qf-' + id + '">' + options(pairs, QF[id]) + '</select></label>';
  }
  var right = 0, wrong = 0, done = 0;
  all.forEach(function (e) { var c = count(e); right += c[0]; wrong += c[1]; if (c[0] + c[1]) done++; });

  app.innerHTML = '<h2 class="section">Perguntas</h2>' +
    '<p class="lede">Todas as <b>' + all.length + '</b> perguntas do app, com resposta, explicação e os quizzes em que aparecem. Você já respondeu <b>' + done + '</b> delas: <b class="okc">✓ ' + right + '</b> acertos e <b class="noc">✗ ' + wrong + '</b> erros. A contagem fica salva neste navegador.</p>' +
    '<div class="tools"><input type="search" id="qf-text" placeholder="Buscar em grego, português ou código" aria-label="Buscar pergunta" value="' + esc(QF.text) + '"></div>' +
    '<div class="filters">' +
    select('sec', 'Seção', [['', 'Todas'], ['1A-B', '1A–B'], ['1C-D', '1C–D'], ['1E-F', '1E–F'], ['1G', '1G']]) +
    select('area', 'Área', [['', 'Todas'], ['gramática', 'Gramática'], ['conjugação', 'Conjugação'], ['tradução', 'Tradução'], ['vocabulário', 'Vocabulário']]) +
    select('quiz', 'Quiz', [['', 'Todos']].concat(QUIZZES.map(function (q) { return [q.id, q.title]; }))) +
    select('status', 'Resultado', [['', 'Todas'], ['errou', 'Já errei'], ['acertou', 'Já acertei'], ['nunca', 'Nunca respondi']]) +
    select('sort', 'Ordem', [['', 'Do banco'], ['erros', 'Mais erradas'], ['acertos', 'Mais certas']]) +
    '</div><p class="muted" id="qcount" role="status"></p><div id="qitems"></div>' +
    '<p class="reset"><button type="button" class="btn" id="qmore">Mostrar mais</button></p>';

  function filtered() {
    var t = norm(QF.text.trim());
    var out = all.filter(function (e) {
      var q = e.q, c = count(e);
      if (QF.sec && e.secs.indexOf(QF.sec) < 0) return false;
      if (QF.area && e.area !== QF.area) return false;
      if (QF.quiz && !e.quizzes.some(function (z) { return z.id === QF.quiz; })) return false;
      if (QF.status === 'errou' && !c[1]) return false;
      if (QF.status === 'acertou' && !c[0]) return false;
      if (QF.status === 'nunca' && c[0] + c[1]) return false;
      return !t || norm([e.key, q.prompt, q.greek || '', q.correct, q.explain].join(' ')).indexOf(t) >= 0;
    });
    if (QF.sort) { var i = QF.sort === 'erros' ? 1 : 0; out.sort(function (a, b) { return count(b)[i] - count(a)[i]; }); }
    return out;
  }
  function item(e) {
    var q = e.q, c = count(e), gr = q.greekOpts ? ' greek' : '';
    var where = e.quizzes.length ? e.quizzes.map(function (z) { return '<a href="#' + z.id + '">' + esc(z.title) + '</a>'; }).join(' · ') : 'nenhum quiz';
    var others = q.word ?
      '<p class="muted">As alternativas erradas são sorteadas entre as outras palavras do quiz. <a href="#p-' + q.word.id + '">Análise da palavra →</a></p>' :
      '<details class="alts"><summary>Alternativas erradas possíveis (' + q.wrong.length + ')</summary><ul>' + q.wrong.map(function (w) { return '<li class="' + gr.trim() + '">' + esc(w) + '</li>'; }).join('') + '</ul></details>';
    return '<article class="qitem">' +
      '<p class="qmeta"><span><b>' + esc(e.key) + '</b> · ' + esc(e.secs.join(', ').replace(/-/g, '–')) + ' · ' + esc(e.area) + (q.topico ? ' · ' + esc(q.topico) : ' · ' + esc(q.tag)) + '</span>' +
      '<span class="tally"><b class="okc" title="acertos">✓ ' + c[0] + '</b> <b class="noc" title="erros">✗ ' + c[1] + '</b></span></p>' +
      '<p class="q">' + esc(q.prompt) + '</p>' +
      (q.greek ? '<p class="big">' + (q.greekBlank ? blanks(q.greek) : esc(q.greek)) + '</p>' : '') +
      '<p class="ans">Resposta: <span class="' + gr.trim() + '">' + esc(q.correct) + '</span></p>' +
      '<p>' + esc(q.explain) + '</p>' + analysisHtml(q, null) +
      '<p class="muted">Aparece em: ' + where + '</p>' + others + '</article>';
  }
  function paint() {
    var list = filtered();
    document.getElementById('qcount').textContent = list.length ? 'Mostrando ' + Math.min(shown, list.length) + ' de ' + list.length + ' perguntas.' : 'Nenhuma pergunta com esses filtros.';
    document.getElementById('qitems').innerHTML = list.slice(0, shown).map(item).join('');
    document.getElementById('qmore').hidden = shown >= list.length;
  }
  ['text', 'sec', 'area', 'quiz', 'status', 'sort'].forEach(function (id) {
    var el = document.getElementById('qf-' + id);
    el.addEventListener(id === 'text' ? 'input' : 'change', function () { QF[id] = el.value; shown = QPAGE; paint(); });
  });
  document.getElementById('qmore').addEventListener('click', function () { shown += QPAGE; paint(); });
  paint();
}
