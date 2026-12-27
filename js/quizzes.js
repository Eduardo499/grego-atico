/* Lista de quizzes, grupos e seleção de perguntas. */
'use strict';

function sharesGrp(a, b) {
  if (!a.grp || !b.grp) return false;
  var B = b.grp.split(' ');
  return a.grp.split(' ').some(function (t) { return B.indexOf(t) >= 0; });
}
function bankVocab(list) {
  list = list || VOC;
  var out = [];
  list.forEach(function (w) {
    var others = list.filter(function (x) { return x !== w && !sharesGrp(w, x); });
    out.push({ key: 'v:' + w.id + ':gr2pt', word: w, kind: 'gr2pt', tag: 'Grego → português', prompt: 'O que significa esta palavra?', greek: w.g, correct: w.pt, wrong: others.map(function (x) { return x.pt; }), explain: w.g + ' (' + w.pr + ') = ' + w.pt + '.' });
    out.push({ key: 'v:' + w.id + ':pt2gr', word: w, kind: 'pt2gr', tag: 'Português → grego', prompt: 'Qual palavra grega significa “' + w.pt + '”?', correct: w.g, wrong: others.map(function (x) { return x.g; }), greekOpts: true, explain: w.g + ' (' + w.pr + ') = ' + w.pt + '.' });
    if (w.w) {
      out.push({ key: 'v:' + w.id + ':article', word: w, kind: 'article', tag: 'Gênero do substantivo', prompt: 'Qual artigo acompanha este substantivo no nominativo singular?', greek: w.w, correct: w.art, wrong: ['ὁ', 'ἡ', 'τό'].filter(function (a) { return a !== w.art; }), greekOpts: true, explain: w.g + ' (' + ART_GENDER[w.art] + ').' });
    }
  });
  return out;
}

