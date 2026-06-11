import PptxGenJS from 'pptxgenjs'

// Build and download a .pptx where each stanza is one 16:9 slide.
//
// settings: { fontFace, fontSize (pt), lineHeight, textColor, strokeColor,
//             theme, useRoman, includeTitleSlide }
//
// PowerPoint slide backgrounds are solid, so we use theme.pptBg (not the
// preview gradient). PowerPoint text has no true outline, so a stroke color
// is rendered as a tight contrasting shadow — close enough to keep lyrics
// legible over any background.
export function exportSongToPptx(song, settings) {
  const {
    fontFace = 'Noto Serif Tamil',
    fontSize = 40,
    lineHeight = 1.3,
    textColor = 'F4F6FF',
    strokeColor = null,
    theme,
    useRoman = false,
    includeTitleSlide = true,
    bgImage = null,
    bgDim = 0,
  } = settings || {}

  const bg = (theme?.pptBg || '0B1022').replace('#', '')
  const accent = (theme?.accent || 'E8B85C').replace('#', '')
  const fg = String(textColor).replace('#', '')

  // Paint a slide's background: custom photo (with optional dark overlay) when
  // provided, otherwise the theme's solid fill.
  const paintBg = (slide) => {
    if (bgImage) {
      slide.background = { data: bgImage }
      if (bgDim > 0) {
        slide.addShape('rect', {
          x: 0,
          y: 0,
          w: 13.333,
          h: 7.5,
          fill: { color: '000000', transparency: Math.round((1 - bgDim) * 100) },
          line: { type: 'none' },
        })
      }
    } else {
      slide.background = { color: bg }
    }
  }

  const pptx = new PptxGenJS()
  pptx.defineLayout({ name: 'WIDE_16x9', width: 13.333, height: 7.5 })
  pptx.layout = 'WIDE_16x9'
  pptx.author = 'Thuthi'
  pptx.title = song.title

  const shadow = strokeColor
    ? {
        type: 'outer',
        color: String(strokeColor).replace('#', ''),
        blur: 2,
        offset: 1,
        angle: 45,
        opacity: 0.85,
      }
    : undefined

  if (includeTitleSlide) {
    const slide = pptx.addSlide()
    paintBg(slide)
    slide.addText(useRoman ? song.titleRoman : song.title, {
      x: 0.6,
      y: 2.4,
      w: 12.13,
      h: 1.8,
      align: 'center',
      valign: 'middle',
      color: fg,
      fontFace,
      fontSize: Math.round(fontSize * 1.15),
      bold: true,
      shadow,
    })
    if (song.titleRoman) {
      slide.addText(song.titleRoman, {
        x: 0.6,
        y: 4.4,
        w: 12.13,
        h: 0.6,
        align: 'center',
        color: accent,
        fontFace: 'Inter',
        fontSize: 16,
        italic: true,
      })
    }
  }

  song.stanzas.forEach((stanza, i) => {
    const lines = useRoman ? stanza.roman || stanza.lines : stanza.lines
    const slide = pptx.addSlide()
    paintBg(slide)

    slide.addText(lines.join('\n'), {
      x: 0.6,
      y: 0.5,
      w: 12.13,
      h: 6,
      align: 'center',
      valign: 'middle',
      color: fg,
      fontFace,
      fontSize,
      lineSpacingMultiple: lineHeight,
      shadow,
    })

    const label =
      stanza.kind === 'pallavi' ? 'பல்லவி' : `சரணம் ${stanzaNumber(song, i)}`
    slide.addText(`${useRoman ? song.titleRoman : song.title}  ·  ${label}`, {
      x: 0.6,
      y: 6.75,
      w: 12.13,
      h: 0.5,
      align: 'center',
      color: accent,
      fontFace: 'Inter',
      fontSize: 11,
    })
  })

  const safe = (song.titleRoman || song.id).replace(/[^a-z0-9]+/gi, '-')
  return pptx.writeFile({ fileName: `${safe}.pptx` })
}

// 1-based index of a saranam among saranams (pallavi slides aren't numbered).
function stanzaNumber(song, idx) {
  let n = 0
  for (let i = 0; i <= idx; i++) {
    if (song.stanzas[i].kind !== 'pallavi') n++
  }
  return n
}
