/* Análises de palavras da seção 1G (substantivos 2a/2b, adjetivos como ἡμέτερος, preposições, partículas). */
'use strict';

/* ---------- seção 1G: modelos de declinação ---------- */
AN.anthropos.note += ' Em 1G é o modelo dos substantivos tipo 2a: o masculino em -ος. Compare as terminações com o masculino do artigo e de καλός.';
AN.ergon.note += ' Em 1G é o modelo dos substantivos tipo 2b: todos neutros, com nominativo, acusativo e vocativo iguais (plural em -α).';

/* adjetivo de três terminações com feminino em -α (regra ι, ρ, ε). A = forma do radical com o acento do masculino; B = com o acento do feminino */
function adjAlpha(A, B) {
  var sg = [[A + 'ος', B + 'α', A + 'ον'], [A + 'ον', B + 'αν', A + 'ον'], [B + 'ου', B + 'ας', B + 'ου'], [B + 'ῳ', B + 'ᾳ', B + 'ῳ']];
  var pl = [[A + 'οι', A + 'αι', A + 'α'], [B + 'ους', B + 'ας', A + 'α'], [B + 'ων', B + 'ων', B + 'ων'], [B + 'οις', B + 'αις', B + 'οις']];
  return [{ title: 'Singular', head: HEAD3, rows: p3(sg) }, { title: 'Plural', head: HEAD3, rows: p3(pl) }];
}
/* adjetivo com acento fixo no sufixo (καλός): fem = 'η' ou 'α' */
function adjOxy(stem, fem) {
  var f = fem === 'η' ? ['ή', 'ήν', 'ῆς', 'ῇ'] : ['ά', 'άν', 'ᾶς', 'ᾷ'];
  var sg = [[stem + 'ός', stem + f[0], stem + 'όν'], [stem + 'όν', stem + f[1], stem + 'όν'], [stem + 'οῦ', stem + f[2], stem + 'οῦ'], [stem + 'ῷ', stem + f[3], stem + 'ῷ']];
  var pl = [[stem + 'οί', stem + 'αί', stem + 'ά'], [stem + 'ούς', stem + 'άς', stem + 'ά'], [stem + 'ῶν', stem + 'ῶν', stem + 'ῶν'], [stem + 'οῖς', stem + 'αῖς', stem + 'οῖς']];
  return [{ title: 'Singular', head: HEAD3, rows: p3(sg) }, { title: 'Plural', head: HEAD3, rows: p3(pl) }];
}
var ADJ_RULE = ' Regra do ι, ρ, ε: se o radical do adjetivo em -ος termina em ι, ρ ou ε, o feminino do singular usa α em vez de η.';

AN.hemeteros = A('adj', { look: 'ἡμέτερος', dict: 'ἡμέτερος, ἡμετέρα, ἡμέτερον (“nosso”)',
  decl: 'Adjetivo de três terminações. Igual a καλός em tudo, exceto no feminino do singular, que tem α em vez de η.',
  note: 'É o adjetivo possessivo de “nós”. Vai com o artigo e concorda com o substantivo: ὁ ἡμέτερος λέμβος, “o nosso barco salva-vidas”; ἡ ἡμετέρα σωτηρία, “a nossa salvação”.' + ADJ_RULE + ' Aqui o radical termina em ρ (ἡμετέρ-).',
  tables: adjAlpha('ἡμέτερ', 'ἡμετέρ'),
  ex: [['ὁ ἡμέτερος ἄνθρωπος', 'o nosso homem'], ['ἡ ἡμετέρα σωτηρία', 'a nossa salvação', 1], ['τὸ ἡμέτερον πλοῖον', 'o nosso navio', 1]] });
AN.hymeteros = A('adj', { look: 'ὑμέτερος', dict: 'ὑμέτερος, ὑμετέρα, ὑμέτερον (“vosso”)',
  decl: 'Igual a ἡμέτερος: o radical termina em ρ, então o feminino do singular é em -α.',
  note: 'Possessivo de “vós”. O livro o cita no §37 como exemplo da regra do ι, ρ, ε: ὑμετέρα, como ἡμετέρα.' + ADJ_RULE,
  tables: adjAlpha('ὑμέτερ', 'ὑμετέρ'),
  ex: [['ἡ ὑμετέρα τέχνη', 'a vossa arte', 1], ['τὸ ὑμέτερον ἔργον', 'a vossa tarefa', 1]] });
