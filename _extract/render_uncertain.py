"""Re-render uncertain/blank glyph ids individually at large size, and report
which gids produce an empty bitmap (combining marks / anchored glyphs).
"""
import freetype
from PIL import Image, ImageDraw, ImageFont
import os, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
OUT = '_extract'

UNCERTAIN = [53,58,61,63,79,82,83,87,95,96,123,126,135,137,139,140,142,147,148,
             151,152,153,154,155,156,157,158,160,169,170,172,173,179,180,181,
             182,185,188,191,192,196,197,198,201,202,203,208,215,218,219,222,
             225,226,232,233]

face = freetype.Face(os.path.join(OUT, 'ABCDEE+NadarSK5.ttf'))
PX = 110
face.set_pixel_sizes(0, PX)
CELL = 150
LABEL_H = 26
COLS = 7

def render_glyph(gid):
    face.load_glyph(gid, freetype.FT_LOAD_RENDER)
    bm = face.glyph.bitmap
    w, h = bm.width, bm.rows
    if not (w and h):
        return None
    glyph_img = Image.frombytes('L', (w, h), bytes(bm.buffer))
    return Image.eval(glyph_img, lambda x: 255 - x)

empties = []
rows = (len(UNCERTAIN) + COLS - 1) // COLS
sheet = Image.new('RGB', (COLS*CELL, rows*(CELL+LABEL_H)), 'white')
draw = ImageDraw.Draw(sheet)
try:
    lbl = ImageFont.truetype('arial.ttf', 18)
except Exception:
    lbl = ImageFont.load_default()
for i, gid in enumerate(UNCERTAIN):
    r, c = divmod(i, COLS)
    x0, y0 = c*CELL, r*(CELL+LABEL_H)
    draw.rectangle([x0, y0, x0+CELL-1, y0+CELL+LABEL_H-1], outline=(210,210,210))
    g = render_glyph(gid)
    if g is None:
        empties.append(gid)
        draw.text((x0+CELL//2-20, y0+CELL//2), 'EMPTY', fill=(150,150,150), font=lbl)
    else:
        sheet.paste(g, (x0+(CELL-g.width)//2, y0+(CELL-g.height)//2))
    draw.text((x0+4, y0+CELL+2), str(gid), fill=(200,0,0), font=lbl)
sheet.save(os.path.join(OUT, 'atlas_uncertain.png'))
print('empty bitmap gids:', empties)
print('wrote atlas_uncertain.png')
