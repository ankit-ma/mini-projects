import { useState, useCallback } from 'react'
import { Chess } from 'chess.js'

const PIECE_UNICODE = { K:'♔', Q:'♕', R:'♖', B:'♗', N:'♘', P:'♙', k:'♚', q:'♛', r:'♜', b:'♝', n:'♞', p:'♟' }
const FILES = ['a','b','c','d','e','f','g','h']

export default function ChessGame() {
  const [game, setGame] = useState(new Chess())
  const [selected, setSelected] = useState(null)
  const [validMoves, setValidMoves] = useState([])
  const [history, setHistory] = useState([])
  const [captured, setCaptured] = useState({ w: [], b: [] })

  const board = game.board()
  const isCheck = game.isCheck()
  const isCheckmate = game.isCheckmate()
  const isDraw = game.isDraw()
  const isStalemate = game.isStalemate()
  const turn = game.turn()

  const handleClick = useCallback((r, c) => {
    const sq = FILES[c] + (8 - r)
    const piece = game.get(sq)

    if (selected) {
      const move = game.move({ from: selected, to: sq, promotion: 'q' })
      if (move) {
        const newGame = new Chess(game.fen())
        setGame(newGame)
        setHistory(h => [...h, move.san])
        if (move.captured) setCaptured(prev => ({ ...prev, [move.color]: [...prev[move.color], move.captured] }))
      }
      setSelected(null); setValidMoves([])
      return
    }

    if (piece && piece.color === turn) {
      setSelected(sq)
      const moves = game.moves({ square: sq, verbose: true })
      setValidMoves(moves.map(m => m.to))
    }
  }, [game, selected, turn])

  const reset = () => { setGame(new Chess()); setSelected(null); setValidMoves([]); setHistory([]); setCaptured({ w: [], b: [] }) }
  const undo = () => { game.undo(); setGame(new Chess(game.fen())); setHistory(h => h.slice(0, -1)); setSelected(null); setValidMoves([]) }

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start justify-center">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-4 shadow-2xl">
        {/* Status */}
        <div className="text-center mb-3">
          {isCheckmate ? <span className="text-success font-bold text-lg">♛ Checkmate! {turn === 'w' ? 'Black' : 'White'} wins!</span>
            : isDraw || isStalemate ? <span className="text-warning font-bold">Draw!</span>
            : isCheck ? <span className="text-danger font-bold animate-pulse">⚠ Check!</span>
            : <span className="text-text">{turn === 'w' ? '♔ White' : '♚ Black'}'s turn</span>}
        </div>

        {/* Captured - Black */}
        <div className="flex gap-0.5 mb-2 min-h-[24px]">
          {captured.w.map((p, i) => <span key={i} className="text-lg">{PIECE_UNICODE[p] || p}</span>)}
        </div>

        {/* Board */}
        <div className="inline-grid grid-cols-8 border border-bg rounded-xl overflow-hidden">
          {board.map((row, ri) => row.map((sq, ci) => {
            const sqName = FILES[ci] + (8 - ri)
            const isDark = (ri + ci) % 2 === 1
            const isSelected = selected === sqName
            const isValid = validMoves.includes(sqName)
            const isKingCheck = isCheck && sq?.type === 'k' && sq?.color === turn

            return (
              <button key={`${ri}-${ci}`} onClick={() => handleClick(ri, ci)}
                className={`w-12 h-12 flex items-center justify-center text-2xl cursor-pointer transition-all
                  ${isDark ? 'bg-indigo-900/60' : 'bg-indigo-300/20'}
                  ${isSelected ? 'ring-2 ring-primary ring-inset bg-primary/30' : ''}
                  ${isKingCheck ? 'bg-danger/30' : ''}
                  ${isValid ? 'ring-2 ring-success/50 ring-inset' : ''}
                `}>
                {isValid && !sq && <div className="w-3 h-3 rounded-full bg-success/40" />}
                {sq && <span className={sq.color === 'w' ? 'text-white drop-shadow-md' : 'text-gray-900 drop-shadow-md'}>{PIECE_UNICODE[sq.color === 'w' ? sq.type.toUpperCase() : sq.type]}</span>}
              </button>
            )
          }))}
        </div>

        {/* Captured - White */}
        <div className="flex gap-0.5 mt-2 min-h-[24px]">
          {captured.b.map((p, i) => <span key={i} className="text-lg">{PIECE_UNICODE[p.toUpperCase()] || p}</span>)}
        </div>

        <div className="flex gap-2 mt-3 justify-center">
          <button onClick={undo} disabled={history.length === 0} className="px-4 py-2 rounded-xl bg-bg text-text-muted hover:bg-bg-light cursor-pointer text-sm disabled:opacity-30">Undo</button>
          <button onClick={reset} className="px-4 py-2 rounded-xl bg-bg text-text-muted hover:bg-bg-light cursor-pointer text-sm">New Game</button>
        </div>
      </div>

      {/* Move history */}
      <div className="w-48">
        <div className="bg-surface-card border border-bg rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-text-muted mb-3">Moves</h3>
          <div className="space-y-1 max-h-80 overflow-y-auto text-sm">
            {Array.from({ length: Math.ceil(history.length / 2) }, (_, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-text-muted w-6">{i + 1}.</span>
                <span className="text-text flex-1">{history[i * 2]}</span>
                <span className="text-text-muted flex-1">{history[i * 2 + 1] || ''}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
