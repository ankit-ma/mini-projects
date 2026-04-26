import { useState, useRef, useEffect } from 'react'
import { FiUpload, FiChevronLeft, FiChevronRight, FiZoomIn, FiZoomOut } from 'react-icons/fi'

export default function PdfViewer() {
  const [file, setFile] = useState(null)
  const [pages, setPages] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [loading, setLoading] = useState(false)
  const canvasRef = useRef(null)

  const handleUpload = async (e) => {
    const f = e.target.files[0]
    if (!f) return
    setLoading(true)
    try {
      const pdfjsLib = await import('pdfjs-dist')
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`
      const data = await f.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({ data }).promise
      setFile(pdf)
      setPages(Array.from({ length: pdf.numPages }, (_, i) => i + 1))
      setCurrentPage(1)
      renderPage(pdf, 1, zoom)
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }

  const renderPage = async (pdf, num, z) => {
    const page = await pdf.getPage(num)
    const viewport = page.getViewport({ scale: z * 1.5 })
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.height = viewport.height
    canvas.width = viewport.width
    await page.render({ canvasContext: ctx, viewport }).promise
  }

  useEffect(() => { if (file) renderPage(file, currentPage, zoom) }, [currentPage, zoom])

  const prev = () => { if (currentPage > 1) setCurrentPage(p => p - 1) }
  const next = () => { if (currentPage < pages.length) setCurrentPage(p => p + 1) }

  return (
    <div className="max-w-4xl mx-auto">
      {!file ? (
        <label className="flex flex-col items-center justify-center h-96 bg-surface-card border-2 border-dashed border-bg rounded-3xl cursor-pointer hover:border-primary/50 transition">
          <FiUpload className="w-12 h-12 text-text-muted mb-4" />
          <p className="text-text-muted">Click to upload a PDF file</p>
          <input type="file" accept=".pdf" onChange={handleUpload} className="hidden" />
        </label>
      ) : (
        <div className="bg-surface-card border border-bg rounded-3xl overflow-hidden">
          {/* Toolbar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-bg bg-surface">
            <div className="flex items-center gap-2">
              <button onClick={prev} disabled={currentPage <= 1} className="p-2 rounded-lg hover:bg-bg-light text-text-muted cursor-pointer disabled:opacity-30"><FiChevronLeft /></button>
              <span className="text-sm text-text">{currentPage} / {pages.length}</span>
              <button onClick={next} disabled={currentPage >= pages.length} className="p-2 rounded-lg hover:bg-bg-light text-text-muted cursor-pointer disabled:opacity-30"><FiChevronRight /></button>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setZoom(z => Math.max(0.5, z - 0.25))} className="p-2 rounded-lg hover:bg-bg-light text-text-muted cursor-pointer"><FiZoomOut /></button>
              <span className="text-sm text-text-muted w-14 text-center">{Math.round(zoom * 100)}%</span>
              <button onClick={() => setZoom(z => Math.min(3, z + 0.25))} className="p-2 rounded-lg hover:bg-bg-light text-text-muted cursor-pointer"><FiZoomIn /></button>
            </div>
            <label className="px-3 py-1.5 rounded-lg bg-bg text-text-muted text-sm cursor-pointer hover:bg-bg-light">
              Change File <input type="file" accept=".pdf" onChange={handleUpload} className="hidden" />
            </label>
          </div>
          {/* Canvas */}
          <div className="overflow-auto bg-gray-800/50 flex justify-center p-4" style={{ maxHeight: '70vh' }}>
            {loading ? <p className="text-text-muted py-20">Loading...</p> : <canvas ref={canvasRef} className="shadow-2xl" />}
          </div>
        </div>
      )}
    </div>
  )
}
