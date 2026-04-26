import { useState, useEffect } from 'react'

const WORDS = {
  Animals: ['elephant', 'giraffe', 'penguin', 'dolphin', 'tiger', 'monkey', 'parrot'],
  Food: ['pizza', 'sushi', 'burger', 'pasta', 'tacos', 'curry', 'salad'],
  Tech: ['python', 'javascript', 'react', 'database', 'server', 'laptop', 'browser'],
}

const HANGMAN = [
  '', // 0
  `  ┌──┐\n  │  │\n  │\n  │\n  │\n──┴──`,
  `  ┌──┐\n  │  │\n  │  O\n  │\n  │\n──┴──`,
  `  ┌──┐\n  │  │\n  │  O\n  │  │\n  │\n──┴──`,
  `  ┌──┐\n  │  │\n  │  O\n  │ /│\n  │\n──┴──`,
  `  ┌──┐\n  │  │\n  │  O\n  │ /│\\\n  │\n──┴──`,
  `  ┌──┐\n  │  │\n  │  O\n  │ /│\\\n  │ /\n──┴──`,
  `  ┌──┐\n  │  │\n  │  O\n  │ /│\\\n  │ / \\\n──┴──`,
]

export default function Hangman() {
  const [cat, setCat] = useState('Animals')
  const [word, setWord] = useState('')
  const [guessed, setGuessed] = useState(new Set())
  const [wrong, setWrong] = useState(0)
  const maxWrong = 6

  const newGame = (c) => {
    const words = WORDS[c || cat]
    setWord(words[Math.floor(Math.random() * words.length)].toLowerCase())
    setGuessed(new Set()); setWrong(0)
  }

  useEffect(() => { newGame(cat) }, [])

  const won = word && word.split('').every(c => guessed.has(c))
  const lost = wrong >= maxWrong
  const display = word.split('').map(c => guessed.has(c) || lost ? c : '_')

  const guess = (letter) => {
    if (won || lost || guessed.has(letter)) return
    const newGuessed = new Set(guessed).add(letter)
    setGuessed(newGuessed)
    if (!word.includes(letter)) setWrong(p => p + 1)
  }

  const keyboard = 'abcdefghijklmnopqrstuvwxyz'.split('')

  return (
    <div className="max-w-lg mx-auto text-center">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <select value={cat} onChange={e => { setCat(e.target.value); newGame(e.target.value) }}
            className="px-3 py-2 bg-surface border border-bg rounded-xl text-text text-sm">
            {Object.keys(WORDS).map(c => <option key={c}>{c}</option>)}
          </select>
          <span className="text-sm text-text-muted">❤️ {maxWrong - wrong} lives</span>
        </div>

        {/* Hangman drawing */}
        <pre className="text-text font-mono text-lg mb-6 leading-tight">{HANGMAN[wrong] || HANGMAN[0]}</pre>

        {/* Word display */}
        <div className="flex justify-center gap-3 mb-6">
          {display.map((c, i) => (
            <span key={i} className={`w-10 h-12 border-b-2 flex items-center justify-center text-2xl font-bold uppercase transition-all ${c === '_' ? 'border-text-muted' : won ? 'border-success text-success' : lost && !guessed.has(word[i]) ? 'border-danger text-danger' : 'border-primary text-text'}`}>
              {c === '_' ? '' : c}
            </span>
          ))}
        </div>

        {/* Result */}
        {(won || lost) && (
          <div className={`text-xl font-bold mb-4 ${won ? 'text-success' : 'text-danger'}`}>
            {won ? '🎉 You Won!' : `😢 Game Over! The word was "${word}"`}
          </div>
        )}

        {/* Keyboard */}
        <div className="flex flex-wrap gap-1.5 justify-center mb-4">
          {keyboard.map(l => (
            <button key={l} onClick={() => guess(l)} disabled={guessed.has(l) || won || lost}
              className={`w-9 h-9 rounded-lg text-sm font-semibold cursor-pointer transition-all ${
                guessed.has(l) ? (word.includes(l) ? 'bg-success/20 text-success' : 'bg-danger/10 text-danger/50') : 'bg-bg text-text hover:bg-bg-light active:scale-95'
              } disabled:cursor-default`}>{l}</button>
          ))}
        </div>

        <button onClick={() => newGame()} className="px-6 py-2.5 rounded-xl bg-bg text-text-muted hover:bg-bg-light cursor-pointer transition">New Game</button>
      </div>
    </div>
  )
}
