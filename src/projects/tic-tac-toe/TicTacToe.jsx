import { useState } from 'react'

const winLines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isX, setIsX] = useState(true)
  const [mode, setMode] = useState('ai')
  const [scores, setScores] = useState({ x: 0, o: 0, draw: 0 })
  const [winLine, setWinLine] = useState(null)

  const checkWin = (b) => { for (const [a,c,d] of winLines) if (b[a] && b[a]===b[c] && b[a]===b[d]) return { winner: b[a], line: [a,c,d] }; return null }

  const minimax = (b, isMax) => {
    const r = checkWin(b)
    if (r) return r.winner === 'O' ? 10 : -10
    if (b.every(c => c)) return 0
    let best = isMax ? -Infinity : Infinity
    for (let i = 0; i < 9; i++) {
      if (!b[i]) { b[i] = isMax ? 'O' : 'X'; const s = minimax(b, !isMax); b[i] = null; best = isMax ? Math.max(best, s) : Math.min(best, s) }
    }
    return best
  }

  const aiMove = (b) => {
    let bestVal = -Infinity, bestMove = -1
    for (let i = 0; i < 9; i++) {
      if (!b[i]) { b[i] = 'O'; const v = minimax(b, false); b[i] = null; if (v > bestVal) { bestVal = v; bestMove = i } }
    }
    return bestMove
  }

  const handleClick = (i) => {
    if (board[i] || winLine) return
    const newBoard = [...board]
    newBoard[i] = isX ? 'X' : 'O'
    const result = checkWin(newBoard)
    if (result) {
      setBoard(newBoard); setWinLine(result.line)
      setScores(p => ({ ...p, [result.winner.toLowerCase()]: p[result.winner.toLowerCase()] + 1 }))
      return
    }
    if (newBoard.every(c => c)) { setBoard(newBoard); setScores(p => ({ ...p, draw: p.draw + 1 })); return }

    if (mode === 'ai') {
      const aim = aiMove(newBoard)
      if (aim !== -1) { newBoard[aim] = 'O'; const r2 = checkWin(newBoard); if (r2) { setBoard(newBoard); setWinLine(r2.line); setScores(p => ({ ...p, o: p.o + 1 })); return }
        if (newBoard.every(c => c)) { setBoard(newBoard); setScores(p => ({ ...p, draw: p.draw + 1 })); return } }
      setBoard(newBoard)
    } else { setBoard(newBoard); setIsX(!isX) }
  }

  const reset = () => { setBoard(Array(9).fill(null)); setIsX(true); setWinLine(null) }

  const winner = checkWin(board)?.winner
  const isDraw = !winner && board.every(c => c)

  return (
    <div className="max-w-sm mx-auto text-center">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
        {/* Mode */}
        <div className="flex gap-2 mb-4">
          {[['ai','vs AI'],['2p','2 Player']].map(([m,l]) => (
            <button key={m} onClick={() => { setMode(m); reset() }} className={`flex-1 py-2 rounded-xl text-sm cursor-pointer transition ${mode===m ? 'bg-primary text-white' : 'bg-bg text-text-muted'}`}>{l}</button>
          ))}
        </div>

        {/* Scores */}
        <div className="flex gap-3 mb-4">
          {[['X', scores.x, 'primary'],['Draw', scores.draw, 'text-muted'],['O', scores.o, 'secondary']].map(([l,v,c]) => (
            <div key={l} className="flex-1 bg-surface rounded-xl p-2"><div className={`text-xl font-bold text-${c}`}>{v}</div><div className="text-xs text-text-muted">{l}</div></div>
          ))}
        </div>

        {/* Status */}
        <div className="text-lg font-semibold mb-4">
          {winner ? <span className="text-success">🎉 {winner} Wins!</span> : isDraw ? <span className="text-warning">It's a Draw!</span> : <span className="text-text">{isX ? 'X' : 'O'}'s Turn</span>}
        </div>

        {/* Board */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {board.map((cell, i) => (
            <button key={i} onClick={() => handleClick(i)}
              className={`h-20 rounded-xl text-3xl font-bold cursor-pointer transition-all active:scale-95 ${winLine?.includes(i) ? 'bg-success/20 scale-105' : cell ? 'bg-bg' : 'bg-surface hover:bg-bg-light/40'} ${cell === 'X' ? 'text-primary-light' : 'text-secondary-light'}`}>
              {cell}
            </button>
          ))}
        </div>

        <button onClick={reset} className="px-6 py-2.5 rounded-xl bg-bg text-text-muted hover:bg-bg-light cursor-pointer transition">New Game</button>
      </div>
    </div>
  )
}
