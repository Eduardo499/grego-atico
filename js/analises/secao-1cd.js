/* Análises de palavras da seção 1C–D. */
'use strict';

/* ---------- seção 1C–D: análises ---------- */
var ENDS = ['ω', 'εις', 'ει', 'ομεν', 'ετε', 'ουσι(ν)'];
var PERS = ['1ª sg.', '2ª sg.', '3ª sg.', '1ª pl.', '2ª pl.', '3ª pl.'];
function regVerb(o) {
  var rows = ENDS.map(function (en, i) { return [PERS[i], o.stem + en, o.pt[i], o.stem + '- + -' + en]; });
  if (o.impS) rows.push(['imperativo s.', o.impS, o.ptImp[0], 'radical + -ε (o acento recua)']);
  rows.push(['imperativo pl.', o.stem + 'ετε', o.ptImp[1], o.stem + '- + -ετε']);
  return A('verb', {
    look: o.look, dict: o.dict,
    decl: 'Verbo regular em -ω (temático): presente do indicativo ativo e imperativo. As terminações são as de βαίνω.',
    note: o.note, head: ['Pessoa', 'Forma', 'Tradução', 'Radical + terminação'], rows: rows, ex: o.ex
  });
}
var PLUR_NOTE = ' A 2ª pessoa do plural do indicativo e o imperativo plural têm a mesma forma; só o contexto decide.';

AN.akouo = regVerb({ stem: 'ἀκού', look: 'ἀκούω', dict: 'ἀκούω', impS: 'ἄκουε',
  pt: ['eu ouço', 'tu ouves', 'ele/ela ouve', 'nós ouvimos', 'vós ouvis / vocês ouvem', 'eles ouvem'], ptImp: ['ouve!', 'ouvi! / ouçam!'],
  note: 'Com a coisa ouvida usa-se o acusativo (τὸν ψόφον). O léxico do livro indica que, com pessoa, o verbo costuma reger genitivo.' + PLUR_NOTE,
  ex: [['οὐκ ἀκούεις.', 'Você não ouve.'], ['ἆρα ἀκούεις καὶ σὺ τὸν ψόφον;', 'Você também ouve o ruído?'], ['ἄκουε.', 'Escute! (singular)']] });
AN.blepo = regVerb({ stem: 'βλέπ', look: 'βλέπω', dict: 'βλέπω', impS: 'βλέπε',
  pt: ['eu olho', 'tu olhas', 'ele/ela olha', 'nós olhamos', 'vós olhais / vocês olham', 'eles olham'], ptImp: ['olha!', 'olhai! / olhem!'],
  note: 'Quer dizer “olhar (para)”.' + PLUR_NOTE,
  ex: [['βλέπομεν.', 'Nós olhamos.'], ['οὐ βλέπετε.', 'Vocês não olham.'], ['μὴ βλέπετε.', 'Não olhem!']] });
AN.dioko = regVerb({ stem: 'διώκ', look: 'διώκω', dict: 'διώκω', impS: 'δίωκε',
  pt: ['eu persigo', 'tu persegues', 'ele/ela persegue', 'nós perseguimos', 'vós perseguis / vocês perseguem', 'eles perseguem'], ptImp: ['persegue!', 'perseguí! / persigam!'],
  note: 'No livro, “perseguir” (também “processar”, em seções posteriores).' + PLUR_NOTE,
  ex: [['οἱ ναῦται τὸν Ἡγέστρατον διώκουσιν.', 'Os marinheiros perseguem Hegéstrato.'], ['ὦ ναῦται, διώκετε.', 'Marinheiros, persigam!']] });
AN.meno = regVerb({ stem: 'μέν', look: 'μένω', dict: 'μένω (radical alternativo μεινα-)', impS: 'μένε',
  pt: ['eu fico, espero', 'tu ficas', 'ele/ela fica', 'nós ficamos', 'vós ficais / vocês ficam', 'eles ficam'], ptImp: ['fica! / espera!', 'ficai! / esperem!'],
  note: 'O livro marca o radical alternativo μεινα-, necessário em outros tempos. Significa “ficar” e “esperar (por)”.' + PLUR_NOTE,
  ex: [['μένουσιν.', 'Eles ficam.'], ['ὦ Ἡγέστρατε, μὴ μένε.', 'Hegéstrato, não espere!']] });
