"""Decode every page of both PDFs to a JSON: {pdf: [[line, line, ...], ...]}."""
import fitz, io, sys, os, json
sys.path.insert(0, os.path.dirname(__file__))
from decode_page import decode_page
from decoder import build_token_map

INV = os.path.join(os.path.dirname(__file__), 'glyph_inventory.txt')

PDFS = {
    'paamalai': 'pdfs/Paamalai padalgal.pdf',
    'convention': 'pdfs/convention geethangal-1.pdf',
}

result = {}
for key, path in PDFS.items():
    doc = fitz.open(path)
    pages = []
    for pno in range(len(doc)):
        try:
            text = decode_page(doc, pno)
        except Exception as e:
            text = ''
        pages.append(text.split('\n') if text else [])
    result[key] = pages
    doc.close()
    print(key, len(pages), 'pages decoded')

with open(os.path.join(os.path.dirname(__file__), 'decoded_all.json'), 'w', encoding='utf-8') as f:
    json.dump(result, f, ensure_ascii=False)
print('wrote decoded_all.json')
