// Tamil-aware search over the song database.
//
// The voice recogniser returns Tamil script; the keyboard may produce Tamil OR
// romanized English. We therefore index every song on three normalized strings
// (title, full Tamil lyrics, full romanized lyrics) and match against all of
// them, scoring title hits highest so "say the first line" surfaces the song.

// Strip combining marks, punctuation and whitespace so minor spelling /
// transliteration differences still match. Keeps Tamil + Latin letters + digits.
export function normalize(input) {
  if (!input) return ''
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // latin diacritics
    .replace(/[^஀-௿a-z0-9]+/g, '') // keep Tamil block + latin/digits
    .trim()
}

// A looser token list (split on whitespace) for multi-word "any word" matching.
export function tokens(input) {
  if (!input) return []
  return input
    .toLowerCase()
    .split(/\s+/)
    .map((t) => normalize(t))
    .filter((t) => t.length > 1)
}

function songText(song) {
  const ta = []
  const ro = []
  for (const st of song.stanzas) {
    ta.push(...st.lines)
    ro.push(...(st.roman || []))
  }
  return {
    title: normalize(song.title + ' ' + song.titleRoman),
    tamil: normalize(ta.join(' ')),
    roman: normalize(ro.join(' ')),
    artist: normalize(song.artist),
  }
}

// Precomputed index, keyed by song id.
export function buildIndex(songs) {
  const map = new Map()
  for (const s of songs) map.set(s.id, songText(s))
  return map
}

// Returns songs sorted by relevance. Empty query → original order.
export function searchSongs(songs, index, rawQuery) {
  const q = normalize(rawQuery)
  if (!q) return songs

  const qtokens = tokens(rawQuery)
  const scored = []

  for (const song of songs) {
    const idx = index.get(song.id)
    if (!idx) continue

    let score = 0

    // Whole-query (joined) matches — strongest signal.
    if (idx.title.includes(q)) score += 100
    if (idx.title.startsWith(q)) score += 60
    if (idx.tamil.includes(q)) score += 40
    if (idx.roman.includes(q)) score += 35
    if (idx.artist.includes(q)) score += 20

    // Per-token "any word" matches — lets a spoken phrase hit scattered words.
    for (const t of qtokens) {
      if (idx.title.includes(t)) score += 14
      if (idx.tamil.includes(t)) score += 8
      if (idx.roman.includes(t)) score += 7
    }

    if (score > 0) scored.push({ song, score })
  }

  scored.sort((a, b) => b.score - a.score)
  return scored.map((s) => s.song)
}

// First Tamil letter of a title, for the alphabet rail. Falls back to '#'.
export function firstLetter(song) {
  const ch = (song.title || '').trim()[0]
  if (!ch) return '#'
  return ch
}
