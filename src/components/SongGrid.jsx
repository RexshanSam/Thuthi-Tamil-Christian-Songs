import SongCard from './SongCard.jsx'
import EmptyState from './EmptyState.jsx'

export default function SongGrid({
  songs,
  query,
  voiceSupported,
  onStartVoice,
  onOpen,
  onCreatePpt,
  onCopy,
}) {
  if (songs.length === 0) {
    return (
      <EmptyState
        query={query}
        voiceSupported={voiceSupported}
        onStartVoice={onStartVoice}
      />
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {songs.map((song) => (
        <SongCard
          key={song.id}
          song={song}
          onOpen={onOpen}
          onCreatePpt={onCreatePpt}
          onCopy={onCopy}
        />
      ))}
    </div>
  )
}
