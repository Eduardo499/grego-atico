/* Montagem de uma rodada de perguntas. */
'use strict';

/* ---------- montagem de uma rodada ---------- */
function buildOptions(q) {
  var wrong = shuffle(uniq(q.wrong).filter(function (w) { return w !== q.correct; })).slice(0, 3);
  var options = shuffle([q.correct].concat(wrong));
  return { q: q, options: options, ci: options.indexOf(q.correct) };
}
function buildRun(quiz) {
  if (quiz.sel) return shuffle(pickBalanced(poolOf(quiz), quiz.count)).map(buildOptions);
  var bank = quiz.bank();
  var picked = [];
  Object.keys(quiz.mix).forEach(function (k) {
    picked = picked.concat(shuffle(bank.filter(function (q) { return q.kind === k; })).slice(0, quiz.mix[k]));
  });
  return shuffle(picked).map(buildOptions);
}
