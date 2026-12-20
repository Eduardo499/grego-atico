/* Utilidades: elemento raiz, escape de HTML, sorteio e armazenamento local. */
'use strict';

/* ---------- utilidades ---------- */
var app = document.getElementById('app');
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
var store = {
  get: function (k) { try { return JSON.parse(localStorage.getItem('grego:' + k)); } catch (e) { return null; } },
  set: function (k, v) { try { localStorage.setItem('grego:' + k, JSON.stringify(v)); } catch (e) {} }
};
function blanks(s) { return esc(s).replace(/___/g, '<span class="blank">&nbsp;</span>'); }
