import { useState, useEffect } from 'react'
import { FiPlay, FiPause, FiSquare } from 'react-icons/fi'

export default function TextToSpeech() {
  const [text, setText] = useState('Hello! Welcome to the Text to Speech converter. Type anything here and press play to hear it spoken aloud.')
  const [voices, setVoices] = useState([])
  const [selectedVoice, setSelectedVoice] = useState('')
  const [rate, setRate] = useState(1)
  const [pitch, setPitch] = useState(1)
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    const load = () => { const v = speechSynthesis.getVoices(); setVoices(v); if (v.length && !selectedVoice) setSelectedVoice(v[0].name) }
    load()
    speechSynthesis.onvoiceschanged = load
  }, [])

  const speak = () => {
    if (speaking) { speechSynthesis.pause(); setSpeaking(false); return }
    speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    const voice = voices.find(v => v.name === selectedVoice)
    if (voice) u.voice = voice
    u.rate = rate; u.pitch = pitch
    u.onend = () => setSpeaking(false)
    speechSynthesis.speak(u)
    setSpeaking(true)
  }

  const stop = () => { speechSynthesis.cancel(); setSpeaking(false) }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
        <textarea value={text} onChange={e => setText(e.target.value)} rows={6}
          placeholder="Enter text to speak..."
          className="w-full px-5 py-4 bg-surface border border-bg rounded-2xl text-text placeholder-text-muted resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 mb-4" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-text-muted mb-2">Voice</label>
            <select value={selectedVoice} onChange={e => setSelectedVoice(e.target.value)}
              className="w-full px-4 py-3 bg-surface border border-bg rounded-xl text-text text-sm focus:outline-none">
              {voices.map(v => <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-text-muted mb-2">Rate: {rate}x</label>
            <input type="range" min={0.1} max={3} step={0.1} value={rate} onChange={e => setRate(Number(e.target.value))}
              className="w-full h-1.5 rounded-full appearance-none bg-bg accent-primary cursor-pointer" />
          </div>
          <div>
            <label className="block text-sm text-text-muted mb-2">Pitch: {pitch}</label>
            <input type="range" min={0} max={2} step={0.1} value={pitch} onChange={e => setPitch(Number(e.target.value))}
              className="w-full h-1.5 rounded-full appearance-none bg-bg accent-primary cursor-pointer" />
          </div>
          <div className="flex items-end">
            <div className="text-xs text-text-muted">{text.length} characters</div>
          </div>
        </div>

        <div className="flex gap-3 justify-center">
          <button onClick={speak} className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold cursor-pointer hover:shadow-lg hover:shadow-primary/30 transition flex items-center gap-2">
            {speaking ? <><FiPause /> Pause</> : <><FiPlay /> Play</>}
          </button>
          <button onClick={stop} className="px-6 py-3 rounded-xl bg-bg text-text-muted hover:bg-bg-light cursor-pointer transition flex items-center gap-2">
            <FiSquare /> Stop
          </button>
        </div>
      </div>
    </div>
  )
}
