import { useState, useRef } from 'react'
import { FiPlay, FiPause, FiSkipBack, FiSkipForward, FiVolume2, FiVolumeX, FiMusic, FiFolderPlus } from 'react-icons/fi'

export default function MediaPlayer() {
  const [playlist, setPlaylist] = useState([])
  const [currentIdx, setCurrentIdx] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.8)
  const [muted, setMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const mediaRef = useRef(null)
  const folderInputRef = useRef(null)

  const handleFolderUpload = (e) => {
    const files = Array.from(e.target.files)
    // Filter for audio files (e.g. mp3, wav, ogg)
    const audioFiles = files.filter(f => f.type.startsWith('audio/'))
    if (audioFiles.length === 0) {
      alert("No audio files found in the selected folder.")
      return
    }
    const mapped = audioFiles.map(f => ({ name: f.name, url: URL.createObjectURL(f), type: 'audio' }))
    setPlaylist(mapped)
    setCurrentIdx(0)
    setProgress(0)
    setPlaying(true)
    setTimeout(() => mediaRef.current?.play(), 100)
  }

  const play = (idx) => { setCurrentIdx(idx); setPlaying(true); setTimeout(() => mediaRef.current?.play(), 100) }
  const togglePlay = () => { if (playing) mediaRef.current?.pause(); else mediaRef.current?.play(); setPlaying(!playing) }
  const prev = () => { if (currentIdx > 0) play(currentIdx - 1) }
  const next = () => { if (currentIdx < playlist.length - 1) play(currentIdx + 1) }

  const current = playlist[currentIdx]
  const fmt = (s) => { const m = Math.floor(s / 60); return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}` }

  return (
    <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-6">
      {/* Player */}
      <div className="md:w-2/3 bg-surface-card border border-bg rounded-3xl p-6 shadow-xl flex flex-col">
        {current ? (
          <>
            <audio ref={mediaRef} src={current.url}
              onTimeUpdate={() => setProgress(mediaRef.current?.currentTime || 0)}
              onLoadedMetadata={() => setDuration(mediaRef.current?.duration || 0)}
              onEnded={next} />
            <div className="flex items-center justify-center py-12 mb-4 bg-surface rounded-2xl">
              <div className={`w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg ${playing ? 'animate-pulse' : ''}`}>
                <FiMusic className="w-12 h-12 text-white" />
              </div>
            </div>
            <div className="text-center mb-6 px-2">
              <h3 className="text-xl font-bold text-text truncate">{current.name}</h3>
              <p className="text-sm text-text-muted mt-1">Local Audio</p>
            </div>
            {/* Progress */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-medium text-text-muted w-10 text-right">{fmt(progress)}</span>
              <input type="range" min={0} max={duration || 1} value={progress} step={0.1}
                onChange={e => { const t = Number(e.target.value); mediaRef.current.currentTime = t; setProgress(t) }}
                className="flex-1 h-2 rounded-full appearance-none bg-bg accent-primary cursor-pointer" />
              <span className="text-xs font-medium text-text-muted w-10">{fmt(duration)}</span>
            </div>
            {/* Controls */}
            <div className="flex items-center justify-center gap-6 mb-6">
              <button onClick={prev} disabled={currentIdx <= 0} className="p-3 rounded-full hover:bg-bg text-text-muted cursor-pointer transition disabled:opacity-30"><FiSkipBack className="w-6 h-6" /></button>
              <button onClick={togglePlay} className="p-5 rounded-full bg-primary text-white cursor-pointer hover:shadow-lg hover:bg-primary-dark transition shadow-md">
                {playing ? <FiPause className="w-7 h-7" /> : <FiPlay className="w-7 h-7 ml-1" />}
              </button>
              <button onClick={next} disabled={currentIdx >= playlist.length - 1} className="p-3 rounded-full hover:bg-bg text-text-muted cursor-pointer transition disabled:opacity-30"><FiSkipForward className="w-6 h-6" /></button>
            </div>
            {/* Volume */}
            <div className="flex items-center gap-3 justify-center">
              <button onClick={() => { setMuted(!muted); if (mediaRef.current) mediaRef.current.muted = !muted }} className="text-text-muted hover:text-text cursor-pointer transition">
                {muted ? <FiVolumeX className="w-5 h-5" /> : <FiVolume2 className="w-5 h-5" />}
              </button>
              <input type="range" min={0} max={1} step={0.01} value={volume}
                onChange={e => { const v = Number(e.target.value); setVolume(v); if (mediaRef.current) mediaRef.current.volume = v }}
                className="w-32 h-1.5 rounded-full appearance-none bg-bg accent-primary cursor-pointer" />
            </div>
          </>
        ) : (
          <div className="text-center py-20 flex-1 flex flex-col justify-center items-center">
            <FiMusic className="w-20 h-20 text-bg-light mb-6" />
            <h3 className="text-xl font-bold text-text mb-2">No Music Playing</h3>
            <p className="text-text-muted mb-6">Select a folder containing audio files to start.</p>
            <button onClick={() => folderInputRef.current?.click()} className="px-6 py-3 rounded-xl bg-primary text-white font-semibold flex items-center gap-2 cursor-pointer hover:bg-primary-dark transition shadow-md">
              <FiFolderPlus className="w-5 h-5" /> Choose Music Folder
            </button>
          </div>
        )}
      </div>

      {/* Playlist */}
      <div className="md:w-1/3 bg-surface border border-bg rounded-3xl p-5 shadow-inner flex flex-col h-[600px]">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-bg">
          <h3 className="font-bold text-text">Playlist <span className="text-text-muted font-normal text-sm">({playlist.length})</span></h3>
          <button onClick={() => folderInputRef.current?.click()} className="p-2 rounded-lg bg-white shadow-sm border border-bg text-primary cursor-pointer hover:bg-bg transition" title="Load Folder">
            <FiFolderPlus className="w-4 h-4" />
          </button>
          <input ref={folderInputRef} type="file" webkitdirectory="" directory="" multiple onChange={handleFolderUpload} className="hidden" />
        </div>
        
        {playlist.length > 0 ? (
          <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
            {playlist.map((item, i) => (
              <div key={i} onClick={() => play(i)}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer transition border ${i === currentIdx ? 'bg-primary/10 border-primary/30 text-primary-dark shadow-sm' : 'bg-surface-card border-transparent hover:border-bg hover:shadow-sm text-text-muted'}`}>
                {i === currentIdx && playing ? (
                  <div className="flex gap-0.5 h-4 items-end shrink-0 w-4">
                    <div className="w-1 bg-primary animate-pulse h-full" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1 bg-primary animate-pulse h-2/3" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1 bg-primary animate-pulse h-1/2" style={{ animationDelay: '300ms' }}></div>
                  </div>
                ) : (
                  <FiMusic className={`w-4 h-4 shrink-0 ${i === currentIdx ? 'text-primary' : 'text-bg-light'}`} />
                )}
                <span className={`flex-1 text-sm truncate ${i === currentIdx ? 'font-semibold' : ''}`}>{item.name}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-sm text-text-muted italic text-center p-4">
            Playlist is empty.
          </div>
        )}
      </div>
    </div>
  )
}
