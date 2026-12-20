#!/usr/bin/env python3
"""Embute dados/perguntas.json no(s) HTML(s) dados, entre os marcadores QDB:INÍCIO e QDB:FIM."""
import json, sys, re
dados = json.load(open(sys.argv[1], encoding='utf8'))
bloco = ('/* QDB:INÍCIO — gerado por tools/embutir_perguntas.py a partir de dados/perguntas.json */\n  var QDB = [\n' +
         ',\n'.join('    ' + json.dumps(q, ensure_ascii=False, separators=(', ', ': ')) for q in dados) +
         '\n  ];\n  /* QDB:FIM */')
for p in sys.argv[2:]:
    s = open(p, encoding='utf8').read()
    s2, n = re.subn(r'/\* QDB:INÍCIO.*?/\* QDB:FIM \*/', lambda m: bloco, s, flags=re.S)
    assert n == 1, (p, n)
    open(p, 'w', encoding='utf8').write(s2); print('ok', p, len(dados))
