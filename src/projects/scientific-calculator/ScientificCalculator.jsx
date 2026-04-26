import { useState, useCallback } from 'react'

export default function ScientificCalculator() {
  const [display, setDisplay] = useState('0')
  const [memory, setMemory] = useState(0)
  const [isRad, setIsRad] = useState(true)
  const [history, setHistory] = useState([])

  const add = useCallback((v) => setDisplay((p) => p === '0' || p === 'Error' ? v : p + v), [])

  const factorial = (n) => { if (n < 0) return NaN; let r = 1; for (let i = 2; i <= n; i++) r *= i; return r }

  const calculate = useCallback(() => {
    try {
      let e = display.replace(/×/g,'*').replace(/÷/g,'/').replace(/π/g,`(${Math.PI})`).replace(/\^/g,'**')
        .replace(/sin\(/g, isRad ? 'Math.sin(' : 'Math.sin(Math.PI/180*')
        .replace(/cos\(/g, isRad ? 'Math.cos(' : 'Math.cos(Math.PI/180*')
        .replace(/tan\(/g, isRad ? 'Math.tan(' : 'Math.tan(Math.PI/180*')
        .replace(/ln\(/g,'Math.log(').replace(/log\(/g,'Math.log10(')
        .replace(/sqrt\(/g,'Math.sqrt(').replace(/abs\(/g,'Math.abs(')
        .replace(/(\d+)!/g, (_, n) => factorial(parseInt(n)))
      const r = Function('"use strict"; return (' + e + ')')()
      const rs = Number.isFinite(r) ? String(parseFloat(r.toFixed(12))) : 'Error'
      setHistory((p) => [{ expr: display, result: rs }, ...p.slice(0, 19)])
      setDisplay(rs)
    } catch { setDisplay('Error') }
  }, [display, isRad])

  const gs = (s) => ({
    fn: 'bg-bg text-accent hover:bg-bg-light',
    op: 'bg-primary/20 text-primary-light hover:bg-primary/30',
    danger: 'bg-danger/20 text-danger hover:bg-danger/30',
    eq: 'bg-gradient-to-br from-primary to-secondary text-white',
  }[s] || 'bg-bg text-text hover:bg-bg-light')

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start justify-center">
      <div className="w-full max-w-md mx-auto">
        <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-5 shadow-2xl">
          <div className="flex justify-between mb-3">
            <button onClick={() => setIsRad(!isRad)} className="px-3 py-1 rounded-lg bg-bg text-xs text-text-muted cursor-pointer">{isRad ? 'RAD' : 'DEG'}</button>
            {memory !== 0 && <span className="text-xs text-warning">M={memory}</span>}
          </div>
          <div className="bg-surface rounded-2xl p-5 mb-4">
            <div className="text-right text-3xl font-bold text-text break-all">{display}</div>
          </div>
          {/* Scientific row */}
          <div className="grid grid-cols-5 gap-2 mb-2">
            {[['sin','sin('],['cos','cos('],['tan','tan('],['π','π'],['e',`${Math.E}`]].map(([l,v])=>(
              <button key={l} onClick={()=>add(v)} className={`h-10 rounded-xl text-xs font-semibold cursor-pointer active:scale-95 transition ${gs('fn')}`}>{l}</button>
            ))}
          </div>
          <div className="grid grid-cols-5 gap-2 mb-2">
            {[['x²','^2'],['xⁿ','^'],['√','sqrt('],['ln','ln('],['log','log(']].map(([l,v])=>(
              <button key={l} onClick={()=>add(v)} className={`h-10 rounded-xl text-xs font-semibold cursor-pointer active:scale-95 transition ${gs('fn')}`}>{l}</button>
            ))}
          </div>
          <div className="grid grid-cols-5 gap-2 mb-3">
            {[['n!','!'],['|x|','abs('],['(',')'],[')',')']].map(([l,v])=>(
              <button key={l+v} onClick={()=>add(v)} className={`h-10 rounded-xl text-xs font-semibold cursor-pointer active:scale-95 transition ${gs('fn')}`}>{l}</button>
            ))}
            <button onClick={()=>{setMemory(memory+parseFloat(display)||0)}} className={`h-10 rounded-xl text-xs font-semibold cursor-pointer active:scale-95 transition bg-warning/10 text-warning`}>M+</button>
          </div>
          {/* Main pad */}
          {[
            [['C',()=>setDisplay('0'),'danger'],['DEL',()=>setDisplay(p=>p.length>1?p.slice(0,-1):'0')],['%',()=>add('/100')],['÷',()=>add('÷'),'op']],
            [['7',()=>add('7')],['8',()=>add('8')],['9',()=>add('9')],['×',()=>add('×'),'op']],
            [['4',()=>add('4')],['5',()=>add('5')],['6',()=>add('6')],['-',()=>add('-'),'op']],
            [['1',()=>add('1')],['2',()=>add('2')],['3',()=>add('3')],['+',()=>add('+'),'op']],
            [['MR',()=>add(String(memory))],['0',()=>add('0')],['.',()=>add('.')],['=',calculate,'eq']],
          ].map((row,ri)=>(
            <div key={ri} className="grid grid-cols-4 gap-2 mb-2">
              {row.map(([l,a,s])=>(
                <button key={l} onClick={a} className={`h-12 rounded-xl font-semibold cursor-pointer active:scale-95 transition ${gs(s)}`}>{l}</button>
              ))}
            </div>
          ))}
        </div>
      </div>
      {history.length > 0 && (
        <div className="w-full max-w-xs">
          <div className="bg-surface-card border border-bg rounded-2xl p-4">
            <h3 className="text-sm font-semibold text-text-muted mb-3">History</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {history.map((h, i) => (
                <div key={i} className="bg-surface rounded-xl p-3">
                  <div className="text-xs text-text-muted break-all">{h.expr}</div>
                  <div className="text-lg font-bold text-primary-light">= {h.result}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
