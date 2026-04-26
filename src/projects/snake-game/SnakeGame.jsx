import { useState, useEffect, useCallback, useRef } from 'react'

const GRID = 20, CELL = 20

export default function SnakeGame() {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }])
  const [food, setFood] = useState({ x: 15, y: 15 })
  const [dir, setDir] = useState({ x: 1, y: 0 })
  const [running, setRunning] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => parseInt(localStorage.getItem('snake-best') || '0'))
  const [speed, setSpeed] = useState(150)
  const dirRef = useRef(dir)
  const canvasRef = useRef(null)

  dirRef.current = dir

  const spawnFood = useCallback((s) => {
    let f
    do { f = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) } } while (s.some(p => p.x === f.x && p.y === f.y))
    return f
  }, [])

  const reset = () => {
    const s = [{ x: 10, y: 10 }]
    setSnake(s); setDir({ x: 1, y: 0 }); dirRef.current = { x: 1, y: 0 }
    setFood(spawnFood(s)); setScore(0); setGameOver(false); setRunning(false)
  }

  useEffect(() => {
    const handleKey = (e) => {
      const d = dirRef.current
      if (e.key === 'ArrowUp' && d.y !== 1) { setDir({ x: 0, y: -1 }); if (!running && !gameOver) setRunning(true) }
      if (e.key === 'ArrowDown' && d.y !== -1) { setDir({ x: 0, y: 1 }); if (!running && !gameOver) setRunning(true) }
      if (e.key === 'ArrowLeft' && d.x !== 1) { setDir({ x: -1, y: 0 }); if (!running && !gameOver) setRunning(true) }
      if (e.key === 'ArrowRight' && d.x !== -1) { setDir({ x: 1, y: 0 }); if (!running && !gameOver) setRunning(true) }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [running, gameOver])

  useEffect(() => {
    if (!running) return
    const interval = setInterval(() => {
      setSnake(prev => {
        const d = dirRef.current
        const head = { x: prev[0].x + d.x, y: prev[0].y + d.y }
        if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID || prev.some(p => p.x === head.x && p.y === head.y)) {
          setRunning(false); setGameOver(true)
          setScore(s => { if (s > best) { setBest(s); localStorage.setItem('snake-best', String(s)) } return s })
          return prev
        }
        const newSnake = [head, ...prev]
        if (head.x === food.x && head.y === food.y) {
          setScore(s => s + 10); setFood(spawnFood(newSnake))
        } else newSnake.pop()
        return newSnake
      })
    }, speed)
    return () => clearInterval(interval)
  }, [running, food, speed, best, spawnFood])

  // Draw
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#0f0a2e'; ctx.fillRect(0, 0, GRID * CELL, GRID * CELL)
    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.03)'
    for (let i = 0; i <= GRID; i++) { ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, GRID * CELL); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(GRID * CELL, i * CELL); ctx.stroke() }
    // Food
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, CELL / 2 - 2, 0, Math.PI * 2); ctx.fill()
    // Snake
    snake.forEach((s, i) => { ctx.fillStyle = i === 0 ? '#6366f1' : '#818cf8'; ctx.beginPath(); ctx.roundRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2, 4); ctx.fill() })
  }, [snake, food])

  return (
    <div className="max-w-lg mx-auto text-center">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
        <div className="flex justify-between mb-4">
          <div className="text-sm"><span className="text-text-muted">Score: </span><span className="text-primary-light font-bold">{score}</span></div>
          <div className="text-sm"><span className="text-text-muted">Best: </span><span className="text-warning font-bold">{best}</span></div>
        </div>

        <div className="inline-block rounded-2xl overflow-hidden border border-bg mb-4">
          <canvas ref={canvasRef} width={GRID * CELL} height={GRID * CELL} />
        </div>

        {gameOver && <div className="text-xl font-bold text-danger mb-4">💀 Game Over!</div>}
        {!running && !gameOver && <p className="text-text-muted text-sm mb-4">Press arrow keys to start</p>}

        <div className="flex gap-3 justify-center mb-4">
          <button onClick={reset} className="px-6 py-2.5 rounded-xl bg-bg text-text-muted hover:bg-bg-light cursor-pointer transition">New Game</button>
          <select value={speed} onChange={e => setSpeed(Number(e.target.value))} className="px-3 py-2 bg-surface border border-bg rounded-xl text-text text-sm">
            <option value={200}>Slow</option><option value={150}>Normal</option><option value={80}>Fast</option>
          </select>
        </div>

        {/* Mobile controls */}
        <div className="grid grid-cols-3 gap-2 w-36 mx-auto md:hidden">
          <div />
          <button onClick={() => { setDir({ x: 0, y: -1 }); if (!running && !gameOver) setRunning(true) }} className="p-3 rounded-xl bg-bg text-text cursor-pointer">↑</button>
          <div />
          <button onClick={() => { setDir({ x: -1, y: 0 }); if (!running && !gameOver) setRunning(true) }} className="p-3 rounded-xl bg-bg text-text cursor-pointer">←</button>
          <button onClick={() => { setDir({ x: 0, y: 1 }); if (!running && !gameOver) setRunning(true) }} className="p-3 rounded-xl bg-bg text-text cursor-pointer">↓</button>
          <button onClick={() => { setDir({ x: 1, y: 0 }); if (!running && !gameOver) setRunning(true) }} className="p-3 rounded-xl bg-bg text-text cursor-pointer">→</button>
        </div>
      </div>
    </div>
  )
}
