import { CATEGORIES } from '../data/categories.js'

export default function CategoryTabs({ active, onChange, counts }) {
  const tabs = [{ id: 'all', ta: 'அனைத்தும்', en: 'All Songs' }, ...CATEGORIES]

  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((t) => {
        const isActive = active === t.id
        const count = t.id === 'all' ? counts.all : counts[t.id] || 0
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={[
              'group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition',
              isActive
                ? 'border-candle-500/70 bg-candle-500/15 text-candle-400 shadow-glow'
                : 'border-hair bg-surface/40 text-ink-300 hover:border-hair hover:bg-surface-raised/60 hover:text-ink-100',
            ].join(' ')}
          >
            <span className="font-tamil-sans">{t.ta}</span>
            <span
              className={[
                'rounded-full px-1.5 py-0.5 text-[11px] tabular-nums',
                isActive ? 'bg-candle-500/25 text-candle-400' : 'bg-surface-sunken text-ink-500',
              ].join(' ')}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
