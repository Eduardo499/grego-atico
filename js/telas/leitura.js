/* Aba Leitura: transliteração e telas. */
'use strict';

function translit(text) {
  var VOW = 'αεηιουω', DIPH = { 'αι': 'ai', 'ει': 'ei', 'οι': 'oi', 'υι': 'yi', 'ου': 'ou', 'αυ': 'au', 'ευ': 'eu', 'ηυ': 'ēu' };
  var MAP = { 'α': 'a', 'β': 'b', 'γ': 'g', 'δ': 'd', 'ε': 'e', 'ζ': 'z', 'η': 'ē', 'θ': 'th', 'ι': 'i', 'κ': 'k', 'λ': 'l', 'μ': 'm', 'ν': 'n', 'ξ': 'x', 'ο': 'o', 'π': 'p', 'ρ': 'r', 'σ': 's', 'ς': 's', 'τ': 't', 'υ': 'y', 'φ': 'ph', 'χ': 'kh', 'ψ': 'ps', 'ω': 'ō' };
  function word(w) {
    var L = [], m, re = /([Ͱ-Ͽ])([̀-ͯ]*)/g;
    while ((m = re.exec(w))) L.push({ c: m[1].toLowerCase(), up: m[1] !== m[1].toLowerCase(), r: m[2].indexOf('̔') >= 0, s: m[2].indexOf('ͅ') >= 0, d: m[2].indexOf('̈') >= 0 });
    var out = '', asp = false, i, l, n, pair;
    if (L.length) {
      if (L[0].r) asp = true;
      else if (L.length > 1 && L[1].r && !L[1].d && VOW.indexOf(L[0].c) >= 0 && DIPH[L[0].c + L[1].c]) asp = true;
    }
    for (i = 0; i < L.length; i++) {
      l = L[i]; n = L[i + 1]; pair = n && !n.d && !l.d ? l.c + n.c : '';
      if (pair && DIPH[pair] && !(l.s)) { out += DIPH[pair]; i++; continue; }
      if (l.c === 'γ' && n && 'γκξχ'.indexOf(n.c) >= 0) { out += 'n'; continue; }
      if (l.c === 'ρ' && i === 0 && l.r) { out += 'rh'; asp = false; continue; }
      if (l.d && (l.c === 'ι' || l.c === 'υ')) { out += l.c === 'ι' ? 'ï' : 'ÿ'; continue; }
      out += MAP[l.c] || l.c;
      if (l.s) out += 'i';
    }
    if (asp) out = 'h' + out;
    if (L.length && L[0].up) out = out.charAt(0).toUpperCase() + out.slice(1);
    return out;
  }
  return text.replace(/[ʼ’]/g, '’').normalize('NFD').replace(/(?:[Ͱ-Ͽ][̀-ͯ]*)+/g, word).replace(/’/g, '’');
}