AN.pheugo = regVerb({ stem: 'φεύγ', look: 'φεύγω', dict: 'φεύγω (radical alternativo φυγ-)', impS: 'φεῦγε',
  pt: ['eu fujo', 'tu foges', 'ele/ela foge', 'nós fugimos', 'vós fugis / vocês fogem', 'eles fogem'], ptImp: ['foge!', 'fugi! / fujam!'],
  note: 'O léxico do livro marca o radical alternativo φυγ-. Significa “fugir, escapar”.' + PLUR_NOTE,
  ex: [['οὐ φεύγει.', 'Ele não foge.'], ['φεύγετε.', 'Vocês fogem. ou: Fujam!']] });
AN.eisbaino = regVerb({ stem: 'εἰσβαίν', look: 'εἰσβαίνω', dict: 'εἰσβαίνω (radical alternativo εἰσβα-)',
  pt: ['eu entro, embarco', 'tu entras', 'ele/ela entra', 'nós entramos', 'vós entrais / vocês entram', 'eles entram'], ptImp: [null, 'entrai! / embarquem!'],
  note: 'Verbo composto: εἰσ- (“para dentro”) + βαίνω. As terminações são as de βαίνω. O imperativo plural aparece nos exercícios do livro.' + PLUR_NOTE,
  ex: [['οἱ ναῦται εἰσβαίνουσιν εἰς τὸ πλοῖον.', 'Os marinheiros embarcam no navio.'], ['μὴ εἰσβαίνετε.', 'Não embarquem!']] });
AN.katabaino = regVerb({ stem: 'καταβαίν', look: 'καταβαίνω', dict: 'καταβαίνω (radical alternativo καταβα-)',
  pt: ['eu desço', 'tu desces', 'ele/ela desce', 'nós descemos', 'vós descendes / vocês descem', 'eles descem'], ptImp: [null, 'descei! / desçam!'],
  note: 'Verbo composto: κατα- (“para baixo”) + βαίνω. No texto 1D o verbo vem no início, para dar ênfase: καταβαίνει μὲν …, καταβαίνουσι δὲ ….' + PLUR_NOTE,
  ex: [['καταβαίνετε.', 'Descem. ou: Desçam!']] });

AN.baino.rows.push(['imperativo s.', 'βαῖνε', 'βαῖν- + -ε', 'vai!'], ['imperativo pl.', 'βαίνετε', 'βαίν- + -ετε', 'ide! / vão!']);
AN.baino.head = ['Pessoa', 'Forma', 'Tradução', 'Radical + terminação'];
AN.baino.rows = AN.baino.rows.map(function (r) { return [r[0], r[1], r[3], r[2]]; });
AN.baino.note = AN.baino.note + ' Imperativo negativo: μὴ βαῖνε (s.) e μὴ βαίνετε (pl.). Exemplo do livro: ὦ Ζηνόθεμι, βαῖνε.';
AN.baino.ex.push(['ὦ Ζηνόθεμι, βαῖνε.', 'Zenótemis, vá!']);

