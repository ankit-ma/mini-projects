import { useState, useEffect, useCallback } from 'react'

const generate = (diff) => {
  const board = Array.from({ length: 9 }, () => Array(9).fill(0))
  // Simple generator: fill diagonals then solve
  const isValid = (b, r, c, n) => {
    for (let i = 0; i < 9; i++) { if (b[r][i] === n || b[i][c] === n) return false }
    const br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3
    for (let i = br; i < br + 3; i++) for (let j = bc; j < bc + 3; j++) if (b[i][j] === n) return false
    return true
  }
  const solve = (b) => {
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
      if (b[r][c] === 0) {
        const nums = [1,2,3,4,5,6,7,8,9].sort(() => Math.random() - 0.5)
        for (const n of nums) { if (isValid(b, r, c, n)) { b[r][c] = n; if (solve(b)) return true; b[r][c] = 0 } }
        return false
      }
    }
    return true
  }
  solve(board)
  const solution = board.map(r => [...r])
  const remove = { easy: 35, medium: 45, hard: 55 }[diff] || 45
  let removed = 0
  while (removed < remove) {
    const r = Math.floor(Math.random() * 9), c = Math.floor(Math.random() * 9)
    if (board[r][c] !== 0) { board[r][c] = 0; removed++ }
  }
  return { puzzle: board, solution }
}

export default function SudokuGame() {
  const [difficulty, setDifficulty] = useState('medium')
  const [game, setGame] = useState(() => generate('medium'))
  const [board, setBoard] = useState(() => game.puzzle.map(r => [...r]))
  const [initial, setInitial] = useState(() => game.puzzle.map(r => r.map(c => c !== 0)))
  const [selected, setSelected] = useState(null)
  const [errors, setErrors] = useState(new Set())
  const [timer, setTimer] = useState(0)
  const [running, setRunning] = useState(true)
  const [won, setWon] = useState(false)

  useEffect(() => { if (running && !won) { const id = setInterval(() => setTimer(t => t + 1), 1000); return () => clearInterval(id) } }, [running, won])

  const newGame = useCallback((diff) => {
    const g = generate(diff || difficulty)
    setGame(g); setBoard(g.puzzle.map(r => [...r])); setInitial(g.puzzle.map(r => r.map(c => c !== 0)))
    setSelected(null); setErrors(new Set()); setTimer(0); setRunning(true); setWon(false)
  }, [difficulty])

  const handleInput = useCallback((num) => {
    if (!selected || won) return
    const [r, c] = selected
    if (initial[r][c]) return
    const nb = board.map(row => [...row])
    nb[r][c] = num
    setBoard(nb)
    // Check errors
    const newErrors = new Set()
    for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
      if (nb[i][j] && nb[i][j] !== game.solution[i][j]) newErrors.add(`${i}-${j}`)
    }
    setErrors(newErrors)
    // Check win
    if (nb.every((row, ri) => row.every((cell, ci) => cell === game.solution[ri][ci]))) { setWon(true); setRunning(false) }
  }, [selected, board, initial, game, won])

  const showHint = () => {
    if (!selected || won) return
    const [r, c] = selected
    if (initial[r][c]) return
    const nb = board.map(row => [...row])
    nb[r][c] = game.solution[r][c]
    setBoard(nb)
    setErrors(prev => { const n = new Set(prev); n.delete(`${r}-${c}`); return n })
  }

  const fmt = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`

  return (
    <div className="flex flex-col md:flex-row gap-6 items-start justify-center">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-5 shadow-2xl">
        {won && <div className="text-center text-success text-xl font-bold mb-4">🎉 Puzzle Solved!</div>}
        {/* Board */}
        <div className="inline-grid grid-cols-9 gap-0 border-2 border-bg rounded-xl overflow-hidden">
          {board.map((row, ri) => row.map((cell, ci) => (
            <button key={`${ri}-${ci}`} onClick={() => setSelected([ri, ci])}
              className={`w-10 h-10 text-center font-semibold text-sm transition cursor-pointer
                ${ci % 3 === 2 && ci < 8 ? 'border-r-2 border-r-white/20' : 'border-r border-r-white/5'}
                ${ri % 3 === 2 && ri < 8 ? 'border-b-2 border-b-white/20' : 'border-b border-b-white/5'}
                ${selected && selected[0] === ri && selected[1] === ci ? 'bg-primary/30' : initial[ri][ci] ? 'bg-bg' : 'bg-surface hover:bg-bg'}
                ${errors.has(`${ri}-${ci}`) ? 'text-danger' : initial[ri][ci] ? 'text-text' : 'text-primary-light'}
              `}>{cell || ''}</button>
          )))}
        </div>
      </div>

      <div className="w-52 space-y-4">
        <div className="bg-surface-card border border-bg rounded-2xl p-4 text-center">
          <div className="text-2xl font-mono font-bold text-text mb-1">{fmt(timer)}</div>
          <div className="text-xs text-text-muted capitalize">{difficulty}</div>
        </div>
        {/* Number pad */}
        <div className="grid grid-cols-3 gap-2">
          {[1,2,3,4,5,6,7,8,9].map(n => (
            <button key={n} onClick={() => handleInput(n)} className="h-12 rounded-xl bg-bg text-text font-bold hover:bg-bg-light cursor-pointer active:scale-95 transition">{n}</button>
          ))}
        </div>
        <button onClick={() => handleInput(0)} className="w-full py-2 rounded-xl bg-bg text-text-muted cursor-pointer hover:bg-bg-light">Clear Cell</button>
        <button onClick={showHint} className="w-full py-2 rounded-xl bg-warning/10 text-warning cursor-pointer hover:bg-warning/20">💡 Hint</button>
        <select value={difficulty} onChange={e => { setDifficulty(e.target.value); newGame(e.target.value) }}
          className="w-full px-3 py-2 bg-surface border border-bg rounded-xl text-text text-sm">
          <option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option>
        </select>
        <button onClick={() => newGame()} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold cursor-pointer hover:shadow-lg transition">New Puzzle</button>
      </div>
    </div>
  )
}
