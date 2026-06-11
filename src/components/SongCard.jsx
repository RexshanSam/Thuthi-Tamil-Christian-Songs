import { BookOpen, Copy, Presentation, Check } from 'lucide-react'
import { useState } from 'react'
import { CATEGORY_LABEL } from '../data/categories.js'

export default function SongCard({ song, onOpen, onCreatePpt, onCopy }) {
  const [copied, setCopied] = useState(false)
  const cat = CATEGORY_LABEL[song.category]
  const firstLine = song.stanzas[0]?.lines[0] || ''

  const handleCopy = async () => {
    const ok = await onCopy(song)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    }
  }

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-hair bg-surface/50 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-candle-500/40 hover:bg-surface/80 hover:shadow-glow">
      {/* category + song number */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="rounded-full bg-candle-500/12 px-2.5 py-1 font-tamil-sans text-[11px] text-candle-400">
          {cat?.ta}
        </span>
        {song.num != null && (
          <span className="shrink-0 text-[11px] text-ink-500">#{song.num}</span>
        )}
      </div>

      {/* title + first line */}
      <button
        type="button"
        onClick={() => onOpen(song)}
        className="text-left"
      >
        <h3 className="font-tamil text-[22px] font-semibold leading-snug text-ink-100 transition group-hover:text-candle-400">
          {song.title}
        </h3>
        <p className="mt-1 line-clamp-1 font-tamil text-sm text-ink-500">{firstLine}</p>
      </button>

      {/* actions */}
      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onOpen(song)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-candle-500 px-3 py-2 text-sm font-semibold text-midnight-900 transition hover:bg-candle-400"
        >
          <BookOpen size={15} /> Open
        </button>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy lyrics"
          title="Copy lyrics"
          className="grid h-9 w-9 place-items-center rounded-xl border border-hair text-ink-300 transition hover:border-candle-500/40 hover:text-candle-400"
        >
          {copied ? <Check size={16} className="text-vox-400" /> : <Copy size={16} />}
        </button>
        <button
          type="button"
          onClick={() => onCreatePpt(song)}
          aria-label="Create PPT"
          title="Create PPT"
          className="grid h-9 w-9 place-items-center rounded-xl border border-hair text-ink-300 transition hover:border-vox-500/50 hover:text-vox-400"
        >
          <Presentation size={16} />
        </button>
      </div>
    </article>
  )
}
