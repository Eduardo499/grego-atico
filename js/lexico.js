/* Léxico: liga cada forma grega ao verbete, ao significado e à análise. Montado na primeira consulta, a partir das próprias tabelas do app. */
'use strict';

var LEX = null;
var PERSON = { eu: '1ª sg.', tu: '2ª sg.', 'ele/ela': '3ª sg.', 'nós': '1ª pl.', 'vós': '2ª pl.', 'eles/elas': '3ª pl.' };

/* minúsculas, grave → agudo, sem o segundo acento que a enclítica deixa */
function lexKey(s) {
  var n = 0;
  return s.normalize('NFD').toLowerCase().replace(/\u0300/g, '\u0301').replace(/[\u0301\u0342]/g, function (m) { return n++ ? '' : m; }).replace(/ς/g, 'σ').normalize('NFC');
}
/* chave sem acentos (mantém espírito, iota subscrito e trema) */
function lexLoose(s) { return s.normalize('NFD').toLowerCase().replace(/[\u0300\u0301\u0342]/g, '').replace(/ς/g, 'σ').normalize('NFC'); }

/* formas que as tabelas não cobrem: [forma, id do verbete, descrição, tradução] */
var LEX_EXTRA = [
  ['δ’', 'de', 'δέ elidido antes de vogal'], ['ἀλλ’', 'alla', 'ἀλλά elidido antes de vogal'], ['οὐδ’', 'oude', 'οὐδέ elidido'],
  ['τ’', 'te-kai', 'τε elidido'], ['γ’', 'ge-part', 'γε elidido'], ['μ’', 'me-enc', 'με elidido'], ['ἀπ’', 'apo', 'ἀπό elidido'], ['ἀφ’', 'apo', 'ἀπό antes de aspiração'],
  ['ἐξ', 'ek', 'ἐκ antes de vogal'], ['τε', 'te-kai', 'enclítica: “e”', 'e; tanto … quanto'], ['Ζηνόθεμιν', 'zenothemis', 'acusativo singular'], ['Πειραιᾶ', 'peiraieus', 'acusativo singular'], ['μέν', 'men-de', 'contrasta com δέ: “por um lado”'], ['διά', 'dia-ti', 'em διὰ τί, “por quê?”'], ['μά', 'madia', 'em μὰ Δία, “por Zeus!”'], ['μήν', 'ti-men', 'em τί μήν;'], ['οὐκ', 'ou', 'οὐ antes de vogal'], ['οὐχ', 'ou', 'οὐ antes de vogal aspirada'],
  ['ἑαυτόν', 'heautous', 'acusativo singular', 'a si mesmo'], ['Πόσειδον', 'poseidon', 'vocativo singular'], ['ὑμᾶς', 'hymeis', 'acusativo plural', 'vós, vocês'],
  ['ἐμέ', 'ego', 'acusativo singular', 'me, a mim'], ['ἐμοί', 'ego', 'dativo singular', 'a mim'], ['σέ', 'sy', 'acusativo singular', 'te, você'], ['σοῦ', 'sy', 'genitivo singular', 'de ti'],
  ['Δία', 'zeus', 'acusativo singular'], ['τις', 'ti-enc', 'pronome indefinido (sem acento)', 'alguém, algum'], ['σῶον', 'soos', 'neutro nominativo ou acusativo singular; masculino acusativo', 'são e salvo'],
  ['σῶοι', 'soos', 'masculino nominativo plural', 'são e salvos'], ['σῶα', 'soos', 'neutro plural', 'a salvo'], ['σώα', 'soos', 'feminino nominativo singular', 'sã e salva'], ['σῶς', 'soos', 'nominativo singular', 'são e salvo']
];

