# -*- coding: utf-8 -*-
"""Parse decoded pages into structured songs and emit a JS data file.

Convention PDF: songs delimited by 'பாடல் - N', with section markers
  பல்லவி / அனுபல்லவி / சரணங்கள் and numbered verses 'N.'.
Paamalai PDF: songs start at a bare-integer line; verse 1 unnumbered, later
  verses 'N.'. English tune names / meter lines / footers are stripped.
"""
import json, io, sys, os, re
sys.path.insert(0, os.path.dirname(__file__))
from translit import transliterate, title_roman
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

HERE = os.path.dirname(__file__)
data = json.load(open(os.path.join(HERE, 'decoded_all.json'), encoding='utf-8'))

TA = re.compile(r'[஀-௿]')
def has_tamil(s): return bool(TA.search(s))
def is_latin(s): return bool(re.search(r'[A-Za-z]', s)) and not has_tamil(s)
def is_meter(s): return bool(re.fullmatch(r'[\d\s.,;:/LMCDP&-]+', s.strip()))

VERSE_NUM = re.compile(r'^\s*(\d+)\.\s*(.*)$')

def flatten(which, skip_pages):
    lines = []
    for pno, page in enumerate(data[which]):
        if pno in skip_pages:
            continue
        for ln in page:
            lines.append(ln.strip())
    return lines

def clean_conv(lines):
    out = []
    for ln in lines:
        if not ln: continue
        if ln.startswith('கன்வென்சன்'): continue   # footer
        if ln == 'அட்டவணை': continue                  # header
        if re.fullmatch(r'\d+', ln): continue          # bare page no
        out.append(ln)
    return out

def parse_convention():
    # find first page that has 'பாடல் -'
    lines = []
    started = False
    for pno, page in enumerate(data['convention']):
        for ln in page:
            ln = ln.strip()
            if 'பாடல்' in ln and '-' in ln:
                started = True
            if started:
                if ln.startswith('கன்வென்சன்') or ln == 'அட்டவணை': continue
                if re.fullmatch(r'\d+', ln): continue
                lines.append(ln)
    songs = []
    cur = None
    PADAL = re.compile(r'^பாடல்\s*-\s*(\d+)')
    section = None
    for ln in lines:
        if not ln: continue
        m = PADAL.match(ln)
        if m:
            if cur: songs.append(cur)
            cur = {'num': int(m.group(1)), 'title_lines': [], 'blocks': [], 'cur': None}
            section = 'title'
            continue
        if cur is None: continue
        if ln in ('பல்லவி', 'அனுபல்லவி'):
            cur['cur'] = {'kind': 'pallavi', 'lines': []}
            cur['blocks'].append(cur['cur'])
            section = 'pallavi'
            continue
        if ln == 'சரணங்கள்':
            section = 'saranam'
            cur['cur'] = None
            continue
        vm = VERSE_NUM.match(ln)
        if vm:
            cur['cur'] = {'kind': 'saranam', 'lines': []}
            cur['blocks'].append(cur['cur'])
            rest = vm.group(2).strip()
            if rest: cur['cur']['lines'].append(rest)
            section = 'saranam'
            continue
        # plain line
        if section == 'title' and not cur['blocks']:
            cur['title_lines'].append(ln)
            # title is just the first line; extra title lines become a pallavi
            continue
        if cur['cur'] is None:
            cur['cur'] = {'kind': 'pallavi' if not cur['blocks'] else 'saranam', 'lines': []}
            cur['blocks'].append(cur['cur'])
        cur['cur']['lines'].append(ln)
    if cur: songs.append(cur)
    return songs

def parse_paamalai():
    # Folio numbers are per-page (useless as song ids). The reliable song-start
    # signal is the metadata block that precedes most songs: an English tune
    # title and/or a meter line (digits). A new song begins at the first Tamil
    # line following such metadata. Verses: unnumbered verse 1, then '2.','3.'.
    SKIP_EXACT = {'அட்டவணை', 'கிறிஸ்து சபை பாமாலை', 'அர்ச்சனை', 'தெய்வ ஸ்துதி'}
    songs = []
    cur = None
    snum = 0
    expect_new = True       # first Tamil line starts song 1
    saw_meta = False

    def start_song(first_line):
        nonlocal cur, snum
        snum += 1
        cur = {'num': snum, 'title_lines': [first_line], 'blocks': [], 'cur': None}
        cur['blocks'].append({'kind': 'pallavi', 'lines': [first_line]})
        cur['cur'] = cur['blocks'][-1]
        songs.append(cur)

    for pno in range(33, len(data['paamalai'])):
        for ln in data['paamalai'][pno]:
            ln = ln.strip()
            if not ln or ln in SKIP_EXACT: continue
            if re.fullmatch(r'\d+', ln): continue
            if re.fullmatch(r'[அ-ஔ]', ln): continue
            if is_latin(ln) or is_meter(ln):
                expect_new = True       # metadata -> next Tamil line is a new song
                continue
            if not has_tamil(ln): continue
            vm = VERSE_NUM.match(ln)
            if expect_new and not vm:
                start_song(ln)
                expect_new = False
                continue
            if cur is None:
                start_song(ln); expect_new = False; continue
            if vm:
                v = {'kind': 'saranam', 'lines': []}
                if vm.group(2).strip(): v['lines'].append(vm.group(2).strip())
                cur['blocks'].append(v); cur['cur'] = v
                expect_new = False
                continue
            # plain continuation line
            if cur['cur'] is None:
                cur['cur'] = {'kind': 'saranam', 'lines': []}
                cur['blocks'].append(cur['cur'])
            cur['cur']['lines'].append(ln)
    return songs

def finalize(raw, category, prefix):
    out = []
    for s in raw:
        blocks = [b for b in s['blocks'] if b['lines']]
        if not blocks: continue
        title = (s['title_lines'][0] if s['title_lines'] else blocks[0]['lines'][0]).strip(' .,;')
        if not has_tamil(title): continue
        # Restore the opening pallavi/first line. Convention songs frequently print
        # the pallavi unlabelled, right after 'பாடல் - N'; the parser swallowed those
        # lines into title_lines and kept only the first as the title — so the PPT
        # showed saranams but never the opening line. When a song has no pallavi
        # stanza yet, rebuild one from the full title block so its first line is a
        # slide of its own.
        title_lines = [l for l in s.get('title_lines', []) if l.strip()]
        if len(title_lines) > 1 and not any(b['kind'] == 'pallavi' for b in blocks):
            blocks.insert(0, {'kind': 'pallavi', 'lines': title_lines})
        stanzas = []
        for b in blocks:
            lines = [l for l in b['lines'] if l.strip()]
            if not lines: continue
            stanzas.append({
                'kind': b['kind'],
                'lines': lines,
                'roman': [transliterate(l) for l in lines],
            })
        if not stanzas: continue
        out.append({
            'id': f'{prefix}-{s["num"]}',
            'title': title,
            'titleRoman': title_roman(title),
            'category': category,
            'num': s['num'],
            'stanzas': stanzas,
        })
    return out

conv = finalize(parse_convention(), 'convention', 'conv')
paam = finalize(parse_paamalai(), 'paamalai', 'paam')
print('convention songs:', len(conv))
print('paamalai songs:', len(paam))

allsongs = conv + paam
json.dump(allsongs, open(os.path.join(HERE, 'parsed_songs.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('total parsed:', len(allsongs))
