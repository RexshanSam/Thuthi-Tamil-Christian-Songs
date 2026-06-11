import { Mic, MicOff, Loader2, AlertTriangle } from 'lucide-react'

// The signature element: a candlelit mic "orb" that ripples while listening.
// size: 'lg' (hero) | 'sm' (inline in the search bar)
export default function VoiceOrb({ status, onStart, onStop, size = 'lg' }) {
  const listening = status === 'listening'
  const processing = status === 'processing'
  const unsupported = status === 'unsupported'
  const errored = status === 'error'

  const dims = size === 'lg' ? 'h-16 w-16' : 'h-11 w-11'
  const icon = size === 'lg' ? 26 : 20

  const handleClick = () => {
    if (unsupported) return
    if (listening) onStop()
    else onStart()
  }

  const label = unsupported
    ? 'Voice search unavailable'
    : listening
      ? 'Stop voice search'
      : 'Start voice search'

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* ripple rings only while actively listening */}
      {listening && (
        <>
          <span className="absolute inline-flex rounded-full bg-vox-500/40 animate-ripple" style={{ width: '100%', height: '100%' }} />
          <span className="absolute inline-flex rounded-full bg-vox-500/30 animate-ripple [animation-delay:0.6s]" style={{ width: '100%', height: '100%' }} />
          <span className="absolute inline-flex rounded-full bg-vox-500/20 animate-ripple [animation-delay:1.2s]" style={{ width: '100%', height: '100%' }} />
        </>
      )}

      <button
        type="button"
        onClick={handleClick}
        disabled={unsupported}
        aria-pressed={listening}
        aria-label={label}
        title={label}
        className={[
          dims,
          'relative z-10 grid place-items-center rounded-full transition-all duration-300 outline-none',
          'focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-800',
          listening
            ? 'bg-vox-500 text-midnight-900 shadow-vox focus-visible:ring-vox-400 scale-105'
            : errored
              ? 'bg-red-500/15 text-red-300 ring-1 ring-red-500/40 focus-visible:ring-red-400'
              : unsupported
                ? 'bg-surface-sunken text-ink-500 cursor-not-allowed ring-1 ring-hair'
                : 'bg-candle-500 text-midnight-900 shadow-glow hover:bg-candle-400 focus-visible:ring-candle-400',
        ].join(' ')}
      >
        {processing ? (
          <Loader2 size={icon} className="animate-spin" />
        ) : unsupported ? (
          <MicOff size={icon} />
        ) : errored ? (
          <AlertTriangle size={icon} />
        ) : (
          <Mic size={icon} className={listening ? 'animate-pulse' : ''} />
        )}
      </button>
    </div>
  )
}
