import { useState, useRef, useEffect } from 'react'
import { FiMic, FiMicOff, FiCopy, FiTrash2 } from 'react-icons/fi'

export default function SpeechToText() {
  const [transcript, setTranscript] = useState('')
  const [listening, setListening] = useState(false)
  const [supported, setSupported] = useState(true)
  const recognitionRef = useRef(null)

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { setSupported(false); return }
    const rec = new SR()
    rec.continuous = true; rec.interimResults = true; rec.lang = 'en-US'
    rec.onresult = (e) => {
      let t = ''
      for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript
      setTranscript(t)
    }
    rec.onerror = () => setListening(false)
    rec.onend = () => setListening(false)
    recognitionRef.current = rec
  }, [])

  const toggle = () => {
    if (listening) { recognitionRef.current?.stop(); setListening(false) }
    else { recognitionRef.current?.start(); setListening(true) }
  }

  const copy = () => navigator.clipboard.writeText(transcript)
  const clear = () => setTranscript('')

  if (!supported) return (
    <div className="max-w-2xl mx-auto text-center py-20">
      <p className="text-danger text-lg">Speech Recognition is not supported in this browser. Please use Chrome or Edge.</p>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
        {/* Mic button */}
        <div className="flex justify-center mb-6">
          <button onClick={toggle}
            className={`w-24 h-24 rounded-full flex items-center justify-center cursor-pointer transition-all ${listening ? 'bg-danger animate-pulse shadow-lg shadow-danger/30' : 'bg-gradient-to-br from-primary to-secondary hover:shadow-lg hover:shadow-primary/30'}`}>
            {listening ? <FiMicOff className="w-10 h-10 text-white" /> : <FiMic className="w-10 h-10 text-white" />}
          </button>
        </div>
        <p className="text-center text-text-muted mb-6">{listening ? 'Listening... Speak now' : 'Click the microphone to start'}</p>

        {/* Transcript */}
        <div className="bg-surface border border-bg rounded-2xl p-5 min-h-[200px] mb-4">
          {transcript ? (
            <p className="text-text leading-relaxed whitespace-pre-wrap">{transcript}</p>
          ) : (
            <p className="text-text-muted italic">Your transcribed text will appear here...</p>
          )}
        </div>

        <div className="flex gap-3 justify-center">
          <button onClick={copy} disabled={!transcript} className="px-6 py-2.5 rounded-xl bg-bg text-text-muted hover:bg-bg-light cursor-pointer transition flex items-center gap-2 disabled:opacity-30">
            <FiCopy className="w-4 h-4" /> Copy
          </button>
          <button onClick={clear} disabled={!transcript} className="px-6 py-2.5 rounded-xl bg-danger/10 text-danger hover:bg-danger/20 cursor-pointer transition flex items-center gap-2 disabled:opacity-30">
            <FiTrash2 className="w-4 h-4" /> Clear
          </button>
        </div>
      </div>
    </div>
  )
}
