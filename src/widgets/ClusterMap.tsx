import React, { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import { Cluster } from '@/mocks/types'
import 'leaflet/dist/leaflet.css'

interface ClusterMapProps {
  clusters: Cluster[]
  selectedClusterId?: string
  onClusterSelect?: (clusterId: string) => void
}

// Component to fit map bounds to clusters
const FitBounds: React.FC<{ clusters: Cluster[] }> = ({ clusters }) => {
  const map = useMap()

  useEffect(() => {
    if (clusters.length > 0) {
      const bounds = clusters.map(cluster => [cluster.centerLat, cluster.centerLng] as [number, number])
      map.fitBounds(bounds, { padding: [20, 20] })
    }
  }, [clusters, map])

  return null
}

export const ClusterMap: React.FC<ClusterMapProps> = ({
  clusters,
  selectedClusterId,
  onClusterSelect
}) => {
  const mapRef = useRef<any>(null)

  // Default center (Tehran)
  const defaultCenter: [number, number] = [35.6892, 51.3890]

  return (
    <div className="w-full h-full relative">
      <MapContainer
        ref={mapRef}
        center={defaultCenter}
        zoom={6}
        style={{ height: '100%', width: '100%' }}
        className="rounded-lg"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <FitBounds clusters={clusters} />

        {clusters.map((cluster) => {
          const isSelected = selectedClusterId === cluster.id
          const radius = Math.max(8, Math.min(20, cluster.totalDoctors / 5))
          
          return (
            <CircleMarker
              key={cluster.id}
              center={[cluster.centerLat, cluster.centerLng]}
              radius={radius}
              pathOptions={{
                fillColor: cluster.color,
                color: isSelected ? '#ffffff' : cluster.color,
                weight: isSelected ? 3 : 2,
                opacity: 1,
                fillOpacity: 0.7
              }}
              eventHandlers={{
                click: () => onClusterSelect?.(cluster.id)
              }}
            >
              <Popup>
                <div className="text-right" dir="rtl">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {cluster.name}
                  </h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">پزشکان:</span>
                      <span className="font-medium">{cluster.totalDoctors}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">داروخانه‌ها:</span>
                      <span className="font-medium">{cluster.totalPharmacies}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">پتانسیل ماهانه:</span>
                      <span className="font-medium">
                        {(cluster.monthlyPotential / 1000000).toFixed(1)}M تومان
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">رشد میانگین:</span>
                      <span className="font-medium">
                        {cluster.avgGrowthScore.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">تخصص غالب:</span>
                      <span className="font-medium text-xs">
                        {cluster.dominantSpecialty}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-gray-200">
                    <button 
                      className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                      onClick={() => onClusterSelect?.(cluster.id)}
                    >
                      مشاهده جزئیات →
                    </button>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          )
        })}
      </MapContainer>

      {/* Map Legend */}
      <div className="absolute bottom-4 right-4 bg-white dark:bg-dark-surface rounded-lg shadow-lg border border-gray-200 dark:border-dark-border p-3 z-[1000]">
        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
          راهنمای نقشه
        </h4>
        <div className="space-y-2 text-xs">
          <div className="flex items-center space-x-2 space-x-reverse">
            <div className="w-3 h-3 rounded-full bg-primary-500"></div>
            <span className="text-gray-600 dark:text-gray-400">خوشه با پتانسیل بالا</span>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse">
            <div className="w-3 h-3 rounded-full bg-secondary-500"></div>
            <span className="text-gray-600 dark:text-gray-400">خوشه با رشد بالا</span>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span className="text-gray-600 dark:text-gray-400">خوشه با رقابت بالا</span>
          </div>
        </div>
        <div className="mt-2 pt-2 border-t border-gray-200 dark:border-dark-border text-xs text-gray-500 dark:text-gray-400">
          اندازه دایره = تعداد پزشکان
        </div>
      </div>

      {/* Loading overlay */}
      {clusters.length === 0 && (
        <div className="absolute inset-0 bg-gray-100 dark:bg-dark-card rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto mb-2"></div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              در حال بارگذاری نقشه...
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
