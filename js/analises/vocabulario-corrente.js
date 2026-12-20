/* Análises do vocabulário corrente do livro de texto (1A–F). */
'use strict';

/* ---------- vocabulário corrente do livro de texto (1A–F) ---------- */
function invW(look, cls, use, ex, flex) { return A('inv', { look: look, facts: [['Classe', cls], ['Flexão', flex || 'indeclinável'], ['Uso', use]], ex: ex || [] }); }
AN.eis = invW('εἰς', 'preposição', 'Rege o acusativo e indica movimento para dentro ou em direção a algo: “para, em”. Não confunda com ἐν (+ dativo, “em”, lugar onde se está).', [['εἰς τὸ πλοῖον', 'para dentro do navio'], ['εἰς τὴν θάλατταν', 'para o mar']]);
AN.ek = invW('ἐκ / ἐξ', 'preposição', 'Rege o genitivo e indica origem ou saída: “de, para fora de”. A forma é ἐκ antes de consoante e ἐξ antes de vogal. É o oposto de εἰς.', [['ἐκ τοῦ πλοίου', 'do navio'], ['ἐξ Εὐβοίας', 'da Eubeia']], 'indeclinável; ἐκ antes de consoante, ἐξ antes de vogal');
AN.apo = invW('ἀπό', 'preposição', 'Rege o genitivo e indica afastamento: “de, longe de”. O ο final cai diante de vogal (ἀπ’, ἀφ’).', [['ἀπὸ τοῦ πλοίου', 'do navio, para longe dele'], ['ἀπὸ τῆς θαλάττης', 'longe do mar']]);
AN.exaiphnes = invW('ἐξαίφνης', 'advérbio', 'Significa “de repente”.', [['ἐξαίφνης ἀκούω τὸν ψόφον.', 'De repente ouço o ruído.', 1]]);
AN.telos = invW('τέλος', 'advérbio (uso do substantivo τὸ τέλος, “o fim”)', 'Como advérbio significa “por fim, finalmente”.', [['τέλος ἀκούομεν τὸν ῥαψῳδόν.', 'Por fim ouvimos o rapsodo.', 1]]);
AN.authis = invW('αὖθις', 'advérbio', 'Significa “outra vez, de novo”.', [['αὖθις βλέπω.', 'Olho de novo.', 1]]);
AN.idou = invW('ἰδού', 'interjeição', 'Significa “olha! aí está!”. Serve para chamar a atenção para algo.', [['ἰδοὺ ἡ ἀκρόπολις.', 'Olha a acrópole!', 1]]);
AN.madia = invW('μὰ Δία', 'fórmula de juramento', 'Significa “por Zeus!”. O nome do deus fica no acusativo, depois de μά. Em respostas negativas vem com οὐ: οὐ μὰ Δία, “não, por Zeus!”.', [['οὐ μὰ Δία.', 'Não, por Zeus!']], 'Δία é o acusativo de Ζεύς (veja Ζεύς)');
AN.nai = invW('ναί', 'partícula afirmativa', 'Significa “sim”.', [['ναί, ὁρῶ.', 'Sim, eu vejo.', 1]]);
AN.nyn = invW('νῦν', 'advérbio de tempo', 'Significa “agora”. Compare ἤδη, “já”.', [['νῦν ὁρῶ.', 'Agora eu vejo.', 1]]);
AN['ti-men'] = invW('τί μήν;', 'locução interrogativa', 'Literalmente “o que mais?”. No livro é traduzida por “e daí?”. A partícula μήν reforça a pergunta.', [['τί μήν;', 'E daí?']]);
AN.kato = invW('κάτω', 'advérbio', 'Significa “embaixo, para baixo”. Compare κάτωθεν, “de baixo”. O oposto é ἄνω.', [['κάτω ἐστίν.', 'Está embaixo.', 1]]);
AN.ano = invW('ἄνω', 'advérbio', 'Significa “em cima, para cima”. O oposto é κάτω.', [['ἄνω ἐστίν.', 'Está em cima.', 1]]);
AN.oude = invW('οὐδέ', 'conjunção negativa', 'Significa “nem, e não”. É οὐ + δέ. Compare οὐδέν, “nada”.', [['οὐκ ἀκούω οὐδὲ βλέπω.', 'Não ouço nem vejo.', 1]]);
AN.age = invW('ἄγε', 'imperativo usado como interjeição', 'Significa “vai! vamos! vem!”. Vem do verbo ἄγω, “conduzir”, no imperativo singular. Para vários, usa-se ἄγετε.', [['ἄγε δή.', 'Vamos, então!']]);
AN['de-emph'] = invW('δή', 'partícula', 'Dá ênfase: “então, agora, justamente”. É pós-positiva: vem depois da palavra que reforça. Não confunda com δέ.', [['ἄγε δή.', 'Vamos, então!']]);
AN.ede = invW('ἤδη', 'advérbio de tempo', 'Significa “já, agora”.', [['ἤδη βλέπω.', 'Já vejo.', 1]]);
AN['me-enc'] = invW('με', 'pronome pessoal, enclítico', 'É o acusativo átono de ἐγώ: “me”. A forma forte é ἐμέ, usada com ênfase ou depois de preposição. Veja ἐγώ para a declinação completa.', [['ὁρᾷς με.', 'Você me vê.', 1]]);
AN.elthe = A('verb', { look: 'ἐλθέ', dict: 'ἔρχομαι (imperativo: ἐλθέ, ἔλθετε)',
  decl: 'Imperativo do verbo “vir”. O radical ἐλθ- vem de ἔρχομαι, que você verá adiante; aqui basta decorar as duas formas.',
  note: 'O singular tem acento irregular, na última sílaba: ἐλθέ. Diante de outra palavra o agudo vira grave (ἐλθὲ δεῦρο).',
  head: ['Forma', 'Grego', 'Tradução'], rows: [['imperativo s.', 'ἐλθέ', 'vem!'], ['imperativo pl.', 'ἔλθετε', 'vinde! / venham!']],
  ex: [['ἐλθὲ δεῦρο.', 'Vem cá!']] });
