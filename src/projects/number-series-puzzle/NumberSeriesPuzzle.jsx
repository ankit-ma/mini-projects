import { useState } from 'react'

const SERIES = [
  { seq: [2, 4, 6, 8], answer: 10, hint: 'Each number increases by 2', diff: 'easy' },
  { seq: [1, 4, 9, 16], answer: 25, hint: 'Perfect squares: 1², 2², 3², 4², ?²', diff: 'easy' },
  { seq: [3, 6, 12, 24], answer: 48, hint: 'Each number doubles', diff: 'easy' },
  { seq: [1, 1, 2, 3, 5], answer: 8, hint: 'Fibonacci: each is sum of previous two', diff: 'medium' },
  { seq: [2, 6, 18, 54], answer: 162, hint: 'Each number is multiplied by 3', diff: 'medium' },
  { seq: [1, 3, 7, 15, 31], answer: 63, hint: 'Each = prev × 2 + 1', diff: 'medium' },
  { seq: [1, 8, 27, 64], answer: 125, hint: 'Cubes: 1³, 2³, 3³, 4³, ?³', diff: 'hard' },
  { seq: [2, 3, 5, 7, 11], answer: 13, hint: 'Prime numbers', diff: 'hard' },
  { seq: [1, 4, 10, 20, 35], answer: 56, hint: 'Tetrahedral numbers', diff: 'hard' },
  { seq: [0, 1, 1, 2, 4, 7], answer: 13, hint: 'Tribonacci: sum of previous 3', diff: 'hard' },
  { seq: [4, 7, 11, 18, 29], answer: 47, hint: 'Sum of previous two', diff: 'medium' },
  { seq: [100, 95, 85, 70, 50], answer: 25, hint: 'Decreasing by 5, 10, 15, 20, ...', diff: 'medium' },
]

export default function NumberSeriesPuzzle() {
  const [difficulty, setDifficulty] = useState('all')
  const [puzzleIdx, setPuzzleIdx] = useState(0)
  const [guess, setGuess] = useState('')
  const [result, setResult] = useState(null)
  const [showHint, setShowHint] = useState(false)
  const [score, setScore] = useState(0)
  const [total, setTotal] = useState(0)

  const filtered = difficulty === 'all' ? SERIES : SERIES.filter(s => s.diff === difficulty)
  const puzzle = filtered[puzzleIdx % filtered.length]

  const check = () => {
    const num = parseInt(guess)
    setTotal(t => t + 1)
    if (num === puzzle.answer) { setResult('correct'); setScore(s => s + 1) }
    else setResult('wrong')
  }

  const next = () => {
    setPuzzleIdx(i => (i + 1) % filtered.length)
    setGuess(''); setResult(null); setShowHint(false)
  }

  return (
    <div className="max-w-md mx-auto text-center">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <select value={difficulty} onChange={e => { setDifficulty(e.target.value); setPuzzleIdx(0); setResult(null); setGuess('') }}
            className="px-3 py-2 bg-surface border border-bg rounded-xl text-text text-sm">
            <option value="all">All Levels</option><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option>
          </select>
          <div className="text-sm text-text-muted">Score: <span className="text-primary-light font-bold">{score}/{total}</span></div>
        </div>

        <div className="text-4xl mb-2">🔢</div>
        <h2 className="text-lg font-bold text-text mb-6">Find the next number</h2>

        <div className="flex justify-center gap-3 mb-6">
          {puzzle.seq.map((n, i) => (
            <span key={i} className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-bg flex items-center justify-center text-lg font-bold text-text">{n}</span>
          ))}
          <span className="w-12 h-12 rounded-xl bg-bg border-2 border-dashed border-bg flex items-center justify-center text-lg font-bold text-primary-light">?</span>
        </div>

        <span className={`inline-block px-2 py-0.5 rounded-full text-xs mb-4 ${puzzle.diff === 'easy' ? 'bg-success/20 text-success' : puzzle.diff === 'medium' ? 'bg-warning/20 text-warning' : 'bg-danger/20 text-danger'}`}>{puzzle.diff}</span>

        {!result ? (
          <>
            <div className="flex gap-3 mb-4">
              <input type="number" value={guess} onChange={e => setGuess(e.target.value)} onKeyDown={e => e.key === 'Enter' && check()}
                placeholder="Your answer" className="flex-1 px-4 py-3 bg-surface border border-bg rounded-xl text-text text-center text-lg focus:outline-none focus:ring-2 focus:ring-primary/50" />
              <button onClick={check} className="px-5 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold cursor-pointer">Check</button>
            </div>
            <button onClick={() => setShowHint(true)} className="px-4 py-2 rounded-xl bg-warning/10 text-warning text-sm cursor-pointer hover:bg-warning/20">💡 Show Hint</button>
            {showHint && <p className="text-sm text-warning mt-3">{puzzle.hint}</p>}
          </>
        ) : (
          <div>
            <div className={`text-xl font-bold mb-4 ${result === 'correct' ? 'text-success' : 'text-danger'}`}>
              {result === 'correct' ? '🎉 Correct!' : `❌ Wrong! Answer: ${puzzle.answer}`}
            </div>
            <p className="text-sm text-text-muted mb-4">{puzzle.hint}</p>
            <button onClick={next} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white cursor-pointer">Next Puzzle</button>
          </div>
        )}
      </div>
    </div>
  )
}
