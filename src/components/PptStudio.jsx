import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  X,
  Download,
  ChevronLeft,
  ChevronRight,
  Type,
  Loader2,
  Check,
  Languages,
  ImagePlus,
  Trash2,
} from 'lucide-react'
import { THEMES, THEME_BY_ID, PPT_FONTS } from '../data/themes.js'
import { exportSongToPptx } from '../lib/pptx.js'

// Reference slide width in px (13.333in @ 96dpi) used to scale pt → preview px.
const SLIDE_PX_W = 1280
const PT_TO_PX = 96 / 72

function Slider({ label, value, min, max, step, onChange, display }) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm text-ink-300">{label}</span>
        <span className="tabular-nums text-xs text-ink-500">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-surface-raised accent-candle-500"
      />
    </label>
  )
}

function ColorField({ label, value, onChange, enabled = true, onToggle }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm text-ink-300">{label}</span>
        {onToggle && (
          <button
            type="button"
            onClick={() => onToggle(!enabled)}
            className={[
              'rounded-full px-2 py-0.5 text-[11px] transition',
              enabled
                ? 'bg-vox-500/20 text-vox-400'
                : 'bg-surface-sunken text-ink-500',
            ].join(' ')}
          >
            {enabled ? 'On' : 'Off'}
          </button>
        )}
      </div>
      <div
        className={[
          'flex items-center gap-2 rounded-xl border border-hair bg-surface-sunken/60 p-1.5',
          enabled ? '' : 'opacity-40',
        ].join(' ')}
      >
        <input
          type="color"
          value={value}
          disabled={!enabled}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 w-10 cursor-pointer rounded-lg border-0 bg-transparent p-0"
        />
        <span className="font-mono text-xs uppercase text-ink-300">{value}</span>
      </div>
    </div>
  )
}