AN.allotrios = A('adj', { look: 'ἀλλότριος', dict: 'ἀλλότριος, ἀλλοτρία, ἀλλότριον (“alheio, de outro”)',
  decl: 'Adjetivo de três terminações. O radical termina em ι (ἀλλοτρι-), então o feminino do singular é em -α.',
  note: 'Exemplo do livro para a regra do ι, ρ, ε. Repare que o acento de ἀλλότριος desce no feminino: ἀλλοτρία.' + ADJ_RULE,
  tables: adjAlpha('ἀλλότρι', 'ἀλλοτρί'),
  ex: [['ἡ ἀλλοτρία γῆ', 'a terra alheia', 1], ['τὸ ἀλλότριον πλοῖον', 'o navio de outro', 1]] });
AN.andreios = A('adj', { look: 'ἀνδρεῖος', dict: 'ἀνδρεῖος, ἀνδρεία, ἀνδρεῖον (“viril, corajoso”)',
  decl: 'Adjetivo de três terminações. O radical termina em ε (ἀνδρει-), então o feminino do singular é em -α.',
  note: 'Exemplo do livro para a regra do ι, ρ, ε. Vem de ἀνήρ, “homem (varão)”.' + ADJ_RULE,
  tables: adjAlpha('ἀνδρεῖ', 'ἀνδρεί'),
  ex: [['ὁ ἀνδρεῖος ναύτης', 'o marinheiro corajoso', 1], ['ἡ ἀνδρεία γυνή', 'a mulher corajosa', 1]] });
AN.bebaios = A('adj', { look: 'βέβαιος', dict: 'βέβαιος, βεβαία, βέβαιον (“firme, garantido”)',
  decl: 'Adjetivo de três terminações. O radical termina em ι (βεβαι-), então o feminino do singular é em -α.',
  note: 'No texto 1G: ἡ ἡμετέρα σωτηρία é βεβαία, “a nossa salvação é garantida”. É a regra do ι, ρ, ε em ação.' + ADJ_RULE,
  tables: adjAlpha('βέβαι', 'βεβαί'),
  ex: [['βεβαία ἡ σωτηρία.', 'Garantida é a salvação.', 1], ['βέβαιον τὸ ἔργον.', 'Firme é a obra.', 1]] });
AN.ischyros = A('adj', { look: 'ἰσχυρός', dict: 'ἰσχυρός, ἰσχυρά, ἰσχυρόν (“forte, poderoso”)',
  decl: 'Adjetivo de três terminações. O radical termina em ρ (ἰσχυρ-), então o feminino do singular é em -α. O acento fica na última sílaba, como em καλός.',
  note: 'Exemplo do livro para a regra do ι, ρ, ε.' + ADJ_RULE,
  tables: adjOxy('ἰσχυρ', 'α'),
  ex: [['ὁ ἰσχυρὸς ναύτης', 'o marinheiro forte', 1], ['ἡ ἰσχυρὰ βοή', 'o grito forte', 1]] });
AN.emos = A('adj', { look: 'ἐμός', dict: 'ἐμός, ἐμή, ἐμόν (“meu”)',
  decl: 'Adjetivo possessivo de três terminações, como καλός (feminino em -η, pois o radical ἐμ- termina em consoante).',
  note: 'É o possessivo de “eu”. No texto 1G o capitão diz ἐμὸν τὸ ἔργον, “a tarefa é minha”, e ἐν ἐμοί, “em mim” (aí ἐμοί é o dativo do pronome ἐγώ, não o adjetivo). O acento fica na última sílaba.',
  tables: adjOxy('ἐμ', 'η'),
  ex: [['ἐμὸν τὸ ἔργον.', 'Minha é a tarefa.', 1], ['ὁ ἐμὸς φίλος', 'o meu amigo', 1]] });
