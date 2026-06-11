import { Mic, SearchX } from 'lucide-react'

// Empty result = an invitation to try voice, not a dead end.
export default function EmptyState({ query, voiceSupported, onStartVoice }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-hair bg-surface/30 px-6 py-16 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-surface-sunken text-ink-500">
        <SearchX size={26} />
      </div>
      <h3 className="font-tamil text-xl text-ink-100">
        “{query}” — பாடல் கிடைக்கவில்லை
      </h3>
      <p className="mt-1 max-w-md text-sm text-ink-500">
        No songs matched that yet. Typing Tamil is hard — let your voice do the work.
        Tap the mic and say a few words from the song.
      </p>
      {voiceSupported && (
        <button
          type="button"
          onClick={onStartVoice}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-vox-500 px-4 py-2.5 text-sm font-semibold text-midnight-900 transition hover:bg-vox-400"
        >
          <Mic size={16} /> Start Voice Search
        </button>
      )}
    </div>
  )
}
