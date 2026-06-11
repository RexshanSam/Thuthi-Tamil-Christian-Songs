import { Search, X, Radio } from 'lucide-react'
import VoiceOrb from './VoiceOrb.jsx'

const STATUS_LINE = {
  listening: 'Listening… speak or sing the first line',
  processing: 'Finding your song…',
  idle: '',
  error: '',
  unsupported: '',
}

export default function SearchBar({
  query,
  onQuery,
  voice, // { supported, status, transcript, error, start, stop, reset }
}) {
  const { status, transcript, error, start, stop } = voice
  const statusLine = STATUS_LINE[status]

  return (
    <div className="w-full">
      <div className="flex items-stretch gap-3">
        {/* text field */}
        <div className="relative flex-1">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-500"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="பாடலின் முதல் வரியை தேடுங்கள் · Search a title or line…"
            className="h-14 w-full rounded-2xl border border-hair bg-surface-sunken/70 pl-12 pr-11 font-tamil-sans text-[17px] text-ink-100 placeholder:text-ink-500/80 outline-none transition focus:border-candle-500/60 focus:bg-surface-sunken focus:shadow-glow"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 grid h-7 w-7 place-items-center rounded-full text-ink-500 hover:bg-surface-raised hover:text-ink-100"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* voice */}
        <VoiceOrb status={status} onStart={start} onStop={stop} size="sm" />
      </div>

      {/* live status / transcript / error */}
      <div className="mt-2 min-h-[22px] px-1 text-sm">
        {status === 'error' && error ? (
          <span className="text-red-300">{error}</span>
        ) : statusLine ? (
          <span className="inline-flex items-center gap-2 text-vox-400">
            <Radio size={14} className="animate-pulse" />
            <span>{statusLine}</span>
            {transcript && (
              <span className="font-tamil text-ink-100">“{transcript}”</span>
            )}
          </span>
        ) : transcript ? (
          <span className="text-ink-500">
            Heard: <span className="font-tamil text-ink-300">“{transcript}”</span>
          </span>
        ) : (
          <span className="text-ink-500/70">
            Tip: tap the mic and say a few Tamil words — no typing needed.
          </span>
        )}
      </div>
    </div>
  )
}
