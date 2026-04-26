import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default Leaflet icons in React/Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const createEmojiIcon = (emoji) => new L.DivIcon({
  className: 'custom-emoji-icon bg-transparent border-0',
  html: `<div style="font-size: 28px; line-height: 28px; text-align: center; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3));">${emoji}</div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 30],
  popupAnchor: [0, -30]
})

const HERITAGE_SITES = [
  {
    id: 1,
    name: 'Taj Mahal',
    country: 'India',
    capital: 'New Delhi',
    coordinates: [27.1751, 78.0421],
    emoji: '🕌',
    description: 'An immense mausoleum of white marble, built in Agra between 1631 and 1648 by order of the Mughal emperor Shah Jahan.',
    year: 1983
  },
  {
    id: 2,
    name: 'Colosseum',
    country: 'Italy',
    capital: 'Rome',
    coordinates: [41.8902, 12.4922],
    emoji: '🏛️',
    description: 'The largest ancient amphitheatre ever built, and is still the largest standing amphitheatre in the world today.',
    year: 1980
  },
  {
    id: 3,
    name: 'Machu Picchu',
    country: 'Peru',
    capital: 'Lima',
    coordinates: [-13.1631, -72.5450],
    emoji: '⛰️',
    description: 'A 15th-century Inca citadel set high in the Andes Mountains in Peru, above the Urubamba River valley.',
    year: 1983
  },
  {
    id: 4,
    name: 'Great Wall of China',
    country: 'China',
    capital: 'Beijing',
    coordinates: [40.4319, 116.5704],
    emoji: '🧱',
    description: 'A series of fortifications that were built across the historical northern borders of ancient Chinese states.',
    year: 1987
  },
  {
    id: 5,
    name: 'Pyramids of Giza',
    country: 'Egypt',
    capital: 'Cairo',
    coordinates: [29.9792, 31.1342],
    emoji: '🔺',
    description: 'The oldest and largest of the pyramids in the Giza pyramid complex bordering present-day El Giza, Egypt.',
    year: 1979
  },
  {
    id: 6,
    name: 'Statue of Liberty',
    country: 'USA',
    capital: 'Washington, D.C.',
    coordinates: [40.6892, -74.0445],
    emoji: '🗽',
    description: 'A colossal neoclassical sculpture on Liberty Island in New York Harbor within New York City.',
    year: 1984
  },
  {
    id: 7,
    name: 'Sydney Opera House',
    country: 'Australia',
    capital: 'Canberra',
    coordinates: [-33.8568, 151.2153],
    emoji: '🎭',
    description: 'A multi-venue performing arts centre in Sydney. Located on the banks of Sydney Harbour.',
    year: 2007
  }
]

// Component to programmatically fly to a location
const MapController = ({ center }) => {
  const map = useMap()
  map.flyTo(center, 5, { duration: 1.5 })
  return null
}

export default function WorldHeritageMap() {
  const [activeSite, setActiveSite] = useState(null)
  const [center, setCenter] = useState([20, 0])

  const handleSelect = (site) => {
    setActiveSite(site)
    setCenter(site.coordinates)
  }

  return (
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
      {/* Sidebar List */}
      <div className="w-full md:w-1/3 bg-surface-card border border-bg rounded-3xl p-5 shadow-xl flex flex-col h-[600px]">
        <h2 className="text-xl font-bold text-text mb-2">World Heritages</h2>
        <p className="text-sm text-text-muted mb-4 pb-4 border-b border-bg">Discover UNESCO sites across the globe.</p>
        
        <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2">
          {HERITAGE_SITES.map(site => (
            <button
              key={site.id}
              onClick={() => handleSelect(site)}
              className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${activeSite?.id === site.id ? 'bg-primary/10 border-primary shadow-sm' : 'bg-surface border-bg hover:border-primary/50'}`}
            >
              <div className="flex items-center gap-3 mb-1">
                <span className="text-2xl">{site.emoji}</span>
                <div>
                  <h3 className="font-semibold text-text">{site.name}</h3>
                  <p className="text-xs text-text-muted">{site.country} (Cap: {site.capital})</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Map Container */}
      <div className="w-full md:w-2/3 bg-surface-card border border-bg rounded-3xl overflow-hidden shadow-xl h-[600px] relative z-0">
        <MapContainer center={center} zoom={2} scrollWheelZoom={true} className="w-full h-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {activeSite && <MapController center={center} />}
          
          {HERITAGE_SITES.map(site => (
            <Marker 
              key={site.id} 
              position={site.coordinates} 
              icon={createEmojiIcon(site.emoji)}
              eventHandlers={{ click: () => handleSelect(site) }}
            >
              <Popup className="custom-popup">
                <div className="p-1 min-w-[200px]">
                  <h3 className="font-bold text-lg mb-1">{site.name} {site.emoji}</h3>
                  <div className="text-xs text-primary-dark font-medium mb-2 border-b pb-2">{site.country} • Capital: {site.capital}</div>
                  <p className="text-sm text-gray-600 mb-2">{site.description}</p>
                  <span className="inline-block bg-primary/10 text-primary-dark text-xs px-2 py-1 rounded-md font-semibold">UNESCO: {site.year}</span>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  )
}
