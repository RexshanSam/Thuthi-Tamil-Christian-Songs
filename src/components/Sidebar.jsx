import { Music2, ChevronRight, X } from 'lucide-react'
import { CATEGORY_LABEL } from '../data/categories.js'

// Left rail: Tamil alphabet filter + a compact, scrollable song list that
// mirrors the current search / category / letter filters. On large screens it
// is a static rail; below `lg` it becomes a slide-in drawer (open/onClose).
export default function Sidebar({
  songs, // already filtered by search + category
  letters, // available first-letters across the (search+category) set
  activeLetter,
  onLetter,
  selectedId,
  onSelect,
  open = false,
  onClose,
}) {
  const visible = songs // App owns the letter filter

  return (
    <>
      {/* mobile backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={[
          'fixed inset-0 z-30 bg-midnight-900/60 backdrop-blur-sm transition-opacity lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        ].join(' ')}
      />

      <aside
        className={[
          'fixed inset-y-0 left-0 z-40 flex w-[300px] max-w-[85vw] shrink-0 flex-col border-r border-hair bg-midnight-800 transition-transform duration-300',
          'lg:static lg:z-auto lg:max-w-none lg:translate-x-0 lg:bg-midnight-800/60',
          open ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        {/* alphabet rail */}
        <div className="border-b border-hair px-4 py-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">
              அகர வரிசை
            </h2>
            <div className="flex items-center gap-3">
              {activeLetter && (
                <button
                  type="button"
                  onClick={() => onLetter(null)}
                  className="text-xs text-candle-400 hover:text-candle-500"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="grid h-8 w-8 place-items-center rounded-lg text-ink-300 hover:bg-surface-raised hover:text-ink-100 lg:hidden"
              >
                <X size={18} />
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-1">
            {letters.map((l) => {
              const isActive = activeLetter === l
              return (
                <button
                  key={l}
                  type="button"
                  onClick={() => onLetter(isActive ? null : l)}
                  className={[
                    'grid h-8 min-w-8 place-items-center rounded-lg px-1 font-tamil-sans text-[15px] transition',
                    isActive
                      ? 'bg-candle-500 text-midnight-900'
                      : 'bg-surface-sunken/60 text-ink-300 hover:bg-surface-raised hover:text-ink-100',
                  ].join(' ')}
                >
                  {l}
                </button>
              )
            })}
          </div>
        </div>

        {/* song list */}
        <div className="flex items-center justify-between px-4 pb-2 pt-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">
            பாடல்கள்
          </h2>
          <span className="text-xs tabular-nums text-ink-500">{visible.length}</span>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
          {visible.length === 0 ? (
            <p className="px-3 py-6 text-sm text-ink-500">No songs in this filter.</p>
          ) : (
            <ul className="space-y-0.5">
              {visible.map((song) => {
                const isSel = selectedId === song.id
                return (
                  <li key={song.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(song)}
                      className={[
                        'group flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left transition',
                        isSel
                          ? 'bg-candle-500/12 ring-1 ring-candle-500/40'
                          : 'hover:bg-surface-raised/50',
                      ].join(' ')}
                    >
                      <span
                        className={[
                          'grid h-7 w-7 shrink-0 place-items-center rounded-lg',
                          isSel ? 'bg-candle-500 text-midnight-900' : 'bg-surface-sunken text-ink-500',
                        ].join(' ')}
                      >
                        <Music2 size={14} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={[
                            'block truncate font-tamil text-[15px] leading-tight',
                            isSel ? 'text-candle-400' : 'text-ink-100',
                          ].join(' ')}
                        >
                          {song.title}
                        </span>
                        <span className="block truncate text-[11px] text-ink-500">
                          {CATEGORY_LABEL[song.category]?.en}
                        </span>
                      </span>
                      <ChevronRight
                        size={15}
                        className={[
                          'shrink-0 transition',
                          isSel ? 'text-candle-400' : 'text-ink-500/0 group-hover:text-ink-500',
                        ].join(' ')}
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </aside>
    </>
  )
}
