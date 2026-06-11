# -*- coding: utf-8 -*-
"""Emit src/data/pdfSongs.js from parsed_songs.json with light QC."""
import json, io, sys, os, re
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
HERE = os.path.dirname(__file__)
ROOT = os.path.dirname(HERE)

songs = json.load(open(os.path.join(HERE, 'parsed_songs.json'), encoding='utf-8'))
TA = re.compile(r'[஀-௿]')

def qc(s):
    title = s['title'].strip()
    if len(title) < 3 or not TA.search(title):
        return None
    stanzas = []
    for st in s['stanzas']:
        lines = [l.strip() for l in st['lines'] if l.strip() and TA.search(l)]
        if not lines:
            continue
        roman = st.get('roman') or []
        if len(roman) != len(lines):
            roman = roman[:len(lines)] + [''] * (len(lines) - len(roman))
        stanzas.append({'kind': st['kind'], 'lines': lines, 'roman': roman})
    if not stanzas:
        return None
    # drop pure-noise fragments: single stanza with a single short line
    if len(stanzas) == 1 and len(stanzas[0]['lines']) == 1 and len(stanzas[0]['lines'][0]) < 8:
        return None
    return {
        'id': s['id'], 'title': title, 'titleRoman': s['titleRoman'],
        'category': s['category'], 'num': s['num'], 'stanzas': stanzas,
    }

clean = []
seen = set()
for s in songs:
    q = qc(s)
    if not q:
        continue
    key = (q['category'], q['title'], q['stanzas'][0]['lines'][0])
    if key in seen:
        continue
    seen.add(key)
    clean.append(q)

# stable ids unique
ids = {}
for s in clean:
    base = s['id']
    if base in ids:
        ids[base] += 1
        s['id'] = f'{base}-{ids[base]}'
    else:
        ids[base] = 0

conv = sum(1 for s in clean if s['category'] == 'convention')
paam = sum(1 for s in clean if s['category'] == 'paamalai')
print('emitting', len(clean), 'songs (convention', conv, ', paamalai', paam, ')')

out = io.StringIO()
out.write('// Songs extracted from the Paamalai & Convention Geethangal PDFs.\n')
out.write('// Tamil decoded from the legacy NadarSK font via a glyph-id map;\n')
out.write('// romanization is auto-transliterated. Generated file — do not edit by hand.\n\n')
out.write('export const PDF_SONGS = ')
json.dump(clean, out, ensure_ascii=False, separators=(',', ':'))
out.write('\n')

with open(os.path.join(ROOT, 'src', 'data', 'pdfSongs.js'), 'w', encoding='utf-8') as f:
    f.write(out.getvalue())
print('wrote src/data/pdfSongs.js', round(len(out.getvalue())/1024), 'KB')
