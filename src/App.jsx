import { useCallback, useMemo, useState } from 'react'
import { SONGS } from './data/songs.js'
import { buildIndex, searchSongs } from './lib/search.js'
import { useVoiceSearch } from './hooks/useVoiceSearch.js'
import { useTheme } from './hooks/useTheme.js'
import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import SearchBar from './components/SearchBar.jsx'
import CategoryTabs from './components/CategoryTabs.jsx'
import SongGrid from './components/SongGrid.jsx'
import SongDetail from './components/SongDetail.jsx'
import PptStudio from './components/PptStudio.jsx'
import Footer from './components/Footer.jsx'

// Tamil collation isn't trivial; localeCompare with 'ta' keeps the rail sane.
const byTamil = (a, b) => a.localeCompare(b, 'ta')

function lyricsToText(song) {
  const body = song.stanzas
    .map((st) => st.lines.join('\n'))
    .join('\n\n')
  return `${song.title}\n${song.titleRoman}\n\n${body}`
}

export default function App() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeLetter, setActiveLetter] = useState(null)
  const [selectedSong, setSelectedSong] = useState(null)
  const [studioSong, setStudioSong] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { theme, toggle: toggleTheme } = useTheme()

  const index = useMemo(() => buildIndex(SONGS), [])

  // Search across everything first so category tabs can show match counts.
  const searchedAll = useMemo(
    () => searchSongs(SONGS, index, query),
    [index, query],
  )

  const counts = useMemo(() => {
    const c = { all: searchedAll.length }
    for (const s of searchedAll) c[s.category] = (c[s.category] || 0) + 1
    return c
  }, [searchedAll])

  const categoryFiltered = useMemo(
    () =>
      activeCategory === 'all'
        ? searchedAll
        : searchedAll.filter((s) => s.category === activeCategory),
    [searchedAll, activeCategory],
  )

  // First-letter rail, derived from the current category (pre letter-filter).
  const letters = useMemo(() => {
    const set = new Set(categoryFiltered.map((s) => s.title.trim()[0]).filter(Boolean))
    return [...set].sort(byTamil)
  }, [categoryFiltered])

  const visible = useMemo(
    () =>
      activeLetter
        ? categoryFiltered.filter((s) => s.title.trim().startsWith(activeLetter))
        : categoryFiltered,
    [categoryFiltered, activeLetter],
  )

  // Voice → live filter. A single confident match opens straight to the lyrics,
  // which is the whole point: "say the first line, get the song."
  const handleVoiceResult = useCallback(
    (text) => {
      setQuery(text)
      setActiveCategory('all')
      setActiveLetter(null)
      const matches = searchSongs(SONGS, index, text)
      if (matches.length === 1) setSelectedSong(matches[0])
    },
    [index],
  )

  const voice = useVoiceSearch({ lang: 'ta-IN', onResult: handleVoiceResult })

  const handleCopy = useCallback(async (song) => {
    try {
      await navigator.clipboard.writeText(lyricsToText(song))
      return true
    } catch {
      return false
    }
  }, [])

  const openSong = useCallback((song) => {
    setSelectedSong(song)
    setSidebarOpen(false) // on mobile, return to the lyrics after picking
  }, [])
  const openStudio = useCallback((song) => setStudioSong(song), [])

  return (
    <div className="flex h-screen flex-col">
      <Header
        total={SONGS.length}
        voiceSupported={voice.supported}
        theme={theme}
        onToggleTheme={toggleTheme}
        onMenu={() => setSidebarOpen(true)}
      />

      <div className="flex min-h-0 flex-1">
        <Sidebar
          songs={visible}
          letters={letters}
          activeLetter={activeLetter}
          onLetter={setActiveLetter}
          selectedId={selectedSong?.id}
          onSelect={openSong}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex min-h-0 flex-1 flex-col">
          {/* search + tabs */}
          <div className="border-b border-hair bg-midnight-800/30 px-4 py-4 sm:px-6 sm:py-5">
            <SearchBar query={query} onQuery={setQuery} voice={voice} />
            <div className="mt-4">
              <CategoryTabs
                active={activeCategory}
                onChange={(c) => {
                  setActiveCategory(c)
                  setActiveLetter(null)
                }}
                counts={counts}
              />
            </div>
          </div>

          {/* content */}
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
            {selectedSong ? (
              <SongDetail
                song={selectedSong}
                onBack={() => setSelectedSong(null)}
                onCreatePpt={openStudio}
                onCopy={handleCopy}
              />
            ) : (
              <SongGrid
                songs={visible}
                query={query}
                voiceSupported={voice.supported}
                onStartVoice={voice.start}
                onOpen={openSong}
                onCreatePpt={openStudio}
                onCopy={handleCopy}
              />
            )}
            {!selectedSong && <Footer />}
          </div>
        </main>
      </div>

      {studioSong && (
        <PptStudio song={studioSong} onClose={() => setStudioSong(null)} />
      )}
    </div>
  )
}
