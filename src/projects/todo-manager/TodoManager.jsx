import { useState, useEffect } from 'react'
import { FiPlus, FiTrash2, FiCheck, FiEdit2 } from 'react-icons/fi'

const CATS = ['All', 'Personal', 'Work', 'Shopping', 'Health', 'Other']

export default function TodoManager() {
  const [todos, setTodos] = useState(() => JSON.parse(localStorage.getItem('semi-todos') || '[]'))
  const [input, setInput] = useState('')
  const [category, setCategory] = useState('Personal')
  const [filter, setFilter] = useState('All')
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  useEffect(() => { localStorage.setItem('semi-todos', JSON.stringify(todos)) }, [todos])

  const add = () => {
    if (!input.trim()) return
    setTodos(p => [...p, { id: Date.now(), text: input.trim(), category, done: false, createdAt: new Date().toISOString() }])
    setInput('')
  }

  const toggle = (id) => setTodos(p => p.map(t => t.id === id ? { ...t, done: !t.done } : t))
  const remove = (id) => setTodos(p => p.filter(t => t.id !== id))
  const startEdit = (t) => { setEditId(t.id); setEditText(t.text) }
  const saveEdit = (id) => { setTodos(p => p.map(t => t.id === id ? { ...t, text: editText } : t)); setEditId(null) }

  const filtered = filter === 'All' ? todos : todos.filter(t => t.category === filter)
  const pending = todos.filter(t => !t.done).length

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-6 shadow-2xl">
        {/* Stats */}
        <div className="flex gap-4 mb-6">
          {[['Total', todos.length, 'primary'], ['Pending', pending, 'warning'], ['Done', todos.length - pending, 'success']].map(([l, v, c]) => (
            <div key={l} className={`flex-1 bg-${c}/10 rounded-xl p-3 text-center`}>
              <div className={`text-2xl font-bold text-${c}`}>{v}</div>
              <div className="text-xs text-text-muted">{l}</div>
            </div>
          ))}
        </div>

        {/* Add */}
        <div className="flex gap-3 mb-4">
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()}
            placeholder="Add a new task..." className="flex-1 px-4 py-3 bg-surface border border-bg rounded-xl text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50" />
          <select value={category} onChange={e => setCategory(e.target.value)}
            className="px-3 py-3 bg-surface border border-bg rounded-xl text-text focus:outline-none">
            {CATS.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
          </select>
          <button onClick={add} className="px-4 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white cursor-pointer hover:shadow-lg transition">
            <FiPlus className="w-5 h-5" />
          </button>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {CATS.map(c => (
            <button key={c} onClick={() => setFilter(c)} className={`px-3 py-1.5 rounded-lg text-sm cursor-pointer transition ${filter === c ? 'bg-primary text-white' : 'bg-bg text-text-muted hover:bg-bg-light'}`}>{c}</button>
          ))}
        </div>

        {/* List */}
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-8 text-text-muted">No tasks yet. Add one above!</div>
          ) : filtered.map(t => (
            <div key={t.id} className={`flex items-center gap-3 p-3 rounded-xl transition ${t.done ? 'bg-success/5 opacity-60' : 'bg-surface hover:bg-surface'}`}>
              <button onClick={() => toggle(t.id)} className={`w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer transition ${t.done ? 'bg-success border-success' : 'border-bg hover:border-primary'}`}>
                {t.done && <FiCheck className="w-3 h-3 text-white" />}
              </button>
              {editId === t.id ? (
                <input value={editText} onChange={e => setEditText(e.target.value)} onKeyDown={e => e.key === 'Enter' && saveEdit(t.id)} onBlur={() => saveEdit(t.id)} autoFocus
                  className="flex-1 px-3 py-1 bg-surface border border-primary/50 rounded-lg text-text focus:outline-none" />
              ) : (
                <span className={`flex-1 ${t.done ? 'line-through text-text-muted' : 'text-text'}`}>{t.text}</span>
              )}
              <span className="px-2 py-0.5 rounded-full text-xs bg-bg text-text-muted">{t.category}</span>
              <button onClick={() => startEdit(t)} className="p-1.5 rounded-lg hover:bg-bg-light text-text-muted cursor-pointer"><FiEdit2 className="w-4 h-4" /></button>
              <button onClick={() => remove(t.id)} className="p-1.5 rounded-lg hover:bg-danger/20 text-danger/60 hover:text-danger cursor-pointer"><FiTrash2 className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
