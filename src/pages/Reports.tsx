import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '@/shared/stores/useAppStore'
import { Card } from '@/shared/components/Card'
import { Button } from '@/shared/components/Button'
import { ChartContainer } from '@/widgets/ChartContainer'
import { LoadingSpinner } from '@/shared/components/LoadingSpinner'
import { 
  IconChartBar, 
  IconDownload, 
  IconTrendingUp,
  IconTrendingDown,
  IconUsers,
  IconCurrencyDollar,
  IconTarget,
  IconFileText,
  IconPrinter
} from '@tabler/icons-react'

type ReportType = 'performance' | 'clustering' | 'campaigns' | 'financial' | 'market'
type TimeRange = '7d' | '30d' | '90d' | '1y'

const reportTypes = {
  performance: {
    title: 'گزارش عملکرد',
    description: 'تحلیل عملکرد کلی سیستم و KPI ها',
    icon: IconTrendingUp,
    color: 'from-blue-500 to-blue-600'
  },
  clustering: {
    title: 'گزارش خوشه‌بندی',
    description: 'تحلیل خوشه‌ها و توزیع جغرافیایی',
    icon: IconUsers,
    color: 'from-green-500 to-green-600'
  },
  campaigns: {
    title: 'گزارش کمپین‌ها',
    description: 'عملکرد و ROI کمپین‌های بازاریابی',
    icon: IconTarget,
    color: 'from-purple-500 to-purple-600'
  },
  financial: {
    title: 'گزارش مالی',
    description: 'تحلیل درآمد، هزینه و سودآوری',
    icon: IconCurrencyDollar,
    color: 'from-orange-500 to-orange-600'
  },
  market: {
    title: 'گزارش بازار',
    description: 'تحلیل سهم بازار و رقابت',
    icon: IconChartBar,
    color: 'from-red-500 to-red-600'
  }
}

const timeRanges = {
  '7d': 'هفته گذشته',
  '30d': 'ماه گذشته', 
  '90d': 'سه ماه گذشته',
  '1y': 'سال گذشته'
}

