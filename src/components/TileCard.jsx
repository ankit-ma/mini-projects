import { useNavigate } from 'react-router-dom'

export default function TileCard({ project, index }) {
  const navigate = useNavigate()
  const Icon = project.icon

  return (
    <button
      id={`tile-${project.path}`}
      onClick={() => navigate(`/project/${project.path}`)}
      className="group relative bg-surface-card backdrop-blur-xl border border-bg rounded-2xl p-6 text-left transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 cursor-pointer overflow-hidden"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Gradient overlay on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />

      {/* Icon */}
      <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-6 h-6 text-white" />
      </div>

      {/* Content */}
      <div className="relative">
        <h3 className="text-lg font-semibold text-text mb-1 transition-colors">
          {project.name}
        </h3>
        <p className="text-sm text-text-muted leading-relaxed line-clamp-2">
          {project.desc}
        </p>
      </div>

      {/* Category badge */}
      <div className="relative mt-4">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-bg text-text-muted border border-bg">
          {project.category}
        </span>
      </div>

      {/* Arrow indicator */}
      <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
        <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </button>
  )
}
