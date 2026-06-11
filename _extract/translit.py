# -*- coding: utf-8 -*-
"""Tamil -> Latin transliteration (popular/readable scheme, not strict ISO).
Good enough for a romanized lyric line that a Tamil speaker can sing along to.
"""
V_IND = {
    'அ':'a','ஆ':'aa','இ':'i','ஈ':'ee','உ':'u','ஊ':'oo','எ':'e','ஏ':'ae',
    'ஐ':'ai','ஒ':'o','ஓ':'oa','ஔ':'au','ஃ':'akh',
}
V_SIGN = {
    'ா':'aa','ி':'i','ீ':'ee','ு':'u','ூ':'oo','ெ':'e','ே':'ae','ை':'ai',
    'ொ':'o','ோ':'oa','ௌ':'au',
}
CONS = {
    'க':'k','ங':'ng','ச':'s','ஜ':'j','ஞ':'nj','ட':'t','ண':'n','த':'th',
    'ந':'n','ன':'n','ப':'p','ம':'m','ய':'y','ர':'r','ற':'r','ல':'l','ள':'l',
    'ழ':'zh','வ':'v','ஷ':'sh','ஸ':'s','ஹ':'h','க்ஷ':'ksh','ஶ':'sh',
}
PULLI = '்'

def transliterate(text):
    out = []
    i = 0
    n = len(text)
    while i < n:
        ch = text[i]
        if ch in CONS:
            base = CONS[ch]
            # look ahead
            if i + 1 < n and text[i+1] == PULLI:
                out.append(base)        # pure consonant
                i += 2
                continue
            if i + 1 < n and text[i+1] in V_SIGN:
                out.append(base + V_SIGN[text[i+1]])
                i += 2
                continue
            out.append(base + 'a')      # inherent a
            i += 1
            continue
        if ch in V_IND:
            out.append(V_IND[ch])
            i += 1
            continue
        if ch in V_SIGN:                # stray sign
            out.append(V_SIGN[ch])
            i += 1
            continue
        if ch == PULLI:
            i += 1
            continue
        out.append(ch)                  # spaces, punctuation, latin, digits
        i += 1
    s = ''.join(out)
    # Title-case words for a tidy romanized line
    return s

def title_roman(text):
    s = transliterate(text)
    return ' '.join(w.capitalize() for w in s.split())
