/* Aba Vocabulário (lista, busca e revisão). */
'use strict';

function norm(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }

function reviewLinks() {
  var items = [['vocab-1ab', 'Revisar vocabulário da seção 1A–B'], ['vocab-1cd', 'Revisar vocabulário da seção 1C–D'], ['vocab-1ef', 'Revisar vocabulário da seção 1E–F'], ['vocab-1g', 'Revisar vocabulário da seção 1G'], ['vocabulario', 'Revisar todas as seções'], ['vocab-extras', 'Revisar as palavras extras'], ['vocab-usos', 'Revisar usos e sentidos do texto']];
  return items.map(function (it) {
    var best = store.get('best:' + it[0]);
    var open = getRun(it[0]), doing = open && !open.done && (open.idx > 0 || open.answered);
    return '<a class="rvbtn" href="#' + it[0] + '"><span>' + esc(it[1]) + '</span><small>' + (doing ? 'em andamento: ' + (open.idx + 1) + '/' + open.items.length : best ? best.score + '/' + best.total : BY_ID[it[0]].n + ' perguntas') + '</small></a>';
  }).join('');
}

function renderVocab() {
  var total = 0; SECTIONS.forEach(function (s) { total += s.words.length; });
  app.innerHTML = '<h2 class="section">Vocabulário</h2>' +
    '<div class="rvbox"><h3>Revisar vocabulário</h3><p>Escolha uma seção para fazer um quiz com as palavras dela. O resultado é guardado no seu navegador.</p><div class="rvlist">' + reviewLinks() + '</div></div>' +
    '<p class="lede">Lista acumulada, por seção do livro, com pronúncia. Cada seção nova entra aqui conforme você avança. Toque numa palavra para ver a análise: declinação, conjugação e exemplos. Até agora: <b>' + total + '</b> palavras.</p>' +
    '<div class="tools"><input type="search" id="vq" placeholder="Buscar em grego ou em português" aria-label="Buscar palavra">' +
    '<label for="vpr"><input type="checkbox" id="vpr"' + (store.get('showPr') === false ? '' : ' checked') + '> Mostrar pronúncia</label></div>' +
    '<p class="legend"><b>Como ler a pronúncia:</b> MAIÚSCULAS marcam a sílaba do acento. <b>é</b> e <b>ó</b> são η e ω (longos); <b>ü</b> é υ; <b>ê</b> é ει; <b>u</b> é ου; <b>th, ph, kh</b> são θ, φ, χ com sopro de ar. Guia completo na aba <a href="#pronuncia">Pronúncia</a>. As palavras marcadas <span class="chip extra" style="margin:0">do texto</span> aparecem na seção, mas fora do vocabulário de resumo, e não entram no quiz.</p>' +
    '<div id="vlist"></div>';
  var vq = document.getElementById('vq'), vpr = document.getElementById('vpr'), vlist = document.getElementById('vlist');
  function secLabel(id) { return id.replace('-', '–'); }
  function row(w, sec) {
    var seen = (sec && w.home !== sec.id) ? '<span class="chip extra">visto em ' + secLabel(w.home) + '</span>' : '';
    var later = (sec && w.core && w.home === sec.id) ? '<span class="chip">resumo de ' + secLabel(w.core) + '</span>' : '';
    return '<div class="wrow"><div class="w"><a href="#p-' + w.id + '">' + esc(w.g) + '</a></div><div class="pr">' + esc(w.pr) + '</div><div class="m">' + esc(w.pt) +
      '<span class="chip">' + esc(w.cls) + '</span>' + (w.extra && !(sec && w.home !== sec.id) ? '<span class="chip extra">texto ou exercício</span>' : '') + seen + later + '<a class="an" href="#p-' + w.id + '">análise →</a></div></div>';
  }
  function paint() {
    var q = norm(vq.value.trim()), html = '';
    SECTIONS.forEach(function (sec, si) {
      var all = sec.learn ? sec.list.concat(sec.words.filter(function (w) { return w.extra; })) : sec.words;
      var ws = all.filter(function (w) { return !q || norm(w.g).indexOf(q) >= 0 || norm(w.pt).indexOf(q) >= 0 || norm(w.pr).indexOf(q) >= 0 || String(IDS[w.g] || '').indexOf(q) >= 0; });
      if (!ws.length) return;
      html += '<details class="sec"' + ((q || si === SECTIONS.length - 1) ? ' open' : '') + '><summary><span>' + esc(sec.title) + '</span><span class="n">' + ws.length + ' palavras</span></summary><div class="words">' + ws.map(function (w) { return row(w, sec); }).join('') + '</div></details>';
    });
    vlist.className = vpr.checked ? '' : 'nopr';
    vlist.innerHTML = html || '<p class="lede">Nenhuma palavra encontrada.</p>';
  }
  vq.addEventListener('input', paint);
  vpr.addEventListener('change', function () { store.set('showPr', vpr.checked); paint(); });
  paint();
}
