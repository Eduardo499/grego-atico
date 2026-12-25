/* Telas do quiz: lista, pergunta, resposta, explicação dos erros e resultado. */
'use strict';

/* ---------- telas ---------- */
var run = null;

function setNav(h) {
  var map = { palavras: 'nav-voc', pronuncia: 'nav-pron', referencia: 'nav-ref', leitura: 'nav-read', perguntas: 'nav-perg' };
  var cur = map[h] || (BY_ID[h] && BY_ID[h].home === 'palavras' ? 'nav-voc' : h.indexOf('p-') === 0 ? 'nav-voc' : h.indexOf('l-') === 0 || h.indexOf('t-') === 0 || h === 'meu-texto' ? 'nav-read' : 'nav-quizzes');
  ['nav-quizzes', 'nav-voc', 'nav-pron', 'nav-read', 'nav-ref', 'nav-perg'].forEach(function (id) {
    var a = document.getElementById(id);
    if (id === cur) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

function renderHome() {
  function card(q) {
    var best = store.get('best:' + q.id);
    return '<a class="qcard" href="#' + q.id + '">' +
      '<div class="mark' + (q.mark.indexOf(' ') < 0 && q.mark.length > 6 ? ' long' : '') + '">' + esc(q.mark) + '</div>' +
      '<div><h3>' + esc(q.title) + '</h3><p>' + esc(q.blurb) + '</p>' +
      '<div class="meta"><span><b>' + q.n + '</b> perguntas</span>' +
      (best ? '<span>Melhor resultado: <b>' + best.score + '/' + best.total + '</b></span>' : '<span>Ainda não feito</span>') +
      '</div></div></a>';
  }
  var html = GROUPS.map(function (g) {
    var list = QUIZZES.filter(function (q) { return q.group === g[0] && !q.home; });
    return '<h3 class="grp">' + esc(g[1]) + '</h3><div class="qlist">' + list.map(card).join('') + '</div>';
  }).join('');
  app.innerHTML = '<h2 class="section">Seção 1 · A fraude do seguro</h2>' +
    '<p class="lede">Quizzes de gramática, formas verbais, tradução das seções 1A–B, 1C–D, 1E–F e 1G do <i>Reading Greek</i>. Cada rodada sorteia perguntas e embaralha as alternativas. Os quizzes de vocabulário estão na aba Vocabulário.</p>' + html;
}

function startQuiz(id) {
  var quiz = BY_ID[id];
  run = { quiz: quiz, items: buildRun(quiz), idx: 0, score: 0, answered: false, missed: [] };
  renderQuestion();
}
function startMissed() {
  var items = run.missed.map(function (m) { return buildOptions(m.q); });
  run = { quiz: run.quiz, items: shuffle(items), idx: 0, score: 0, answered: false, missed: [], review: true };
  renderQuestion();
}

function renderQuestion() {
  var it = run.items[run.idx], q = it.q, total = run.items.length;
  var big = q.greek ? '<p class="big">' + (q.greekBlank ? blanks(q.greek) : esc(q.greek)) + '</p>' : '';
  var opts = it.options.map(function (o, i) {
    return '<button type="button" class="opt" data-i="' + i + '"><span class="key">' + (i + 1) + '</span><span class="txt' + (q.greekOpts ? ' greek' : '') + '">' + esc(o) + '</span><span class="mk"></span></button>';
  }).join('');
  app.innerHTML =
    '<div class="qbar"><a href="#' + (run.quiz.home || 'quizzes') + '">← ' + (run.quiz.home ? 'Vocabulário' : 'Quizzes') + '</a><span>' + esc(run.quiz.title) + (run.review ? ' · revisão' : '') + '</span><span>Pergunta ' + (run.idx + 1) + ' de ' + total + '</span></div>' +
    '<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + run.idx + '"><span style="width:' + (run.idx / total * 100) + '%"></span></div>' +
    '<article class="card">' +
    '<p class="tag">' + esc(q.tag) + '</p>' +
    '<h2 class="prompt">' + esc(q.prompt) + '</h2>' + big +
    '<div class="opts" role="group" aria-label="Alternativas">' + opts + '</div>' +
    '<div id="fb" aria-live="polite"></div>' +
    '<div class="actions"><button type="button" class="btn primary" id="next" hidden></button></div>' +
    '</article>';
  run.answered = false;
  var btns = app.querySelectorAll('.opt');
  for (var i = 0; i < btns.length; i++) btns[i].addEventListener('click', onPick);
  document.getElementById('next').addEventListener('click', onNext);
  window.scrollTo(0, 0);
}

function onPick(e) {
  if (run.answered) return;
  var i = parseInt(e.currentTarget.getAttribute('data-i'), 10);
  answer(i);
}

/* ---------- explicação dos erros: análise das formas ---------- */
var GL = null;
function glossIndex() {
  if (GL) return GL;
  GL = { forms: {}, voc: {}, pt: {} };
  var CASES = ['nominativo', 'acusativo', 'genitivo', 'dativo', 'vocativo'];
  function add(f, label) {
    if (!f || typeof f !== 'string') return;
    [f, f.replace('(ν)', ''), f.replace('(ν)', 'ν')].forEach(function (k) {
      var a = GL.forms[k] = GL.forms[k] || [];
      if (a.indexOf(label) < 0) a.push(label);
    });
  }
  Object.keys(AN).forEach(function (id) {
    var e = AN[id];
    if (e.kind === 'verb' && e.rows) e.rows.forEach(function (r, i) { add(r[1], (i < 6 ? PERS_LONG[i].replace(/ \(.*\)$/, '') : r[0]) + ' de ' + e.look + ' (“' + r[2] + '”)'); });
    if (e.kind === 'noun' && e.sg) {
      e.sg.forEach(function (f, i) { add(f, CASES[i] + ' singular de ' + e.look); });
      (e.pl || []).forEach(function (f, i) { add(f, CASES[i] + ' plural de ' + e.look); });
    }
  });
  ['sg', 'pl'].forEach(function (n) { ['m', 'f', 'n'].forEach(function (g) { ['nom', 'acc', 'gen', 'dat'].forEach(function (c) { add(ART[n][g][c], 'artigo definido, ' + GEN[g] + ', ' + CASE[c] + ' ' + NUM[n]); }); }); });
  SECTIONS.forEach(function (s) { s.words.forEach(function (w) { GL.voc[w.g.replace(/;$/, '')] = w.pt; if (!GL.pt[w.pt]) GL.pt[w.pt] = w.g; }); });
  return GL;
}
function gloss(s) {
  if (!s) return '';
  var g = glossIndex(), t = String(s).replace(/[.,·;?!]+$/, '').trim(), parts = [];
  if (g.forms[t]) parts.push(g.forms[t].slice(0, 3).join(' ou '));
  if (g.voc[t]) parts.push('palavra do vocabulário: “' + g.voc[t] + '”');
  if (g.pt[s]) parts.push('é a tradução de ' + g.pt[s]);
  return parts.join('; ');
}
function gk(t) { return /[Ͱ-Ͽἀ-῿]/.test(t) ? '<span class="greek">' + esc(t) + '</span>' : esc(t); }
function analysisHtml(q, chosen) {
  var out = [], c;
  if (chosen != null && chosen !== q.correct && (c = gloss(chosen))) out.push('<div class="why"><b>Você marcou</b> ' + gk(chosen) + ': ' + esc(c) + '.</div>');
  if ((c = gloss(q.correct))) out.push('<div class="why"><b>Correta</b> ' + gk(q.correct) + ': ' + esc(c) + '.</div>');
  if (q.greek && !q.greekBlank && !/\s/.test(q.greek.trim()) && (c = gloss(q.greek))) out.push('<div class="why"><b>Forma do enunciado</b> ' + gk(q.greek) + ': ' + esc(c) + '.</div>');
  return out.join('');
}

function answer(i) {
  var it = run.items[run.idx], q = it.q, ok = i === it.ci;
  run.answered = true;
  recordAnswer(q, ok);
  it.chosen = it.options[i];
  var btns = app.querySelectorAll('.opt');
  for (var k = 0; k < btns.length; k++) {
    btns[k].disabled = true;
    var mk = btns[k].querySelector('.mk');
    if (k === it.ci) { btns[k].classList.add('ok'); mk.textContent = '✓ Correta'; }
    else if (k === i) { btns[k].classList.add('no'); mk.textContent = '✗ Sua resposta'; }
  }
  if (ok) run.score++; else run.missed.push(it);
  var fb = document.getElementById('fb');
  fb.innerHTML = '<div class="fb ' + (ok ? 'good' : 'bad') + '"><strong>' + (ok ? '✓ Correto.' : '✗ Resposta correta: <span class="' + (q.greekOpts ? 'greek' : '') + '">' + esc(q.correct) + '</span>') + '</strong>' + esc(q.explain) + analysisHtml(q, it.options[i]) + '</div>';
  var next = document.getElementById('next');
  next.textContent = run.idx + 1 < run.items.length ? 'Próxima →' : 'Ver resultado';
  next.hidden = false;
  next.focus();
}
function onNext() {
  run.idx++;
  if (run.idx < run.items.length) renderQuestion(); else renderResult();
}

function renderResult() {
  var total = run.items.length, score = run.score, pct = Math.round(score / total * 100);
  if (!run.review) {
    var best = store.get('best:' + run.quiz.id);
    if (!best || score > best.score) store.set('best:' + run.quiz.id, { score: score, total: total });
  }
  var msg = pct === 100 ? 'Perfeito. Nenhum erro.' : pct >= 80 ? 'Muito bom. Revise os poucos erros abaixo.' : pct >= 60 ? 'Bom caminho. Vale rever os erros e tentar de novo.' : 'Releia a gramática da seção e tente outra rodada.';
  var missedHtml = '';
  if (run.missed.length) {
    missedHtml = '<div class="missed"><h3>Para revisar (' + run.missed.length + ')</h3>' + run.missed.map(function (it) {
      var q = it.q;
      return '<div class="miss"><p class="q">' + esc(q.prompt) + '</p>' +
        (q.greek ? '<p class="big">' + (q.greekBlank ? blanks(q.greek) : esc(q.greek)) + '</p>' : '') +
        '<p class="ans">Resposta: <span class="' + (q.greekOpts ? 'greek' : '') + '">' + esc(q.correct) + '</span></p><p>' + esc(q.explain) + '</p>' + analysisHtml(q, it.chosen) + '</div>';
    }).join('') + '</div>';
  }
  app.innerHTML = '<div class="qbar"><a href="#' + (run.quiz.home || 'quizzes') + '">← ' + (run.quiz.home ? 'Vocabulário' : 'Quizzes') + '</a><span>' + esc(run.quiz.title) + (run.review ? ' · revisão' : '') + '</span></div>' +
    '<div class="meter"><span style="width:100%"></span></div>' +
    '<article class="card"><div class="score"><div class="num">' + score + '<small> / ' + total + '</small></div><p>' + pct + '% de acertos · ' + msg + '</p></div>' +
    '<div class="row-actions"><button type="button" class="btn primary" id="again">Nova rodada</button>' +
    (run.missed.length ? '<button type="button" class="btn" id="redo">Refazer só os erros</button>' : '') +
    '<a class="btn" href="#' + (run.quiz.home || 'quizzes') + '" style="text-decoration:none">' + (run.quiz.home ? 'Voltar ao vocabulário' : 'Voltar aos quizzes') + '</a></div>' + missedHtml + '</article>';
  var quiz = run.quiz;
  document.getElementById('again').addEventListener('click', function () { startQuiz(quiz.id); });
  var redo = document.getElementById('redo');
  if (redo) redo.addEventListener('click', startMissed);
  window.scrollTo(0, 0);
}
