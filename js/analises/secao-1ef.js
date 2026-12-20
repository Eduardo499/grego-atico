/* Análises de palavras da seção 1E–F. */
'use strict';

/* ---------- seção 1E–F: análises ---------- */
function contractVerb(o) {
  var rows = o.con.map(function (c, i) { return [PERS[i], c, o.pt[i], o.unc[i] + ' → ' + c]; });
  rows.push(['imperativo s.', o.impS, o.ptImp[0], o.stem + '- + -ε → ' + o.impS]);
  rows.push(['imperativo pl.', o.impPl, o.ptImp[1], o.stem + '- + -ετε → ' + o.impPl]);
  return A('verb', {
    look: o.look, dict: o.dict, decl: o.decl, note: o.note,
    head: ['Pessoa', 'Forma contraída', 'Tradução', 'Forma de origem → contraída'], rows: rows, ex: o.ex
  });
}
var CONTR_RULE = ' Regras úteis: α + ο/ου/ω = ω; α + ε/ει = α (o ι fica subscrito); ε + ω = ω; ε + ε/ει = ει; ε + ο/ου = ου; ο + ω = ω; ο + ε/ο/ου = ου; qualquer contração com ι em ο-contratos dá οι.';

AN.horao = contractVerb({ stem: 'ὁρά', look: 'ὁράω', dict: 'ὁράω (no texto aparece contraído: ὁρῶ)',
  decl: 'Verbo contrato em -άω (α-contrato): o α final do radical se funde com a terminação. Você usa as formas contraídas; a coluna da direita mostra a forma de origem.',
  note: '' + CONTR_RULE,
  unc: ['ὁράω', 'ὁράεις', 'ὁράει', 'ὁράομεν', 'ὁράετε', 'ὁράουσι(ν)'], con: ['ὁρῶ', 'ὁρᾷς', 'ὁρᾷ', 'ὁρῶμεν', 'ὁρᾶτε', 'ὁρῶσι(ν)'],
  pt: ['eu vejo', 'tu vês', 'ele/ela vê', 'nós vemos', 'vós vedes / vocês veem', 'eles veem'],
  impS: 'ὅρα', impPl: 'ὁρᾶτε', ptImp: ['vê!', 'vede! / vejam!'],
  ex: [['ἆρα καὶ σὺ τὴν ἀκρόπολιν ὁρᾷς;', 'Você também vê a acrópole?'], ['ὁ Ἡγέστρατος ὁρᾷ τὸν Ζηνόθεμιν.', 'Hegéstrato vê Zenótemis.'], ['οἱ ναῦται ὁρῶσι τὴν γῆν καὶ τὸν ῥαψῳδόν.', 'Os marinheiros veem a terra e o rapsodo.']] });
AN.poieo = contractVerb({ stem: 'ποιέ', look: 'ποιέω', dict: 'ποιέω (“fazer”)',
  decl: 'Verbo contrato em -έω (ε-contrato): o ε final do radical se funde com a terminação.',
  note: 'Atenção ao acento do imperativo singular: ποίει (“faze!”) é uma ordem; ποιεῖ (“ele faz”) é o indicativo. Só o acento distingue os dois.' + CONTR_RULE,
  unc: ['ποιέω', 'ποιέεις', 'ποιέει', 'ποιέομεν', 'ποιέετε', 'ποιέουσι(ν)'], con: ['ποιῶ', 'ποιεῖς', 'ποιεῖ', 'ποιοῦμεν', 'ποιεῖτε', 'ποιοῦσι(ν)'],
  pt: ['eu faço', 'tu fazes', 'ele/ela faz', 'nós fazemos', 'vós fazeis / vocês fazem', 'eles fazem'],
  impS: 'ποίει', impPl: 'ποιεῖτε', ptImp: ['faze!', 'fazei! / façam!'],
  ex: [['τί ποιεῖς σύ;', 'O que você está fazendo?'], ['μὴ ποίει.', 'Não faça! (singular)'], ['ποιεῖ.', 'Ele/ela faz.']] });
AN.deloo = contractVerb({ stem: 'δηλό', look: 'δηλόω', dict: 'δηλόω (“mostrar, revelar”)',
  decl: 'Verbo contrato em -όω (ο-contrato): o ο final do radical se funde com a terminação.',
  note: 'No livro, δηλόω aparece como o modelo dos ο-contratos.' + CONTR_RULE,
  unc: ['δηλόω', 'δηλόεις', 'δηλόει', 'δηλόομεν', 'δηλόετε', 'δηλόουσι(ν)'], con: ['δηλῶ', 'δηλοῖς', 'δηλοῖ', 'δηλοῦμεν', 'δηλοῦτε', 'δηλοῦσι(ν)'],
  pt: ['eu mostro', 'tu mostras', 'ele/ela mostra', 'nós mostramos', 'vós mostrais / vocês mostram', 'eles mostram'],
  impS: 'δήλου', impPl: 'δηλοῦτε', ptImp: ['mostra!', 'mostrai! / mostrem!'],
  ex: [['δηλοῦτε.', 'Mostrem! (plural) ou: vocês mostram.'], ['μὴ δήλου.', 'Não mostre! (singular)'], ['δηλοῖ.', 'Ele/ela mostra.']] });
