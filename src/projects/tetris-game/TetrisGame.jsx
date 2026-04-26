import { useState, useEffect, useCallback, useRef } from 'react'

const COLS = 10, ROWS = 20, CELL = 28
const PIECES = [
  { shape: [[1,1,1,1]], color: '#06b6d4' },
  { shape: [[1,0],[1,0],[1,1]], color: '#f59e0b' },
  { shape: [[0,1],[0,1],[1,1]], color: '#6366f1' },
  { shape: [[1,1],[1,1]], color: '#eab308' },
  { shape: [[0,1,1],[1,1,0]], color: '#10b981' },
  { shape: [[1,1,0],[0,1,1]], color: '#ef4444' },
  { shape: [[1,1,1],[0,1,0]], color: '#a855f7' },
]

const createBoard = () => Array.from({ length: ROWS }, () => Array(COLS).fill(null))
const rotate = (shape) => shape[0].map((_, i) => shape.map(r => r[i]).reverse())

export default function TetrisGame() {
  const [board, setBoard] = useState(createBoard)
  const [piece, setPiece] = useState(null)
  const [pos, setPos] = useState({ x: 3, y: 0 })
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [lines, setLines] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [running, setRunning] = useState(false)
  const boardRef = useRef(board)
  boardRef.current = board

  const newPiece = useCallback(() => {
    const p = PIECES[Math.floor(Math.random() * PIECES.length)]
    return { shape: p.shape, color: p.color }
  }, [])

  const collides = useCallback((b, p, px, py) => {
    for (let r = 0; r < p.shape.length; r++)
      for (let c = 0; c < p.shape[r].length; c++)
        if (p.shape[r][c]) {
          const nr = py + r, nc = px + c
          if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || b[nr][nc]) return true
        }
    return false
  }, [])

  const merge = useCallback((b, p, px, py) => {
    const nb = b.map(r => [...r])
    for (let r = 0; r < p.shape.length; r++)
      for (let c = 0; c < p.shape[r].length; c++)
        if (p.shape[r][c]) nb[py + r][px + c] = p.color
    return nb
  }, [])

  const clearLines = useCallback((b) => {
    const cleared = b.filter(r => r.some(c => !c))
    const count = ROWS - cleared.length
    const newRows = Array.from({ length: count }, () => Array(COLS).fill(null))
    return { board: [...newRows, ...cleared], cleared: count }
  }, [])

  const start = useCallback(() => {
    const b = createBoard(); const p = newPiece()
    setBoard(b); setPiece(p); setPos({ x: 3, y: 0 })
    setScore(0); setLevel(1); setLines(0); setGameOver(false); setRunning(true)
  }, [newPiece])

  const drop = useCallback(() => {
    if (!piece || gameOver) return
    const ny = pos.y + 1
    if (!collides(boardRef.current, piece, pos.x, ny)) {
      setPos(p => ({ ...p, y: ny }))
    } else {
      const merged = merge(boardRef.current, piece, pos.x, pos.y)
      const { board: cleared, cleared: count } = clearLines(merged)
      setBoard(cleared); boardRef.current = cleared
      setLines(l => l + count)
      setScore(s => s + count * 100 * level + 10)
      if (count > 0) setLevel(l => Math.min(10, Math.floor((lines + count) / 10) + 1))
      const np = newPiece()
      if (collides(cleared, np, 3, 0)) { setGameOver(true); setRunning(false) }
      else { setPiece(np); setPos({ x: 3, y: 0 }) }
    }
  }, [piece, pos, gameOver, collides, merge, clearLines, newPiece, level, lines])

  useEffect(() => {
    if (!running) return
    const id = setInterval(drop, Math.max(100, 800 - (level - 1) * 80))
    return () => clearInterval(id)
  }, [running, drop, level])

  useEffect(() => {
    const handleKey = (e) => {
      if (!piece || gameOver || !running) return
      if (e.key === 'ArrowLeft' && !collides(boardRef.current, piece, pos.x - 1, pos.y)) setPos(p => ({ ...p, x: p.x - 1 }))
      if (e.key === 'ArrowRight' && !collides(boardRef.current, piece, pos.x + 1, pos.y)) setPos(p => ({ ...p, x: p.x + 1 }))
      if (e.key === 'ArrowDown') drop()
      if (e.key === 'ArrowUp') {
        const rotated = { ...piece, shape: rotate(piece.shape) }
        if (!collides(boardRef.current, rotated, pos.x, pos.y)) setPiece(rotated)
      }
      if (e.key === ' ') { let ny = pos.y; while (!collides(boardRef.current, piece, pos.x, ny + 1)) ny++; setPos(p => ({ ...p, y: ny })) }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [piece, pos, gameOver, running, collides, drop])

  // Render board
  const displayBoard = board.map(r => [...r])
  if (piece) {
    for (let r = 0; r < piece.shape.length; r++)
      for (let c = 0; c < piece.shape[r].length; c++)
        if (piece.shape[r][c] && pos.y + r >= 0 && pos.y + r < ROWS) displayBoard[pos.y + r][pos.x + c] = piece.color
  }

  return (
    <div className="flex flex-col md:flex-row gap-6 items-start justify-center">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-4 shadow-2xl">
        <div className="inline-grid border border-bg rounded-xl overflow-hidden" style={{ gridTemplateColumns: `repeat(${COLS}, ${CELL}px)` }}>
          {displayBoard.flat().map((cell, i) => (
            <div key={i} style={{ width: CELL, height: CELL, backgroundColor: cell || '#0f0a2e' }} className="border border-white/3" />
          ))}
        </div>
      </div>

      <div className="w-48 space-y-4">
        <div className="bg-surface-card border border-bg rounded-2xl p-4">
          {[['Score', score],['Level', level],['Lines', lines]].map(([l, v]) => (
            <div key={l} className="flex justify-between py-1"><span className="text-sm text-text-muted">{l}</span><span className="text-sm font-bold text-primary-light">{v}</span></div>
          ))}
        </div>
        <button onClick={start} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold cursor-pointer hover:shadow-lg transition">
          {gameOver ? 'Play Again' : running ? 'Restart' : 'Start'}
        </button>
        {gameOver && <div className="text-center text-danger font-bold">Game Over!</div>}
        <div className="text-xs text-text-muted space-y-1">
          <p>← → Move</p><p>↑ Rotate</p><p>↓ Soft Drop</p><p>Space Hard Drop</p>
        </div>
        {/* Mobile controls */}
        <div className="grid grid-cols-3 gap-2 md:hidden">
          <button onClick={() => piece && !collides(boardRef.current, piece, pos.x - 1, pos.y) && setPos(p => ({...p, x: p.x-1}))} className="p-2 rounded-lg bg-bg text-text cursor-pointer">←</button>
          <button onClick={() => { if(piece) { const r = {...piece,shape:rotate(piece.shape)}; if(!collides(boardRef.current,r,pos.x,pos.y)) setPiece(r) } }} className="p-2 rounded-lg bg-bg text-text cursor-pointer">↻</button>
          <button onClick={() => piece && !collides(boardRef.current, piece, pos.x + 1, pos.y) && setPos(p => ({...p, x: p.x+1}))} className="p-2 rounded-lg bg-bg text-text cursor-pointer">→</button>
          <div />
          <button onClick={drop} className="p-2 rounded-lg bg-bg text-text cursor-pointer">↓</button>
          <div />
        </div>
      </div>
    </div>
  )
}
