import { useState, useRef } from 'react'
import { FiUpload, FiRotateCw, FiSun, FiDroplet, FiDownload } from 'react-icons/fi'

export default function ImageEditor() {
  const [image, setImage] = useState(null)
  const [filters, setFilters] = useState({ brightness: 100, contrast: 100, saturate: 100, blur: 0, grayscale: 0, sepia: 0, hueRotate: 0 })
  const [rotation, setRotation] = useState(0)
  const canvasRef = useRef(null)
  const imgRef = useRef(null)

  const handleUpload = (e) => {
    const file = e.target.files[0]
    if (file) { const url = URL.createObjectURL(file); setImage(url); setFilters({ brightness: 100, contrast: 100, saturate: 100, blur: 0, grayscale: 0, sepia: 0, hueRotate: 0 }); setRotation(0) }
  }

  const updateFilter = (key, val) => setFilters(p => ({ ...p, [key]: val }))
  const filterStr = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturate}%) blur(${filters.blur}px) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%) hue-rotate(${filters.hueRotate}deg)`

  const download = () => {
    if (!imgRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const img = imgRef.current
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight
    ctx.filter = filterStr
    ctx.translate(canvas.width / 2, canvas.height / 2)
    ctx.rotate((rotation * Math.PI) / 180)
    ctx.drawImage(img, -canvas.width / 2, -canvas.height / 2)
    const link = document.createElement('a'); link.download = 'edited-image.png'; link.href = canvas.toDataURL(); link.click()
  }

  const reset = () => { setFilters({ brightness: 100, contrast: 100, saturate: 100, blur: 0, grayscale: 0, sepia: 0, hueRotate: 0 }); setRotation(0) }

  const sliders = [
    ['Brightness', 'brightness', 0, 200, '%', FiSun],
    ['Contrast', 'contrast', 0, 200, '%', FiDroplet],
    ['Saturation', 'saturate', 0, 200, '%', FiDroplet],
    ['Blur', 'blur', 0, 20, 'px', FiDroplet],
    ['Grayscale', 'grayscale', 0, 100, '%', FiDroplet],
    ['Sepia', 'sepia', 0, 100, '%', FiDroplet],
    ['Hue Rotate', 'hueRotate', 0, 360, '°', FiRotateCw],
  ]

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="lg:flex-1">
        {!image ? (
          <label className="flex flex-col items-center justify-center h-96 bg-surface-card border-2 border-dashed border-bg rounded-3xl cursor-pointer hover:border-primary/50 transition">
            <FiUpload className="w-12 h-12 text-text-muted mb-4" />
            <p className="text-text-muted">Click to upload an image</p>
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </label>
        ) : (
          <div className="bg-surface-card border border-bg rounded-3xl p-4 overflow-hidden">
            <img ref={imgRef} src={image} alt="Edit" style={{ filter: filterStr, transform: `rotate(${rotation}deg)` }}
              className="w-full max-h-[500px] object-contain rounded-2xl transition-all duration-300" />
          </div>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      {image && (
        <div className="lg:w-72 space-y-3">
          <div className="bg-surface-card border border-bg rounded-2xl p-4">
            <div className="flex gap-2 mb-4">
              <button onClick={() => setRotation(r => r + 90)} className="flex-1 py-2 rounded-xl bg-bg text-text-muted hover:bg-bg-light text-sm cursor-pointer flex items-center justify-center gap-1"><FiRotateCw className="w-3 h-3" /> Rotate</button>
              <button onClick={reset} className="flex-1 py-2 rounded-xl bg-bg text-text-muted hover:bg-bg-light text-sm cursor-pointer">Reset</button>
            </div>
            {sliders.map(([label, key, min, max, unit]) => (
              <div key={key} className="mb-3">
                <div className="flex justify-between text-xs text-text-muted mb-1"><span>{label}</span><span>{filters[key]}{unit}</span></div>
                <input type="range" min={min} max={max} value={filters[key]} onChange={e => updateFilter(key, Number(e.target.value))}
                  className="w-full h-1.5 rounded-full appearance-none bg-bg accent-primary cursor-pointer" />
              </div>
            ))}
            <button onClick={download} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold cursor-pointer flex items-center justify-center gap-2 mt-4">
              <FiDownload className="w-4 h-4" /> Download
            </button>
            <label className="block w-full py-2.5 rounded-xl bg-bg text-text-muted text-center text-sm cursor-pointer hover:bg-bg-light mt-2">
              Change Image <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            </label>
          </div>
        </div>
      )}
    </div>
  )
}
