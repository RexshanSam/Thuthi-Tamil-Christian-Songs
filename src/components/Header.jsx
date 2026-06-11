import { Flame, MicOff, Sun, Moon, Menu } from 'lucide-react'

export default function Header({ total, voiceSupported, theme, onToggleTheme, onMenu }) {
  return (
    <header className="flex items-center justify-between border-b border-hair bg-midnight-800/50 px-4 py-3 sm:px-6 sm:py-4">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open menu"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-hair text-ink-300 transition hover:border-candle-500/40 hover:text-candle-400 lg:hidden"
        >
          <Menu size={20} />
        </button>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-candle-400 to-candle-600 text-midnight-900 shadow-glow sm:h-11 sm:w-11">
          <Flame size={22} />
        </span>
        <div className="min-w-0">
          <h1 className="font-tamil text-xl font-bold leading-none text-ink-100 sm:text-2xl">
            துதி
            <span className="ml-2 font-display text-base font-normal italic text-candle-400">
              Thuthi
            </span>
          </h1>
          <p className="mt-1 hidden truncate text-[12px] text-ink-500 sm:block">
            தமிழ் கிறிஸ்தவ பாடல்கள் · Voice-first songbook & PPT studio
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
        <div className="hidden text-right sm:block">
          <p className="font-display text-xl font-semibold text-ink-100">{total}</p>
          <p className="text-[11px] uppercase tracking-wider text-ink-500">Songs</p>
        </div>
        {!voiceSupported && (
          <span className="hidden items-center gap-1.5 rounded-full border border-hair px-3 py-1.5 text-[11px] text-ink-500 sm:inline-flex">
            <MicOff size={13} /> Voice needs Chrome / Edge
          </span>
        )}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          className="grid h-10 w-10 place-items-center rounded-xl border border-hair text-ink-300 transition hover:border-candle-500/40 hover:text-candle-400"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  )
}
