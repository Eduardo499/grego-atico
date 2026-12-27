# Grego Ático

Quizzes interativos para estudar grego ático, baseados no livro *Reading Greek* (JACT).

**Acesse o app:** https://eduardo499.github.io/grego-atico/

Por enquanto cobre as **seções 1A–B**, **1C–D**, **1E–F** e **1G** ("A fraude do seguro"):

- **Artigos definidos**: formas, casos e concordância de ὁ ἡ τό.
- **Seção 1A–B**: gramática (casos, concordância, καλός, preposições, verbos).
- **Seção 1C–D**: conjugação de verbos em -ω, imperativo, vocativo, partículas.
- **Seção 1E–F**: verbos contratos (ὁράω, ποιέω, δηλόω, βοηθέω), regras de contração, imperativo e advérbios, com um quiz só de contração de vogais.
- **Seção 1G**: substantivos 2a (ἄνθρωπος) e 2b (ἔργον), neutros, adjetivos como ἡμέτερος, preposições, partículas e enclíticas.
- **Quizzes por seção**: cada seção tem um quiz de **gramática** (sem tradução), um de **conjugação** (1C–D em diante) e um de **tradução**, e há revisões acumuladas de cada área. As perguntas vêm de um banco classificado (`dados/perguntas.json`, resumo em `dados/PERGUNTAS.md`) por seção, área e tópico; cada rodada sorteia perguntas revezando os tópicos.
- **Revisão de vocabulário** (na aba Vocabulário): um quiz por seção, um com todas as seções e um com as palavras extras.

Além dos quizzes, o app tem:

- **Explicação dos erros**: ao errar, o quiz mostra o que a sua resposta significa (pessoa, caso, número) e a análise da resposta certa.
- **Leitura**: textos escritos para o app, um por seção (1A–G), com tradução frase a frase e o significado de cada palavra ao tocar; "Meu texto" para colar um trecho e consultar as palavras (fica salvo só no navegador); e trechos de Platão, Aristóteles, Tucídides, João, Gênesis (Septuaginta), Homero, Hesíodo e Heródoto, com transliteração automática e tradução. Textos do Perseus (CC BY-SA), SBLGNT (CC BY 4.0) e First1KGreek (CC BY-SA).
- **Referência**: tabelas de artigo, καλός, ἄνθρωπος, ἔργον, ἡμέτερος, preposições, verbos em -ω, imperativo, εἰμί, verbos contratos, contrações, pronomes e advérbios.
- **Perguntas**: lista todas as perguntas (do banco e geradas do vocabulário), com resposta, explicação, quantas vezes você acertou ou errou cada uma e em quais quizzes aparece; há busca e filtros por seção, área, quiz e resultado.
- **Vocabulário**: lista acumulada por seção do livro, com pronúncia e busca. Além das listas oficiais, traz palavras extras dos exercícios, exemplos, notas e do vocabulário corrente do volume de texto, de 1A–G (marcadas "texto ou exercício"). Cada palavra tem uma página de análise (declinação, conjugação ou classe, exemplos e links para dicionários).
- **Uso offline**: depois da primeira visita, o app abre sem internet (service worker em `sw.js`); a fonte Gentium só aparece offline se já tiver sido carregada uma vez.
- **Outros recursos**: busca do vocabulário também por transliteração (ex.: `anthropos`), trechos gregos marcados com `lang="grc"` e botão para apagar os resultados salvos.
- **Pronúncia**: guia do alfabeto, ditongos, espíritos e acentos (pronúncia reconstruída do grego ático, como no livro).
## Como acrescentar uma seção

Em `js/dados/palavras.js`, adicione um objeto à lista `SECTIONS` com `id`, `title` e `words` (cada palavra com `g`, `pr`, `pt`, `cls`; use `extra: true` para palavras fora do vocabulário de resumo). Se a lista de resumo do livro repete palavras já cadastradas em seções anteriores, liste todas em `learn` (pelo campo `g`), sem duplicar a palavra. Para a análise individual, associe a palavra a um id em `IDS` e descreva-a em `AN` (substantivos precisam de `gender`, `sg` e `pl`; verbos, de `head` e `rows`). A aba Vocabulário e a revisão acumulada passam a incluí-la automaticamente; para um quiz só dessa seção, acrescente uma entrada em `QUIZZES` usando `bankVocab(secWords('ID-DA-SECAO'))`.

## Como usar

Abra o [site publicado no GitHub Pages](https://eduardo499.github.io/grego-atico/) ou abra o arquivo `index.html` no navegador. Não precisa instalar nada. O melhor resultado de cada quiz fica salvo no próprio navegador.

## Aviso

Material de estudo não oficial, sem vínculo com os autores ou editores de *Reading Greek*. Para estudar de verdade, use o livro: este app não o substitui.

## Licença

Código sob licença MIT (veja `LICENSE`).

## Banco de perguntas

`dados/perguntas.json` guarda todas as perguntas (seção, área, tópico, enunciado, alternativas e explicação). Para alterar uma pergunta, edite o JSON e rode:

```
python3 tools/embutir_perguntas.py
```

O quiz de vocabulário por palavra continua gerado a partir da lista da aba Vocabulário.

## Estrutura do código

```
index.html            marcação e ligação dos arquivos
css/estilo.css        estilos
js/utilidades.js      funções básicas e armazenamento local
js/dados/             dados: artigo, vocabulário (palavras.js), perguntas (gerado), leituras, textos
js/quizzes.js         lista de quizzes e seleção de perguntas
js/rodada.js          montagem de uma rodada
js/telas/             telas: quiz, vocabulário, pronúncia, leitura, referência, palavra
js/analises/          análises das palavras, por seção
js/app.js             rotas, teclado e marcação do grego
dados/                banco de perguntas (JSON) e resumo
tools/                scripts de manutenção
sw.js                 uso offline
```

Os arquivos JS são scripts comuns carregados em ordem (a ordem está em `index.html`), então o app continua abrindo direto do arquivo, sem servidor nem instalação.

`python3 tools/montar_artefato.py saida.html` junta tudo em um arquivo único (usado no artefato do Claude).
