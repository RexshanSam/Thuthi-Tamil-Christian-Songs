"""For each uncertain gid, render from whichever NadarSK variant defines it.
Also sanity-check that gids shared across fonts render identically (consistent
glyph numbering across the subset set).
"""
import freetype
from PIL import Image, ImageDraw, ImageFont
import os, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
OUT = '_extract'
FONTS = ['ABCDEE+NadarSK5.ttf', 'ABCDEE+NadarSK2.ttf', 'ABCDEE+NadarSK4.ttf']
faces = []
for fn in FONTS:
    f = freetype.Face(os.path.join(OUT, fn))
    f.set_pixel_sizes(0, 110)
    faces.append((fn, f))

UNCERTAIN = [53,58,61,63,79,82,83,87,95,123,126,135,137,139,140,142,147,148,
             151,152,153,154,155,156,157,158,160,169,170,172,173,179,180,181,
             182,185,188,191,192,196,197,198,201,202,203,208,215,218,219,222,
             225,226,232,233]

def render_from(face, gid):
    face.load_glyph(gid, freetype.FT_LOAD_RENDER)
    bm = face.glyph.bitmap
    if not (bm.width and bm.rows):
        return None
    return Image.eval(Image.frombytes('L', (bm.width, bm.rows), bytes(bm.buffer)), lambda x: 255 - x)

CELL, LABEL_H, COLS = 150, 28, 7
rows = (len(UNCERTAIN)+COLS-1)//COLS
sheet = Image.new('RGB', (COLS*CELL, rows*(CELL+LABEL_H)), 'white')
draw = ImageDraw.Draw(sheet)
try:
    lbl = ImageFont.truetype('arial.ttf', 16)
except Exception:
    lbl = ImageFont.load_default()

still_empty = []
for i, gid in enumerate(UNCERTAIN):
    r, c = divmod(i, COLS)
    x0, y0 = c*CELL, r*(CELL+LABEL_H)
    draw.rectangle([x0, y0, x0+CELL-1, y0+CELL+LABEL_H-1], outline=(210,210,210))
    src = ''
    g = None
    for fn, face in faces:
        g = render_from(face, gid)
        if g is not None:
            src = fn.split('NadarSK')[1][0]
            break
    if g is None:
        still_empty.append(gid)
        draw.text((x0+30, y0+CELL//2), 'EMPTY', fill=(150,150,150), font=lbl)
    else:
        sheet.paste(g, (x0+(CELL-g.width)//2, y0+(CELL-g.height)//2))
    draw.text((x0+4, y0+CELL+4), f'{gid} (f{src})', fill=(200,0,0), font=lbl)
sheet.save(os.path.join(OUT, 'atlas_uncertain2.png'))
print('still empty in all fonts:', still_empty)

# consistency check: gids present in >=2 fonts -> compare sizes as a proxy
import hashlib
common = {}
for gid in [62, 69, 72, 73, 84, 120, 164, 171, 212, 221, 229]:
    sigs = []
    for fn, face in faces:
        g = render_from(face, gid)
        if g is not None:
            sigs.append((fn[7:13], g.size))
    common[gid] = sigs
for gid, sigs in common.items():
    print('gid', gid, sigs)
print('wrote atlas_uncertain2.png')
