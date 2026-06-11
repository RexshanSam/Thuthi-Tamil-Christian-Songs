import fitz, io, sys
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

doc = fitz.open('pdfs/Paamalai padalgal.pdf')
pg = doc[34]
tr = pg.get_texttrace()
for span in tr:
    chars = span.get('chars')
    if not chars:
        continue
    seq = [c[0] for c in chars]
    if 0xba3 in seq and 0xbae in seq:
        for c in chars:
            uni, gid = c[0], c[1]
            print('uni', hex(uni), chr(uni) if uni else '?', 'gid', gid)
        print('---SPAN END---')
        break
