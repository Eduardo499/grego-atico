#!/usr/bin/env python3
"""Monta a versão de arquivo único usada no artefato do Claude (CSS e JS embutidos).
Uso: python3 tools/montar_artefato.py SAIDA.html   (rode na raiz do repositório)"""
import re, sys
idx = open('index.html', encoding='utf8').read()
cab = open('tools/artefato-cabecalho.html', encoding='utf8').read().rstrip('\n')
css = open('css/estilo.css', encoding='utf8').read().rstrip('\n')
# o esqueleto do artefato já define estas duas regras
css = css.replace('html { color-scheme: light; }\n', '').replace('body { margin: 0; }\n', '')
corpo = idx[idx.index('<body>') + 6: idx.index('<script src=')].strip('\n')
arquivos = re.findall(r'<script src="([^"]+)"></script>', idx)
js = '\n\n'.join(open(f, encoding='utf8').read().strip('\n').replace("'use strict';\n", '', 1) for f in arquivos)
js = '\n'.join(('  ' + l if l else l) for l in js.split('\n'))
saida = cab + '\n<style>\n' + css + '\n</style>\n\n' + corpo + '\n\n<script>\n(function () {\n  \'use strict\';\n\n' + js + '\n})();\n</script>\n'
open(sys.argv[1], 'w', encoding='utf8').write(saida)
print('ok', sys.argv[1], len(saida), 'bytes;', len(arquivos), 'arquivos JS')
