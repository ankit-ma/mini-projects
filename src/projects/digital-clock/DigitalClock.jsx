import { useState, useEffect, useRef } from 'react'

export default function DigitalClock() {
  const [time, setTime] = useState(new Date())
  const [is24, setIs24] = useState(true)
  const [tab, setTab] = useState('clock')
  const [swRunning, setSwRunning] = useState(false)
  const [swTime, setSwTime] = useState(0)
  const [timerSec, setTimerSec] = useState(300)
  const [timerRunning, setTimerRunning] = useState(false)
  const [timerInput, setTimerInput] = useState('5')
  const swRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => { const id = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(id) }, [])

  useEffect(() => {
    if (swRunning) { swRef.current = setInterval(() => setSwTime(p => p + 10), 10) }
    else clearInterval(swRef.current)
    return () => clearInterval(swRef.current)
  }, [swRunning])

  useEffect(() => {
    if (timerRunning && timerSec > 0) { timerRef.current = setInterval(() => setTimerSec(p => { if (p <= 1) { setTimerRunning(false); return 0 } return p - 1 }), 1000) }
    else clearInterval(timerRef.current)
    return () => clearInterval(timerRef.current)
  }, [timerRunning, timerSec])

  const fmt = (d) => {
    const h = d.getHours(), m = d.getMinutes(), s = d.getSeconds()
    if (is24) return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
    const h12 = h % 12 || 12, ampm = h < 12 ? 'AM' : 'PM'
    return `${String(h12).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')} ${ampm}`
  }

  const fmtSw = (ms) => {
    const m = Math.floor(ms/60000), s = Math.floor((ms%60000)/1000), cs = Math.floor((ms%1000)/10)
    return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(cs).padStart(2,'0')}`
  }

  const fmtTimer = (s) => { const m = Math.floor(s/60), sec = s%60; return `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}` }

  const tabs = [['clock','Clock'],['stopwatch','Stopwatch'],['timer','Timer']]

  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {tabs.map(([k,l]) => (
            <button key={k} onClick={() => setTab(k)} className={`flex-1 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${tab===k ? 'bg-gradient-to-r from-primary to-secondary text-white' : 'bg-bg text-text-muted hover:bg-bg-light'}`}>{l}</button>
          ))}
        </div>

        {tab === 'clock' && (() => {
          const s = time.getSeconds(), m = time.getMinutes(), h = time.getHours()
          const sDeg = s * 6
          const mDeg = m * 6 + s * 0.1
          const hDeg = (h % 12) * 30 + m * 0.5
          return (
            <div className="text-center">
              {/* Analog Wall Clock */}
              <div className="relative w-48 h-48 mx-auto mb-8 rounded-full border-8 border-bg-light bg-surface shadow-xl flex items-center justify-center">
                {/* Markers */}
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="absolute inset-0 flex justify-center py-2" style={{ transform: `rotate(${i * 30}deg)` }}>
                    <div className={`rounded-full ${i % 3 === 0 ? 'w-1.5 h-4 bg-primary/60' : 'w-1 h-2 bg-text-muted/30'}`} />
                  </div>
                ))}
                {/* Hour hand */}
                <div className="absolute inset-0 flex items-center justify-center" style={{ transform: `rotate(${hDeg}deg)` }}>
                  <div className="w-1.5 h-12 bg-text rounded-full mb-12 shadow-sm" />
                </div>
                {/* Minute hand */}
                <div className="absolute inset-0 flex items-center justify-center" style={{ transform: `rotate(${mDeg}deg)` }}>
                  <div className="w-1 h-16 bg-text-muted rounded-full mb-16 shadow-sm" />
                </div>
                {/* Second hand */}
                <div className="absolute inset-0 flex items-center justify-center" style={{ transform: `rotate(${sDeg}deg)` }}>
                  <div className="w-0.5 h-20 bg-danger rounded-full mb-20 shadow-sm" />
                </div>
                {/* Center dot */}
                <div className="absolute z-10 w-3 h-3 bg-primary rounded-full shadow-md border-2 border-surface" />
              </div>

              {/* Digital Display */}
              <div className="text-5xl md:text-6xl font-mono font-bold text-text mb-4 tracking-wider">{fmt(time)}</div>
              <div className="text-lg text-text-muted mb-4">{time.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
              <button onClick={() => setIs24(!is24)} className="px-4 py-2 rounded-xl bg-bg text-text-muted hover:bg-bg-light text-sm cursor-pointer transition">{is24 ? 'Switch to 12H' : 'Switch to 24H'}</button>
            </div>
          )
        })()}

        {tab === 'stopwatch' && (
          <div className="text-center">
            <div className="text-6xl md:text-7xl font-mono font-bold text-text mb-6">{fmtSw(swTime)}</div>
            <div className="flex gap-3 justify-center">
              <button onClick={() => setSwRunning(!swRunning)} className={`px-6 py-3 rounded-xl font-semibold cursor-pointer transition ${swRunning ? 'bg-danger/20 text-danger hover:bg-danger/30' : 'bg-success/20 text-success hover:bg-success/30'}`}>{swRunning ? 'Stop' : 'Start'}</button>
              <button onClick={() => { setSwRunning(false); setSwTime(0) }} className="px-6 py-3 rounded-xl bg-bg text-text-muted hover:bg-bg-light cursor-pointer transition">Reset</button>
            </div>
          </div>
        )}

        {tab === 'timer' && (
          <div className="text-center">
            <div className={`text-6xl md:text-7xl font-mono font-bold mb-6 ${timerSec === 0 ? 'text-danger animate-pulse' : 'text-text'}`}>{fmtTimer(timerSec)}</div>
            {!timerRunning && timerSec === 0 && <div className="text-danger text-lg mb-4 animate-bounce">⏰ Time is up!</div>}
            <div className="flex gap-3 justify-center items-center mb-4">
              <input type="number" value={timerInput} onChange={e => setTimerInput(e.target.value)} className="w-20 px-3 py-2 rounded-xl bg-surface border border-bg text-text text-center" min="1" />
              <span className="text-text-muted text-sm">minutes</span>
              <button onClick={() => { setTimerSec(parseInt(timerInput)*60||60); setTimerRunning(false) }} className="px-4 py-2 rounded-xl bg-bg text-text-muted hover:bg-bg-light cursor-pointer transition">Set</button>
            </div>
            <div className="flex gap-3 justify-center">
              <button onClick={() => setTimerRunning(!timerRunning)} disabled={timerSec===0} className={`px-6 py-3 rounded-xl font-semibold cursor-pointer transition ${timerRunning ? 'bg-danger/20 text-danger' : 'bg-success/20 text-success'} disabled:opacity-50`}>{timerRunning ? 'Pause' : 'Start'}</button>
              <button onClick={() => { setTimerRunning(false); setTimerSec(parseInt(timerInput)*60||300) }} className="px-6 py-3 rounded-xl bg-bg text-text-muted hover:bg-bg-light cursor-pointer transition">Reset</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
