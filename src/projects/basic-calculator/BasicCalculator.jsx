import { useState, useCallback } from 'react'

export default function BasicCalculator() {
  const [display, setDisplay] = useState('0')
  const [equation, setEquation] = useState('')
  const [hasResult, setHasResult] = useState(false)
  const [history, setHistory] = useState([])

  const handleNumber = useCallback((num) => {
    if (hasResult) {
      setDisplay(num)
      setEquation('')
      setHasResult(false)
    } else {
      setDisplay((prev) => (prev === '0' ? num : prev + num))
    }
  }, [hasResult])

  const handleOperator = useCallback((op) => {
    setHasResult(false)
    setEquation(display + ' ' + op + ' ')
    setDisplay('0')
  }, [display])

  const handleEqual = useCallback(() => {
    try {
      const fullExpr = equation + display
      // eslint-disable-next-line no-eval
      const result = Function('"use strict"; return (' + fullExpr.replace(/×/g, '*').replace(/÷/g, '/') + ')')()
      const resultStr = Number.isFinite(result) ? String(parseFloat(result.toFixed(10))) : 'Error'
      setHistory((prev) => [{ expr: fullExpr, result: resultStr }, ...prev.slice(0, 9)])
      setDisplay(resultStr)
      setEquation('')
      setHasResult(true)
    } catch {
      setDisplay('Error')
      setHasResult(true)
    }
  }, [equation, display])

  const handleClear = () => { setDisplay('0'); setEquation(''); setHasResult(false) }
  const handleDelete = () => setDisplay((prev) => prev.length > 1 ? prev.slice(0, -1) : '0')
  const handleDecimal = () => { if (!display.includes('.')) setDisplay((prev) => prev + '.') }
  const handlePercent = () => setDisplay(String(parseFloat(display) / 100))
  const handleSign = () => setDisplay((prev) => prev.startsWith('-') ? prev.slice(1) : '-' + prev)

  const buttons = [
    { label: 'C', action: handleClear, style: 'bg-danger/20 text-danger hover:bg-danger/30' },
    { label: '±', action: handleSign, style: 'bg-bg text-text-muted hover:bg-bg-light' },
    { label: '%', action: handlePercent, style: 'bg-bg text-text-muted hover:bg-bg-light' },
    { label: '÷', action: () => handleOperator('÷'), style: 'bg-primary/20 text-primary-light hover:bg-primary/30' },
    { label: '7', action: () => handleNumber('7') },
    { label: '8', action: () => handleNumber('8') },
    { label: '9', action: () => handleNumber('9') },
    { label: '×', action: () => handleOperator('×'), style: 'bg-primary/20 text-primary-light hover:bg-primary/30' },
    { label: '4', action: () => handleNumber('4') },
    { label: '5', action: () => handleNumber('5') },
    { label: '6', action: () => handleNumber('6') },
    { label: '-', action: () => handleOperator('-'), style: 'bg-primary/20 text-primary-light hover:bg-primary/30' },
    { label: '1', action: () => handleNumber('1') },
    { label: '2', action: () => handleNumber('2') },
    { label: '3', action: () => handleNumber('3') },
    { label: '+', action: () => handleOperator('+'), style: 'bg-primary/20 text-primary-light hover:bg-primary/30' },
    { label: 'DEL', action: handleDelete, style: 'bg-bg text-text-muted hover:bg-bg-light text-sm' },
    { label: '0', action: () => handleNumber('0') },
    { label: '.', action: handleDecimal },
    { label: '=', action: handleEqual, style: 'bg-gradient-to-br from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/30' },
  ]

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start justify-center">
      <div className="w-full max-w-sm mx-auto">
        <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
          {/* Display */}
          <div className="bg-surface rounded-2xl p-5 mb-5">
            <div className="text-right text-text-muted text-sm h-6 overflow-hidden">{equation || '\u00A0'}</div>
            <div className="text-right text-4xl font-bold text-text mt-1 overflow-x-auto scrollbar-hide">{display}</div>
          </div>
          {/* Buttons */}
          <div className="grid grid-cols-4 gap-3">
            {buttons.map((btn) => (
              <button
                key={btn.label}
                id={`calc-btn-${btn.label}`}
                onClick={btn.action}
                className={`h-14 rounded-xl font-semibold text-lg transition-all duration-200 active:scale-95 cursor-pointer ${btn.style || 'bg-bg text-text hover:bg-bg-light'}`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="w-full max-w-xs">
          <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-2xl p-4">
            <h3 className="text-sm font-semibold text-text-muted mb-3">History</h3>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {history.map((item, i) => (
                <div key={i} className="bg-surface rounded-xl p-3">
                  <div className="text-xs text-text-muted">{item.expr}</div>
                  <div className="text-lg font-bold text-primary-light">= {item.result}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
