// Song categories. `id` is stable/internal; `ta` is the display label.
export const CATEGORIES = [
  { id: 'convention', ta: 'கன்வென்சன் கீதங்கள்', en: 'Convention Geethangal' },
  { id: 'keerthanai', ta: 'கீர்த்தனைகள்', en: 'Keerthanaigal' },
  { id: 'paamalai', ta: 'பாமாலைகள்', en: 'Paamalaigal' },
  { id: 'jebathotta', ta: 'Jebathotta Jeyageethangal', en: 'Jebathotta Jeyageethangal' },
  { id: 'viduthalai', ta: 'விடுதலை கீதங்கள்', en: 'Viduthalai Geethangal' },
]

export const CATEGORY_LABEL = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
)
