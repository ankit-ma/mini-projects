import { useState } from 'react'
import { FiUpload, FiArrowUp, FiArrowDown } from 'react-icons/fi'

export default function ExcelViewer() {
  const [workbook, setWorkbook] = useState(null)
  const [sheets, setSheets] = useState([])
  const [activeSheet, setActiveSheet] = useState('')
  const [data, setData] = useState([])
  const [sortCol, setSortCol] = useState(null)
  const [sortDir, setSortDir] = useState('asc')

  const handleUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const XLSX = await import('xlsx')
    const buf = await file.arrayBuffer()
    const wb = XLSX.read(buf)
    setWorkbook(wb)
    setSheets(wb.SheetNames)
    loadSheet(wb, wb.SheetNames[0])
  }

  const loadSheet = (wb, name) => {
    const XLSX = window.XLSX || { utils: { sheet_to_json: () => [] } }
    import('xlsx').then(X => {
      const sheet = wb.Sheets[name]
      const json = X.utils.sheet_to_json(sheet, { header: 1 })
      setData(json)
      setActiveSheet(name)
      setSortCol(null)
    })
  }

  const sort = (colIdx) => {
    const dir = sortCol === colIdx && sortDir === 'asc' ? 'desc' : 'asc'
    setSortCol(colIdx); setSortDir(dir)
    const header = data[0]
    const rows = [...data.slice(1)].sort((a, b) => {
      const va = a[colIdx] ?? '', vb = b[colIdx] ?? ''
      if (typeof va === 'number' && typeof vb === 'number') return dir === 'asc' ? va - vb : vb - va
      return dir === 'asc' ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va))
    })
    setData([header, ...rows])
  }

  return (
    <div className="max-w-5xl mx-auto">
      {!workbook ? (
        <label className="flex flex-col items-center justify-center h-96 bg-surface-card border-2 border-dashed border-bg rounded-3xl cursor-pointer hover:border-primary/50 transition">
          <FiUpload className="w-12 h-12 text-text-muted mb-4" />
          <p className="text-text-muted">Click to upload an Excel file (.xlsx, .xls, .csv)</p>
          <input type="file" accept=".xlsx,.xls,.csv" onChange={handleUpload} className="hidden" />
        </label>
      ) : (
        <div className="bg-surface-card border border-bg rounded-3xl overflow-hidden">
          {/* Sheet tabs */}
          <div className="flex items-center gap-1 px-4 py-2 bg-surface border-b border-bg overflow-x-auto">
            {sheets.map(s => (
              <button key={s} onClick={() => loadSheet(workbook, s)}
                className={`px-4 py-1.5 rounded-lg text-sm cursor-pointer transition ${activeSheet === s ? 'bg-primary/20 text-primary-light' : 'text-text-muted hover:bg-bg'}`}>{s}</button>
            ))}
            <div className="flex-1" />
            <label className="px-3 py-1.5 rounded-lg bg-bg text-text-muted text-sm cursor-pointer hover:bg-bg-light">
              Change <input type="file" accept=".xlsx,.xls,.csv" onChange={handleUpload} className="hidden" />
            </label>
          </div>
          {/* Table */}
          <div className="overflow-auto" style={{ maxHeight: '70vh' }}>
            {data.length > 0 && (
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-surface z-10">
                  <tr>
                    {(data[0] || []).map((h, i) => (
                      <th key={i} onClick={() => sort(i)} className="px-4 py-3 text-left font-medium text-text-muted border-b border-bg cursor-pointer hover:bg-bg whitespace-nowrap">
                        <span className="flex items-center gap-1">{h ?? `Col ${i+1}`}
                          {sortCol === i && (sortDir === 'asc' ? <FiArrowUp className="w-3 h-3" /> : <FiArrowDown className="w-3 h-3" />)}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.slice(1).map((row, ri) => (
                    <tr key={ri} className="hover:bg-bg border-b border-white/3">
                      {(data[0] || []).map((_, ci) => (
                        <td key={ci} className="px-4 py-2 text-text whitespace-nowrap">{row[ci] ?? ''}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <div className="px-4 py-2 bg-surface text-xs text-text-muted">{data.length - 1} rows × {(data[0] || []).length} columns</div>
        </div>
      )}
    </div>
  )
}
