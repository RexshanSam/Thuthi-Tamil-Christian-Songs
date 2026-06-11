"""Extract the NadarSK glyph inventory and render a contact sheet per glyph id,
so the real Unicode value of each glyph can be identified by eye.

Outputs:
  _extract/glyph_samples/gid_<id>.png   one rendered sample per glyph id
  _extract/glyph_inventory.txt          gid -> (raw unicode from ToUnicode, count)
"""
import fitz, io, sys, os, collections
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

PDFS = ['pdfs/Paamalai padalgal.pdf', 'pdfs/convention geethangal-1.pdf']
OUT = '_extract'
os.makedirs(OUT, exist_ok=True)

# gid -> set of raw unicodes the ToUnicode claims, and total count
gid_raw = collections.defaultdict(collections.Counter)
# remember one (pdf, page, span-bbox char) example position per gid for rendering
gid_example = {}

for path in PDFS:
    doc = fitz.open(path)
    for pi in range(len(doc)):
        pg = doc[pi]
        try:
            tr = pg.get_texttrace()
        except Exception:
            continue
        for span in tr:
            font = span.get('font', '')
            if not font.startswith('NadarSK'):
                continue
            chars = span.get('chars') or []
            for c in chars:
                uni, gid = c[0], c[1]
                if gid < 0:
                    continue
                gid_raw[gid][uni] += 1
    doc.close()

with open(os.path.join(OUT, 'glyph_inventory.txt'), 'w', encoding='utf-8') as f:
    for gid in sorted(gid_raw):
        raws = gid_raw[gid]
        total = sum(raws.values())
        parts = ' '.join(f'{hex(u)}({chr(u) if u else "?"})x{n}' for u, n in raws.most_common())
        f.write(f'gid {gid}\ttotal {total}\traw {parts}\n')

print('distinct glyph ids:', len(gid_raw))
print('inventory written')