function poolOf(quiz) {
  return QDB.filter(function (q) {
    return ['secao', 'area', 'topico'].every(function (f) { return !quiz.sel[f] || quiz.sel[f].indexOf(q[f]) >= 0; });
  });
}
/* sorteia n perguntas revezando os tópicos, para nenhum tópico dominar a rodada */
function pickBalanced(pool, n) {
  var groups = {}, out = [];
  shuffle(pool).forEach(function (q) { (groups[q.topico] = groups[q.topico] || []).push(q); });
  var keys = shuffle(Object.keys(groups));
  while (out.length < n) {
    var any = false;
    keys.forEach(function (k) { if (out.length < n && groups[k].length) { out.push(groups[k].shift()); any = true; } });
    if (!any) break;
  }
  return out;
}
var QUIZZES = [
  { id: 'artigos', group: '1A-B', title: 'Artigos definidos', mark: 'ὁ · ἡ · τό', blurb: 'Formas, casos e concordância do artigo ὁ ἡ τό (gramática 1A–B, §8).', sel: { secao: ['1A-B'], topico: ['artigo'] }, count: 15 },
  { id: 'gram-1ab', group: '1A-B', title: 'Gramática 1A–B', mark: '1A–B', blurb: 'Artigo, casos, concordância, preposições, vocativo e verbos. Sem tradução.', sel: { secao: ['1A-B'], area: ['gramática'] }, count: 15 },
  { id: 'conc-1ab', group: '1A-B', title: 'Casos e concordância (1A–B)', mark: 'καλός', blurb: 'Casos, gênero e número, concordância do adjetivo καλός e vocativo.', sel: { secao: ['1A-B'], topico: ['caso', 'concordância', 'concordância do adjetivo', 'gênero', 'gênero, caso e número', 'vocativo'] }, count: 15 },
  { id: 'trad-1ab', group: '1A-B', title: 'Tradução (1A–B)', mark: 'ἑρμηνεία', blurb: 'Tradução de frases do grego para o português.', sel: { secao: ['1A-B'], area: ['tradução'] }, count: 8 },
  { id: 'gram-1cd', group: '1C-D', title: 'Gramática 1C–D', mark: 'μή · οὐ', blurb: 'Vocativo, negação, partículas, tempo, modo e voz, imperativo e ordem das palavras. Sem tradução.', sel: { secao: ['1C-D'], area: ['gramática'] }, count: 12 },
  { id: 'conj-1cd', group: '1C-D', title: 'Conjugação e imperativo (1C–D)', mark: 'βαίνω', blurb: 'Presente de verbos em -ω, identificação da pessoa e formas do imperativo.', sel: { secao: ['1C-D'], area: ['conjugação'] }, count: 15 },
  { id: 'trad-1cd', group: '1C-D', title: 'Tradução (1C–D)', mark: 'ἑρμηνεία', blurb: 'Tradução de formas verbais e ordens, do grego para o português e vice-versa.', sel: { secao: ['1C-D'], area: ['tradução'] }, count: 15 },
  { id: 'gram-1ef', group: '1E-F', title: 'Gramática 1E–F', mark: 'καλῶς', blurb: 'Advérbios em -ως, partículas e conceitos dos verbos contratos. Sem tradução.', sel: { secao: ['1E-F'], area: ['gramática'] }, count: 10 },
  { id: 'conj-1ef', group: '1E-F', title: 'Conjugação e contração (1E–F)', mark: 'ὁράω', blurb: 'Conjugação de ὁράω, ποιέω, δηλόω e βοηθέω, regras de contração e imperativo.', sel: { secao: ['1E-F'], area: ['conjugação'] }, count: 15 },
  { id: 'contr-1ef', group: '1E-F', title: 'Contração de vogais (1E–F)', mark: 'α + ε', blurb: 'Só contração: o resultado de cada combinação da tabela do livro (α, ε ou ο + vogal) e formas como τιμά-ω.', sel: { secao: ['1E-F'], topico: ['contração'] }, count: 20 },
  { id: 'trad-1ef', group: '1E-F', title: 'Tradução (1E–F)', mark: 'ἑρμηνεία', blurb: 'Tradução de formas de verbos contratos, do grego para o português e vice-versa.', sel: { secao: ['1E-F'], area: ['tradução'] }, count: 15 },
  { id: 'gram-1g', group: '1G', title: 'Gramática 1G', mark: 'ἄνθρωπος', blurb: 'Substantivos 2a e 2b, neutros, adjetivos como ἡμέτερος, preposições e partículas. Sem tradução.', sel: { secao: ['1G'], area: ['gramática'] }, count: 15 },
  { id: 'conj-1g', group: '1G', title: 'Conjugação (1G)', mark: 'ἔχω', blurb: 'Presente e imperativo de ἔχω, λέγω, σῴζω, ῥίπτω, πλέω e outros verbos de 1G, mais εἰμί.', sel: { secao: ['1G'], area: ['conjugação'] }, count: 15 },
  { id: 'trad-1g', group: '1G', title: 'Tradução (1G)', mark: 'ἑρμηνεία', blurb: 'Tradução de preposições com caso, formas verbais e frases curtas com μέν … δέ.', sel: { secao: ['1G'], area: ['tradução'] }, count: 15 },
  { id: 'gram-rev', group: 'rev', title: 'Revisão: gramática 1A–G', mark: 'ΑΩ', blurb: 'Perguntas de gramática de todas as seções, com os tópicos misturados. Sem tradução.', sel: { area: ['gramática'] }, count: 20 },
  { id: 'conj-rev', group: 'rev', title: 'Revisão: conjugação 1C–G', mark: 'ῶ · εῖς', blurb: 'Formas verbais, identificação, contração e imperativo das seções 1C–D, 1E–F e 1G.', sel: { area: ['conjugação'] }, count: 20 },
  { id: 'trad-rev', group: 'rev', title: 'Revisão: tradução 1A–G', mark: 'ἑρμηνεία', blurb: 'Tradução de frases, formas verbais e expressões de todas as seções.', sel: { area: ['tradução'] }, count: 20 },
  { id: 'vocab-usos', home: 'palavras', group: 'rev', title: 'Vocabulário: usos e sentidos', mark: 'λέξεις', blurb: 'Perguntas sobre o sentido e o uso de palavras e expressões do texto.', sel: { area: ['vocabulário'] }, count: 8 },
  { id: 'vocab-1ab', home: 'palavras', group: '1A-B', title: 'Vocabulário 1A–B', mark: 'λέξεις', blurb: 'As 20 palavras do vocabulário de resumo da seção 1A–B, nos dois sentidos.', mix: { gr2pt: 8, pt2gr: 8, article: 4 }, bank: function () { return bankVocab(secWords('1A-B')); } },
  { id: 'vocab-1cd', home: 'palavras', group: '1C-D', title: 'Vocabulário 1C–D', mark: 'λέξεις', blurb: 'As 19 palavras do vocabulário de resumo da seção 1C–D, nos dois sentidos.', mix: { gr2pt: 7, pt2gr: 7 }, bank: function () { return bankVocab(secWords('1C-D')); } },
  { id: 'vocab-1ef', home: 'palavras', group: '1E-F', title: 'Vocabulário 1E–F', mark: 'λέξεις', blurb: 'As 14 palavras do vocabulário de resumo da seção 1E–F, nos dois sentidos.', mix: { gr2pt: 7, pt2gr: 7 }, bank: function () { return bankVocab(secWords('1E-F')); } },
  { id: 'vocab-1g', home: 'palavras', group: '1G', title: 'Vocabulário 1G', mark: 'λέξεις', blurb: 'As 31 palavras do vocabulário de resumo da seção 1G, nos dois sentidos.', mix: { gr2pt: 8, pt2gr: 8, article: 3 }, bank: function () { return bankVocab(secWords('1G')); } },
  { id: 'vocab-extras', home: 'palavras', group: 'rev', title: 'Vocabulário: palavras extras', mark: 'λέξεις', blurb: 'Palavras dos exercícios, exemplos, notas e textos das seções 1A–G.', mix: { gr2pt: 8, pt2gr: 8 }, bank: function () { return bankVocab(allWords().filter(function (w) { return w.extra && !w.core; })); } },
  { id: 'vocabulario', home: 'palavras', group: 'rev', title: 'Vocabulário: todas as seções', mark: 'λέξεις', blurb: 'Revisão com o vocabulário de resumo de todas as seções estudadas. Cresce a cada seção nova.', mix: { gr2pt: 8, pt2gr: 8, article: 4 }, bank: function () { return bankVocab(); } },
];
var GROUPS = [['1A-B', 'Seção 1A–B'], ['1C-D', 'Seção 1C–D'], ['1E-F', 'Seção 1E–F'], ['1G', 'Seção 1G'], ['rev', 'Revisão acumulada']];
QUIZZES.forEach(function (q) {
  if (q.sel) { q.n = Math.min(q.count, poolOf(q).length); return; }
  q.n = 0; Object.keys(q.mix).forEach(function (k) { q.n += q.mix[k]; });
});
var BY_ID = {}; QUIZZES.forEach(function (q) { BY_ID[q.id] = q; });
function allWords() { var out = []; SECTIONS.forEach(function (s) { out = out.concat(s.words); }); return out; }
function secWords(id) { var out = []; SECTIONS.forEach(function (s) { if (s.id === id) out = s.list.slice(); }); return out; }
