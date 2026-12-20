/* Aba Pronúncia. */
'use strict';

function renderPron() {
  var L = [
    ['Α α', 'alfa', 'a, curto ou longo (como em “pá”)'],
    ['Β β', 'beta', 'b'],
    ['Γ γ', 'gama', 'g de “gato”; antes de κ, γ, χ, ξ soa como “n” (ἄγγελος = “angelos”)'],
    ['Δ δ', 'delta', 'd'],
    ['Ε ε', 'épsilon', 'e curto (como em “pé”)'],
    ['Ζ ζ', 'dzeta', '“zd”, como em “wisdom” do inglês'],
    ['Η η', 'eta', 'e longo e aberto (um “é” alongado)'],
    ['Θ θ', 'teta', 't com sopro de ar, “th”'],
    ['Ι ι', 'iota', 'i, curto ou longo'],
    ['Κ κ', 'capa', 'k seco, sem sopro (como em “casa”)'],
    ['Λ λ', 'lambda', 'l'],
    ['Μ μ', 'mi', 'm'],
    ['Ν ν', 'ni', 'n'],
    ['Ξ ξ', 'csi', '“ks” (como em “táxi”)'],
    ['Ο ο', 'ômicron', 'o curto (como em “pó”)'],
    ['Π π', 'pi', 'p seco, sem sopro (como em “pato”)'],
    ['Ρ ρ', 'rô', 'r vibrante, bem rolado'],
    ['Σ σ ς', 'sigma', 's sempre surdo (como em “sapo”); o ς só aparece no fim da palavra'],
    ['Τ τ', 'tau', 't seco, sem sopro (como em “tapa”)'],
    ['Υ υ', 'ípsilon', 'ü, como o “u” do francês “lune” ou do alemão “Müller”'],
    ['Φ φ', 'fi', 'p com sopro, “ph” (não é “f”)'],
    ['Χ χ', 'qui', 'k com sopro, “kh” (não é “x” nem “ch”)'],
    ['Ψ ψ', 'psi', '“ps” (como em “lapso”)'],
    ['Ω ω', 'ômega', 'o longo e aberto (um “ó” alongado)']
  ];
  var D = [
    ['αι', 'ai', 'como em “pai”'],
    ['αυ', 'au', 'como em “causa”'],
    ['οι', 'oi', 'como em “boi”'],
    ['ευ', 'e-u', 'e + u pronunciados juntos, cada elemento audível'],
    ['ει', 'ê', 'um som só: e longo e fechado (como em “fiancé”)'],
    ['ου', 'u', 'um som só: u longo (como em “tu”)']
  ];
  var lt = L.map(function (r) { return '<tr><td class="g">' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('');
  var dt = D.map(function (r) { return '<tr><td class="g">' + r[0] + '</td><td class="k">' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('');
  app.innerHTML = '<div class="ref pron"><h2 class="section">Guia de pronúncia</h2>' +
    '<p class="lede">Pronúncia reconstruída do grego ático clássico, a mesma que o <i>Reading Greek</i> ensina. Ela soa bem diferente do grego moderno.</p>' +
    '<h3>Alfabeto</h3><div class="scroll-x"><table><thead><tr><th>Letra</th><th>Nome</th><th>Som</th></tr></thead><tbody>' + lt + '</tbody></table></div>' +
    '<h3>Ditongos e dígrafos</h3><div class="scroll-x"><table><thead><tr><th>Grafia</th><th>Som</th><th>Como soa</th></tr></thead><tbody>' + dt + '</tbody></table></div>' +
    '<h3>Espíritos (respirações)</h3>' +
    '<p class="note">Toda palavra que começa por vogal (ou ρ) tem um sinal sobre a letra. O <b>espírito rude</b> (῾) indica um “h” inicial: ὁ = “ho”, ἡ = “hé”. O <b>espírito brando</b> (᾿) indica ausência de “h”: ἀκρόπολις = “akropolis”. Em ditongos, o sinal vai sobre a segunda vogal (Αἰσχύλος). Um ῥ inicial soa “rh”.</p>' +
    '<h3>Outros pontos</h3>' +
    '<p class="note"><b>Iota subscrito:</b> o ι escrito embaixo de α, η, ω (ᾳ, ῃ, ῳ) não se pronuncia aqui; ele só indica que a vogal é longa e muda a forma (καλῇ ≠ καλή).<br>' +
    '<b>Consoantes duplas:</b> ττ, λλ etc. são pronunciadas com demora, como em “rat-trap” e “wholly” em inglês.<br>' +
    '<b>Acentos:</b> no grego antigo o acento marcava um tom mais alto. Nos respellings do aplicativo, a sílaba em MAIÚSCULAS é a do acento escrito, e muitos estudantes a pronunciam com mais força.<br>' +
    '<b>Pontuação:</b> o ponto e vírgula (;) é o ponto de interrogação; o ponto alto (·) faz o papel de dois-pontos e de ponto e vírgula.</p>' +
    '<h3>Legenda dos respellings</h3>' +
    '<p class="note">Nas palavras do vocabulário: <b>é</b> = η e <b>ó</b> = ω (vogais longas); e e o simples = ε e ο (curtas); <b>ü</b> = υ; <b>ê</b> = ει; <b>u</b> = ου; <b>th, ph, kh</b> = θ, φ, χ; <b>rh</b> = ῥ; <b>ps</b>, <b>ks</b> e <b>zd</b> = ψ, ξ e ζ; <b>h</b> inicial = espírito rude.</p></div>';
}