AN.pleo = A('verb', { look: 'πλέω', dict: 'πλέω', decl: 'Verbo em -έω cujo radical é πλευ-/πλε-. No presente, o ε só se contrai com ε ou ει seguintes; com ο ou ω, o ε fica.',
  note: 'Compare ποιέω: aqui a contração é parcial. Por isso πλέομεν e πλέουσι(ν) não contraem. As 2ª e 3ª pessoas do singular e a 2ª do plural têm ει.',
  head: ['Pessoa', 'Forma', 'Tradução', 'Formação'],
  rows: [['eu', 'πλέω', 'eu navego', 'πλε- + ω (sem contração)'], ['tu', 'πλεῖς', 'tu navegas', 'πλε- + εις → πλεῖς'], ['ele/ela', 'πλεῖ', 'ele/ela navega', 'πλε- + ει → πλεῖ'], ['nós', 'πλέομεν', 'nós navegamos', 'πλε- + ομεν (sem contração)'], ['vós / vocês', 'πλεῖτε', 'vós navegais / vocês navegam', 'πλε- + ετε → πλεῖτε'], ['eles', 'πλέουσι(ν)', 'eles navegam', 'πλε- + ουσι(ν) (sem contração)'], ['imperativo s.', 'πλεῖ', 'navega!', 'igual à 3ª pessoa'], ['imperativo pl.', 'πλεῖτε', 'navegai! / naveguem!', 'igual à 2ª pessoa do plural']],
  ex: [['πλέομεν εἰς τὰς Ἀθήνας.', 'Navegamos para Atenas.', 1], ['τὸ πλοῖον πλεῖ.', 'O navio navega.', 1]] });
AN.lego = regVerb({ stem: 'λέγ', look: 'λέγω', dict: 'λέγω', impS: 'λέγε',
  pt: ['eu digo', 'tu dizes', 'ele/ela diz', 'nós dizemos', 'vós dizeis / vocês dizem', 'eles dizem'], ptImp: ['diz! / fala!', 'dizei! / falem!'],
  note: 'Significa “dizer, falar”.' + PLUR_NOTE, ex: [['τί λέγεις;', 'O que você diz?'], ['λέγε.', 'Fale!']] });