export default function PptStudio({ song, onClose, initialTheme = 'midnight' }) {
  const [themeId, setThemeId] = useState(initialTheme)
  const [fontId, setFontId] = useState('noto-serif-tamil')
  const [fontSize, setFontSize] = useState(40) // pt
  const [lineHeight, setLineHeight] = useState(1.3)
  const [useRoman, setUseRoman] = useState(false)
  const [includeTitle, setIncludeTitle] = useState(true)
  const [slide, setSlide] = useState(0)
  const [exporting, setExporting] = useState(false)
  const [done, setDone] = useState(false)
  // Custom background image (data URL) chosen from the user's device, plus a
  // dark scrim percentage that keeps lyrics legible over bright photos.
  const [bgImage, setBgImage] = useState(null)
  const [bgDim, setBgDim] = useState(35)
  const fileInputRef = useRef(null)

  const theme = THEME_BY_ID[themeId]
  const font = PPT_FONTS.find((f) => f.id === fontId)

  const [textColor, setTextColor] = useState('#' + theme.text)
  const [strokeOn, setStrokeOn] = useState(Boolean(theme.stroke))
  const [strokeColor, setStrokeColor] = useState('#' + (theme.stroke || '0B1022'))

  // When the preset theme changes, adopt its text/stroke defaults.
  useEffect(() => {
    setTextColor('#' + theme.text)
    setStrokeOn(Boolean(theme.stroke))
    setStrokeColor('#' + (theme.stroke || '0B1022'))
  }, [themeId]) // eslint-disable-line react-hooks/exhaustive-deps

  // Measure preview width to scale pt → px faithfully.
  const boxRef = useRef(null)
  const [boxW, setBoxW] = useState(640)
  useLayoutEffect(() => {
    const el = boxRef.current
    if (!el) return
    const ro = new ResizeObserver((entries) => {
      setBoxW(entries[0].contentRect.width)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Esc closes; arrows navigate slides.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setSlide((s) => (s + 1) % song.stanzas.length)
      if (e.key === 'ArrowLeft')
        setSlide((s) => (s - 1 + song.stanzas.length) % song.stanzas.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, song.stanzas.length])

  const scale = boxW / SLIDE_PX_W
  const previewFontPx = fontSize * PT_TO_PX * scale
  const strokePx = strokeOn ? Math.max(0.5, fontSize * 0.025 * PT_TO_PX * scale) : 0

  const total = song.stanzas.length
  const current = song.stanzas[slide]
  const lines = useRoman ? current.roman || current.lines : current.lines

  const handlePickImage = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setBgImage(reader.result)
    reader.readAsDataURL(file)
    e.target.value = '' // allow re-picking the same file
  }

  const handleExport = async () => {
    setExporting(true)
    setDone(false)
    try {
      await exportSongToPptx(song, {
        fontFace: font.ppt,
        fontSize,
        lineHeight,
        textColor: textColor.replace('#', ''),
        strokeColor: strokeOn ? strokeColor.replace('#', '') : null,
        theme,
        useRoman,
        includeTitleSlide: includeTitle,
        bgImage,
        bgDim: bgImage ? bgDim / 100 : 0,
      })
      setDone(true)
      setTimeout(() => setDone(false), 2500)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-midnight-900/95 backdrop-blur-sm">
      {/* top bar */}
      <header className="flex items-center justify-between border-b border-hair px-5 py-3.5">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.18em] text-candle-600">
            PPT Studio
          </p>
          <h2 className="truncate font-tamil text-lg text-ink-100">{song.title}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            disabled={exporting}
            className="inline-flex items-center gap-2 rounded-xl bg-vox-500 px-4 py-2.5 text-sm font-semibold text-midnight-900 transition hover:bg-vox-400 disabled:opacity-70"
          >
            {exporting ? (
              <Loader2 size={16} className="animate-spin" />
            ) : done ? (
              <Check size={16} />
            ) : (
              <Download size={16} />
            )}
            {exporting ? 'Building…' : done ? 'Downloaded' : 'Download PPT'}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close studio"
            className="grid h-10 w-10 place-items-center rounded-xl border border-hair text-ink-300 transition hover:border-hair hover:text-ink-100"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      {/* body: controls + preview */}
      <div className="flex min-h-0 flex-1 flex-col-reverse lg:flex-row">
        {/* controls */}
        <div className="w-full overflow-y-auto border-t border-hair p-5 lg:w-[340px] lg:border-r lg:border-t-0">
          {/* themes */}
          <section className="mb-6">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">
              Preset Themes
            </h3>
            <div className="grid grid-cols-4 gap-2">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  title={t.name}
                  className={[
                    'aspect-square rounded-xl ring-2 transition',
                    themeId === t.id
                      ? 'ring-candle-500 scale-105'
                      : 'ring-transparent hover:ring-hair',
                  ].join(' ')}
                  style={{ background: t.previewBg }}
                >
                  <span className="sr-only">{t.name}</span>
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-ink-500">{theme.name}</p>
          </section>

          {/* custom background photo */}
          <section className="mb-6">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">
              Background Photo
            </h3>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePickImage}
              className="hidden"
            />
            {bgImage ? (
              <div className="space-y-3">
                <div className="relative overflow-hidden rounded-xl border border-hair">
                  <img
                    src={bgImage}
                    alt="Custom background"
                    className="h-24 w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setBgImage(null)}
                    title="Remove background"
                    className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-lg bg-midnight-900/80 text-ink-100 transition hover:bg-midnight-900"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <Slider
                  label="Darken overlay"
                  value={bgDim}
                  min={0}
                  max={80}
                  step={5}
                  onChange={setBgDim}
                  display={`${bgDim}%`}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full rounded-xl border border-hair bg-surface-sunken/40 px-3.5 py-2.5 text-sm text-ink-300 transition hover:text-ink-100"
                >
                  Replace photo
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-hair bg-surface-sunken/40 px-3.5 py-4 text-sm text-ink-300 transition hover:border-candle-500/40 hover:text-ink-100"
              >
                <ImagePlus size={16} /> Upload from device
              </button>
            )}
          </section>

          {/* font */}
          <section className="mb-5">
            <label className="mb-1.5 block text-sm text-ink-300">Font family</label>
            <div className="relative">
              <Type
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-500"
              />
              <select
                value={fontId}
                onChange={(e) => setFontId(e.target.value)}
                className="h-11 w-full appearance-none rounded-xl border border-hair bg-surface-sunken/60 pl-9 pr-3 text-sm text-ink-100 outline-none focus:border-candle-500/50"
              >
                {PPT_FONTS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
          </section>

          <section className="mb-5 space-y-4">
            <Slider
              label="Font size"
              value={fontSize}
              min={20}
              max={64}
              step={1}
              onChange={setFontSize}
              display={`${fontSize}pt`}
            />
            <Slider
              label="Line height"
              value={lineHeight}
              min={1}
              max={2}
              step={0.05}
              onChange={setLineHeight}
              display={lineHeight.toFixed(2)}
            />
          </section>

          <section className="mb-5 grid grid-cols-2 gap-3">
            <ColorField label="Text color" value={textColor} onChange={setTextColor} />
            <ColorField
              label="Stroke"
              value={strokeColor}
              onChange={setStrokeColor}
              enabled={strokeOn}
              onToggle={setStrokeOn}
            />
          </section>

          {/* options */}
          <section className="space-y-2">
            <button
              type="button"
              onClick={() => setUseRoman((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl border border-hair bg-surface-sunken/40 px-3.5 py-2.5 text-sm text-ink-300 transition hover:text-ink-100"
            >
              <span className="inline-flex items-center gap-2">
                <Languages size={15} /> Romanized lyrics
              </span>
              <Toggle on={useRoman} />
            </button>
            <button
              type="button"
              onClick={() => setIncludeTitle((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl border border-hair bg-surface-sunken/40 px-3.5 py-2.5 text-sm text-ink-300 transition hover:text-ink-100"
            >
              <span>Title slide</span>
              <Toggle on={includeTitle} />
            </button>
          </section>
        </div>

        {/* preview */}
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 p-5 lg:p-8">
          <div
            ref={boxRef}
            className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl border border-hair shadow-glow"
            style={
              bgImage
                ? {
                    backgroundImage: `url(${bgImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }
                : { background: theme.previewBg }
            }
          >
            {bgImage && bgDim > 0 && (
              <div
                className="absolute inset-0"
                style={{ background: `rgba(0,0,0,${bgDim / 100})` }}
              />
            )}
            <div className="relative grid h-full place-items-center px-[6%] text-center">
              <div style={{ lineHeight }}>
                {lines.map((line, j) => (
                  <p
                    key={j}
                    style={{
                      fontFamily: font.css,
                      fontSize: `${previewFontPx}px`,
                      color: textColor,
                      WebkitTextStroke: strokePx
                        ? `${strokePx}px ${strokeColor}`
                        : undefined,
                      paintOrder: 'stroke fill',
                    }}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
            <span
              className="absolute bottom-[3%] left-1/2 -translate-x-1/2 font-tamil-sans"
              style={{ color: '#' + theme.accent, fontSize: `${Math.max(10, 11 * scale * 1.6)}px` }}
            >
              {useRoman ? song.titleRoman : song.title} ·{' '}
              {current.kind === 'pallavi' ? 'பல்லவி' : 'சரணம்'}
            </span>
          </div>

          {/* slide nav */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSlide((s) => (s - 1 + total) % total)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-hair text-ink-300 transition hover:border-candle-500/40 hover:text-candle-400"
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-sm tabular-nums text-ink-500">
              Slide {slide + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => setSlide((s) => (s + 1) % total)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-hair text-ink-300 transition hover:border-candle-500/40 hover:text-candle-400"
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Toggle({ on }) {
  return (
    <span
      className={[
        'relative h-5 w-9 rounded-full transition',
        on ? 'bg-vox-500' : 'bg-surface-raised',
      ].join(' ')}
    >
      <span
        className={[
          'absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all',
          on ? 'left-[18px]' : 'left-0.5',
        ].join(' ')}
      />
    </span>
  )
}