AN.alethe = A('adj', { look: 'ἀληθής', dict: 'ἀληθής, ἀληθές (“verdadeiro”)',
  decl: 'Adjetivo da 3ª declinação (radical em -ες-), de duas terminações: uma para masculino e feminino, outra para neutro.',
  note: 'No texto, ἀληθῆ é o neutro plural (“coisas verdadeiras”) usado como substantivo: “a verdade”. A mesma forma ἀληθῆ também é o acusativo singular masculino/feminino. As tabelas são para consulta; o livro apresenta esse tipo de adjetivo adiante.',
  tables: [
    { title: 'Singular', head: ['', 'masculino / feminino', 'neutro'], rows: [['nominativo', 'ἀληθής', 'ἀληθές'], ['acusativo', 'ἀληθῆ', 'ἀληθές'], ['genitivo', 'ἀληθοῦς', 'ἀληθοῦς'], ['dativo', 'ἀληθεῖ', 'ἀληθεῖ']] },
    { title: 'Plural', head: ['', 'masculino / feminino', 'neutro'], rows: [['nominativo', 'ἀληθεῖς', 'ἀληθῆ'], ['acusativo', 'ἀληθεῖς', 'ἀληθῆ'], ['genitivo', 'ἀληθῶν', 'ἀληθῶν'], ['dativo', 'ἀληθέσι(ν)', 'ἀληθέσι(ν)']] }],
  ex: [['οὐκ ἀληθῆ λέγει.', 'Ele não diz a verdade.', 1]] });
AN.hemeis = A('pron', { look: 'ἐγώ', dict: 'ἐγώ, ἐμοῦ (plural: ἡμεῖς, ἡμῶν)',
  decl: 'Plural do pronome pessoal de 1ª pessoa.',
  note: 'Como o verbo já indica a pessoa, ἡμεῖς aparece para dar ênfase ou contraste. Veja também ἐγώ.',
  tables: [{ title: 'Declinação', head: ['', 'plural'], rows: [['nominativo', 'ἡμεῖς'], ['acusativo', 'ἡμᾶς'], ['genitivo', 'ἡμῶν'], ['dativo', 'ἡμῖν']] }],
  ex: [['ἡμεῖς οὐ φεύγομεν.', 'Nós não fugimos.', 1]] });
AN.hymeis = A('pron', { look: 'σύ', dict: 'σύ, σοῦ (plural: ὑμεῖς, ὑμῶν)',
  decl: 'Plural do pronome pessoal de 2ª pessoa. O grego distingue o “você” do singular (σύ) e do plural (ὑμεῖς).',
  note: 'Como σύ, dá ênfase à pessoa já indicada pela terminação do verbo. Veja também σύ.',
  tables: [{ title: 'Declinação', head: ['', 'plural'], rows: [['nominativo', 'ὑμεῖς'], ['acusativo', 'ὑμᾶς'], ['genitivo', 'ὑμῶν'], ['dativo', 'ὑμῖν']] }],
  ex: [['ὑμεῖς βλέπετε.', 'Vocês olham.', 1]] });
AN.egoge = A('pron', { look: 'ἔγωγε', facts: [['Forma de dicionário', 'ἔγωγε (= ἐγώ + γε)'], ['Classe', 'pronome enfático'], ['Flexão', 'indeclinável como forma; o pronome ἐγώ declina-se (veja ἐγώ)'], ['Uso', 'Significa “eu, pelo menos; de minha parte”. A partícula γε reforça o pronome.']],
  ex: [['οὐδὲν ἔχω ἔγωγε.', 'Não tenho nada, eu.']] });
AN.ouden = A('pron', { look: 'οὐδείς', dict: 'οὐδείς, οὐδεμία, οὐδέν (“ninguém, nada”)',
  decl: 'Forma neutra de οὐδείς. Pode ser usado sozinho (“nada”) ou como adjetivo (“nenhum”).',
  note: 'As tabelas são para consulta; o livro mostra por ora só οὐδέν.',
  tables: [{ title: 'Singular', head: ['', 'masculino', 'feminino', 'neutro'], rows: [['nominativo', 'οὐδείς', 'οὐδεμία', 'οὐδέν'], ['acusativo', 'οὐδένα', 'οὐδεμίαν', 'οὐδέν'], ['genitivo', 'οὐδενός', 'οὐδεμιᾶς', 'οὐδενός'], ['dativo', 'οὐδενί', 'οὐδεμιᾷ', 'οὐδενί']] }],
  ex: [['οὐδὲν ἔχω ἔγωγε.', 'Não tenho nada, eu.']] });
