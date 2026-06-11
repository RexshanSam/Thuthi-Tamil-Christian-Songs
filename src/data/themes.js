// PPT preset themes.
//
//   previewBg : CSS background used in the live 16:9 preview (may be a gradient)
//   pptBg     : solid hex (no '#') used as the actual .pptx slide fill
//               (PowerPoint slide backgrounds are solid; gradients live in preview)
//   text      : lyric text color (hex)
//   stroke    : text outline color (hex) — set null for no outline
//   accent    : color for the small reference label on the slide

export const THEMES = [
  {
    id: 'midnight',
    name: 'Midnight',
    previewBg: 'radial-gradient(120% 120% at 20% 0%, #1B2550 0%, #0B1022 60%, #070A15 100%)',
    pptBg: '0B1022',
    text: 'F4F6FF',
    stroke: '0B1022',
    accent: 'E8B85C',
  },
  {
    id: 'paper',
    name: 'Paper',
    previewBg: 'linear-gradient(180deg, #FBF7EC 0%, #F1E9D6 100%)',
    pptBg: 'FBF7EC',
    text: '24201A',
    stroke: null,
    accent: 'A6772A',
  },
  {
    id: 'mint-plum',
    name: 'Mint & Plum',
    previewBg: 'linear-gradient(135deg, #123B33 0%, #1E5247 45%, #3A2150 100%)',
    pptBg: '184A3F',
    text: 'F2FFFB',
    stroke: '102A24',
    accent: 'C9A6F0',
  },
  {
    id: 'crimson',
    name: 'Crimson',
    previewBg: 'radial-gradient(120% 120% at 80% 10%, #6E1422 0%, #3A0A12 60%, #1C0509 100%)',
    pptBg: '3A0A12',
    text: 'FFF1F0',
    stroke: '1C0509',
    accent: 'F2B6A0',
  },
  {
    id: 'earth',
    name: 'Earth',
    previewBg: 'linear-gradient(160deg, #2E2417 0%, #4A3A22 55%, #6B5230 100%)',
    pptBg: '3A2D1B',
    text: 'F7EEDD',
    stroke: '241B10',
    accent: 'E0B66B',
  },
  {
    id: 'deep-sea',
    name: 'Deep Sea',
    previewBg: 'linear-gradient(180deg, #062A3A 0%, #0A4256 50%, #0E5E6E 100%)',
    pptBg: '08384A',
    text: 'ECFBFF',
    stroke: '042029',
    accent: '6FE3D8',
  },
  {
    id: 'aurora',
    name: 'Aurora Glow',
    previewBg: 'linear-gradient(120deg, #0B132B 0%, #1C3A5E 40%, #2E7D6B 70%, #6FD08C 100%)',
    pptBg: '14304E',
    text: 'F4FFF6',
    stroke: '0A1A2E',
    accent: '9FF0B8',
  },
  {
    id: 'citrus',
    name: 'Citrus Burst',
    previewBg: 'linear-gradient(135deg, #FF8A00 0%, #FF5E3A 50%, #C9234B 100%)',
    pptBg: 'FF6A2A',
    text: 'FFFDF6',
    stroke: '7A1A12',
    accent: 'FFF0C2',
  },
]

export const THEME_BY_ID = Object.fromEntries(THEMES.map((t) => [t.id, t]))

// Fonts offered in the PPT studio. `ppt` is the family name PowerPoint will use.
export const PPT_FONTS = [
  { id: 'noto-serif-tamil', label: 'Noto Serif Tamil', css: '"Noto Serif Tamil", serif', ppt: 'Noto Serif Tamil' },
  { id: 'noto-sans-tamil', label: 'Noto Sans Tamil', css: '"Noto Sans Tamil", sans-serif', ppt: 'Noto Sans Tamil' },
  { id: 'latha', label: 'Latha (classic)', css: 'Latha, "Noto Sans Tamil", sans-serif', ppt: 'Latha' },
  { id: 'nirmala', label: 'Nirmala UI', css: '"Nirmala UI", "Noto Sans Tamil", sans-serif', ppt: 'Nirmala UI' },
]
