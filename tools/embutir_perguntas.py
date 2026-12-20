#!/usr/bin/env python3
"""Gera js/dados/perguntas.js a partir de dados/perguntas.json.
Uso: python3 tools/embutir_perguntas.py   (rode na raiz do repositório)"""
import json
dados = json.load(open('dados/perguntas.json', encoding='utf8'))
with open('js/dados/perguntas.js', 'w', encoding='utf8') as f:
    f.write("/* Banco de perguntas: gerado por tools/embutir_perguntas.py a partir de dados/perguntas.json. Não edite à mão. */\n'use strict';\n\nvar QDB = [\n")
    f.write(',\n'.join('  ' + json.dumps(q, ensure_ascii=False, separators=(', ', ': ')) for q in dados))
    f.write('\n];\n')
print('ok', len(dados), 'perguntas')
