import { useState, useEffect, useRef } from 'react'
import { FiSave, FiBold, FiItalic, FiUnderline, FiList, FiAlignLeft, FiAlignCenter, FiAlignRight, FiPlus, FiTrash2 } from 'react-icons/fi'

export default function Notepad() {
  const [notes, setNotes] = useState(() => JSON.parse(localStorage.getItem('semi-notes') || '[{"id":1,"title":"Welcome","content":"<p>Start typing your notes here...</p>"}]'))
  const [activeId, setActiveId] = useState(notes[0]?.id || 1)
  const editorRef = useRef(null)

  useEffect(() => { localStorage.setItem('semi-notes', JSON.stringify(notes)) }, [notes])

  const active = notes.find(n => n.id === activeId)

  useEffect(() => {
    if (editorRef.current && active) editorRef.current.innerHTML = active.content
  }, [activeId])

  const exec = (cmd, val) => { document.execCommand(cmd, false, val); editorRef.current?.focus() }

  const saveContent = () => {
    if (editorRef.current) setNotes(p => p.map(n => n.id === activeId ? { ...n, content: editorRef.current.innerHTML } : n))
  }

  const addNote = () => {
    const n = { id: Date.now(), title: 'Untitled', content: '<p></p>' }
    setNotes(p => [...p, n]); setActiveId(n.id)
  }

  const deleteNote = (id) => {
    if (notes.length <= 1) return
    const remaining = notes.filter(n => n.id !== id)
    setNotes(remaining)
    if (activeId === id) setActiveId(remaining[0].id)
  }

  const renameNote = (id, title) => setNotes(p => p.map(n => n.id === id ? { ...n, title } : n))

  const tools = [
    [FiBold, () => exec('bold'), 'Bold'],
    [FiItalic, () => exec('italic'), 'Italic'],
    [FiUnderline, () => exec('underline'), 'Underline'],
    [FiList, () => exec('insertUnorderedList'), 'List'],
    [FiAlignLeft, () => exec('justifyLeft'), 'Left'],
    [FiAlignCenter, () => exec('justifyCenter'), 'Center'],
    [FiAlignRight, () => exec('justifyRight'), 'Right'],
  ]

  return (
    <div className="flex gap-4 h-[calc(100vh-120px)]">
      {/* Sidebar */}
      <div className="w-56 shrink-0 bg-surface-card border border-bg rounded-2xl p-3 overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-text-muted">Notes</span>
          <button onClick={addNote} className="p-1.5 rounded-lg hover:bg-bg-light text-text-muted cursor-pointer"><FiPlus className="w-4 h-4" /></button>
        </div>
        {notes.map(n => (
          <div key={n.id} onClick={() => setActiveId(n.id)}
            className={`group flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer transition mb-1 ${activeId === n.id ? 'bg-primary/20 text-primary-light' : 'text-text-muted hover:bg-bg'}`}>
            <input value={n.title} onChange={e => renameNote(n.id, e.target.value)} onClick={e => e.stopPropagation()}
              className="flex-1 bg-transparent text-sm font-medium focus:outline-none truncate" />
            {notes.length > 1 && (
              <button onClick={e => { e.stopPropagation(); deleteNote(n.id) }} className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-danger/20 text-danger/60 cursor-pointer"><FiTrash2 className="w-3 h-3" /></button>
            )}
          </div>
        ))}
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col bg-surface-card border border-bg rounded-2xl overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-1 px-4 py-2 border-b border-bg bg-surface">
          {tools.map(([Icon, action, title]) => (
            <button key={title} onClick={action} title={title} className="p-2 rounded-lg hover:bg-bg-light text-text-muted hover:text-text cursor-pointer transition">
              <Icon className="w-4 h-4" />
            </button>
          ))}
          <div className="flex-1" />
          <select onChange={e => exec('fontSize', e.target.value)} className="px-2 py-1 bg-surface border border-bg rounded-lg text-xs text-text-muted">
            {[1,2,3,4,5,6,7].map(s => <option key={s} value={s}>Size {s}</option>)}
          </select>
          <button onClick={saveContent} className="ml-2 px-3 py-1.5 rounded-lg bg-success/20 text-success hover:bg-success/30 text-sm cursor-pointer flex items-center gap-1">
            <FiSave className="w-3 h-3" /> Save
          </button>
        </div>

        {/* Content area */}
        <div ref={editorRef} contentEditable onBlur={saveContent}
          className="flex-1 p-6 text-text outline-none overflow-y-auto prose prose-invert max-w-none"
          style={{ minHeight: 200 }} />
      </div>
    </div>
  )
}
