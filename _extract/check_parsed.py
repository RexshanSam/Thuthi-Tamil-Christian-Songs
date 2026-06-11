import json, io, sys, os, collections
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
HERE = os.path.dirname(__file__)
s = json.load(open(os.path.join(HERE, 'parsed_songs.json'), encoding='utf-8'))
conv = [x for x in s if x['category']=='convention']
paam = [x for x in s if x['category']=='paamalai']
print('conv nums:', min(x['num'] for x in conv), '..', max(x['num'] for x in conv), 'count', len(conv))
print('paam nums:', min(x['num'] for x in paam), '..', max(x['num'] for x in paam), 'count', len(paam))
# stanza length distribution
for tag, grp in [('conv',conv),('paam',paam)]:
    lens = collections.Counter(len(x['stanzas']) for x in grp)
    print(tag, 'stanza-count dist (top):', lens.most_common(6))
print()
print('--- sample convention song #3 ---')
ex = [x for x in conv if x['num']==6][:1]
print(json.dumps(ex, ensure_ascii=False, indent=1)[:1500])
print('--- sample paamalai songs (first 3) ---')
for x in paam[:3]:
    print(x['num'], x['title'], '| stanzas', len(x['stanzas']), '| firstline', x['stanzas'][0]['lines'][0])
