import json, io, sys, os
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
d = json.load(open(os.path.join(os.path.dirname(__file__), 'decoded_all.json'), encoding='utf-8'))
which = sys.argv[1] if len(sys.argv) > 1 else 'convention'
pages = [int(x) for x in sys.argv[2:]] or list(range(40, 46))
for p in pages:
    print(f'=== {which} page {p} ===')
    for ln in d[which][p]:
        print('   ', repr(ln))
