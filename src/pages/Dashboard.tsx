import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '@/shared/stores/useAppStore'
import { KPICard } from '@/widgets/KPICard'
import { ClusterMap } from '@/widgets/ClusterMap'
import { ChartContainer } from '@/widgets/ChartContainer'
import { QuickActions } from '@/widgets/QuickActions'
import { Card } from '@/shared/components/Card'
import { LoadingSpinner } from '@/shared/components/LoadingSpinner'
import {
  IconTrendingUp,
  IconCurrencyDollar,
  IconTarget,
  IconChartLine
} from '@tabler/icons-react'

export const Dashboard: React.FC = () => {
  const { t } = useTranslation()
  const { 
    loading, 
    error, 
    doctors,
    clusters,
    initializeData
  } = useAppStore()

  useEffect(() => {
    if (doctors.length === 0) {
      initializeData()
    }
  }, [doctors.length, initializeData])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            در حال بارگذاری داده‌ها...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <Card className="text-center max-w-md">
          <div className="text-red-500 mb-4">
            <IconTarget className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            خطا در بارگذاری داده‌ها
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {error}
          </p>
          <button
            onClick={initializeData}
            className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            تلاش مجدد
          </button>
        </Card>
      </div>
    )
  }

  // Calculate dashboard metrics
  const totalClusters = clusters.length
  const monthlyRevenue = clusters.reduce((sum, cluster) => sum + cluster.monthlyPotential, 0)
  const avgGrowthScore = doctors.length > 0 
    ? doctors.reduce((sum, doctor) => sum + doctor.growthScore, 0) / doctors.length 
    : 0
  const lastCampaignROI = 2.3 // Mock value

  return (
    <div className="space-y-6">
      {/* Cluster Map */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.6 }}
      >
        <Card>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
            نقشه خوشه‌ها
          </h3>
          <div className="h-64 sm:h-80 lg:h-96 rounded-lg overflow-hidden">
            <ClusterMap clusters={clusters} />
          </div>
        </Card>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        <KPICard
          title={t('dashboard.totalClusters')}
          value={totalClusters.toString()}
          change={12}
          trend="up"
          icon={<IconTarget className="w-6 h-6" />}
          color="blue"
        />
        <KPICard
          title={t('dashboard.monthlyRevenue')}
          value={`${(monthlyRevenue / 1000000000).toFixed(1)}B`}
          change={8.5}
          trend="up"
          icon={<IconCurrencyDollar className="w-6 h-6" />}
          color="green"
          unit="تومان"
        />
        <KPICard
          title={t('dashboard.lastCampaignROI')}
          value={`${lastCampaignROI}x`}
          change={-2.1}
          trend="down"
          icon={<IconChartLine className="w-6 h-6" />}
          color="purple"
        />
        <KPICard
          title={t('dashboard.avgRxGrowth')}
          value={`${avgGrowthScore.toFixed(1)}%`}
          change={5.3}
          trend="up"
          icon={<IconTrendingUp className="w-6 h-6" />}
          color="orange"
        />
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
        {/* Charts Section */}
        <div className="xl:col-span-2 space-y-4 sm:space-y-6">
          {/* Performance Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <Card>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                مقایسه عملکرد خوشه‌ها
              </h3>
              <div className="overflow-x-auto">
                <ChartContainer
                  type="bar"
                  data={clusters.slice(0, 8).map(cluster => ({
                    name: cluster.name,
                    value: cluster.monthlyPotential / 1000000,
                    doctors: cluster.totalDoctors,
                    pharmacies: cluster.totalPharmacies,
                  }))}
                  height={250}
                />
              </div>
            </Card>
          </motion.div>

          {/* Growth Trend Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <Card>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                روند رشد نسخه (6 ماه اخیر)
              </h3>
              <div className="overflow-x-auto">
                <ChartContainer
                  type="line"
                  data={[
                    { name: 'فروردین', value: 2400, target: 2800 },
                    { name: 'اردیبهشت', value: 2210, target: 2800 },
                    { name: 'خرداد', value: 2290, target: 2800 },
                    { name: 'تیر', value: 2000, target: 2800 },
                    { name: 'مرداد', value: 2181, target: 2800 },
                    { name: 'شهریور', value: 2500, target: 2800 }
                  ]}
                  height={250}
                />
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 sm:space-y-6">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <QuickActions />
          </motion.div>

          {/* Specialty Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <Card>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                توزیع تخصص‌ها
              </h3>
              <div className="overflow-x-auto">
                <ChartContainer
                  type="pie"
                  data={[
                    { name: 'پزشک عمومی', value: 35, color: '#0ea5e9' },
                    { name: 'قلب و عروق', value: 15, color: '#10b981' },
                    { name: 'غدد و متابولیسم', value: 12, color: '#f59e0b' },
                    { name: 'گوارش و کبد', value: 10, color: '#ef4444' },
                    { name: 'سایر', value: 28, color: '#8b5cf6' }
                  ]}
                  height={200}
                />
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
