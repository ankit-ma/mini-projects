import { useState } from 'react'

const CHOICES = ['🪨', '📄', '✂️']
const NAMES = ['Rock', 'Paper', 'Scissors']
const beat = { 0: 2, 1: 0, 2: 1 }

export default function RockPaperScissors() {
  const [player, setPlayer] = useState(null)
  const [computer, setComputer] = useState(null)
  const [result, setResult] = useState('')
  const [scores, setScores] = useState({ wins: 0, losses: 0, draws: 0 })
  const [animating, setAnimating] = useState(false)
  const [history, setHistory] = useState([])

  const play = (choice) => {
    setAnimating(true); setPlayer(null); setComputer(null); setResult('')
    setTimeout(() => {
      const comp = Math.floor(Math.random() * 3)
      setPlayer(choice); setComputer(comp)
      let res
      if (choice === comp) { res = 'draw'; setScores(p => ({ ...p, draws: p.draws + 1 })) }
      else if (beat[choice] === comp) { res = 'win'; setScores(p => ({ ...p, wins: p.wins + 1 })) }
      else { res = 'loss'; setScores(p => ({ ...p, losses: p.losses + 1 })) }
      setResult(res)
      setHistory(p => [{ player: NAMES[choice], computer: NAMES[comp], result: res }, ...p.slice(0, 9)])
      setAnimating(false)
    }, 800)
  }

  return (
    <div className="max-w-lg mx-auto text-center">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
        {/* Scores */}
        <div className="flex gap-3 mb-6">
          {[['Wins', scores.wins, 'text-success'], ['Draws', scores.draws, 'text-warning'], ['Losses', scores.losses, 'text-danger']].map(([l, v, c]) => (
            <div key={l} className="flex-1 bg-surface rounded-xl p-3"><div className={`text-2xl font-bold ${c}`}>{v}</div><div className="text-xs text-text-muted">{l}</div></div>
          ))}
        </div>

        {/* Display */}
        <div className="flex items-center justify-center gap-8 mb-6 min-h-[120px]">
          <div className="text-center">
            <div className={`text-6xl mb-2 transition-all ${animating ? 'animate-bounce' : ''}`}>{player !== null ? CHOICES[player] : '❓'}</div>
            <div className="text-sm text-text-muted">You</div>
          </div>
          <div className="text-2xl font-bold text-text-muted">VS</div>
          <div className="text-center">
            <div className={`text-6xl mb-2 transition-all ${animating ? 'animate-bounce' : ''}`}>{computer !== null ? CHOICES[computer] : '❓'}</div>
            <div className="text-sm text-text-muted">Computer</div>
          </div>
        </div>

        {/* Result */}
        {result && (
          <div className={`text-xl font-bold mb-6 ${result === 'win' ? 'text-success' : result === 'loss' ? 'text-danger' : 'text-warning'}`}>
            {result === 'win' ? '🎉 You Win!' : result === 'loss' ? '😢 You Lose!' : '🤝 Draw!'}
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3 justify-center mb-4">
          {CHOICES.map((emoji, i) => (
            <button key={i} onClick={() => !animating && play(i)} disabled={animating}
              className="w-20 h-20 rounded-2xl bg-bg hover:bg-bg-light text-4xl cursor-pointer transition-all hover:scale-110 active:scale-95 disabled:opacity-50">
              {emoji}
            </button>
          ))}
        </div>
        <div className="text-xs text-text-muted">Choose Rock, Paper, or Scissors</div>
      </div>

      {history.length > 0 && (
        <div className="bg-surface-card border border-bg rounded-2xl p-4 mt-6">
          <h3 className="text-sm font-semibold text-text-muted mb-3">History</h3>
          <div className="space-y-1">
            {history.map((h, i) => (
              <div key={i} className="flex items-center justify-between px-3 py-2 rounded-lg bg-surface text-sm">
                <span className="text-text">{h.player} vs {h.computer}</span>
                <span className={`font-semibold ${h.result === 'win' ? 'text-success' : h.result === 'loss' ? 'text-danger' : 'text-warning'}`}>{h.result}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
