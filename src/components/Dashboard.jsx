import { useState, useMemo } from 'react'
import TileCard from './TileCard'
import {
  FiCheckSquare, FiEdit3, FiHash, FiPercent, FiClock, FiCloudRain,
  FiDollarSign, FiMessageCircle, FiImage, FiFolder, FiPlay, FiHelpCircle,
  FiFileText, FiGrid, FiVolume2, FiMic, FiX, FiScissors,
  FiZap, FiTarget, FiSquare, FiLayout, FiAward, FiType,
  FiTrendingUp, FiUser, FiBookOpen, FiCpu, FiMap
} from 'react-icons/fi'

const projectData = [
  { path: 'todo-manager', name: 'ToDo Manager', desc: 'Manage your tasks with categories, priorities and drag-to-reorder', icon: FiCheckSquare, category: 'Productivity', color: 'from-indigo-500 to-purple-600' },
  { path: 'notepad', name: 'Notepad', desc: 'Rich text editor with formatting, save/load and local storage', icon: FiEdit3, category: 'Productivity', color: 'from-emerald-500 to-teal-600' },
  { path: 'basic-calculator', name: 'Basic Calculator', desc: 'Standard arithmetic calculator with keyboard support', icon: FiHash, category: 'Utilities', color: 'from-blue-500 to-cyan-600' },
  { path: 'scientific-calculator', name: 'Scientific Calculator', desc: 'Advanced calculator with trig, log, powers and memory', icon: FiPercent, category: 'Utilities', color: 'from-violet-500 to-fuchsia-600' },
  { path: 'digital-clock', name: 'Digital Clock', desc: 'Real-time clock with stopwatch, timer and timezone support', icon: FiClock, category: 'Utilities', color: 'from-amber-500 to-orange-600' },
  { path: 'weather-app', name: 'Weather App', desc: 'Search weather by city with current conditions and forecast', icon: FiCloudRain, category: 'Utilities', color: 'from-sky-500 to-blue-600' },
  { path: 'currency-converter', name: 'Currency Converter', desc: 'Convert between 150+ world currencies with live rates', icon: FiDollarSign, category: 'Utilities', color: 'from-green-500 to-emerald-600' },
  { path: 'ai-chatbot', name: 'AI Chatbot', desc: 'Interactive chatbot with pattern matching and conversation history', icon: FiMessageCircle, category: 'AI & ML', color: 'from-pink-500 to-rose-600' },
  { path: 'image-editor', name: 'Image Editor', desc: 'Crop, resize, apply filters and adjust brightness/contrast', icon: FiImage, category: 'Media', color: 'from-fuchsia-500 to-pink-600' },
  { path: 'file-explorer', name: 'File Explorer', desc: 'Virtual file system with create, delete, rename and navigation', icon: FiFolder, category: 'Utilities', color: 'from-yellow-500 to-amber-600' },
  { path: 'media-player', name: 'Media Player', desc: 'Audio and video playback with playlist and controls', icon: FiPlay, category: 'Media', color: 'from-red-500 to-orange-600' },
  { path: 'quiz-app', name: 'Quiz App', desc: 'Multiple categories with timer, scoring and answer review', icon: FiHelpCircle, category: 'Education', color: 'from-teal-500 to-cyan-600' },
  { path: 'pdf-viewer', name: 'PDF Viewer', desc: 'Upload and view PDF files with page navigation and zoom', icon: FiFileText, category: 'Media', color: 'from-rose-500 to-red-600' },
  { path: 'excel-viewer', name: 'Excel Viewer', desc: 'Upload and display spreadsheets with sorting and sheet tabs', icon: FiGrid, category: 'Media', color: 'from-lime-500 to-green-600' },
  { path: 'text-to-speech', name: 'Text to Speech', desc: 'Convert text to speech with voice selection and rate controls', icon: FiVolume2, category: 'AI & ML', color: 'from-cyan-500 to-blue-600' },
  { path: 'speech-to-text', name: 'Speech to Text', desc: 'Real-time voice transcription with copy and save results', icon: FiMic, category: 'AI & ML', color: 'from-purple-500 to-indigo-600' },
  { path: 'tic-tac-toe', name: 'Tic Tac Toe', desc: 'Classic game with AI opponent and score tracking', icon: FiX, category: 'Games', color: 'from-indigo-500 to-blue-600' },
  { path: 'rock-paper-scissors', name: 'Rock Paper Scissors', desc: 'Play against the computer with animated choices', icon: FiScissors, category: 'Games', color: 'from-orange-500 to-red-600' },
  { path: 'snake-game', name: 'Snake Game', desc: 'Classic snake with arrow controls, growing and scoring', icon: FiZap, category: 'Games', color: 'from-green-500 to-lime-600' },
  { path: 'pong-game', name: 'Pong Game', desc: 'Classic pong with two-player and AI modes', icon: FiTarget, category: 'Games', color: 'from-blue-500 to-indigo-600' },
  { path: 'tetris-game', name: 'Tetris Game', desc: 'Classic Tetris with piece rotation, line clearing and levels', icon: FiSquare, category: 'Games', color: 'from-violet-500 to-purple-600' },
  { path: 'sudoku-game', name: 'Sudoku Game', desc: 'Generate and solve puzzles with multiple difficulty levels', icon: FiLayout, category: 'Games', color: 'from-teal-500 to-emerald-600' },
  { path: 'chess-game', name: 'Chess Game', desc: 'Two-player chess with move validation and check detection', icon: FiAward, category: 'Games', color: 'from-amber-500 to-yellow-600' },
  { path: 'guess-word', name: 'Guess Word', desc: 'Unscramble words with hints across multiple categories', icon: FiType, category: 'Games', color: 'from-pink-500 to-fuchsia-600' },
  { path: 'guess-number', name: 'Guess Number', desc: 'Number guessing game with hot/cold hints', icon: FiTrendingUp, category: 'Games', color: 'from-sky-500 to-cyan-600' },
  { path: 'hangman', name: 'Hangman', desc: 'Classic hangman with animated drawing and categories', icon: FiUser, category: 'Games', color: 'from-red-500 to-pink-600' },
  { path: 'number-series-puzzle', name: 'Number Series Puzzle', desc: 'Find patterns in number sequences with difficulty levels', icon: FiCpu, category: 'Education', color: 'from-emerald-500 to-green-600' },
  { path: 'resume-builder', name: 'Resume Builder', desc: 'Build professional resumes with templates and PDF export', icon: FiBookOpen, category: 'Productivity', color: 'from-indigo-500 to-violet-600' },
  { path: 'world-heritage-map', name: 'World Heritage Map', desc: 'Interactive map of world heritage sites and capitals', icon: FiMap, category: 'Education', color: 'from-blue-500 to-sky-600' },
]

