"""Render every meaningful NadarSK glyph (by glyph id) into labeled atlas PNGs.
Each cell shows the glyph shape with its gid number beneath, so the true Tamil
value of each glyph id can be transcribed by reading the image.
"""
import freetype
from PIL import Image, ImageDraw, ImageFont
import io, sys, os

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
OUT = '_extract'

# Read the glyph inventory to know which gids matter (Tamil range, decent count).
gids = []
with open(os.path.join(OUT, 'glyph_inventory.txt'), encoding='utf-8') as f:
    for line in f:
        # format: 'gid <n>\ttotal <t>\traw ...'
        parts = line.split('\t')
        gid = int(parts[0].split()[1])
        total = int(parts[1].split()[1])
        if 50 <= gid <= 233 and total >= 3:
            gids.append(gid)
gids = sorted(set(gids))
print('rendering', len(gids), 'glyphs')

FONT = os.path.join(OUT, 'ABCDEE+NadarSK5.ttf')
face = freetype.Face(FONT)
PX = 72
face.set_pixel_sizes(0, PX)

CELL = 100
COLS = 10
LABEL_H = 22

def render_glyph(gid):
    face.load_glyph(gid, freetype.FT_LOAD_RENDER)
    bm = face.glyph.bitmap
    w, h = bm.width, bm.rows
    img = Image.new('L', (max(w, 1), max(h, 1)), 255)
    if w and h:
        data = bytes(bm.buffer)
        glyph_img = Image.frombytes('L', (w, h), data)
        # freetype gives coverage (0=bg). invert so glyph is dark on white.
        glyph_img = Image.eval(glyph_img, lambda x: 255 - x)
        img.paste(glyph_img, (0, 0))
    return img

def build_sheet(chunk, idx):
    rows = (len(chunk) + COLS - 1) // COLS
    W = COLS * CELL
    H = rows * (CELL + LABEL_H)
    sheet = Image.new('RGB', (W, H), 'white')
    draw = ImageDraw.Draw(sheet)
    try:
        lblfont = ImageFont.truetype('arial.ttf', 16)
    except Exception:
        lblfont = ImageFont.load_default()
    for i, gid in enumerate(chunk):
        r, c = divmod(i, COLS)
        x0 = c * CELL
        y0 = r * (CELL + LABEL_H)
        # grid box
        draw.rectangle([x0, y0, x0 + CELL - 1, y0 + CELL + LABEL_H - 1], outline=(200, 200, 200))
        g = render_glyph(gid)
        # center glyph in cell
        gx = x0 + (CELL - g.width) // 2
        gy = y0 + (CELL - g.height) // 2
        sheet.paste(g, (max(gx, x0), max(gy, y0)))
        draw.text((x0 + 4, y0 + CELL + 2), f'{gid}', fill=(200, 0, 0), font=lblfont)
    path = os.path.join(OUT, f'atlas_{idx}.png')
    sheet.save(path)
    print('wrote', path, 'glyphs', chunk[0], '..', chunk[-1])

CHUNK = 50
for idx, start in enumerate(range(0, len(gids), CHUNK)):
    build_sheet(gids[start:start + CHUNK], idx)
print('done')
