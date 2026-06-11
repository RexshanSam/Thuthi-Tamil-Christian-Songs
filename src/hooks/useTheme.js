import { useCallback, useEffect, useState } from 'react'

const KEY = 'thuthi-theme'

function initialTheme() {
  if (typeof window === 'undefined') return 'dark'
  const saved = localStorage.getItem(KEY)
  if (saved === 'light' || saved === 'dark') return saved
  // Respect the OS preference on first run.
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

// App-wide light/dark theme. Writes [data-theme] on <html> so the CSS-variable
// palette in index.css swaps the whole UI, and remembers the choice.
export function useTheme() {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(KEY, theme)
  }, [theme])

  const toggle = useCallback(
    () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    [],
  )

  return { theme, toggle }
}