AN.katadyo = regVerb({ stem: 'καταδύ', look: 'καταδύω', dict: 'καταδύω',
  pt: ['eu afundo', 'tu afundas', 'ele/ela afunda', 'nós afundamos', 'vós afundais / vocês afundam', 'eles afundam'], ptImp: [null, 'afundai! / afundem!'],
  note: 'Verbo composto: κατα- (“para baixo”) + δύω. Neste presente, é transitivo: afunda-se algo.' + PLUR_NOTE, ex: [['καταδύουσι τὸ πλοῖον.', 'Eles afundam o navio.', 1]] });
AN.lambano = regVerb({ stem: 'λαμβάν', look: 'λαμβάνω', dict: 'λαμβάνω (radical alternativo λαβ-)', impS: 'λάμβανε',
  pt: ['eu pego', 'tu pegas', 'ele/ela pega', 'nós pegamos', 'vós pegais / vocês pegam', 'eles pegam'], ptImp: ['pega!', 'pegai! / peguem!'],
  note: 'Significa “pegar, tomar”. O radical alternativo λαβ- será necessário em outros tempos.' + PLUR_NOTE, ex: [['λάμβανε τὸν πέλεκυν.', 'Pegue o machado!', 1]] });
AN.rhipto = regVerb({ stem: 'ῥίπτ', look: 'ῥίπτω', dict: 'ῥίπτω', impS: 'ῥῖπτε',
  pt: ['eu lanço', 'tu lanças', 'ele/ela lança', 'nós lançamos', 'vós lançais / vocês lançam', 'eles lançam'], ptImp: ['lança!', 'lançai! / lancem!'],
  note: 'Significa “lançar, atirar”. No imperativo singular o ι é longo: ῥῖπτε. O ῥ inicial tem sempre espírito rude.' + PLUR_NOTE, ex: [['ῥῖπτε τὸν πέλεκυν.', 'Lance o machado!', 1]] });
AN.anabaino = regVerb({ stem: 'ἀναβαίν', look: 'ἀναβαίνω', dict: 'ἀναβαίνω (radical alternativo ἀναβα-)', impS: 'ἀνάβαινε',
  pt: ['eu subo', 'tu sobes', 'ele/ela sobe', 'nós subimos', 'vós subis / vocês sobem', 'eles sobem'], ptImp: ['sobe!', 'subi! / subam!'],
  note: 'Verbo composto: ἀνα- (“para cima”) + βαίνω. É o oposto de καταβαίνω.' + PLUR_NOTE, ex: [['ἀναβαίνομεν εἰς τὸ πλοῖον.', 'Subimos no navio.', 1]] });
AN.sozo = regVerb({ stem: 'σῴζ', look: 'σῴζω', dict: 'σῴζω', impS: 'σῷζε',
  pt: ['eu salvo', 'tu salvas', 'ele/ela salva', 'nós salvamos', 'vós salvais / vocês salvam', 'eles salvam'], ptImp: ['salva!', 'salvai! / salvem!'],
  note: 'Significa “salvar”. O iota subscrito do ω aparece em todas as formas (σῴζω, σῴζεις…); no imperativo singular o acento é circunflexo: σῷζε.' + PLUR_NOTE, ex: [['σῷζε τὸν Ἡγέστρατον.', 'Salve Hegéstrato!', 1]] });
AN.apothnesko = regVerb({ stem: 'ἀποθνῄσκ', look: 'ἀποθνῄσκω', dict: 'ἀποθνῄσκω (radical alternativo ἀποθαν-)',
  pt: ['eu morro', 'tu morres', 'ele/ela morre', 'nós morremos', 'vós morreis / vocês morrem', 'eles morrem'], ptImp: [null, 'morrei! / morram!'],
  note: 'Significa “morrer”. O radical alternativo ἀποθαν- aparece em outros tempos.' + PLUR_NOTE, ex: [['οἱ ἄνδρες ἀποθνῄσκουσιν.', 'Os homens morrem.', 1]] });