AN['philos-adj'] = A('adj', { look: 'φίλος', dict: 'φίλος, φίλη, φίλον (“querido, amigável, próprio”)',
  decl: 'Adjetivo de três terminações, como καλός (feminino em -η). O acento fica na primeira sílaba: φίλος, φίλη, φίλον.',
  note: 'Não confunda com o substantivo ὁ φίλος, “o amigo”: a forma é a mesma, mas o adjetivo concorda com outro substantivo (ἡ φίλη γῆ, “a terra querida”). Também pode significar “próprio, pessoal”.',
  tables: [{ title: 'Singular', head: HEAD3, rows: p3([['φίλος', 'φίλη', 'φίλον'], ['φίλον', 'φίλην', 'φίλον'], ['φίλου', 'φίλης', 'φίλου'], ['φίλῳ', 'φίλῃ', 'φίλῳ']]) }, { title: 'Plural', head: HEAD3, rows: p3([['φίλοι', 'φίλαι', 'φίλα'], ['φίλους', 'φίλας', 'φίλα'], ['φίλων', 'φίλων', 'φίλων'], ['φίλοις', 'φίλαις', 'φίλοις']]) }],
  ex: [['ὁ φίλος ἄνθρωπος', 'o homem querido', 1], ['ἡ φίλη γῆ', 'a terra querida', 1]] });
AN.soos = A('adj', { look: 'σῶος', dict: 'σῶος, σώα, σῶον (“são e salvo, seguro”)',
  decl: 'Adjetivo de três terminações. O feminino do singular é em -α (σώα), como o de ἡμέτερος, embora o radical não termine em ι, ρ ou ε.',
  note: 'No texto 1G o capitão diz σῶον τὸ ἡμέτερον πλοῖον, σῶοι δὲ καὶ ἡμεῖς: “o nosso navio está a salvo, e nós também”. Repare no circunflexo sobre ω. Do mesmo radical vêm σῴζω (“salvar”) e σωτηρία (“salvação”).',
  tables: [{ title: 'Formas que aparecem no livro', head: ['Forma', 'Análise', 'Tradução'], rows: [['σῶος', 'masculino, nominativo singular', 'são e salvo'], ['σώα', 'feminino, nominativo singular', 'segura'], ['σῶα', 'neutro, nominativo ou acusativo plural', 'seguros'], ['σῶον', 'neutro, nominativo ou acusativo singular', 'seguro'], ['σῶοι', 'masculino, nominativo plural', 'salvos'], ['σῶοις', 'masculino ou neutro, dativo plural', 'aos salvos']] }],
  ex: [['σῶον τὸ πλοῖον.', 'O navio está a salvo.', 1], ['σῶοι οἱ ναῦται.', 'Os marinheiros estão salvos.', 1]] });

/* ---------- seção 1G: substantivos ---------- */
AN.soteria = NN({ gender: 'f', look: 'σωτηρία', dict: 'σωτηρία, σωτηρίας, ἡ', decl: D1A, note: 'Significa “salvação, segurança”. Vem do mesmo radical de σῴζω e σῶος. Em ἡ ἡμετέρα σωτηρία o adjetivo possessivo concorda com o substantivo: feminino, nominativo, singular.',
  sg: ['σωτηρία', 'σωτηρίαν', 'σωτηρίας', 'σωτηρίᾳ', 'σωτηρία'], pl: ['σωτηρίαι', 'σωτηρίας', 'σωτηριῶν', 'σωτηρίαις', 'σωτηρίαι'], ex: [['ἡ ἡμετέρα σωτηρία', 'a nossa salvação', 1], ['ἐν τῇ θαλάττῃ σωτηρία οὐκ ἔστιν.', 'No mar não há salvação.', 1]] });
AN.thysia = NN({ gender: 'f', look: 'θυσία', dict: 'θυσία, θυσίας, ἡ', decl: D1A, note: 'Significa “sacrifício, oferenda”. Vem de θύω. No texto 1G o acusativo plural θυσίας é o objeto de θύομεν: “sacrificamos sacrifícios”, isto é, “fazemos sacrifícios”.',
  sg: ['θυσία', 'θυσίαν', 'θυσίας', 'θυσίᾳ', 'θυσία'], pl: ['θυσίαι', 'θυσίας', 'θυσιῶν', 'θυσίαις', 'θυσίαι'], ex: [['θύομεν θυσίας.', 'Fazemos sacrifícios.', 1]] });
AN.kindynos = NN({ gender: 'm', look: 'κίνδυνος', dict: 'κίνδυνος, κινδύνου, ὁ', decl: D2M, note: 'Significa “perigo”. No texto 1G aparece no dativo, depois de ἐν: ἐν κινδύνῳ, “em perigo”. O acento sobe e desce, como em ἄνθρωπος.',
  sg: ['κίνδυνος', 'κίνδυνον', 'κινδύνου', 'κινδύνῳ', 'κίνδυνε'], pl: ['κίνδυνοι', 'κινδύνους', 'κινδύνων', 'κινδύνοις', 'κίνδυνοι'], ex: [['ἐν κινδύνῳ ἐσμέν.', 'Estamos em perigo.', 1]] });
