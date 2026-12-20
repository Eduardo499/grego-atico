/* Dados do artigo definido (Reading Greek, gramática 1A–B, §8). */
'use strict';

/* ---------- dados: artigo definido (Reading Greek, gramática 1A–B, §8) ---------- */
var GEN = { m: 'masculino', f: 'feminino', n: 'neutro' };
var CASE = { nom: 'nominativo', acc: 'acusativo', gen: 'genitivo', dat: 'dativo' };
var NUM = { sg: 'singular', pl: 'plural' };
var ART = {
  sg: { m: { nom: 'ὁ', acc: 'τόν', gen: 'τοῦ', dat: 'τῷ' }, f: { nom: 'ἡ', acc: 'τήν', gen: 'τῆς', dat: 'τῇ' }, n: { nom: 'τό', acc: 'τό', gen: 'τοῦ', dat: 'τῷ' } },
  pl: { m: { nom: 'οἱ', acc: 'τούς', gen: 'τῶν', dat: 'τοῖς' }, f: { nom: 'αἱ', acc: 'τάς', gen: 'τῶν', dat: 'ταῖς' }, n: { nom: 'τά', acc: 'τά', gen: 'τῶν', dat: 'τοῖς' } }
};
var FORMS = [
  ['ὁ', 'masculino · nominativo · singular'],
  ['ἡ', 'feminino · nominativo · singular'],
  ['τό', 'neutro · nominativo ou acusativo · singular'],
  ['τόν', 'masculino · acusativo · singular'],
  ['τήν', 'feminino · acusativo · singular'],
  ['τοῦ', 'masculino ou neutro · genitivo · singular'],
  ['τῆς', 'feminino · genitivo · singular'],
  ['τῷ', 'masculino ou neutro · dativo · singular'],
  ['τῇ', 'feminino · dativo · singular'],
  ['οἱ', 'masculino · nominativo · plural'],
  ['αἱ', 'feminino · nominativo · plural'],
  ['τά', 'neutro · nominativo ou acusativo · plural'],
  ['τούς', 'masculino · acusativo · plural'],
  ['τάς', 'feminino · acusativo · plural'],
  ['τῶν', 'genitivo · plural (qualquer gênero)'],
  ['τοῖς', 'masculino ou neutro · dativo · plural'],
  ['ταῖς', 'feminino · dativo · plural']
];
var FORM_LABEL = {}; FORMS.forEach(function (f) { FORM_LABEL[f[0]] = f[1]; });
var ALL_FORMS = FORMS.map(function (f) { return f[0]; });
var ALL_LABELS = FORMS.map(function (f) { return f[1]; });

var FILL = [
  ['___ ῥαψῳδὸς βαίνει.', 'ὁ', 'ῥαψῳδός é masculino, nominativo, singular (sujeito): ὁ.'],
  ['οἱ ναῦται ὁρῶσι ___ γῆν.', 'τήν', 'γῆ é feminino; como objeto (acusativo singular) leva τήν.'],
  ['οἱ ναῦται ὁρῶσι τὴν γῆν καὶ ___ ῥαψῳδόν.', 'τόν', 'ῥαψῳδόν é masculino, acusativo, singular (objeto): τόν.'],
  ['___ ναῦται ὁρῶσι τὴν γῆν.', 'οἱ', 'ναῦται é masculino, nominativo, plural (sujeito): οἱ.'],
  ['___ γυνὴ πείθει τὸν ἄνθρωπον.', 'ἡ', 'γυνή é feminino, nominativo, singular (sujeito): ἡ.'],
  ['ἡ γυνὴ πείθει ___ ἄνθρωπον.', 'τόν', 'ἄνθρωπον é masculino, acusativo, singular (objeto): τόν.'],
  ['τὴν γυναῖκα πείθει ___ ἄνθρωπος.', 'ὁ', 'Aqui ἄνθρωπος é o sujeito (nominativo masculino singular): ὁ.'],
  ['ἆρα ἀκούεις καὶ σὺ ___ ψόφον;', 'τόν', 'ψόφον é masculino, acusativo, singular (objeto): τόν.'],
  ['ποῦ ἐστιν ___ ἀκρόπολις;', 'ἡ', 'ἀκρόπολις é feminino, nominativo, singular: ἡ.'],
  ['ὁ Ἡγέστρατος ὁρᾷ ___ Ζηνόθεμιν.', 'τόν', 'Ζηνόθεμιν é o objeto (acusativo masculino singular): τόν.'],
  ['ὁ Ζηνόθεμις διώκει ___ ναύτας.', 'τούς', 'ναύτας é masculino, acusativo, plural (objeto): τούς.'],
  ['οἱ ναῦται εἰσβαίνουσιν εἰς ___ πλοῖον.', 'τό', 'πλοῖον é neutro; depois de εἰς vem o acusativo singular: τό.'],
  ['πρὸς ___ Ἀθήνας', 'τάς', 'Ἀθῆναι é feminino plural; πρός pede acusativo: τάς.']
];