AN.boetheo = contractVerb({ stem: 'βοηθέ', look: 'βοηθέω', dict: 'βοηθέω (“ajudar, correr em socorro”)',
  decl: 'Verbo contrato em -έω (ε-contrato), como ποιέω.',
  note: 'Como em ποίει e ποιεῖ, o acento separa o imperativo singular βοήθει (“ajuda!”) do indicativo βοηθεῖ (“ele ajuda”).' + CONTR_RULE,
  unc: ['βοηθέω', 'βοηθέεις', 'βοηθέει', 'βοηθέομεν', 'βοηθέετε', 'βοηθέουσι(ν)'], con: ['βοηθῶ', 'βοηθεῖς', 'βοηθεῖ', 'βοηθοῦμεν', 'βοηθεῖτε', 'βοηθοῦσι(ν)'],
  pt: ['eu ajudo', 'tu ajudas', 'ele/ela ajuda', 'nós ajudamos', 'vós ajudais / vocês ajudam', 'eles ajudam'],
  impS: 'βοήθει', impPl: 'βοηθεῖτε', ptImp: ['ajuda!', 'ajudai! / ajudem!'],
  ex: [['βοηθεῖς.', 'Tu ajudas.'], ['βοήθει.', 'Ajude! (singular)'], ['βοηθοῦσι(ν).', 'Eles ajudam.']] });

function advEntry(o) {
  return A('inv', { look: o.look, facts: [['Classe', 'advérbio de modo'], ['Flexão', 'indeclinável'],
    ['Formação', o.adj + ' → gen. pl. m. ' + o.gen + ' → ' + o.adv + ' (o ν final vira ς)'], ['Uso', o.use]], ex: o.ex });
}
AN.akribos = advEntry({ look: 'ἀκριβῶς', adj: 'ἀκριβής (“preciso”)', gen: 'ἀκριβῶν', adv: 'ἀκριβῶς', use: 'Significa “com exatidão, de perto”. Modifica verbos e adjetivos.', ex: [['ἀκριβῶς ὁρῶμεν.', 'Vemos com exatidão.', 1]] });
AN.batheos = advEntry({ look: 'βαθέως', adj: 'βαθύς (“fundo”)', gen: 'βαθέων', adv: 'βαθέως', use: 'Significa “profundamente”. Termina em -έως porque o genitivo plural é βαθέων.', ex: [['οἱ ναῦται βαθέως καταβαίνουσιν.', 'Os marinheiros descem fundo.', 1]] });
AN.kakos = advEntry({ look: 'κακῶς', adj: 'κακός (“mau”)', gen: 'κακῶν', adv: 'κακῶς', use: 'Significa “mal, de modo mau”. No texto 1F o capitão diz que os homens estão morrendo mal.', ex: [['κακῶς ὁρᾷ.', 'Ele vê mal.', 1]] });
AN['kalos-adv'] = advEntry({ look: 'καλῶς', adj: 'καλός (“belo”)', gen: 'καλῶν', adv: 'καλῶς', use: 'Significa “bem, com beleza”. É o advérbio do adjetivo καλός, que você já conhece.', ex: [['οἱ ναῦται καλῶς ποιοῦσιν.', 'Os marinheiros agem bem.', 1]] });
AN.saphos = advEntry({ look: 'σαφῶς', adj: 'σαφής (“claro”)', gen: 'σαφῶν', adv: 'σαφῶς', use: 'Significa “claramente”. No texto, Zenótemis diz que agora vê os marinheiros claramente.', ex: [['σαφῶς ὁρῶμεν τοὺς ναύτας.', 'Vemos claramente os marinheiros.', 1]] });
AN['men-de'] = A('inv', { look: 'μέν', facts: [['Classe', 'par de partículas'], ['Flexão', 'indeclinável'], ['Uso', 'Marcam contraste: “por um lado … por outro”. São pós-positivas: nunca abrem a oração e vêm em segundo lugar. O elemento destacado vem antes delas.']],
  ex: [['ὁ μὲν Ἡγέστρατος … οἱ δὲ ναῦται …', 'Hegéstrato, por um lado … os marinheiros, por outro …'], ['σῶον μὲν … σῶοι δὲ …', 'Seguro, por um lado … seguros, por outro … (contraste com μέν e δέ)', 1]] });
AN.oimoi = A('inv', { look: 'οἴμοι', facts: [['Classe', 'interjeição'], ['Flexão', 'indeclinável'], ['Uso', 'Significa “ai de mim!, ó céus!”. Expressa lamento ou susto.']],
  ex: [['οἴμοι, ποῦ ἐστι τὸ πλοῖον;', 'Ai de mim, onde está o navio?', 1]] });
AN.poi = A('inv', { look: 'ποῖ', facts: [['Classe', 'advérbio interrogativo'], ['Flexão', 'indeclinável'], ['Uso', 'Significa “para onde?” (direção). Compare: ποῦ = “onde?” (lugar) e πόθεν = “de onde?”.']],
  ex: [['ποῖ φεύγεις;', 'Para onde você foge?', 1]] });
AN.pou.facts.push(['Veja também', 'ποῖ (“para onde?”) e πόθεν (“de onde?”)']);
AN.seauton = A('pron', { look: 'σεαυτόν', dict: 'σεαυτόν, σεαυτήν (“você mesmo”)',
  decl: 'Pronome reflexivo da 2ª pessoa do singular: o objeto é a mesma pessoa que o sujeito.',
  note: 'Não tem nominativo. Também existe a forma contraída σαυτόν. Plural e outras pessoas aparecem adiante.',
  tables: [{ title: 'Declinação', head: ['', 'masculino', 'feminino'], rows: [['acusativo', 'σεαυτόν', 'σεαυτήν'], ['genitivo', 'σεαυτοῦ', 'σεαυτῆς'], ['dativo', 'σεαυτῷ', 'σεαυτῇ']] }],
  ex: [['ὁρᾷς σεαυτόν.', 'Você se vê.', 1]] });
