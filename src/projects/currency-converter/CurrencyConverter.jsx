import { useState, useEffect } from 'react'
import { FiRefreshCw } from 'react-icons/fi'

const POPULAR = ['USD','EUR','GBP','JPY','INR','AUD','CAD','CHF','CNY','SGD','AED','BRL','KRW','MXN','ZAR']

export default function CurrencyConverter() {
  const [amount, setAmount] = useState('1')
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('INR')
  const [rates, setRates] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    fetch('https://api.exchangerate-api.com/v4/latest/USD')
      .then(r => r.json())
      .then(d => { setRates(d.rates); setLoading(false) })
      .catch(() => { setError('Failed to fetch rates'); setLoading(false) })
  }, [])

  const currencies = Object.keys(rates).sort()
  const convert = () => {
    if (!rates[from] || !rates[to]) return '—'
    const result = (parseFloat(amount) || 0) / rates[from] * rates[to]
    return result.toFixed(4)
  }

  const swap = () => { setFrom(to); setTo(from) }

  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-8 shadow-2xl">
        {loading ? (
          <div className="text-center py-12"><FiRefreshCw className="w-8 h-8 text-primary animate-spin mx-auto mb-4" /><p className="text-text-muted">Loading rates...</p></div>
        ) : error ? (
          <div className="text-center text-danger py-8">{error}</div>
        ) : (
          <>
            <div className="mb-6">
              <label className="block text-sm text-text-muted mb-2">Amount</label>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
                className="w-full px-5 py-4 bg-surface border border-bg rounded-2xl text-2xl font-bold text-text focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] gap-3 items-end mb-6">
              <div>
                <label className="block text-sm text-text-muted mb-2">From</label>
                <select value={from} onChange={e => setFrom(e.target.value)}
                  className="w-full px-4 py-3 bg-surface border border-bg rounded-xl text-text focus:outline-none focus:ring-2 focus:ring-primary/50">
                  {currencies.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <button onClick={swap} className="p-3 rounded-xl bg-primary/20 text-primary-light hover:bg-primary/30 cursor-pointer transition mb-0.5">
                <FiRefreshCw className="w-5 h-5" />
              </button>
              <div>
                <label className="block text-sm text-text-muted mb-2">To</label>
                <select value={to} onChange={e => setTo(e.target.value)}
                  className="w-full px-4 py-3 bg-surface border border-bg rounded-xl text-text focus:outline-none focus:ring-2 focus:ring-primary/50">
                  {currencies.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-bg rounded-2xl p-6 text-center mb-6">
              <div className="text-sm text-text-muted mb-1">{amount} {from} =</div>
              <div className="text-4xl font-bold text-text">{convert()} <span className="text-primary-light">{to}</span></div>
              <div className="text-xs text-text-muted mt-2">Rate: 1 {from} = {(rates[to]/rates[from]).toFixed(6)} {to}</div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-text-muted mb-3">Popular Currencies</h3>
              <div className="grid grid-cols-3 gap-2">
                {POPULAR.filter(c => c !== from).slice(0, 6).map(c => (
                  <div key={c} className="bg-surface rounded-xl p-3 text-center cursor-pointer hover:bg-surface transition" onClick={() => setTo(c)}>
                    <div className="text-xs text-text-muted">{c}</div>
                    <div className="text-sm font-bold text-text">{((parseFloat(amount)||0)/rates[from]*rates[c]).toFixed(2)}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