AN.apolyo = regVerb({ stem: 'ἀπολύ', look: 'ἀπολύω', dict: 'ἀπολύω',
  pt: ['eu solto', 'tu soltas', 'ele/ela solta', 'nós soltamos', 'vós soltais / vocês soltam', 'eles soltam'], ptImp: [null, 'soltai! / soltem!'],
  note: 'Verbo composto: ἀπο- (“longe”) + λύω, “desatar”. Significa “soltar, libertar”.' + PLUR_NOTE, ex: [['ἀπολύω τὸν λέμβον.', 'Eu solto o barco salva-vidas.', 1]] });
AN.apochoreo = contractExtra({ stem: 'ἀποχωρ', t: 'e', look: 'ἀποχωρέω', own: 1, pt: ['eu me afasto', 'tu te afastas', 'ele/ela se afasta', 'nós nos afastamos', 'vós vos afastais / vocês se afastam', 'eles se afastam'], note: 'Verbo composto: ἀπο- + χωρέω, “ir”.', ex: [['ἀποχωροῦμεν.', 'Nós nos afastamos.']] });
AN.zeteo = contractExtra({ stem: 'ζητ', t: 'e', look: 'ζητέω', own: 1, pt: ['eu procuro', 'tu procuras', 'ele/ela procura', 'nós procuramos', 'vós procurais / vocês procuram', 'eles procuram'], note: 'Significa “procurar”, também “investigar”.', ex: [['ζητεῖς.', 'Você procura.'], ['ζητοῦσι(ν).', 'Eles procuram.']] });
AN.holkas = NN({ gender: 'f', look: 'ὁλκάς', dict: 'ὁλκάς, ὁλκάδος, ἡ', decl: '3ª declinação, radical em -δ-: ὁλκαδ-. O δ cai diante de σ no dativo plural.', note: 'Navio de carga, distinto de ναῦς e de τριήρης. O livro não dá o vocativo.', sg: ['ὁλκάς', 'ὁλκάδα', 'ὁλκάδος', 'ὁλκάδι', '—'], pl: ['ὁλκάδες', 'ὁλκάδας', 'ὁλκάδων', 'ὁλκάσι(ν)', 'ὁλκάδες'], ex: [['ἡ ὁλκάς', 'o navio mercante'], ['τὰς ὁλκάδας ὁρῶ.', 'Vejo os navios mercantes.', 1]] });
AN.philos = NN({ gender: 'm', look: 'φίλος', dict: 'φίλος, φίλου, ὁ', decl: D2M, note: 'Também é adjetivo, “querido”. O vocativo ὦ φίλε é comum.', sg: ['φίλος', 'φίλον', 'φίλου', 'φίλῳ', 'φίλε'], pl: ['φίλοι', 'φίλους', 'φίλων', 'φίλοις', 'φίλοι'], ex: [['ὦ φίλε', 'ó amigo!'], ['οἱ φίλοι ὁρῶσι τὴν ἀκρόπολιν.', 'Os amigos veem a acrópole.', 1]] });
AN.poseidon = NN({ gender: 'm', look: 'Ποσειδῶν', dict: 'Ποσειδῶν, Ποσειδῶνος, ὁ', decl: '3ª declinação, radical em -ων-. O vocativo recua o acento: Πόσειδον.', note: 'Deus do mar. Só existe no singular.', sg: ['Ποσειδῶν', 'Ποσειδῶνα', 'Ποσειδῶνος', 'Ποσειδῶνι', 'Πόσειδον'], pl: null, ex: [['ὦ Πόσειδον', 'ó Posídon!'], ['ὁ Ποσειδῶν ὁρᾷ τὴν θάλατταν.', 'Posídon vê o mar.', 1]] });
AN.pelekys = NN({ gender: 'm', look: 'πέλεκυς', dict: 'πέλεκυς, πελέκεως, ὁ', decl: '3ª declinação, radical em -υ-/-ε-, como πόλις.', note: 'O livro só dá o nominativo e o acusativo (πέλεκυν) neste ponto. As outras formas estão aqui para consulta e serão estudadas adiante.', sg: ['πέλεκυς', 'πέλεκυν', 'πελέκεως', 'πελέκει', 'πέλεκυ'], pl: null, ex: [['τὸν πέλεκυν λαμβάνω.', 'Pego o machado.', 1]] });
AN.dexia = NN({ gender: 'f', look: 'δεξιά', dict: 'δεξιά, δεξιᾶς, ἡ', decl: D1A, note: 'Subentende-se χείρ, “mão”: ἡ δεξιά (χείρ), “a (mão) direita”. O acento é fixo na última sílaba e vira circunflexo no genitivo e no dativo.', sg: ['δεξιά', 'δεξιάν', 'δεξιᾶς', 'δεξιᾷ', 'δεξιά'], pl: ['δεξιαί', 'δεξιάς', 'δεξιῶν', 'δεξιαῖς', 'δεξιαί'], ex: [['ἐν τῇ δεξιᾷ', 'na mão direita']] });
AN.aner = NN({ gender: 'm', look: 'ἀνήρ', dict: 'ἀνήρ, ἀνδρός, ὁ', decl: '3ª declinação, irregular: o radical é ἀνδρ- (com o ε de ἀνερ- no nominativo e no vocativo).', note: 'Significa “homem” em oposição a mulher, ou “varão”. Não confunda com ἄνθρωπος, “ser humano”. O δ aparece entre ν e ρ nas formas fortes.', sg: ['ἀνήρ', 'ἄνδρα', 'ἀνδρός', 'ἀνδρί', 'ἄνερ'], pl: ['ἄνδρες', 'ἄνδρας', 'ἀνδρῶν', 'ἀνδράσι(ν)', 'ἄνδρες'], ex: [['οἱ ἄνδρες', 'os homens'], ['ὦ ἄνερ', 'ó homem!']] });
AN.lembos = NN({ gender: 'm', look: 'λέμβος', dict: 'λέμβος, λέμβου, ὁ', decl: D2M, note: 'Barco pequeno, o bote salva-vidas do texto 1F.', sg: ['λέμβος', 'λέμβον', 'λέμβου', 'λέμβῳ', 'λέμβε'], pl: ['λέμβοι', 'λέμβους', 'λέμβων', 'λέμβοις', 'λέμβοι'], ex: [['τὸν λέμβον ὁρῶ.', 'Vejo o barco salva-vidas.', 1]] });
AN.thalatta = NN({ gender: 'f', look: 'θάλαττα', dict: 'θάλαττα, θαλάττης, ἡ', decl: '1ª declinação, feminino. O α final muda para η no genitivo e no dativo do singular (θαλάττης, θαλάττῃ).', note: 'Grafia ática: -ττ-. Outros dialetos escrevem θάλασσα. Esse tipo de nome tem acusativo em -αν e nominativo em -α, mas os demais casos do singular são em -η.', sg: ['θάλαττα', 'θάλατταν', 'θαλάττης', 'θαλάττῃ', 'θάλαττα'], pl: ['θάλατται', 'θαλάττας', 'θαλαττῶν', 'θαλάτταις', 'θάλατται'], ex: [['εἰς τὴν θάλατταν', 'para o mar'], ['ἐν τῇ θαλάττῃ', 'no mar']] });
AN.phyge = NN({ gender: 'f', look: 'φυγή', dict: 'φυγή, φυγῆς, ἡ', decl: D1H, note: 'Substantivo do radical φυγ-, o mesmo do verbo φεύγω.', sg: ['φυγή', 'φυγήν', 'φυγῆς', 'φυγῇ', 'φυγή'], pl: ['φυγαί', 'φυγάς', 'φυγῶν', 'φυγαῖς', 'φυγαί'], ex: [['ἡ φυγή', 'a fuga'], ['φυγὴν ζητοῦσιν.', 'Eles procuram fuga.', 1]] });
function p3(rows) { return rows.map(function (r, i) { return [CASES4[i]].concat(r); }); }
AN.emauton = A('pron', { look: 'ἐμαυτόν', dict: 'ἐμαυτόν, ἐμαυτήν (“eu mesmo”)',
  decl: 'Pronome reflexivo da 1ª pessoa do singular: o objeto é a mesma pessoa que o sujeito.',
  note: 'Não tem nominativo. O masculino é usado por homens e o feminino por mulheres. Compare σεαυτόν.',
  tables: [{ title: 'Declinação', head: ['', 'masculino', 'feminino'], rows: [['acusativo', 'ἐμαυτόν', 'ἐμαυτήν'], ['genitivo', 'ἐμαυτοῦ', 'ἐμαυτῆς'], ['dativo', 'ἐμαυτῷ', 'ἐμαυτῇ']] }],
  ex: [['ὁρῶ ἐμαυτόν.', 'Eu me vejo.', 1]] });
