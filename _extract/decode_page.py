"""Decode whole pages with the NadarSK decoder so output can be compared to the
rendered page images for validation.
"""
import fitz, io, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from decoder import build_token_map, decode_gids
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

INV = os.path.join(os.path.dirname(__file__), 'glyph_inventory.txt')
tok = build_token_map(INV)

def decode_page(doc, pno):
    pg = doc[pno]
    tr = pg.get_texttrace()
    # group glyphs into lines using span y-position; reconstruct reading order
    spans = []
    for sp in tr:
        if not str(sp.get('font','')).startswith('NadarSK'):
            # keep latin/punct text too via its unicode
            chars = sp.get('chars') or []
            txt = ''.join(chr(c[0]) for c in chars if c[0])
            if txt.strip():
                bbox = sp.get('bbox', [0,0,0,0])
                spans.append((round(bbox[1]), bbox[0], txt))
            continue
        chars = sp.get('chars') or []
        gids = [c[1] for c in chars if c[1] is not None and c[1] >= 0]
        if not gids:
            continue
        dec = decode_gids(gids, tok)
        bbox = sp.get('bbox', [0,0,0,0])
        spans.append((round(bbox[1]), bbox[0], dec))
    spans.sort(key=lambda s: (s[0], s[1]))
    # merge spans on same line
    lines = {}
    for y, x, t in spans:
        lines.setdefault(y, []).append((x, t))
    out = []
    for y in sorted(lines):
        # dedup bold overprint: same text drawn twice at ~same x by two variants
        seen = []
        for x, t in sorted(lines[y]):
            if seen and seen[-1][1] == t and abs(seen[-1][0] - x) < 3:
                continue
            seen.append((x, t))
        # concatenate directly; real space glyphs provide word breaks, so
        # mid-word span splits don't introduce spurious spaces
        line = ''.join(t for x, t in seen)
        line = clean(line)
        if line.strip():
            out.append(line)
    return '\n'.join(out)


def clean(s):
    import re
    s = re.sub(r'\s+', ' ', s)
    s = re.sub(r'\s+([,.;:!?])', r'\1', s)   # no space before punctuation
    return s.strip()

if __name__ == '__main__':
    doc = fitz.open('pdfs/Paamalai padalgal.pdf')
    pages = [int(a) for a in sys.argv[1:]] or [34, 35, 36]
    for p in pages:
        print(f'===== PAGE {p} =====')
        print(decode_page(doc, p))
        print()
