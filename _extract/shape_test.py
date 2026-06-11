import uharfbuzz as hb
import io, sys
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

def shape(font_path, text):
    with open(font_path, 'rb') as f:
        data = f.read()
    face = hb.Face(data)
    font = hb.Font(face)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, {"kern": True, "liga": True})
    return [(info.codepoint, info.cluster) for info in buf.glyph_infos]

# Ground truth: PDF span for 'போற்றிசையும்' had gids 70,84,228,-1,134,-1,91,64,176,-1,221,-1
# (virama/some matras came as -1 in trace). Real text = போற்றிசையும்
for fp in ['_extract/ABCDEE+NadarSK5.ttf', '_extract/ABCDEE+NadarSK2.ttf', '_extract/ABCDEE+NadarSK4.ttf']:
    print('FONT', fp)
    gids = shape(fp, 'போற்றிசையும்')
    print('  போற்றிசையும் ->', [g for g, c in gids])
    gids2 = shape(fp, 'உம்மை')
    print('  உம்மை ->', [g for g, c in gids2])
