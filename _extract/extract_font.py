"""Extract the embedded NadarSK font and render every glyph id to a labeled
atlas PNG, so each glyph's true Tamil value can be read by eye.
"""
import fitz, io, sys, os
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

OUT = '_extract'
doc = fitz.open('pdfs/Paamalai padalgal.pdf')

# Find embedded NadarSK fonts and save them.
saved = {}
for pi in range(len(doc)):
    for f in doc.get_page_fonts(pi, full=True):
        xref = f[0]
        name = f[3]
        if 'NadarSK' in name and xref not in saved:
            try:
                ext, buf = doc.extract_font(xref)[1], doc.extract_font(xref)[3]
            except Exception:
                info = doc.extract_font(xref)
                ext = info[1]; buf = info[3]
            if buf:
                path = os.path.join(OUT, f'{name}.{ext}')
                with open(path, 'wb') as fh:
                    fh.write(buf)
                saved[xref] = path
                print('saved', name, ext, len(buf), 'bytes ->', path)
print('fonts saved:', len(saved))