const categories = ['All', 'Utilities', 'Productivity', 'Games', 'Media', 'AI & ML', 'Education']

export default function Dashboard() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = useMemo(() => {
    return projectData.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.desc.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [search, activeCategory])

  return (
    <div className="min-h-screen bg-bg">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute -bottom-40 right-1/3 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="pt-12 pb-8 px-4 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/30">
              <FiZap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Semi-Projects
            </h1>
          </div>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            A collection of <span className="text-primary-light font-semibold">{projectData.length}</span> mini projects built for undergraduate students.
            Click any tile to explore!
          </p>
        </header>

        {/* Search & Filter */}
        <div className="max-w-6xl mx-auto px-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 w-full md:max-w-md">
              <input
                id="search-projects"
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-5 py-3 pl-12 bg-surface/60 backdrop-blur-xl border border-bg rounded-2xl text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  id={`filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30'
                      : 'bg-surface/40 text-text-muted hover:bg-bg hover:text-text border border-bg'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Project Grid */}
        <div className="max-w-7xl mx-auto px-4 pb-16">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-text-muted text-xl">No projects found matching your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((project, index) => (
                <TileCard key={project.path} project={project} index={index} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-bg">
          <p className="text-text-muted text-sm">
            Semi-Projects &mdash; Built with React + Vite + TailwindCSS
          </p>
        </footer>
      </div>
    </div>
  )
}
