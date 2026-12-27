/* Aba Referência: tabelas de gramática. */
'use strict';

function renderRef() {
  function artTable(n, title) {
    var rows = ['nom', 'acc', 'gen', 'dat'].map(function (c) {
      return '<tr><th scope="row">' + CASE[c] + '</th><td class="g">' + ART[n].m[c] + '</td><td class="g">' + ART[n].f[c] + '</td><td class="g">' + ART[n].n[c] + '</td></tr>';
    }).join('');
    return '<h3>' + title + '</h3><div class="scroll-x"><table><thead><tr><th></th><th>m.</th><th>f.</th><th>n.</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }
  var KAL = {
    sg: { nom: ['καλός', 'καλή', 'καλόν'], acc: ['καλόν', 'καλήν', 'καλόν'], gen: ['καλοῦ', 'καλῆς', 'καλοῦ'], dat: ['καλῷ', 'καλῇ', 'καλῷ'] },
    pl: { nom: ['καλοί', 'καλαί', 'καλά'], acc: ['καλούς', 'καλάς', 'καλά'], gen: ['καλῶν', 'καλῶν', 'καλῶν'], dat: ['καλοῖς', 'καλαῖς', 'καλοῖς'] }
  };
  function kalTable(n, title) {
    var rows = ['nom', 'acc', 'gen', 'dat'].map(function (c) {
      return '<tr><th scope="row">' + CASE[c] + '</th>' + KAL[n][c].map(function (f) { return '<td class="g">' + f + '</td>'; }).join('') + '</tr>';
    }).join('');
    return '<h3>' + title + '</h3><div class="scroll-x"><table><thead><tr><th></th><th>m.</th><th>f.</th><th>n.</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }
  function sub(title) { return '<h3>' + esc(title) + '</h3>'; }
  function cut3(e) { return e.rows.map(function (r) { return [r[0], r[1], r[2]]; }); }
  var H3 = ['Pessoa', 'Forma', 'Tradução'];
  var STEM = 'ἀκού', PT6 = ['eu ouço', 'tu ouves', 'ele/ela ouve', 'nós ouvimos', 'vós ouvis / vocês ouvem', 'eles ouvem'];
  var regRows = PERS.map(function (p, i) { return [p, STEM + ENDS[i], '-' + ENDS[i], PT6[i]]; });
  var ctr = [['α + ω', 'ω', 'ὁράω → ὁρῶ'], ['α + ο', 'ω', 'ὁράομεν → ὁρῶμεν'], ['α + ου', 'ω', 'ὁράουσι → ὁρῶσι'], ['α + ε', 'α', 'ὁράετε → ὁρᾶτε'], ['α + ει / εις', 'ᾳ', 'ὁράει → ὁρᾷ · ὁράεις → ὁρᾷς'],
    ['ε + ω', 'ω', 'ποιέω → ποιῶ'], ['ε + ο / ου', 'ου', 'ποιέομεν → ποιοῦμεν'], ['ε + ε / ει', 'ει', 'ποιέετε → ποιεῖτε · ποιέει → ποιεῖ'],
    ['ο + ω', 'ω', 'δηλόω → δηλῶ'], ['ο + ε / ο / ου', 'ου', 'δηλόετε → δηλοῦτε · δηλόομεν → δηλοῦμεν'], ['ο + ει / εις', 'οι', 'δηλόει → δηλοῖ · δηλόεις → δηλοῖς']];
  var pron = [];
  AN.ego.tables[0].rows.forEach(function (r, i) { var t = AN.sy.tables[0].rows[i]; pron.push([r[0], r[1], r[2], t[1], t[2]]); });
  var advs = [['καλός', 'καλῶν', 'καλῶς', 'bem'], ['κακός', 'κακῶν', 'κακῶς', 'mal'], ['σαφής', 'σαφῶν', 'σαφῶς', 'claramente'], ['ἀκριβής', 'ἀκριβῶν', 'ἀκριβῶς', 'com exatidão'], ['βαθύς', 'βαθέων', 'βαθέως', 'profundamente']];
  app.innerHTML = '<div class="ref"><h2 class="section">Referência</h2><p class="lede">Tabelas de gramática das seções 1A–B, 1C–D, 1E–F e 1G para consultar antes ou depois dos quizzes.</p>' +
    '<p class="note">Ir para: <a href="#referencia" data-go="ref-nomes">artigo e adjetivo</a> · <a href="#referencia" data-go="ref-verbos">verbos em -ω</a> · <a href="#referencia" data-go="ref-contratos">verbos contratos</a> · <a href="#referencia" data-go="ref-1g">nomes 2a/2b e preposições</a> · <a href="#referencia" data-go="ref-pronomes">pronomes</a> · <a href="#referencia" data-go="ref-adverbios">advérbios</a></p>' +
    '<h2 class="section" id="ref-nomes">Artigo e adjetivo (1A–B)</h2>' +
    artTable('sg', 'Artigo definido · singular') + artTable('pl', 'Artigo definido · plural') +
    '<p class="note">O vocativo de καλός é καλέ (masculino singular). Nos demais casos o vocativo coincide com o nominativo.</p>' +
    kalTable('sg', 'καλός, καλή, καλόν · singular') + kalTable('pl', 'καλός, καλή, καλόν · plural') +
    '<h2 class="section" id="ref-verbos">Verbos em -ω (1C–D)</h2>' +
    sub('Presente do indicativo ativo · ἀκούω') + tbl(['Pessoa', 'Forma', 'Terminação', 'Tradução'], regRows) +
    '<p class="note">O ν entre parênteses (ἀκούουσι(ν)) é o ν móvel: aparece antes de vogal ou no fim da frase. O verbo já indica a pessoa, então o pronome sujeito só entra para dar ênfase.</p>' +
    sub('Imperativo') + tbl(['Forma', 'Terminação', 'Exemplo', 'Tradução'], [['singular', '-ε', 'ἄκουε', 'ouve!'], ['plural', '-ετε', 'ἀκούετε', 'ouvi! / ouçam!'], ['proibição (s.)', 'μή + imperativo', 'μὴ ἄκουε', 'não ouças!'], ['proibição (pl.)', 'μή + imperativo', 'μὴ ἀκούετε', 'não ouçais!']]) +
    '<p class="note">No plural, o imperativo e a 2ª pessoa do indicativo têm a mesma forma (ἀκούετε). O contexto decide.</p>' +
    sub('εἰμί · ser, estar') + tbl(H3, cut3(AN.eimi)) +
    '<p class="note">ἐστί(ν) leva ν móvel. Com o sentido de “existe” ou no início da frase, o acento recua: ἔστι(ν).</p>' +
    '<h2 class="section" id="ref-contratos">Verbos contratos (1E–F)</h2>' +
    '<p class="note">Verbos cujo radical termina em α, ε ou ο. A vogal se funde com a terminação. Toque no verbo para ver a tabela com as formas de origem: <a href="#p-horao">ὁράω</a> · <a href="#p-poieo">ποιέω</a> · <a href="#p-deloo">δηλόω</a> · <a href="#p-boetheo">βοηθέω</a>.</p>' +
    sub('ὁράω · ver (α-contrato)') + tbl(H3, cut3(AN.horao)) +
    sub('ποιέω · fazer (ε-contrato)') + tbl(H3, cut3(AN.poieo)) +
    sub('δηλόω · mostrar (ο-contrato)') + tbl(H3, cut3(AN.deloo)) +
    sub('βοηθέω · ajudar (ε-contrato)') + tbl(H3, cut3(AN.boetheo)) +
    sub('Regras de contração') + tbl(['Vogais', 'Resultado', 'Exemplos'], ctr) +
    sub('Tabela completa de contração') + tbl(['+'].concat('α ε ει ι η ῃ ο ου οι ω ῳ'.split(' ')), ['α α α ᾳ αι α ᾳ ω ω ῳ ω ῳ', 'ε η ει ει ει η ῃ ου ου οι ω ῳ', 'ο ω ου οι οι ω οι ου ου οι ω ῳ'].map(function (l) { return l.split(' '); })) +
    '<p class="note">A primeira vogal está à esquerda e a segunda no topo.</p>' +
    '<p class="note">Ordem importa: α + ε = α, mas ε + α = η. Nos ε-contratos, só o acento separa o imperativo singular (ποίει, βοήθει) do indicativo (ποιεῖ, βοηθεῖ).</p>' +
    '<h2 class="section" id="ref-1g">Nomes 2a/2b, ἡμέτερος e preposições (1G)</h2>' +
    sub('ἄνθρωπος · tipo 2a (masculino)') + nounTables(AN.anthropos) +
    sub('ἔργον · tipo 2b (neutro)') + nounTables(AN.ergon) +
    '<p class="note">Nos neutros, nominativo e acusativo são iguais. Sujeito neutro plural costuma levar o verbo no singular: τὰ πλοῖα βαίνει.</p>' +
    AN.hemeteros.tables.map(function (t) { return sub('ἡμέτερος · ' + t.title.toLowerCase()) + tbl(t.head, t.rows); }).join('') +
    '<p class="note">Radical terminado em ι, ρ ou ε: o feminino singular tem α (ἡμετέρα, ἀλλοτρία). Nos outros, η (κακή).</p>' +
    sub('Preposições') + tbl(['Preposição', 'Caso', 'Sentido', 'Exemplo'], [['εἰς', 'acusativo', 'para dentro de, para', 'εἰς τὴν θάλατταν'], ['πρός', 'acusativo', 'em direção a', 'πρὸς τὴν γῆν'], ['ἀπό', 'genitivo', 'para longe de', 'ἀπὸ τοῦ πλοίου'], ['ἐκ, ἐξ', 'genitivo', 'para fora de', 'ἐκ τοῦ πλοίου'], ['ἐν', 'dativo', 'em', 'ἐν τῇ θαλάττῃ']]) +
    '<p class="note">ἆρα, ἀλλά e καί abrem a frase. γάρ, γε, δέ, μέν, οὖν e τε vêm depois da primeira palavra; γε e τε são também enclíticas.</p>' +
    '<h2 class="section" id="ref-pronomes">Pronomes pessoais</h2>' +
    tbl(['', 'ἐγώ · singular', 'plural', 'σύ · singular', 'plural'], pron) +
    '<p class="note">As formas entre parênteses são enclíticas (curtas). Análises: <a href="#p-ego">ἐγώ</a> · <a href="#p-sy">σύ</a> · <a href="#p-tis">τίς</a> · <a href="#p-seauton">σεαυτόν</a>.</p>' +
    '<h2 class="section" id="ref-adverbios">Advérbios em -ως</h2>' +
    tbl(['Adjetivo', 'Gen. pl.', 'Advérbio', 'Tradução'], advs) +
    '<p class="note">Regra: troca-se o ν final do genitivo plural por ς. Advérbios não mudam de forma. Para perguntas: ποῦ; “onde?”, ποῖ; “para onde?”, πόθεν; “de onde?”.</p>' +
    '<p class="note">O vocabulário completo, com pronúncia, está na aba <a href="#palavras">Vocabulário</a>.</p></div>';
}
