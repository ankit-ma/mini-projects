import { useState, useEffect } from 'react'

const WORDS = {
  Animals: ['elephant', 'giraffe', 'penguin', 'dolphin', 'cheetah', 'octopus', 'kangaroo'],
  Fruits: ['banana', 'strawberry', 'pineapple', 'watermelon', 'blueberry', 'avocado', 'mango'],
  Countries: ['australia', 'brazil', 'canada', 'germany', 'japan', 'mexico', 'india'],
  Sports: ['basketball', 'swimming', 'football', 'tennis', 'cricket', 'volleyball', 'baseball'],
}

const scramble = (word) => word.split('').sort(() => Math.random() - 0.5).join('')

export default function GuessWord() {
  const [category, setCategory] = useState('Animals')
  const [word, setWord] = useState('')
  const [scrambled, setScrambled] = useState('')
  const [guess, setGuess] = useState('')
  const [hints, setHints] = useState(0)
  const [revealed, setRevealed] = useState([])
  const [won, setWon] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [score, setScore] = useState(0)

  const newWord = (cat) => {
    const words = WORDS[cat || category]
    const w = words[Math.floor(Math.random() * words.length)]
    setWord(w)
    let s = scramble(w)
    while (s === w) s = scramble(w)
    setScrambled(s)
    setGuess(''); setHints(0); setRevealed([]); setWon(false); setAttempts(0)
  }

  useEffect(() => { newWord(category) }, [])

  const handleGuess = () => {
    setAttempts(p => p + 1)
    if (guess.toLowerCase().trim() === word) { setWon(true); setScore(p => p + Math.max(10 - hints * 3 - attempts, 1)) }
    setGuess('')
  }

  const showHint = () => {
    const unrevealed = word.split('').map((c, i) => ({ c, i })).filter(x => !revealed.includes(x.i))
    if (unrevealed.length > 1) {
      const pick = unrevealed[Math.floor(Math.random() * unrevealed.length)]
      setRevealed(p => [...p, pick.i])
      setHints(p => p + 1)
    }
  }

  return (
    <div className="max-w-md mx-auto text-center">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <select value={category} onChange={e => { setCategory(e.target.value); newWord(e.target.value) }}
            className="px-3 py-2 bg-surface border border-bg rounded-xl text-text text-sm focus:outline-none">
            {Object.keys(WORDS).map(c => <option key={c}>{c}</option>)}
          </select>
          <div className="text-sm text-text-muted">Score: <span className="text-primary-light font-bold">{score}</span></div>
        </div>

        <div className="text-5xl mb-2">{won ? '🎉' : '🔤'}</div>
        <h2 className="text-lg font-bold text-text mb-6">{won ? 'Correct!' : 'Unscramble the Word'}</h2>

        {/* Scrambled */}
        <div className="flex justify-center gap-2 mb-4">
          {scrambled.split('').map((c, i) => (
            <span key={i} className="w-10 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-bg flex items-center justify-center text-xl font-bold text-text uppercase">{c}</span>
          ))}
        </div>

        {/* Hint letters */}
        {revealed.length > 0 && (
          <div className="flex justify-center gap-2 mb-4">
            {word.split('').map((c, i) => (
              <span key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${revealed.includes(i) ? 'bg-success/20 text-success' : 'bg-bg text-text-muted'}`}>
                {revealed.includes(i) ? c.toUpperCase() : (i + 1)}
              </span>
            ))}
          </div>
        )}

        {!won ? (
          <>
            <div className="flex gap-3 mb-4">
              <input value={guess} onChange={e => setGuess(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleGuess()}
                placeholder="Your answer..." className="flex-1 px-4 py-3 bg-surface border border-bg rounded-xl text-text text-center focus:outline-none focus:ring-2 focus:ring-primary/50" />
              <button onClick={handleGuess} className="px-5 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold cursor-pointer">Check</button>
            </div>
            <button onClick={showHint} className="px-4 py-2 rounded-xl bg-warning/10 text-warning hover:bg-warning/20 text-sm cursor-pointer transition">💡 Hint ({hints})</button>
          </>
        ) : (
          <div>
            <p className="text-text mb-4">The word was: <span className="text-success font-bold uppercase">{word}</span></p>
            <button onClick={() => newWord()} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white cursor-pointer">Next Word</button>
          </div>
        )}

        {attempts > 0 && !won && <div className="text-sm text-text-muted mt-3">Attempts: {attempts}</div>}
      </div>
    </div>
  )
}