AN.limen = NN({ gender: 'm', look: 'λιμήν', dict: 'λιμήν, λιμένος, ὁ', decl: '3ª declinação, radical em -εν-. O nominativo é em -ήν, as demais formas têm -εν-.', note: 'Significa “porto”. No texto 1G: εἰς τὸν λιμένα, “para o porto”. Atenção: o acusativo é λιμένα, não λιμήν.',
  sg: ['λιμήν', 'λιμένα', 'λιμένος', 'λιμένι', 'λιμήν'], pl: ['λιμένες', 'λιμένας', 'λιμένων', 'λιμέσι(ν)', 'λιμένες'], ex: [['εἰς τὸν λιμένα', 'para o porto'], ['ἐν τῷ λιμένι', 'no porto', 1]] });
AN.paidion = NN({ gender: 'n', look: 'παιδίον', dict: 'παιδίον, παιδίου, τό', decl: D2N, note: 'O livro cita este neutro (§33) como exemplo de substantivo 2b com sentido de diminutivo, às vezes afetuoso: “criança”, e também “escravinho”. Repare que a palavra é neutra, embora se refira a gente.',
  sg: ['παιδίον', 'παιδίον', 'παιδίου', 'παιδίῳ', 'παιδίον'], pl: ['παιδία', 'παιδία', 'παιδίων', 'παιδίοις', 'παιδία'], ex: [['τὸ παιδίον βαίνει.', 'A criança vai.', 1], ['τὰ παιδία βαίνει.', 'As crianças vão. (sujeito neutro plural, verbo no singular)', 1]] });

/* ---------- seção 1G: partículas, advérbios e pronomes ---------- */
AN['ge-part'] = A('inv', { look: 'γε', facts: [['Classe', 'partícula enclítica e pós-positiva'], ['Flexão', 'indeclinável'],
  ['Uso', 'Restringe ou dá ênfase à palavra anterior: “pelo menos, ao menos, justamente”. Não pode abrir a frase. Como enclítica, apoia-se na palavra anterior e pode mudar o acento dela. Em ἔγωγε e em ἤδη γε a ideia é a mesma: “eu, pelo menos”, “já, de fato”.']],
  ex: [['ἐγώ γε ἀκούω.', 'Eu, pelo menos, ouço.', 1], ['ἤδη γε', 'já, de fato']] });
AN.aei = invW('ἀεί', 'advérbio de tempo', 'Significa “sempre”. Não leva acento circunflexo; o acento agudo fica no ι.', [['ἀεὶ σῴζεις τοὺς ἀνθρώπους.', 'Você sempre salva os homens.', 1]]);
AN.eggys = invW('ἐγγύς', 'advérbio', 'Significa “perto, próximo”. No texto 1G: ἐγγύς ἐστιν ὁ λιμήν, “o porto está perto”.', [['ἐγγύς ἐστιν ὁ λιμήν.', 'O porto está perto.', 1]]);
AN['kai-de-kai'] = invW('καὶ δὴ καί', 'locução', 'Literalmente “e de fato também”. Significa “e além disso, e ainda por cima”. Acrescenta um dado importante a uma lista. A partícula δή dá ênfase.', [['καὶ δὴ καὶ ὁ λιμήν ἐγγύς ἐστιν.', 'E além disso o porto está perto.', 1]]);
AN.hemas = invW('ἡμᾶς', 'pronome pessoal, acusativo plural de ἐγώ', 'Significa “nos”: σῷζε ἡμᾶς, “salva-nos!”. A declinação completa de ἐγώ está na página de ἐγώ: ἡμεῖς, ἡμᾶς, ἡμῶν, ἡμῖν. Não confunda com ὑμᾶς (“vos”), que muda só a primeira letra.', [['σῷζε ἡμᾶς.', 'Salva-nos!']], 'forma do plural de ἐγώ (veja ἐγώ)');
AN.soi = invW('σοί', 'pronome pessoal, dativo singular de σύ', 'Significa “a ti, para ti”. No texto 1G: ἀεί σοι θυσίας θύομεν, “sempre te fazemos sacrifícios”. Aqui está sem acento (σοι), porque é enclítico: apoia-se na palavra anterior.', [['ἀεί σοι θύομεν.', 'Sempre sacrificamos a ti.', 1]], 'forma de σύ (veja σύ)');

