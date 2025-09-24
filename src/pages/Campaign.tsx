import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/shared/stores/useAppStore'
import { Card } from '@/shared/components/Card'
import { Button } from '@/shared/components/Button'
import { LoadingSpinner } from '@/shared/components/LoadingSpinner'
import { 
  IconTarget, 
  IconPlus, 
  IconEdit, 
  IconEye,
  IconTrendingUp,
  IconTrendingDown,
  IconCheck,
  IconX,
  IconPlayerPause,
  IconPlayerPlay,
  IconCurrencyDollar
} from '@tabler/icons-react'
import { Campaign as CampaignType } from '@/mocks/types'

type CampaignStatus = 'draft' | 'active' | 'completed' | 'paused'

const statusConfig = {
  draft: {
    label: 'پیش‌نویس',
    color: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
    icon: IconEdit
  },
  active: {
    label: 'فعال',
    color: 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-300',
    icon: IconPlayerPlay
  },
  completed: {
    label: 'تکمیل شده',
    color: 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-300',
    icon: IconCheck
  },
  paused: {
    label: 'متوقف شده',
    color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-300',
    icon: IconPlayerPause
  }
}

export const Campaign: React.FC = () => {
  const { campaigns, loading } = useAppStore()
  const [selectedStatus, setSelectedStatus] = useState<CampaignStatus | 'all'>('all')
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignType | null>(null)
  const [, setShowCreateModal] = useState(false)
  
  // Filter campaigns by status
  const filteredCampaigns = useMemo(() => {
    if (selectedStatus === 'all') return campaigns
    return campaigns.filter(campaign => campaign.status === selectedStatus)
  }, [campaigns, selectedStatus])
  
  // Calculate campaign metrics
  const campaignMetrics = useMemo(() => {
    const totalBudget = campaigns.reduce((sum, campaign) => sum + campaign.budget, 0)
    const totalSpent = campaigns.reduce((sum, campaign) => sum + campaign.spentBudget, 0)
    const activeCampaigns = campaigns.filter(c => c.status === 'active').length
    const avgROI = campaigns.filter(c => c.actualROI).reduce((sum, c) => sum + (c.actualROI || 0), 0) / campaigns.filter(c => c.actualROI).length || 0
    
    return {
      totalBudget,
      totalSpent,
      activeCampaigns,
      avgROI,
      totalCampaigns: campaigns.length
    }
  }, [campaigns])
  
  const formatCurrency = (amount: number) => {
    return `${(amount / 1000000).toFixed(1)}M تومان`
  }
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fa-IR')
  }
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            در حال بارگذاری کمپین‌ها...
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
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              مدیریت کمپین‌ها
            </h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
              مدیریت و ساخت کمپین‌های بازاریابی هدفمند
            </p>
          </div>
          <Button 
            variant="primary"
            icon={<IconPlus className="w-4 h-4" />}
            onClick={() => setShowCreateModal(true)}
            className="shrink-0"
          >
            <span className="hidden sm:inline">کمپین جدید</span>
            <span className="sm:hidden">جدید</span>
          </Button>
        </div>
      </motion.div>

      {/* Campaign Metrics */}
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
              <p className="text-sm text-gray-600 dark:text-gray-400">کل کمپین‌ها</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {campaignMetrics.totalCampaigns}
              </p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <IconPlayerPlay className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div className="mr-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">کمپین‌های فعال</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {campaignMetrics.activeCampaigns}
              </p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <IconCurrencyDollar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="mr-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">کل بودجه</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">
                {formatCurrency(campaignMetrics.totalBudget)}
              </p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <IconTrendingUp className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div className="mr-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">میانگین ROI</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {campaignMetrics.avgROI.toFixed(1)}x
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Status Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              فیلتر بر اساس وضعیت
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedStatus('all')}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedStatus === 'all'
                  ? 'bg-primary-100 text-primary-800 dark:bg-primary-800 dark:text-primary-300'
                  : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              همه ({campaigns.length})
            </button>
            {Object.entries(statusConfig).map(([status, config]) => {
              const count = campaigns.filter(c => c.status === status).length
              return (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status as CampaignStatus)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedStatus === status
                      ? 'bg-primary-100 text-primary-800 dark:bg-primary-800 dark:text-primary-300'
                      : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {config.label} ({count})
                </button>
              )
            })}
          </div>
        </Card>
      </motion.div>

      {/* Campaign List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        {filteredCampaigns.map((campaign, index) => {
          const StatusIcon = statusConfig[campaign.status as CampaignStatus].icon
          const progressPercentage = (campaign.spentBudget / campaign.budget) * 100
          
          return (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card hover className="h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {campaign.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {campaign.description}
                    </p>
                  </div>
                  <div className={`flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    statusConfig[campaign.status as CampaignStatus].color
                  }`}>
                    <StatusIcon className="w-3 h-3 ml-1" />
                    {statusConfig[campaign.status as CampaignStatus].label}
                  </div>
                </div>
                
                {/* Campaign Stats */}
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">بودجه:</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatCurrency(campaign.budget)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">هزینه شده:</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatCurrency(campaign.spentBudget)}
                    </span>
                  </div>
                  
                  {/* Budget Progress */}
                  <div>
                    <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                      <span>پیشرفت بودجه</span>
                      <span>{progressPercentage.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                      />
                    </div>
                  </div>
                  
                  {campaign.actualROI && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">ROI واقعی:</span>
                      <div className="flex items-center">
                        {campaign.actualROI > campaign.expectedROI ? (
                          <IconTrendingUp className="w-4 h-4 text-green-500 ml-1" />
                        ) : (
                          <IconTrendingDown className="w-4 h-4 text-red-500 ml-1" />
                        )}
                        <span className="font-medium text-gray-900 dark:text-white">
                          {campaign.actualROI.toFixed(1)}x
                        </span>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">تاریخ پایان:</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatDate(campaign.endDate)}
                    </span>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-dark-border">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    icon={<IconEye className="w-4 h-4" />}
                    onClick={() => setSelectedCampaign(campaign)}
                    className="flex-1"
                  >
                    مشاهده
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    icon={<IconEdit className="w-4 h-4" />}
                    className="flex-1"
                  >
                    ویرایش
                  </Button>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>
      
      {filteredCampaigns.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <IconTarget className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              کمپینی یافت نشد
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {selectedStatus === 'all' 
                ? 'هنوز کمپینی ایجاد نشده است.'
                : `کمپینی با وضعیت "${statusConfig[selectedStatus as CampaignStatus]?.label}" یافت نشد.`
              }
            </p>
            <Button 
              variant="primary"
              icon={<IconPlus className="w-4 h-4" />}
              onClick={() => setShowCreateModal(true)}
            >
              ایجاد کمپین جدید
            </Button>
          </div>
        </Card>
      )}

      {/* Campaign Detail Modal */}
      <AnimatePresence>
        {selectedCampaign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedCampaign(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-dark-surface rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedCampaign.name}
                  </h2>
                  <button
                    onClick={() => setSelectedCampaign(null)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <IconX className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">اطلاعات کلی</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">نوع:</span>
                          <span className="text-gray-900 dark:text-white">{selectedCampaign.type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">تاریخ شروع:</span>
                          <span className="text-gray-900 dark:text-white">{formatDate(selectedCampaign.startDate)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">تاریخ پایان:</span>
                          <span className="text-gray-900 dark:text-white">{formatDate(selectedCampaign.endDate)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">ایجاد شده توسط:</span>
                          <span className="text-gray-900 dark:text-white">{selectedCampaign.createdBy}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">عملکرد</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">نمونه توزیع شده:</span>
                          <span className="text-gray-900 dark:text-white">{selectedCampaign.sampleDistributed}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">افزایش نسخه:</span>
                          <span className="text-gray-900 dark:text-white">{selectedCampaign.rxIncrease}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">نرخ تبدیل:</span>
                          <span className="text-gray-900 dark:text-white">{((selectedCampaign.conversionRate || 0) * 100).toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">بودجه و ROI</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">بودجه کل:</span>
                          <span className="text-gray-900 dark:text-white">{formatCurrency(selectedCampaign.budget)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">هزینه شده:</span>
                          <span className="text-gray-900 dark:text-white">{formatCurrency(selectedCampaign.spentBudget)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">ROI مورد انتظار:</span>
                          <span className="text-gray-900 dark:text-white">{selectedCampaign.expectedROI.toFixed(1)}x</span>
                        </div>
                        {selectedCampaign.actualROI && (
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">ROI واقعی:</span>
                            <span className="text-gray-900 dark:text-white">{selectedCampaign.actualROI.toFixed(1)}x</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">خوشه‌های هدف</h3>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {selectedCampaign.targetClusterIds.length} خوشه انتخاب شده
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-dark-border">
                  <p className="text-gray-600 dark:text-gray-400">
                    {selectedCampaign.description}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
