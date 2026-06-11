"""NadarSK glyph-id -> Tamil Unicode decoder.

Strategy (validated against rendered page images):
  * Glyph ids are consistent across the NadarSK2/4/5 subset family.
  * The PDF ToUnicode is scrambled, but glyph SHAPES (read from a rendered
    atlas) are authoritative. Glyphs fall into clean blocks:
      50-61  independent vowels
      62-83  base consonants (inherent 'a')
      84-96  matras (post ா, pre ெ/ே/ை, au-mark, standalone ு)
      120-140 C+ி   142-161 C+ீ   164-182 C+ு   183-203 C+ூ   212-233 C+virama
  * Pre-base matras (ெ/ே/ை) are stored BEFORE their consonant and are
    reordered after it; ெ+ா->ொ, ே+ா->ோ, ெ+au->ௌ.
The base-consonant identity for the CV blocks comes from the ToUnicode dominant
value (correct within those blocks); the scrambled region (50-96) uses the
hand-verified atlas readings below.
"""
import re

# --- hand-verified (atlas) map for the scrambled base/matra region -----------
BASE = {
    50:'அ',51:'ஆ',52:'இ',53:'ஈ',54:'உ',55:'ஊ',56:'எ',57:'ஏ',58:'ஐ',59:'ஒ',60:'ஓ',61:'ஔ',
    62:'க',63:'ங',64:'ச',65:'ஜ',66:'ஞ',67:'ட',68:'ண',69:'த',70:'ந',71:'ன',
    72:'ப',73:'ம',74:'ய',75:'ர',76:'ற',77:'ல',78:'ள',79:'ழ',80:'வ',81:'ஷ',82:'ஸ',83:'ஹ',
}
PRE = {89:'ெ', 90:'ே', 91:'ை'}      # pre-base, reorder after consonant
POST_AA = {84:'ா', 95:'ா'}
POST_U  = {87:'ு'}
AU_MARK = {96}                        # au length mark (post-base)

VOWEL_SIGN = {'ி','ீ','ு','ூ','ெ','ே','ை','ா','ொ','ோ','ௌ','்'}

def load_raw_dominant(inventory_path):
    """gid -> dominant raw unicode char (from ToUnicode), for CV-block bases."""
    dom = {}
    with open(inventory_path, encoding='utf-8') as f:
        for line in f:
            parts = line.split('\t')
            gid = int(parts[0].split()[1])
            raw = parts[2]  # 'raw 0xXXXX(c)xN ...'
            m = re.search(r'0x([0-9a-f]+)\(', raw)
            if m:
                dom[gid] = chr(int(m.group(1), 16))
    return dom

def build_token_map(inventory_path):
    """gid -> (text, kind) where kind in: normal, pre, post_aa, post_u, au."""
    dom = load_raw_dominant(inventory_path)
    tok = {}
    for gid, ch in BASE.items():
        tok[gid] = (ch, 'normal')
    for gid, ch in PRE.items():
        tok[gid] = (ch, 'pre')
    for gid, ch in POST_AA.items():
        tok[gid] = (ch, 'post_aa')
    for gid, ch in POST_U.items():
        tok[gid] = (ch, 'post_u')
    for gid in AU_MARK:
        tok[gid] = ('', 'au')
    blocks = [(range(120,142),'ி'), (range(142,162),'ீ'),
              (range(164,183),'ு'), (range(183,212),'ூ'),
              (range(212,234),'்')]
    for rng, vowel in blocks:
        for gid in rng:
            if gid in tok:
                continue
            base = dom.get(gid)
            if base and ('அ' <= base <= 'ஹ'):  # a Tamil letter
                tok[gid] = (base + vowel, 'normal')
    # ASCII / punctuation / digits / latin: ToUnicode is correct for these.
    for gid, ch in dom.items():
        if gid in tok:
            continue
        if ord(ch) < 0x0B80:  # not in the Tamil block -> trust raw
            tok[gid] = (ch, 'normal')
    return tok

def decode_gids(gids, tok):
    """Decode an ordered glyph-id list (gid>=0 only) to Tamil Unicode."""
    out = []
    pending_pre = None
    i = 0
    n = len(gids)
    while i < n:
        g = gids[i]
        t = tok.get(g)
        if t is None:
            # unmapped: emit placeholder, keep going
            out.append('�')
            i += 1
            continue
        text, kind = t
        if kind == 'pre':
            pending_pre = text
            i += 1
            continue
        if kind in ('post_aa', 'post_u', 'au'):
            # combining mark with no base buffered (rare) -> attach to last
            if out:
                out[-1] += (text if kind != 'au' else 'ௌ')
            i += 1
            continue
        # normal base / CV / vowel
        s = text
        # look ahead for a post matra that combines with this base
        nxt = tok.get(gids[i+1]) if i+1 < n else None
        post_kind = nxt[1] if nxt else None
        if pending_pre is not None:
            if post_kind == 'post_aa':
                if pending_pre == 'ெ': s += 'ொ'
                elif pending_pre == 'ே': s += 'ோ'
                else: s += pending_pre + 'ா'
                i += 1  # consume the post too
            elif post_kind == 'au':
                s += 'ௌ'
                i += 1
            else:
                s += pending_pre
            pending_pre = None
        else:
            if post_kind == 'post_aa':
                s += 'ா'; i += 1
            elif post_kind == 'post_u':
                s += 'ு'; i += 1
            elif post_kind == 'au':
                s += 'ௌ'; i += 1
        out.append(s)
        i += 1
    return ''.join(out)
