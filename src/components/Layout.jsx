import { useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiHome } from 'react-icons/fi'

export default function Layout({ title, children }) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-xl border-b border-bg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <button
            id="btn-back"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface/60 border border-bg text-text-muted hover:text-text hover:bg-bg transition-all duration-300 cursor-pointer"
          >
            <FiArrowLeft className="w-4 h-4" />
            <FiHome className="w-4 h-4" />
          </button>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent">
            {title}
          </h1>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  )
}
