#!/usr/bin/env python3
"""Classifica as perguntas extraídas (raw.json) e grava dados/perguntas.json e dados/PERGUNTAS.md."""
import json, sys, collections
raw = json.load(open(sys.argv[1], encoding='utf8'))
SEC = {'artigos': '1A-B', 'secao': '1A-B', 'verbos': '1C-D', 'contratos': '1E-F'}
TOP = {  # tag -> tópico (perguntas conceituais de gramática)
 'Acentos': 'acentuação', 'Artigo': 'artigo', 'Caso': 'caso', 'Concordância': 'concordância', 'Gênero': 'gênero',
 'Negação': 'negação', 'Ortografia': 'ortografia', 'Pontuação': 'pontuação', 'Preposições': 'preposição',
 'Verbos': 'verbo', 'Vocativo': 'vocativo', 'Advérbios': 'advérbio', 'Partículas': 'partícula',
 'Ordem das palavras': 'ordem das palavras', 'Pronomes': 'pronome', 'Verbo': 'verbo', 'Verbos contratos': 'verbo contrato'}
def classify(bank, q):
    k, tag, p = q['kind'], q['tag'], q['prompt']
    sec = SEC[bank]
    if bank == 'artigos': return sec, 'gramática', 'artigo'
    if k == 'translate': return sec, 'tradução', 'frase' if tag == 'Tradução' else 'forma verbal (grego → português)'
    if k == 'translate2': return sec, 'tradução', 'forma verbal (português → grego)'
    if k == 'vocabq': return sec, 'vocabulário', 'uso e sentido'
    if k == 'complete': return sec, 'gramática', 'concordância do adjetivo'
    if k == 'identify' and bank == 'secao': return sec, 'gramática', 'gênero, caso e número'
    if k == 'identify': return sec, 'conjugação', 'identificar a forma verbal'
    if k == 'conj': return sec, 'conjugação', 'conjugar'
    if k == 'contract': return sec, 'conjugação', 'contração'
    if k == 'adverb': return sec, 'gramática', 'advérbio'
    if k == 'grammar':
        if tag == 'Imperativo' and (p.startswith('Qual é o imperativo') or p.startswith('Qual forma de')): return sec, 'conjugação', 'imperativo (formas)'
        if tag == 'Verbos contratos' and p.startswith('Qual é o resultado'): return sec, 'conjugação', 'contração'
        if tag == 'Verbos contratos' and p.startswith('Em ο-contratos'): return sec, 'conjugação', 'contração'
        if tag == 'Imperativo': return sec, 'gramática', 'imperativo'
        return sec, 'gramática', TOP[tag]
    raise Exception((bank, k, tag))
seen, out = set(), []
for bank in ['artigos', 'secao', 'verbos', 'contratos']:
    for q in raw[bank]:
        key = (q['prompt'], q.get('greek', ''), q['correct'])
        if key in seen: continue
        seen.add(key)
        sec, area, top = classify(bank, q)
        d = {'secao': sec, 'area': area, 'topico': top, 'tag': q['tag'], 'prompt': q['prompt']}
        if q.get('greek'): d['greek'] = q['greek']
        if q.get('greekBlank'): d['greekBlank'] = True
        d['correct'] = q['correct']; d['wrong'] = q['wrong']
        if q.get('greekOpts'): d['greekOpts'] = True
        d['explain'] = q['explain']
        out.append(d)
order = {'gramática': 0, 'conjugação': 1, 'tradução': 2, 'vocabulário': 3}
out.sort(key=lambda d: (d['secao'], order[d['area']], d['topico']))
for i, d in enumerate(out, 1): d['id'] = 'q%03d' % i
out = [dict([('id', d['id'])] + [(k, v) for k, v in d.items() if k != 'id']) for d in out]
json.dump(out, open(sys.argv[2], 'w', encoding='utf8'), ensure_ascii=False, indent=1)
c = collections.defaultdict(lambda: collections.Counter())
for d in out: c[(d['secao'], d['area'])][d['topico']] += 1
md = ['# Banco de perguntas dos quizzes', '', 'Arquivo de dados: `perguntas.json` (%d perguntas). Cada pergunta tem `secao`, `area` (gramática, conjugação, tradução, vocabulário) e `topico`.' % len(out), '',
      'Áreas: **gramática** (casos, concordância, artigo, preposições, partículas, vocativo, advérbios, conceitos), **conjugação** (formar, identificar e contrair formas verbais, imperativo), **tradução** (frases e formas, grego ↔ português), **vocabulário** (sentido e uso de palavras; os quizzes de vocabulário por palavra são gerados a partir da lista da aba Vocabulário).', '']
for (sec, area), t in sorted(c.items(), key=lambda x: (x[0][0], order[x[0][1]])):
    md.append('## %s · %s (%d)' % (sec, area, sum(t.values())))
    md += ['- %s: %d' % (k, v) for k, v in sorted(t.items())]
    md.append('')
open(sys.argv[3], 'w', encoding='utf8').write('\n'.join(md))
print(len(out)); [print(k, sum(v.values())) for k, v in sorted(c.items(), key=lambda x: (x[0][0], order[x[0][1]]))]