function renderReadList() {
  var html = '<h2 class="section">Leitura</h2><p class="lede">Textos para cada seção, com tradução e o significado de cada palavra ao tocar. Mais abaixo, trechos de autores gregos.</p>';
  html += '<h3 class="grp">Textos por seção</h3><div class="qlist">' + TEXTS.map(function (t) {
    return '<a class="qcard" href="#t-' + t.id + '"><div class="mark">' + esc(t.sec.replace('-', '–')) + '</div><div><h3>' + esc(t.title) + '</h3><p>' + esc(t.intro) + '</p><div class="meta"><span><b>' + t.lines.length + '</b> frases</span></div></div></a>';
  }).join('') + '<a class="qcard" href="#meu-texto"><div class="mark">+</div><div><h3>Meu texto</h3><p>Cole um trecho do seu exemplar e toque nas palavras para ver o que significam.</p><div class="meta"><span>salvo só neste navegador</span></div></div></a></div>';
  html += '<h3 class="grp">Autores gregos</h3><p class="lede">Trechos de autores gregos, com transliteração e tradução em português. Os textos gregos vêm do Perseus e de edições abertas. As traduções são literais, feitas para estudo. Comece pelos de prosa ática, a mesma língua do livro.</p>';
  [1, 2, 3].forEach(function (lv) {
    var rs = READINGS.filter(function (r) { return r.level === lv; });
    html += '<h3 class="grp">' + RLEVEL[lv] + '</h3><div class="qlist">' + rs.map(function (r) {
      return '<a class="qcard" href="#l-' + r.id + '"><div class="mark' + (r.mark.length > 6 ? ' sm' : '') + '">' + esc(r.mark) + '</div><div><h3>' + esc(r.author) + ' · ' + esc(r.work) + '</h3><p>' + esc(r.intro) + '</p>' +
        '<div class="meta"><span><b>' + esc(r.ref) + '</b></span><span><b>' + r.lines.length + '</b> ' + (r.lines.length === 1 ? 'linha' : 'linhas') + '</span><span>' + esc(r.dialect) + '</span></div></div></a>';
    }).join('') + '</div>';
  });
  html += '<p class="note">Os textos de leitura do próprio <i>Reading Greek</i> não estão aqui, porque o livro tem direitos autorais. As seções 1A–G são treinadas nos quizzes.</p>';
  app.innerHTML = html;
}

function renderRead(id) {
  var r = RBY[id];
  if (!r) { location.hash = 'leitura'; return; }
  var showTr = store.get('readTr') !== false, showPt = store.get('readPt') !== false;
  var idx = READINGS.indexOf(r);
  var lines = r.lines.map(function (l) {
    return '<div class="rline"><p class="rg greek">' + esc(l[0]) + '</p><p class="rt">' + esc(translit(l[0])) + '</p><p class="rp">' + esc(l[1]) + '</p></div>';
  }).join('');
  var link = r.urn ? '<a href="' + PERSEUS + r.urn + '" target="_blank" rel="noopener">Texto completo no Perseus</a>' : '';
  app.innerHTML =
    '<div class="qbar"><a href="#leitura">← Leitura</a><span></span></div>' +
    '<article class="card"><p class="tag">' + esc(r.author) + ' · ' + esc(r.ref) + '</p><h2 class="wtitle">' + esc(r.work) + '</h2>' +
    '<p class="wsub">' + esc(r.intro) + '<span class="chip">' + esc(r.dialect) + '</span></p>' +
    '<div class="tools"><label for="rtr"><input type="checkbox" id="rtr"' + (showTr ? ' checked' : '') + '> Transliteração</label><label for="rpt"><input type="checkbox" id="rpt"' + (showPt ? ' checked' : '') + '> Tradução</label></div>' +
    '<div id="rbody" class="' + (showTr ? '' : 'no-tr ') + (showPt ? '' : 'no-pt') + '">' + lines + '</div>' +
    '<h3 class="sub">Para observar</h3><ul class="obs">' + r.obs.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' +
    '<p class="note">Transliteração gerada por regra: η = ē, ω = ō, υ = y (u em ου, αυ, ευ), χ = kh, φ = ph, θ = th, e o espírito áspero vira h. Os acentos não são escritos. A tradução é literal e feita para estudo.</p>' +
    '<p class="links">Fonte: ' + esc(r.src) + '. ' + link + '</p></article>' +
    '<div class="pn">' + (idx > 0 ? '<a href="#l-' + READINGS[idx - 1].id + '">← ' + esc(READINGS[idx - 1].work) + '</a>' : '<span></span>') + (idx < READINGS.length - 1 ? '<a href="#l-' + READINGS[idx + 1].id + '">' + esc(READINGS[idx + 1].work) + ' →</a>' : '<span></span>') + '</div>';
  var body = document.getElementById('rbody');
  document.getElementById('rtr').addEventListener('change', function (e) { store.set('readTr', e.target.checked); body.classList.toggle('no-tr', !e.target.checked); });
  document.getElementById('rpt').addEventListener('change', function (e) { store.set('readPt', e.target.checked); body.classList.toggle('no-pt', !e.target.checked); });
}