AN.ti = A('pron', { look: 'τίς', dict: 'τίς, τί',
  decl: 'Forma neutra do pronome interrogativo τίς (“o quê?”). Veja τίς.',
  note: 'Com acento, τί significa “o quê?”; sem acento, τι significa “algo”. διὰ τί (“por causa de quê?”) significa “por quê?”.',
  tables: AN.tis.tables,
  ex: [['τί ποιεῖς σύ;', 'O que você está fazendo?'], ['τί βλέπεις;', 'O que você olha?', 1]] });
AN.alla = A('inv', { look: 'ἀλλά', facts: [['Classe', 'conjunção adversativa'], ['Flexão', 'indeclinável'], ['Uso', 'Significa “mas, porém” e também “ao contrário”. Costuma abrir a oração, ao contrário de δέ, que vem em segundo lugar.']],
  ex: [['ἀλλὰ μὴ φεύγετε.', 'Mas não fujam!', 1]] });
AN.gar = A('inv', { look: 'γάρ', facts: [['Classe', 'conjunção causal'], ['Flexão', 'indeclinável'], ['Uso', 'Significa “pois, porque”. É pós-positiva: nunca abre a oração e vem em segundo lugar.']],
  ex: [['μένομεν· οὐ γὰρ ἀκούομεν.', 'Ficamos, pois não ouvimos.', 1]] });
AN.oun = A('inv', { look: 'οὖν', facts: [['Classe', 'partícula'], ['Flexão', 'indeclinável'], ['Uso', 'Significa “então, portanto, de fato”. Costuma vir em segundo lugar.']],
  ex: [['τί οὖν βλέπεις;', 'Então o que você olha?', 1]] });
AN.hos = A('inv', { look: 'ὡς', facts: [['Classe', 'advérbio exclamativo'], ['Flexão', 'indeclinável'], ['Uso', 'Significa “como!” em exclamações: ὡς καλός ἐστιν ὁ Παρθενών, “como o Partenon é belo!”.']],
  ex: [['ὡς καλός ἐστιν ὁ Παρθενών.', 'Como é belo o Partenon!'], ['ὡς καλόν ἐστι τὸ νεώριον.', 'Como é belo o estaleiro!']] });
AN.me = A('inv', { look: 'μή', facts: [['Classe', 'partícula negativa'], ['Flexão', 'indeclinável'], ['Uso', 'Nega o imperativo: μὴ βαῖνε, “não vá!”; μὴ βαίνετε, “não vão!”. Com o indicativo usa-se οὐ.']],
  ex: [['μὴ φρόντιζε.', 'Não se preocupe!'], ['μὴ βαῖνε.', 'Não vá! (singular)'], ['μὴ βαίνετε.', 'Não vão! (plural)']] });
AN.ou = A('inv', { look: 'οὐ', facts: [['Classe', 'partícula negativa'], ['Flexão', 'indeclinável, com três grafias: οὐ antes de consoante, οὐκ antes de vogal com espírito brando, οὐχ antes de vogal com espírito rude'], ['Uso', 'Nega o indicativo (algo que não ocorre). Com imperativos usa-se μή.']],
  ex: [['οὐκ ἀκούεις.', 'Você não ouve.'], ['οὐ φεύγει.', 'Ele não foge.'], ['οὐ φροντίζει.', 'Ele não se preocupa.']] });

/* ---------- seção 1C–D: verbos para os quizzes ---------- */
var VERBS = [
  { g: 'ἀκούω', stem: 'ἀκού' }, { g: 'βλέπω', stem: 'βλέπ' }, { g: 'διώκω', stem: 'διώκ' },
  { g: 'μένω', stem: 'μέν' }, { g: 'φεύγω', stem: 'φεύγ' }, { g: 'βαίνω', stem: 'βαίν' }
];
var PERS_LONG = ['1ª pessoa do singular (eu)', '2ª pessoa do singular (tu, você)', '3ª pessoa do singular (ele, ela)', '1ª pessoa do plural (nós)', '2ª pessoa do plural (vós, vocês)', '3ª pessoa do plural (eles)'];