/* ---------- seção 1G: verbos ---------- */
AN.thyo = regVerb({ stem: 'θύ', look: 'θύω', dict: 'θύω', impS: 'θῦε',
  pt: ['eu sacrifico', 'tu sacrificas', 'ele/ela sacrifica', 'nós sacrificamos', 'vós sacrificais / vocês sacrificam', 'eles sacrificam'], ptImp: ['sacrifica!', 'sacrificai! / sacrifiquem!'],
  note: 'Significa “sacrificar, fazer um sacrifício”. O υ é longo em θῦε, por isso o circunflexo. Usa-se com θυσίας, “sacrifícios”, mas θύω sozinho já basta. Cf. “tiase”.' + PLUR_NOTE, ex: [['θύομεν τῷ Ποσειδῶνι.', 'Sacrificamos a Posídon.', 1]] });
AN.dyo = regVerb({ stem: 'δύ', look: 'δύω', dict: 'δύω', impS: 'δῦε',
  pt: ['eu afundo', 'tu afundas', 'ele/ela afunda', 'nós afundamos', 'vós afundais / vocês afundam', 'eles afundam'], ptImp: ['afunda!', 'afundai! / afundem!'],
  note: 'Significa “afundar”. É o verbo simples de καταδύω (κατα- reforça a ideia de “para baixo”). No livro é usado como transitivo: τὸ πλοῖον δύει ὁ Ἡγέστρατος, “Hegéstrato afunda o navio” (o sujeito é ὁ Ἡγέστρατος, o objeto é τὸ πλοῖον, neutro: nominativo e acusativo iguais).' + PLUR_NOTE, ex: [['δύει τὸ πλοῖον ὁ ναύτης.', 'O marinheiro afunda o navio.', 1]] });
AN.esmen = A('form', { of: 'eimi', hl: 3, what: '1ª pessoa do plural, presente do indicativo: “nós somos, estamos”.', ex: [['ἐν κινδύνῳ οὔκ ἐσμεν.', 'Não estamos em perigo.', 1], ['σῶοι ἐσμέν.', 'Estamos salvos.', 1]] });
AN.skopeo = contractExtra({ stem: 'σκοπ', t: 'e', look: 'σκοπέω', own: 1, pt: ['eu examino', 'tu examinas', 'ele/ela examina', 'nós examinamos', 'vós examinais / vocês examinam', 'eles examinam'],
  note: 'Significa “olhar com atenção, examinar”. É um ε-contrato, como ποιέω. No texto 1G o capitão desce e examina o navio: καταβαίνει ὁ κυβερνήτης καὶ σκοπεῖ. Do mesmo radical vêm “escopo” e “telescópio”.', ex: [['σκοπεῖ τὸ πλοῖον.', 'Ele examina o navio.', 1], ['σκοπεῖτε.', 'Examinem!']] });
AN.periskopeo = contractExtra({ stem: 'περισκοπ', t: 'e', look: 'περισκοπέω', own: 1, pt: ['eu examino em volta', 'tu examinas em volta', 'ele/ela examina em volta', 'nós examinamos em volta', 'vós examinais / vocês examinam em volta', 'eles examinam em volta'],
  note: 'Verbo composto: περι- (“em volta”) + σκοπέω. Significa “inspecionar de todos os lados”. Compare “periscópio”. No texto 1G o capitão decide descer e fazê-lo com cuidado (ἀκριβῶς).', ex: [['περισκοπῶ τὸ πλοῖον.', 'Eu inspeciono o navio.', 1]] });
AN.siopao = contractExtra({ stem: 'σιωπ', t: 'a', look: 'σιωπάω', own: 1, pt: ['eu me calo', 'tu te calas', 'ele/ela se cala', 'nós nos calamos', 'vós vos calais / vocês se calam', 'eles se calam'],
  note: 'Significa “calar-se, ficar em silêncio”. É um α-contrato, como ὁράω. O imperativo singular σιώπα, “cale-se!”, é a forma que aparece no texto 1G; o plural é σιωπᾶτε.', ex: [['σιώπα, ὦ ναῦτα.', 'Cale-se, marinheiro!', 1], ['σιωπῶμεν.', 'Nós nos calamos.']] });
