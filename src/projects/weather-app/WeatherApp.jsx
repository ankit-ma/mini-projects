import { useState } from 'react'
import { FiSearch, FiDroplet, FiWind, FiEye, FiSun, FiCloud, FiCloudRain, FiCloudSnow, FiCloudLightning } from 'react-icons/fi'

const ICONS = { Clear: FiSun, Clouds: FiCloud, Rain: FiCloudRain, Drizzle: FiCloudRain, Thunderstorm: FiCloudLightning, Snow: FiCloudSnow }

export default function WeatherApp() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_KEY = '4d8fb5b93d4af21d66a2948710284366' // free demo key

  const search = async () => {
    if (!city.trim()) return
    setLoading(true); setError('')
    try {
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
      if (!res.ok) throw new Error('City not found')
      const data = await res.json()
      setWeather(data)
      const fRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`)
      const fData = await fRes.json()
      const daily = fData.list.filter((_, i) => i % 8 === 0).slice(0, 5)
      setForecast(daily)
    } catch (e) { setError(e.message); setWeather(null); setForecast([]) }
    setLoading(false)
  }

  const Icon = weather ? (ICONS[weather.weather?.[0]?.main] || FiCloud) : FiCloud

  return (
    <div className="max-w-2xl mx-auto">
      {/* Search */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <input value={city} onChange={e => setCity(e.target.value)} onKeyDown={e => e.key === 'Enter' && search()}
            placeholder="Search city..." className="w-full px-5 py-3 pl-12 bg-surface-card border border-bg rounded-2xl text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50" />
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
        </div>
        <button onClick={search} disabled={loading} className="px-6 py-3 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-semibold cursor-pointer hover:shadow-lg hover:shadow-primary/30 transition disabled:opacity-50">
          {loading ? '...' : 'Search'}
        </button>
      </div>

      {error && <div className="text-center text-danger bg-danger/10 rounded-2xl p-4 mb-6">{error}</div>}

      {weather && (
        <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-text">{weather.name}, {weather.sys?.country}</h2>
              <p className="text-text-muted capitalize">{weather.weather?.[0]?.description}</p>
            </div>
            <Icon className="w-16 h-16 text-warning" />
          </div>
          <div className="text-7xl font-bold text-text mb-6">{Math.round(weather.main?.temp)}°C</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              [FiDroplet, 'Humidity', `${weather.main?.humidity}%`],
              [FiWind, 'Wind', `${weather.wind?.speed} m/s`],
              [FiEye, 'Visibility', `${(weather.visibility/1000).toFixed(1)} km`],
              [FiSun, 'Feels Like', `${Math.round(weather.main?.feels_like)}°C`],
            ].map(([I, label, val]) => (
              <div key={label} className="bg-surface rounded-xl p-3 text-center">
                <I className="w-5 h-5 text-text-muted mx-auto mb-1" />
                <div className="text-xs text-text-muted">{label}</div>
                <div className="text-lg font-bold text-text">{val}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {forecast.length > 0 && (
        <div className="bg-surface-card border border-bg rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-text mb-4">5-Day Forecast</h3>
          <div className="grid grid-cols-5 gap-3">
            {forecast.map((d, i) => {
              const I = ICONS[d.weather?.[0]?.main] || FiCloud
              return (
                <div key={i} className="bg-surface rounded-xl p-3 text-center">
                  <div className="text-xs text-text-muted mb-2">{new Date(d.dt*1000).toLocaleDateString('en',{weekday:'short'})}</div>
                  <I className="w-8 h-8 text-warning mx-auto mb-2" />
                  <div className="text-lg font-bold text-text">{Math.round(d.main?.temp)}°</div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {!weather && !error && (
        <div className="text-center py-20 text-text-muted">
          <FiCloudRain className="w-16 h-16 mx-auto mb-4 opacity-30" />
          <p>Search for a city to see the weather</p>
        </div>
      )}
    </div>
  )
}
