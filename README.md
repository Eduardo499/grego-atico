# Grego Ático

Quizzes interativos para estudar grego ático, baseados no livro *Reading Greek* (JACT).

Por enquanto cobre a **Seção 1A–B** ("A fraude do seguro"):

- **Artigos definidos**: formas, casos e concordância de ὁ ἡ τό.
- **Seção 1A–B**: gramática (casos, concordância, καλός, preposições, verbos) e compreensão do texto.
- **Vocabulário 1A–B**: as 20 palavras do vocabulário de resumo, nos dois sentidos.

Além dos quizzes, o app tem:

- **Vocabulário**: lista acumulada por seção do livro, com pronúncia e busca. Cada palavra tem uma página de análise (declinação, conjugação ou classe, exemplos e links para dicionários).
- **Pronúncia**: guia do alfabeto, ditongos, espíritos e acentos (pronúncia reconstruída do grego ático, como no livro).
- **Referência**: tabelas do artigo e de καλός.

## Como acrescentar uma seção

No `index.html`, adicione um objeto à lista `SECTIONS` com `id`, `title` e `words` (cada palavra com `g`, `pr`, `pt`, `cls`; use `extra: true` para palavras fora do vocabulário de resumo). Para a análise individual, associe a palavra a um id em `IDS` e descreva-a em `AN` (substantivos precisam de `gender`, `sg` e `pl`; verbos, de `head` e `rows`). O quiz de vocabulário e a aba Vocabulário passam a incluí-la automaticamente.

## Como usar

Abra o site publicado no GitHub Pages ou abra o arquivo `index.html` no navegador. Não precisa instalar nada. O melhor resultado de cada quiz fica salvo no próprio navegador.

## Aviso

Material de estudo não oficial, sem vínculo com os autores ou editores de *Reading Greek*. Para estudar de verdade, use o livro: este app não o substitui.

## Licença

Código sob licença MIT (veja `LICENSE`).
