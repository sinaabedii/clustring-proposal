import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '@/shared/stores/useAppStore'
import { Card } from '@/shared/components/Card'
import { Button } from '@/shared/components/Button'
import { ClusterMap } from '@/widgets/ClusterMap'
import { ChartContainer } from '@/widgets/ChartContainer'
import { LoadingSpinner } from '@/shared/components/LoadingSpinner'
import { 
  IconUsers, 
  IconDownload, 
  IconRefresh,
  IconMapPin,
  IconChartBar,
  IconTarget
} from '@tabler/icons-react'
import type { Cluster } from '@/mocks/types'

export const Clustering: React.FC = () => {
  const { 
    clusters, 
    doctors, 
    pharmacies, 
    loading, 
    regenerateData
  } = useAppStore()
  
  const [selectedCluster, setSelectedCluster] = useState<Cluster | null>(null)
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [competitionRange, setCompetitionRange] = useState<[number, number]>([0, 100])
  const [growthRange, setGrowthRange] = useState<[number, number]>([0, 100])
  
  // Calculate clustering metrics
  const clusteringMetrics = useMemo(() => {
    if (clusters.length === 0) {
      return {
        totalClusters: 0,
        avgSilhouetteScore: 0,
        totalPotential: 0,
        avgClusterSize: 0,
        bestCluster: null
      }
    }
    
    const avgSilhouetteScore = clusters.reduce((sum, cluster) => sum + cluster.silhouetteScore, 0) / clusters.length
    const totalPotential = clusters.reduce((sum, cluster) => sum + cluster.monthlyPotential, 0)
    const avgClusterSize = clusters.reduce((sum, cluster) => sum + cluster.totalDoctors + cluster.totalPharmacies, 0) / clusters.length
    const bestCluster = clusters.reduce((best, cluster) => 
      cluster.monthlyPotential > best.monthlyPotential ? cluster : best
    )
    
    return {
      totalClusters: clusters.length,
      avgSilhouetteScore,
      totalPotential,
      avgClusterSize,
      bestCluster
    }
  }, [clusters])

  // Filter clusters based on ranges
  const filteredClusters = useMemo(() => {
    return clusters.filter(cluster => {
      const competitionScore = cluster.avgCompetitiveIndex || 50
      const growthScore = cluster.avgGrowthScore || 50
      
      return competitionScore >= competitionRange[0] && 
             competitionScore <= competitionRange[1] &&
             growthScore >= growthRange[0] && 
             growthScore <= growthRange[1]
    })
  }, [clusters, competitionRange, growthRange])

  const downloadTargetList = () => {
    // Create CSV content for clusters
    const csvContent = [
      ['Cluster ID', 'Name', 'City', 'Doctors', 'Pharmacies', 'Monthly Potential', 'Growth Score'].join(','),
      ...filteredClusters.map(cluster => [
        cluster.id,
        `"${cluster.name}"`,
        `"${cluster.dominantCity}"`,
        cluster.totalDoctors,
        cluster.totalPharmacies,
        cluster.monthlyPotential,
        cluster.avgGrowthScore.toFixed(1)
      ].join(','))
    ].join('\n')
    
    // Download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `cluster-list-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
  }
  
  const regenerateClusters = async () => {
    setIsRegenerating(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate processing
      regenerateData()
    } finally {
      setIsRegenerating(false)
    }
  }
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            در حال بارگذاری داده‌های خوشه‌بندی...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          خوشه‌بندی پزشکان و داروخانه‌ها
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          تحلیل و دسته‌بندی هوشمند پزشکان و داروخانه‌ها بر اساس الگوریتم K-Means
        </p>
      </motion.div>

      {/* Clustering Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        <Card>
          <div className="flex items-center">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <IconTarget className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="mr-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">تعداد خوشه‌ها</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {clusteringMetrics.totalClusters}
              </p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <IconChartBar className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div className="mr-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">امتیاز Silhouette</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {clusteringMetrics.avgSilhouetteScore.toFixed(3)}
              </p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <IconUsers className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="mr-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">میانگین اندازه خوشه</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {Math.round(clusteringMetrics.avgClusterSize)}
              </p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <IconMapPin className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div className="mr-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">بهترین خوشه</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {clusteringMetrics.bestCluster?.name || 'نامشخص'}
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Filters and Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Card>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
              فیلترها و عملیات
            </h3>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
              <Button 
                variant="outline"
                icon={<IconDownload className="w-4 h-4" />}
                onClick={downloadTargetList}
                className="w-full sm:w-auto"
              >
                دانلود لیست هدف
              </Button>
              <Button 
                variant="primary"
                icon={<IconRefresh className="w-4 h-4" />}
                onClick={regenerateClusters}
                loading={isRegenerating}
                className="w-full sm:w-auto"
              >
                تولید مجدد
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                محدوده شاخص رقابت: {competitionRange[0]} - {competitionRange[1]}
              </label>
              <div className="px-2 sm:px-3">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={competitionRange[0]}
                  onChange={(e) => setCompetitionRange([parseInt(e.target.value), competitionRange[1]])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={competitionRange[1]}
                  onChange={(e) => setCompetitionRange([competitionRange[0], parseInt(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 mt-2"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                محدوده امتیاز رشد: {growthRange[0]} - {growthRange[1]}
              </label>
              <div className="px-2 sm:px-3">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={growthRange[0]}
                  onChange={(e) => setGrowthRange([parseInt(e.target.value), growthRange[1]])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={growthRange[1]}
                  onChange={(e) => setGrowthRange([growthRange[0], parseInt(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 mt-2"
                />
              </div>
            </div>
          </div>
          
          <div className="text-sm text-gray-600 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-dark-border">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>پزشکان: {doctors.length}</div>
              <div>داروخانه‌ها: {pharmacies.length}</div>
              <div>خوشه‌های فیلتر شده: {filteredClusters.length}</div>
              <div>کل خوشه‌ها: {clusters.length}</div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
        {/* Cluster List */}
        <div className="xl:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <Card>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                لیست خوشه‌ها ({filteredClusters.length})
              </h3>
              <div className="space-y-3 sm:space-y-4 max-h-80 sm:max-h-96 overflow-y-auto">
                {filteredClusters.map((cluster, index) => (
                  <motion.div
                    key={cluster.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedCluster(cluster)}
                    className={`p-3 sm:p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                      selectedCluster?.id === cluster.id
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-2 sm:gap-0 mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm sm:text-base">
                          {cluster.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                          {cluster.dominantSpecialty} - {cluster.dominantCity}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {(cluster.monthlyPotential / 1000000).toFixed(1)}M تومان
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          پتانسیل ماهانه
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
                      <div>
                        <div className="text-base sm:text-lg font-bold text-blue-600 dark:text-blue-400">
                          {cluster.totalDoctors}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">پزشک</div>
                      </div>
                      <div>
                        <div className="text-base sm:text-lg font-bold text-green-600 dark:text-green-400">
                          {cluster.totalPharmacies}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">داروخانه</div>
                      </div>
                      <div>
                        <div className="text-base sm:text-lg font-bold text-purple-600 dark:text-purple-400">
                          {cluster.avgGrowthScore.toFixed(1)}%
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">رشد</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 sm:space-y-6">
          {/* Selected Cluster Details */}
          {selectedCluster && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                  جزئیات خوشه
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">نام:</span>
                    <span className="font-medium text-gray-900 dark:text-white text-sm">
                      {selectedCluster.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">شهر غالب:</span>
                    <span className="font-medium text-gray-900 dark:text-white text-sm">
                      {selectedCluster.dominantCity}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">تخصص غالب:</span>
                    <span className="font-medium text-gray-900 dark:text-white text-sm">
                      {selectedCluster.dominantSpecialty}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">امتیاز Silhouette:</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {selectedCluster.silhouetteScore.toFixed(3)}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Cluster Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <Card>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                نقشه خوشه‌ها
              </h3>
              <div className="h-48 sm:h-64 rounded-lg overflow-hidden">
                <ClusterMap 
                  clusters={filteredClusters} 
                  selectedClusterId={selectedCluster?.id}
                  onClusterSelect={(clusterId: string) => {
                    const cluster = filteredClusters.find(c => c.id === clusterId)
                    setSelectedCluster(cluster || null)
                  }}
                />
              </div>
            </Card>
          </motion.div>

          {/* Performance Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.6 }}
          >
            <Card>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                عملکرد خوشه‌ها
              </h3>
              <div className="overflow-x-auto">
                <ChartContainer
                  type="bar"
                  data={filteredClusters.slice(0, 5).map(cluster => ({
                    name: cluster.name.split(' - ')[1] || cluster.name,
                    value: cluster.monthlyPotential / 1000000,
                    doctors: cluster.totalDoctors,
                    pharmacies: cluster.totalPharmacies
                  }))}
                  height={180}
                />
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
