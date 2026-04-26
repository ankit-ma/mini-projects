import { useState } from 'react'

export default function GuessNumber() {
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(100)
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 100) + 1)
  const [guess, setGuess] = useState('')
  const [attempts, setAttempts] = useState([])
  const [won, setWon] = useState(false)

  const handleGuess = () => {
    const num = parseInt(guess)
    if (isNaN(num)) return
    const hint = num === target ? 'correct' : num < target ? 'higher' : 'lower'
    setAttempts(p => [...p, { num, hint }])
    if (num === target) setWon(true)
    setGuess('')
  }

  const reset = () => {
    const newTarget = Math.floor(Math.random() * (max - min + 1)) + min
    setTarget(newTarget); setAttempts([]); setWon(false); setGuess('')
  }

  const lastHint = attempts[attempts.length - 1]?.hint

  return (
    <div className="max-w-md mx-auto text-center">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
        <div className="text-6xl mb-4">{won ? '🎉' : '🤔'}</div>
        <h2 className="text-xl font-bold text-text mb-2">{won ? 'You Got It!' : 'Guess the Number'}</h2>
        <p className="text-text-muted mb-6">Between {min} and {max}</p>

        {/* Range settings */}
        {attempts.length === 0 && !won && (
          <div className="flex gap-3 mb-4 justify-center">
            <div><label className="text-xs text-text-muted">Min</label><input type="number" value={min} onChange={e => {setMin(Number(e.target.value)); reset()}} className="w-20 px-2 py-1 bg-surface border border-bg rounded-lg text-text text-center text-sm" /></div>
            <div><label className="text-xs text-text-muted">Max</label><input type="number" value={max} onChange={e => {setMax(Number(e.target.value)); reset()}} className="w-20 px-2 py-1 bg-surface border border-bg rounded-lg text-text text-center text-sm" /></div>
          </div>
        )}

        {/* Input */}
        {!won && (
          <div className="flex gap-3 mb-6">
            <input type="number" value={guess} onChange={e => setGuess(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleGuess()}
              placeholder="Enter your guess" className="flex-1 px-4 py-3 bg-surface border border-bg rounded-xl text-text text-center text-lg focus:outline-none focus:ring-2 focus:ring-primary/50" />
            <button onClick={handleGuess} className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold cursor-pointer">Go</button>
          </div>
        )}

        {/* Hint */}
        {lastHint && !won && (
          <div className={`text-lg font-semibold mb-4 ${lastHint === 'higher' ? 'text-danger' : 'text-primary-light'}`}>
            {lastHint === 'higher' ? '📈 Go Higher!' : '📉 Go Lower!'}
          </div>
        )}

        {/* Attempts */}
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {attempts.map((a, i) => (
            <span key={i} className={`px-3 py-1 rounded-full text-sm font-semibold ${a.hint === 'correct' ? 'bg-success/20 text-success' : a.hint === 'higher' ? 'bg-danger/10 text-danger' : 'bg-primary/10 text-primary-light'}`}>
              {a.num}
            </span>
          ))}
        </div>

        {attempts.length > 0 && <div className="text-sm text-text-muted mb-4">Attempts: {attempts.length}</div>}

        <button onClick={reset} className="px-6 py-2.5 rounded-xl bg-bg text-text-muted hover:bg-bg-light cursor-pointer transition">New Game</button>
      </div>
    </div>
  )
}
