import { useState } from 'react'
import { FiFolder, FiFile, FiChevronRight, FiPlus, FiTrash2, FiEdit2, FiFolderPlus } from 'react-icons/fi'

const initialFS = {
  id: 'root', name: 'Root', type: 'folder', children: [
    { id: '1', name: 'Documents', type: 'folder', children: [
      { id: '1a', name: 'Resume.pdf', type: 'file', size: '245 KB' },
      { id: '1b', name: 'Notes.txt', type: 'file', size: '12 KB' },
    ]},
    { id: '2', name: 'Images', type: 'folder', children: [
      { id: '2a', name: 'photo.jpg', type: 'file', size: '1.2 MB' },
    ]},
    { id: '3', name: 'readme.md', type: 'file', size: '4 KB' },
  ]
}

export default function FileExplorer() {
  const [fs, setFs] = useState(initialFS)
  const [path, setPath] = useState(['root'])
  const [selected, setSelected] = useState(null)
  const [renaming, setRenaming] = useState(null)
  const [renameVal, setRenameVal] = useState('')

  const getNode = (root, pathArr) => {
    let node = root
    for (let i = 1; i < pathArr.length; i++) {
      node = node.children?.find(c => c.id === pathArr[i])
      if (!node) return root
    }
    return node
  }

  const current = getNode(fs, path)
  const items = current.children || []

  const navigate = (item) => {
    if (item.type === 'folder') { setPath(p => [...p, item.id]); setSelected(null) }
    else setSelected(item.id)
  }

  const goTo = (index) => { setPath(p => p.slice(0, index + 1)); setSelected(null) }

  const updateFS = (root, pathArr, updater) => {
    const clone = JSON.parse(JSON.stringify(root))
    let node = clone
    for (let i = 1; i < pathArr.length; i++) node = node.children.find(c => c.id === pathArr[i])
    updater(node)
    return clone
  }

  const addItem = (type) => {
    const name = type === 'folder' ? 'New Folder' : 'New File.txt'
    setFs(updateFS(fs, path, (node) => {
      if (!node.children) node.children = []
      node.children.push({ id: String(Date.now()), name, type, ...(type === 'file' ? { size: '0 KB' } : { children: [] }) })
    }))
  }

  const deleteItem = (id) => {
    setFs(updateFS(fs, path, (node) => { node.children = node.children.filter(c => c.id !== id) }))
    if (selected === id) setSelected(null)
  }

  const startRename = (item) => { setRenaming(item.id); setRenameVal(item.name) }
  const doRename = () => {
    if (renameVal.trim()) setFs(updateFS(fs, path, (node) => { const c = node.children.find(c => c.id === renaming); if (c) c.name = renameVal.trim() }))
    setRenaming(null)
  }

  const breadcrumbs = path.map((id, i) => {
    const node = getNode(fs, path.slice(0, i + 1))
    return { id, name: node.name, index: i }
  })

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl overflow-hidden shadow-2xl">
        {/* Toolbar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-bg bg-surface">
          <button onClick={() => addItem('file')} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-bg text-text-muted hover:bg-bg-light text-sm cursor-pointer"><FiPlus className="w-3 h-3" /> File</button>
          <button onClick={() => addItem('folder')} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-bg text-text-muted hover:bg-bg-light text-sm cursor-pointer"><FiFolderPlus className="w-3 h-3" /> Folder</button>
        </div>

        {/* Breadcrumbs */}
        <div className="flex items-center gap-1 px-4 py-2 bg-surface text-sm overflow-x-auto">
          {breadcrumbs.map((b, i) => (
            <span key={b.id} className="flex items-center gap-1">
              {i > 0 && <FiChevronRight className="w-3 h-3 text-text-muted" />}
              <button onClick={() => goTo(b.index)} className="text-text-muted hover:text-primary-light cursor-pointer">{b.name}</button>
            </span>
          ))}
        </div>

        {/* File list */}
        <div className="divide-y divide-white/5 max-h-96 overflow-y-auto">
          {items.length === 0 ? (
            <div className="text-center py-12 text-text-muted">Empty folder</div>
          ) : items.sort((a, b) => (a.type === b.type ? a.name.localeCompare(b.name) : a.type === 'folder' ? -1 : 1)).map(item => (
            <div key={item.id} onDoubleClick={() => navigate(item)} onClick={() => setSelected(item.id)}
              className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition ${selected === item.id ? 'bg-primary/10' : 'hover:bg-bg'}`}>
              {item.type === 'folder' ? <FiFolder className="w-5 h-5 text-warning shrink-0" /> : <FiFile className="w-5 h-5 text-text-muted shrink-0" />}
              {renaming === item.id ? (
                <input value={renameVal} onChange={e => setRenameVal(e.target.value)} onBlur={doRename} onKeyDown={e => e.key === 'Enter' && doRename()} autoFocus
                  className="flex-1 bg-surface border border-primary/50 rounded px-2 py-0.5 text-text text-sm focus:outline-none" />
              ) : (
                <span className="flex-1 text-sm text-text">{item.name}</span>
              )}
              {item.size && <span className="text-xs text-text-muted">{item.size}</span>}
              <button onClick={e => { e.stopPropagation(); startRename(item) }} className="p-1 rounded hover:bg-bg-light text-text-muted cursor-pointer"><FiEdit2 className="w-3.5 h-3.5" /></button>
              <button onClick={e => { e.stopPropagation(); deleteItem(item.id) }} className="p-1 rounded hover:bg-danger/20 text-danger/60 cursor-pointer"><FiTrash2 className="w-3.5 h-3.5" /></button>
            </div>
          ))}
        </div>

        <div className="px-4 py-2 bg-surface text-xs text-text-muted">{items.length} items</div>
      </div>
    </div>
  )
}
