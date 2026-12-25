/* Textos próprios, graduados por seção (não são os textos do Reading Greek). Cada linha: [grego, português]. */
'use strict';

var TEXTS = [
  { id: 'porto', sec: '1A-B', title: 'No porto', intro: 'Um marinheiro e um rapsodo olham Atenas do mar. Artigos, casos e as primeiras formas de βαίνω e ὁράω.', lines: [
    ['ὁ ναύτης ἐν τῷ πλοίῳ ἐστίν.', 'O marinheiro está no navio.'],
    ['ὁ δὲ ναύτης τὴν γῆν ὁρᾷ.', 'E o marinheiro vê a terra.'],
    ['ὦ ῥαψῳδέ, ἆρα καὶ σὺ τὴν ἀκρόπολιν ὁρᾷς;', 'Ó rapsodo, você também vê a acrópole?'],
    ['ὁρῶ καὶ ἐγώ.', 'Eu também vejo.'],
    ['ὡς καλή ἐστιν ἡ ἀκρόπολις.', 'Como é bela a acrópole!'],
    ['καὶ ὁ Παρθενὼν καλός.', 'O Partenon também é belo.'],
    ['ἆρα τὸ νεώριον ὁρᾷς;', 'Você vê o estaleiro?'],
    ['ὁρῶ τὸ νεώριον καὶ τὰ πλοῖα.', 'Vejo o estaleiro e os navios.'],
    ['τίς βαίνει δεῦρο;', 'Quem vem para cá?'],
    ['ὁ κυβερνήτης δεῦρο βαίνει.', 'O capitão vem para cá.'],
    ['ἔπειτα ὁ ναύτης τε καὶ ὁ κυβερνήτης πρὸς τὴν ἀκρόπολιν βαίνουσιν.', 'Em seguida, o marinheiro e o capitão vão em direção à acrópole.'],
    ['ὁ δὲ ῥαψῳδὸς ἐν τῷ πλοίῳ ἐστίν.', 'E o rapsodo está no navio.']
  ] },
  { id: 'ruido', sec: '1C-D', title: 'Um barulho no navio', intro: 'Alguém está escondido a bordo. Verbos em -ω, ordens (imperativo) e negação.', lines: [
    ['ὦ ναῦτα, ἆρα ἀκούεις τὸν ψόφον;', 'Marinheiro, você está ouvindo o barulho?'],
    ['οὐκ ἀκούω οὐδέν.', 'Não estou ouvindo nada.'],
    ['ἀλλ’ ἔγωγε ἀκούω.', 'Mas eu, pelo menos, estou.'],
    ['ἆρα ἀληθῆ λέγεις;', 'Você está dizendo a verdade?'],
    ['κατάβαινε οὖν καὶ βλέπε.', 'Então desça e olhe.'],
    ['διὰ τί οὐ σὺ καταβαίνεις;', 'Por que não desce você?'],
    ['ἡμεῖς γὰρ ἐν τῷ πλοίῳ μένομεν.', 'Porque nós ficamos aqui no navio.'],
    ['ὁ ναύτης οὖν καταβαίνει καὶ βλέπει.', 'O marinheiro então desce e olha.'],
    ['τί βλέπεις;', 'O que você está vendo?'],
    ['ἄνθρωπον βλέπω.', 'Estou vendo um homem.'],
    ['ὁ δὲ ἄνθρωπος φεύγει.', 'E o homem foge.'],
    ['μὴ μένετε, ὦ ναῦται, ἀλλὰ διώκετε.', 'Não fiquem parados, marinheiros, persigam!'],
    ['οἱ δὲ ναῦται τὸν ἄνθρωπον διώκουσιν.', 'E os marinheiros perseguem o homem.']
  ] },
  { id: 'bote', sec: '1E-F', title: 'O bote salva-vidas', intro: 'O navio vai mal. Verbos contratos, advérbios e μέν … δέ.', lines: [
    ['τί ποιεῖς, ὦ ναῦτα;', 'O que você está fazendo, marinheiro?'],
    ['τὸν λέμβον ζητῶ.', 'Estou procurando o bote salva-vidas.'],
    ['διὰ τί; ποῖ βαίνεις;', 'Por quê? Para onde você vai?'],
    ['οἴμοι, οὐ καλῶς πλεῖ τὸ πλοῖον.', 'Ai de mim, o navio não está navegando bem.'],
    ['σαφῶς γὰρ ὁρῶ τὴν θάλατταν ἐν τῷ πλοίῳ.', 'Pois vejo claramente o mar dentro do navio.'],
    ['βοήθει, ὦ κυβερνῆτα.', 'Ajude, capitão!'],
    ['ὁ μὲν κυβερνήτης βοηθεῖ, ὁ δὲ ῥαψῳδὸς ἀποχωρεῖ.', 'O capitão ajuda, mas o rapsodo se afasta.'],
    ['ποῦ ἐστιν ὁ λέμβος;', 'Onde está o bote?'],
    ['ὁρᾶτε· ἐν τῇ θαλάττῃ ἐστίν.', 'Olhem: ele está no mar.'],
    ['ἔπειτα ὁ ῥαψῳδὸς σῴζει ἑαυτόν.', 'Depois o rapsodo salva a si mesmo.'],
    ['σὺ δέ, ὦ κυβερνῆτα, σῷζε σεαυτόν.', 'E você, capitão, salve-se!'],
    ['οὐ κακῶς λέγεις.', 'Você não fala mal (boa ideia).'],
    ['ἡμεῖς οὖν εἰς τὸν λέμβον βαίνομεν.', 'Então nós vamos para o bote.']
  ] },
  { id: 'porto-seguro', sec: '1G', title: 'Salvos no porto', intro: 'Depois do susto, uma oferta a Posídon. Neutros, adjetivos como ἡμέτερος e o verbo εἰμί.', lines: [
    ['ὦ φίλοι, ποῦ ἐσμεν;', 'Amigos, onde estamos?'],
    ['σκοπεῖτε, ὦ ναῦται.', 'Olhem com atenção, marinheiros.'],
    ['ἐγγύς ἐστιν ὁ λιμήν.', 'O porto está perto.'],
    ['οὐκ ἐν κινδύνῳ ἐσμέν.', 'Não estamos em perigo.'],
    ['σῶοί ἐσμεν.', 'Estamos salvos!'],
    ['καὶ τὸ πλοῖον σῶόν ἐστιν.', 'E o navio está a salvo.'],
    ['σιωπᾶτε, ὦ ἄνθρωποι.', 'Silêncio, homens!'],
    ['νῦν γὰρ τῷ Ποσειδῶνι θύομεν.', 'Pois agora vamos sacrificar a Posídon.'],
    ['ὦ Πόσειδον, σῷζε τὸ ἡμέτερον πλοῖον.', 'Ó Posídon, salva o nosso navio!'],
    ['σὺ γὰρ ἀεὶ σῴζεις τοὺς ναύτας.', 'Pois tu sempre salvas os marinheiros.'],
    ['καλή γε ἡ θυσία.', 'Belo sacrifício, sem dúvida!'],
    ['ἡ δὲ σωτηρία ἡμετέρα ἐστίν.', 'E a salvação é nossa.'],
    ['καὶ δὴ καὶ τὰ ἔργα τὰ ἡμέτερα καλά ἐστιν.', 'E além disso o nosso trabalho foi bem feito.']
  ] }
];
var TBY = {};
TEXTS.forEach(function (t) { TBY[t.id] = t; });