AN.heautous = A('pron', { look: 'ἑαυτούς', dict: 'ἑαυτόν, ἑαυτήν, ἑαυτό (“si mesmo”); plural ἑαυτούς, ἑαυτάς, ἑαυτά',
  decl: 'Pronome reflexivo da 3ª pessoa. A forma ἑαυτούς é o acusativo plural masculino: “si mesmos, se”.',
  note: 'Não tem nominativo. Refere-se ao sujeito da própria oração: σῴζουσιν ἑαυτούς, “eles se salvam”.',
  tables: [{ title: 'Plural', head: HEAD3, rows: [['acusativo', 'ἑαυτούς', 'ἑαυτάς', 'ἑαυτά'], ['genitivo', 'ἑαυτῶν', 'ἑαυτῶν', 'ἑαυτῶν'], ['dativo', 'ἑαυτοῖς', 'ἑαυταῖς', 'ἑαυτοῖς']] }],
  ex: [['σῴζουσιν ἑαυτούς.', 'Eles se salvam.', 1]] });
AN.houtos = A('pron', { look: 'οὗτος', dict: 'οὗτος, αὕτη, τοῦτο (“este”)',
  decl: 'Pronome demonstrativo. Segue os mesmos casos do artigo, mas com radical em τουτ-/ταυτ- (o artigo é a âncora).',
  note: 'Como interjeição, οὗτος! significa “ei, tu!”, com o sentido de chamar alguém. Como pronome, significa “este”. Repare: o masculino e o feminino do nominativo têm espírito rude (οὗτος, αὕτη); nos demais casos, τ- inicial.',
  tables: [{ title: 'Singular', head: HEAD3, rows: p3([['οὗτος', 'αὕτη', 'τοῦτο'], ['τοῦτον', 'ταύτην', 'τοῦτο'], ['τούτου', 'ταύτης', 'τούτου'], ['τούτῳ', 'ταύτῃ', 'τούτῳ']]) }, { title: 'Plural', head: HEAD3, rows: p3([['οὗτοι', 'αὗται', 'ταῦτα'], ['τούτους', 'ταύτας', 'ταῦτα'], ['τούτων', 'τούτων', 'τούτων'], ['τούτοις', 'ταύταις', 'τούτοις']]) }],
  ex: [['οὗτος, τί ποιεῖς;', 'Ei, tu! O que você faz?', 1], ['οὗτος ὁ λέμβος', 'este barco salva-vidas', 1]] });
AN['kakos-adj'] = A('adj', { look: 'κακός', dict: 'κακός, κακή, κακόν', decl: 'Adjetivo de três terminações, como καλός: masculino e neutro na 2ª declinação, feminino na 1ª (-η).',
  note: 'Significa “mau”. O advérbio é κακῶς (“mal”). Veja καλός para as regras de concordância.',
  tables: [{ title: 'Singular', head: HEAD3, rows: p3([['κακός', 'κακή', 'κακόν'], ['κακόν', 'κακήν', 'κακόν'], ['κακοῦ', 'κακῆς', 'κακοῦ'], ['κακῷ', 'κακῇ', 'κακῷ']]).concat([['vocativo', 'κακέ', 'κακή', 'κακόν']]) }, { title: 'Plural', head: HEAD3, rows: p3([['κακοί', 'κακαί', 'κακά'], ['κακούς', 'κακάς', 'κακά'], ['κακῶν', 'κακῶν', 'κακῶν'], ['κακοῖς', 'κακαῖς', 'κακοῖς']]) }],
  ex: [['κακὴ ἡ φυγή.', 'Má é a fuga.', 1], ['κακὸς ὁ ἄνθρωπος.', 'Mau é o homem.', 1]] });