function lexAdd(form, id, desc, pt) {
  if (!form || !/[\u0370-\u03FF\u1F00-\u1FFF]/.test(form)) return;
  var mn = /^(.*)\(ν\)$/.exec(form);
  if (mn) { lexAdd(mn[1], id, desc, pt); lexAdd(mn[1] + 'ν', id, desc, pt); return; }
  form = form.replace(/[;·,.!?()]/g, '').trim();
  if (!form || /\s/.test(form)) return;
  [[LEX.exact, lexKey(form)], [LEX.loose, lexLoose(form)]].forEach(function (p) {
    var list = p[0][p[1]] || (p[0][p[1]] = []);
    var e = null, i;
    for (i = 0; i < list.length; i++) if (list[i].id === id) e = list[i];
    if (!e) { e = { id: id, descs: [], pt: pt || '' }; list.push(e); }
    if (pt && !e.pt) e.pt = pt;
    if (desc && e.descs.indexOf(desc) < 0) e.descs.push(desc);
  });
}
function buildLex() {
  LEX = { exact: {}, loose: {} };
  var CS = ['nominativo', 'acusativo', 'genitivo', 'dativo', 'vocativo'];
  LEX_EXTRA.forEach(function (x) { lexAdd(x[0], x[1], x[2], x[3]); });
  Object.keys(AN).forEach(function (id) {
    var a = AN[id];
    if (a.kind === 'noun') {
      ['sg', 'pl'].forEach(function (n) {
        (a[n] || []).forEach(function (f, i) { lexAdd(f, id, CS[i] + (n === 'sg' ? ' singular' : ' plural')); });
      });
    } else if (a.kind === 'verb') {
      var imps = (a.rows || []).filter(function (r) { return /imp/i.test(r[0]); });
      var hasImp = imps.some(function (r) { return !/pl/.test(r[0]); }), hasImpPl = imps.some(function (r) { return /pl/.test(r[0]); });
      (a.rows || []).forEach(function (r) {
        var p = PERSON[r[0]] || r[0], imp = /imp/i.test(p);
        /* verbos sem linha de imperativo na tabela: deriva da 2ª pessoa do singular (a busca ignora acentos) */
        if (!hasImp && /^2ª sg/.test(p)) lexAdd(r[1].replace(/εις$/, 'ε').replace(/εῖς$/, 'ει').replace(/ᾷς$/, 'α').replace(/οῖς$/, 'ου'), id, 'imperativo singular');
        var desc = imp ? (/pl/.test(p) ? 'imperativo plural' : 'imperativo singular') : p.replace('sg.', 'pessoa do singular').replace('pl.', 'pessoa do plural') + (/^\dª/.test(p) ? ', presente' : '') + (!hasImpPl && /^2ª pl/.test(p) ? ' ou imperativo plural' : '');
        lexAdd(r[1], id, desc, !hasImpPl && /ou imperativo/.test(desc) ? '' : r[2]);
      });
    } else if (a.tables) {
      a.tables.forEach(function (t) {
        var num = /plural/i.test(t.title) ? 'plural' : /singular/i.test(t.title) ? 'singular' : '';
        t.rows.forEach(function (r) {
          if (CS.indexOf(r[0]) < 0) return;
          r.slice(1).forEach(function (cell, i) {
            var col = t.head[i + 1];
            String(cell).replace(/\(.*?\)/g, function (m) { lexAdd(m.slice(1, -1), id, r[0] + ' ' + (num || col)); return m === '(ν)' ? m : ''; })
              .split('/').forEach(function (f) { lexAdd(f.replace(/\((?!ν\)).*?\)/g, '').trim(), id, r[0] + ' ' + (num ? col + ' ' + num : col)); });
          });
        });
      });
    }
  });
  /* a própria entrada do vocabulário (invariáveis e variantes como οὐ, οὐκ, οὐχ) */
  Object.keys(WORD).forEach(function (id) {
    var g = WORD[id].g.replace(/^(ὁ|ἡ|τό|τὸ|αἱ) (?=.)/, '');
    /* locuções (τε … καί …, διὰ τί;) não viram verbete de cada palavra solta */
    if (/\s/.test(g) && !/[\/,]| -/.test(g)) return;
    g.split(/\s*(?:\/|,|…)\s*|\s+(?![-])/).forEach(function (f) {
      if (!f || f.charAt(0) === '-') return;
      var k = lexKey(f.replace(/[;()]/g, '').replace(/ν$/, 'ν'));
      var has = (LEX.exact[k] || []).some(function (e) { return e.id === id; });
      if (!has && !(g.indexOf(' ') > 0 && /^(ὁ|ἡ|τό)$/.test(f))) lexAdd(f, id, AN[id] && AN[id].kind === 'inv' ? 'palavra invariável' : 'forma de dicionário');
    });
  });
}
/* devolve [{id, lemma, pt, forma}] para uma palavra do texto */
function lookupWord(w) {
  if (!LEX) buildLex();
  var key = w.replace(/[ʼ'᾽]/g, '’');
  var hit = LEX.exact[lexKey(key)] || LEX.loose[lexLoose(key)] || [];
  /* evita repetir o mesmo sentido por dois verbetes */
  var ids = hit.map(function (e) { return e.id; });
  hit = hit.filter(function (e) {
    var of = AN[e.id] && AN[e.id].of;
    return !(of && ids.indexOf(of) >= 0) && !(e.id === 'ti' && ids.indexOf('tis') >= 0) && !(e.id === 'ego' && ids.indexOf('hemeis') >= 0) && !(e.id === 'sy' && ids.indexOf('hymeis') >= 0);
  });
  return hit.slice(0, 3).map(function (e) {
    var base = AN[e.id] && AN[e.id].hidden ? AN[e.id] : WORD[e.id];
    if (!base) return null;
    return { id: e.id, lemma: base.g, pt: e.pt || base.pt, dict: base.pt, forma: e.descs.slice(0, 4).join(' ou ') };
  }).filter(Boolean);
}
var GREEK_WORD = /[\u0370-\u0373\u0376-\u037D\u037F\u0386\u0388-\u03FF\u1F00-\u1FFF\u0300-\u036F]+[’ʼ'᾽]?/g;
