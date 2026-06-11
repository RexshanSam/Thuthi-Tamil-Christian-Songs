import { useState } from 'react'
import {
  ArrowLeft,
  Copy,
  Check,
  Presentation,
  Languages,
  ScrollText,
  MonitorPlay,
  ChevronLeft,
  ChevronRight,
  Play,
} from 'lucide-react'
import { CATEGORY_LABEL } from '../data/categories.js'
import Slideshow from './Slideshow.jsx'

const TABS = [
  { id: 'tamil', label: 'Tamil Lyrics', icon: ScrollText },
  { id: 'roman', label: 'Romanized', icon: Languages },
  { id: 'slideshow', label: 'Slideshow', icon: MonitorPlay },
]

function stanzaLabel(song, i) {
  const st = song.stanzas[i]
  if (st.kind === 'pallavi') return 'பல்லவி · Pallavi'
  let n = 0
  for (let k = 0; k <= i; k++) if (song.stanzas[k].kind !== 'pallavi') n++
  return `சரணம் ${n} · Saranam ${n}`
}

export default function SongDetail({ song, onBack, onCreatePpt, onCopy }) {
  const [tab, setTab] = useState('tamil')
  const [slide, setSlide] = useState(0)
  const [presenting, setPresenting] = useState(false)
  const [copied, setCopied] = useState(false)
  const cat = CATEGORY_LABEL[song.category]

  const handleCopy = async () => {
    const ok = await onCopy(song)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    }
  }

  const total = song.stanzas.length
  const go = (d) => setSlide((s) => (s + d + total) % total)
  const current = song.stanzas[slide]

  return (
    <div className="mx-auto max-w-4xl">
      {/* header */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="mb-3 inline-flex items-center gap-1.5 text-sm text-ink-300 transition hover:text-candle-400"
          >
            <ArrowLeft size={16} /> Back to songs
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-candle-500/12 px-2.5 py-1 font-tamil-sans text-[11px] text-candle-400">
              {cat?.ta}
            </span>
            {song.num != null && (
              <span className="text-[12px] text-ink-500">பாடல் {song.num}</span>
            )}
          </div>
          <h1 className="mt-2 font-tamil text-2xl font-semibold leading-tight text-ink-100 sm:text-3xl">
            {song.title}
          </h1>
          <p className="mt-0.5 font-display text-base italic text-ink-500">
            {song.titleRoman}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-hair px-3 py-2 text-sm text-ink-300 transition hover:border-candle-500/40 hover:text-candle-400"
          >
            {copied ? <Check size={15} className="text-vox-400" /> : <Copy size={15} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            type="button"
            onClick={() => onCreatePpt(song)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-vox-500 px-3.5 py-2 text-sm font-semibold text-midnight-900 transition hover:bg-vox-400"
          >
            <Presentation size={15} /> Create PPT
          </button>
        </div>
      </div>

      {/* tabs */}
      <div className="mb-4 flex gap-1 overflow-x-auto border-b border-hair">
        {TABS.map((t) => {
          const Icon = t.icon
          const isActive = tab === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={[
                '-mb-px inline-flex shrink-0 items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-medium transition',
                isActive
                  ? 'border-candle-500 text-candle-400'
                  : 'border-transparent text-ink-500 hover:text-ink-100',
              ].join(' ')}
            >
              <Icon size={15} /> {t.label}
            </button>
          )
        })}
      </div>

      {/* body */}
      <div className="pr-1">
        {tab === 'tamil' && (
          <div className="space-y-7 pb-10">
            {song.stanzas.map((st, i) => (
              <section key={i} className="animate-floatUp">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-candle-600/90">
                  {stanzaLabel(song, i)}
                </p>
                <div className="space-y-1.5">
                  {st.lines.map((line, j) => (
                    <p
                      key={j}
                      className="font-tamil text-[20px] leading-[1.55] text-ink-100 sm:text-[26px]"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {tab === 'roman' && (
          <div className="space-y-7 pb-10">
            {song.stanzas.map((st, i) => (
              <section key={i} className="animate-floatUp">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-candle-600/90">
                  {stanzaLabel(song, i)}
                </p>
                <div className="space-y-1">
                  {(st.roman || st.lines).map((line, j) => (
                    <p key={j} className="font-display text-[17px] leading-[1.5] text-ink-300 sm:text-[20px]">
                      {line}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {tab === 'slideshow' && (
          <div className="pb-10">
            {/* 16:9 slide preview */}
            <div
              className="relative mx-auto aspect-video w-full overflow-hidden rounded-2xl border border-hair shadow-glow"
              style={{
                background:
                  'radial-gradient(120% 120% at 20% 0%, #1B2550 0%, #0B1022 60%, #070A15 100%)',
              }}
            >
              <div className="grid h-full place-items-center p-8 text-center">
                <div className="space-y-2">
                  {current.lines.map((line, j) => (
                    <p
                      key={j}
                      className="font-tamil text-[clamp(18px,3.4vw,34px)] font-medium leading-snug text-white"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 font-tamil-sans text-[11px] text-candle-400/80">
                {song.title} · {current.kind === 'pallavi' ? 'பல்லவி' : 'சரணம்'}
              </span>
            </div>

            {/* controls */}
            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => go(-1)}
                className="grid h-10 w-10 place-items-center rounded-xl border border-hair text-ink-300 transition hover:border-candle-500/40 hover:text-candle-400"
                aria-label="Previous slide"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-1.5">
                {song.stanzas.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSlide(i)}
                    aria-label={`Slide ${i + 1}`}
                    className={[
                      'h-2 rounded-full transition-all',
                      i === slide ? 'w-6 bg-candle-500' : 'w-2 bg-surface-raised hover:bg-hair',
                    ].join(' ')}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => go(1)}
                className="grid h-10 w-10 place-items-center rounded-xl border border-hair text-ink-300 transition hover:border-candle-500/40 hover:text-candle-400"
                aria-label="Next slide"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setPresenting(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-candle-500 px-5 py-2.5 text-sm font-semibold text-midnight-900 transition hover:bg-candle-400"
              >
                <Play size={16} /> Play Fullscreen
              </button>
              <button
                type="button"
                onClick={() => onCreatePpt(song)}
                className="inline-flex items-center gap-2 rounded-xl bg-vox-500 px-5 py-2.5 text-sm font-semibold text-midnight-900 transition hover:bg-vox-400"
              >
                <Presentation size={16} /> Customize & Download PPT
              </button>
            </div>
          </div>
        )}
      </div>

      {presenting && (
        <Slideshow
          song={song}
          startAt={slide}
          onClose={() => setPresenting(false)}
        />
      )}
    </div>
  )
}
