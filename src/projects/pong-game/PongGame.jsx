import { useState, useEffect, useRef } from 'react'

const W = 600, H = 400, PW = 12, PH = 80, BALL = 8, SPEED = 5

export default function PongGame() {
  const canvasRef = useRef(null)
  const [scores, setScores] = useState([0, 0])
  const [mode, setMode] = useState('ai')
  const [running, setRunning] = useState(false)
  const stateRef = useRef({ p1: H/2-PH/2, p2: H/2-PH/2, bx: W/2, by: H/2, bdx: 4, bdy: 3, keys: {} })

  useEffect(() => {
    const handleKey = (e) => { stateRef.current.keys[e.key] = e.type === 'keydown' }
    window.addEventListener('keydown', handleKey); window.addEventListener('keyup', handleKey)
    return () => { window.removeEventListener('keydown', handleKey); window.removeEventListener('keyup', handleKey) }
  }, [])

  useEffect(() => {
    if (!running) return
    const s = stateRef.current
    const loop = setInterval(() => {
      // Player 1 (W/S)
      if (s.keys['w'] || s.keys['W']) s.p1 = Math.max(0, s.p1 - SPEED)
      if (s.keys['s'] || s.keys['S']) s.p1 = Math.min(H - PH, s.p1 + SPEED)
      // Player 2 or AI
      if (mode === '2p') {
        if (s.keys['ArrowUp']) s.p2 = Math.max(0, s.p2 - SPEED)
        if (s.keys['ArrowDown']) s.p2 = Math.min(H - PH, s.p2 + SPEED)
      } else {
        const center = s.p2 + PH / 2
        if (center < s.by - 10) s.p2 = Math.min(H - PH, s.p2 + 3.5)
        else if (center > s.by + 10) s.p2 = Math.max(0, s.p2 - 3.5)
      }
      // Ball
      s.bx += s.bdx; s.by += s.bdy
      if (s.by <= 0 || s.by >= H) s.bdy = -s.bdy
      // Paddle collision
      if (s.bx <= PW + 10 && s.by >= s.p1 && s.by <= s.p1 + PH) { s.bdx = Math.abs(s.bdx); s.bdy += (Math.random() - 0.5) * 2 }
      if (s.bx >= W - PW - 10 && s.by >= s.p2 && s.by <= s.p2 + PH) { s.bdx = -Math.abs(s.bdx); s.bdy += (Math.random() - 0.5) * 2 }
      // Score
      if (s.bx <= 0) { setScores(p => [p[0], p[1] + 1]); s.bx = W/2; s.by = H/2; s.bdx = 4; s.bdy = 3 }
      if (s.bx >= W) { setScores(p => [p[0] + 1, p[1]]); s.bx = W/2; s.by = H/2; s.bdx = -4; s.bdy = 3 }

      // Draw
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#0f0a2e'; ctx.fillRect(0, 0, W, H)
      // Center line
      ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.moveTo(W/2, 0); ctx.lineTo(W/2, H); ctx.stroke(); ctx.setLineDash([])
      // Paddles
      ctx.fillStyle = '#6366f1'; ctx.fillRect(5, s.p1, PW, PH)
      ctx.fillStyle = '#ec4899'; ctx.fillRect(W - PW - 5, s.p2, PW, PH)
      // Ball
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s.bx, s.by, BALL, 0, Math.PI * 2); ctx.fill()
    }, 16)
    return () => clearInterval(loop)
  }, [running, mode])

  const start = () => { stateRef.current = { ...stateRef.current, bx: W/2, by: H/2, bdx: 4, bdy: 3, p1: H/2-PH/2, p2: H/2-PH/2 }; setScores([0, 0]); setRunning(true) }

  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <div className="text-2xl font-bold text-primary">{scores[0]}</div>
          <div className="flex gap-2">
            {[['ai','vs AI'],['2p','2 Player']].map(([m,l]) => (
              <button key={m} onClick={() => { setMode(m); setRunning(false) }} className={`px-3 py-1 rounded-lg text-sm cursor-pointer ${mode===m ? 'bg-primary text-white' : 'bg-bg text-text-muted'}`}>{l}</button>
            ))}
          </div>
          <div className="text-2xl font-bold text-secondary">{scores[1]}</div>
        </div>

        <div className="inline-block rounded-2xl overflow-hidden border border-bg mb-4">
          <canvas ref={canvasRef} width={W} height={H} />
        </div>

        <div className="text-xs text-text-muted mb-4">
          Player 1: W/S keys {mode === '2p' ? '| Player 2: ↑/↓ keys' : '| AI controls Player 2'}
        </div>

        <button onClick={start} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold cursor-pointer hover:shadow-lg transition">
          {running ? 'Restart' : 'Start Game'}
        </button>
      </div>
    </div>
  )
}