export const Reports: React.FC = () => {
  const { campaigns, clusters, doctors, pharmacies, loading } = useAppStore()
  const [selectedReportType, setSelectedReportType] = useState<ReportType>('performance')
  const [selectedTimeRange, setSelectedTimeRange] = useState<TimeRange>('30d')
  const [isGenerating, setIsGenerating] = useState(false)
  
  // Calculate report data based on selected type and time range
  const reportData = useMemo(() => {
    switch (selectedReportType) {
      case 'performance':
        return {
          kpis: [
            {
              title: 'تعداد کل پزشکان',
              value: doctors.length.toString(),
              change: 12.5,
              trend: 'up' as const
            },
            {
              title: 'تعداد کل داروخانه‌ها',
              value: pharmacies.length.toString(),
              change: 8.3,
              trend: 'up' as const
            },
            {
              title: 'تعداد خوشه‌ها',
              value: clusters.length.toString(),
              change: -2.1,
              trend: 'down' as const
            },
            {
              title: 'کمپین‌های فعال',
              value: campaigns.filter(c => c.status === 'active').length.toString(),
              change: 15.7,
              trend: 'up' as const
            }
          ],
          charts: [
            {
              title: 'روند عملکرد ماهانه',
              type: 'line' as const,
              data: [
                { name: 'فروردین', value: 2400, target: 2800 },
                { name: 'اردیبهشت', value: 2210, target: 2800 },
                { name: 'خرداد', value: 2290, target: 2800 },
                { name: 'تیر', value: 2000, target: 2800 },
                { name: 'مرداد', value: 2181, target: 2800 },
                { name: 'شهریور', value: 2500, target: 2800 }
              ]
            },
            {
              title: 'توزیع تخصص‌ها',
              type: 'pie' as const,
              data: [
                { name: 'پزشک عمومی', value: 35, color: '#0ea5e9' },
                { name: 'قلب و عروق', value: 15, color: '#10b981' },
                { name: 'غدد و متابولیسم', value: 12, color: '#f59e0b' },
                { name: 'گوارش و کبد', value: 10, color: '#ef4444' },
                { name: 'سایر', value: 28, color: '#8b5cf6' }
              ]
            }
          ]
        }
        
      case 'clustering':
        return {
          kpis: [
            {
              title: 'میانگین Silhouette Score',
              value: (clusters.reduce((sum, c) => sum + c.silhouetteScore, 0) / clusters.length).toFixed(3),
              change: 5.2,
              trend: 'up' as const
            },
            {
              title: 'بهترین خوشه',
              value: clusters.reduce((best, c) => c.monthlyPotential > best.monthlyPotential ? c : best, clusters[0])?.name || 'نامشخص',
              change: 0,
              trend: 'up' as const
            },
            {
              title: 'میانگین اندازه خوشه',
              value: Math.round(clusters.reduce((sum, c) => sum + c.totalDoctors + c.totalPharmacies, 0) / clusters.length).toString(),
              change: -3.1,
              trend: 'down' as const
            },
            {
              title: 'پتانسیل کل',
              value: `${(clusters.reduce((sum, c) => sum + c.monthlyPotential, 0) / 1000000000).toFixed(1)}B`,
              change: 18.9,
              trend: 'up' as const
            }
          ],
          charts: [
            {
              title: 'عملکرد خوشه‌ها',
              type: 'bar' as const,
              data: clusters.slice(0, 8).map(cluster => ({
                name: cluster.name.split(' - ')[1] || cluster.name,
                value: cluster.monthlyPotential / 1000000,
                doctors: cluster.totalDoctors,
                pharmacies: cluster.totalPharmacies
              }))
            }
          ]
        }
        
      case 'campaigns':
        const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0)
        const totalSpent = campaigns.reduce((sum, c) => sum + c.spentBudget, 0)
        const avgROI = campaigns.filter(c => c.actualROI).reduce((sum, c) => sum + (c.actualROI || 0), 0) / campaigns.filter(c => c.actualROI).length || 0
        
        return {
          kpis: [
            {
              title: 'کل بودجه',
              value: `${(totalBudget / 1000000).toFixed(1)}M`,
              change: 25.4,
              trend: 'up' as const
            },
            {
              title: 'هزینه شده',
              value: `${(totalSpent / 1000000).toFixed(1)}M`,
              change: 12.8,
              trend: 'up' as const
            },
            {
              title: 'میانگین ROI',
              value: `${avgROI.toFixed(1)}x`,
              change: -5.2,
              trend: 'down' as const
            },
            {
              title: 'نرخ موفقیت',
              value: `${((campaigns.filter(c => c.actualROI && c.actualROI > c.expectedROI).length / campaigns.length) * 100).toFixed(1)}%`,
              change: 8.7,
              trend: 'up' as const
            }
          ],
          charts: [
            {
              title: 'عملکرد کمپین‌ها',
              type: 'bar' as const,
              data: campaigns.slice(0, 6).map(campaign => ({
                name: campaign.name.substring(0, 15) + '...',
                value: campaign.actualROI || campaign.expectedROI,
                budget: campaign.budget / 1000000,
                spent: campaign.spentBudget / 1000000
              }))
            }
          ]
        }
        
      default:
        return { kpis: [], charts: [] }
    }
  }, [selectedReportType, campaigns, clusters, doctors, pharmacies])
  
  const generateReport = async () => {
    setIsGenerating(true)
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsGenerating(false)
    
    // In a real app, this would generate and download a PDF/Excel file
    const reportContent = `گزارش ${reportTypes[selectedReportType].title}\n` +
      `بازه زمانی: ${timeRanges[selectedTimeRange]}\n` +
      `تاریخ تولید: ${new Date().toLocaleDateString('fa-IR')}\n\n` +
      reportData.kpis.map(kpi => `${kpi.title}: ${kpi.value}`).join('\n')
    
    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `report-${selectedReportType}-${selectedTimeRange}-${Date.now()}.txt`
    link.click()
  }
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            در حال بارگذاری داده‌های گزارش...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              گزارش‌ها و تحلیل‌ها
            </h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
              تولید و مشاهده گزارش‌های تحلیلی سیستم خوشه‌بندی
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Button 
              variant="outline"
              icon={<IconPrinter className="w-4 h-4" />}
              className="w-full sm:w-auto"
            >
              چاپ
            </Button>
            <Button 
              variant="primary"
              icon={<IconDownload className="w-4 h-4" />}
              onClick={generateReport}
              loading={isGenerating}
              className="w-full sm:w-auto"
            >
              دانلود گزارش
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Report Type Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Card>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
            انتخاب نوع گزارش
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
            {Object.entries(reportTypes).map(([key, report]) => {
              const Icon = report.icon
              const isSelected = selectedReportType === key
              
              return (
                <motion.button
                  key={key}
                  onClick={() => setSelectedReportType(key as ReportType)}
                  className={`p-3 sm:p-4 rounded-lg border-2 transition-all duration-200 ${
                    isSelected
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${report.color} flex items-center justify-center mb-2 sm:mb-3 mx-auto`}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-1 text-xs sm:text-sm">
                    {report.title}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {report.description}
                  </p>
                </motion.button>
              )
            })}
          </div>
        </Card>
      </motion.div>

      {/* Time Range & Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              تنظیمات گزارش
            </h3>
          </div>
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                بازه زمانی
              </label>
              <div className="flex gap-2">
                {Object.entries(timeRanges).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedTimeRange(key as TimeRange)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      selectedTimeRange === key
                        ? 'bg-primary-100 text-primary-800 dark:bg-primary-800 dark:text-primary-300'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Report Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="space-y-6"
      >
        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reportData.kpis.map((kpi, index) => (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {kpi.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {kpi.value}
                    </p>
                    {kpi.change !== 0 && (
                      <div className="flex items-center mt-2">
                        {kpi.trend === 'up' ? (
                          <IconTrendingUp className="w-4 h-4 text-green-500 ml-1" />
                        ) : (
                          <IconTrendingDown className="w-4 h-4 text-red-500 ml-1" />
                        )}
                        <span className={`text-sm font-medium ${
                          kpi.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                        }`}>
                          {Math.abs(kpi.change)}%
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 mr-1">
                          نسبت به دوره قبل
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {reportData.charts.map((chart, index) => (
            <motion.div
              key={chart.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
            >
              <Card>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {chart.title}
                </h4>
                <ChartContainer
                  type={chart.type}
                  data={chart.data}
                  height={300}
                />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Report Summary */}
        <Card>
          <div className="flex items-center mb-4">
            <IconFileText className="w-5 h-5 text-gray-600 dark:text-gray-400 ml-2" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              خلاصه گزارش {reportTypes[selectedReportType].title}
            </h3>
          </div>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              این گزارش شامل تحلیل جامعی از {reportTypes[selectedReportType].description} در بازه زمانی {timeRanges[selectedTimeRange]} می‌باشد. 
              داده‌های ارائه شده بر اساس آخرین اطلاعات موجود در سیستم محاسبه شده و شامل شاخص‌های کلیدی عملکرد، 
              روندهای زمانی و تحلیل‌های مقایسه‌ای است.
            </p>
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                <strong>نکته:</strong> برای دریافت گزارش کامل و جزئی‌تر، از دکمه "دانلود گزارش" استفاده کنید.
              </p>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
