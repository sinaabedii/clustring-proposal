import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Card } from '@/shared/components/Card'
import {
  IconTarget,
  IconQrcode,
  IconUsers,
  IconChartBar,
  IconPlus
} from '@tabler/icons-react'

const quickActionItems = [
  {
    id: 'create-campaign',
    titleKey: 'dashboard.createCampaign',
    description: 'ساخت کمپین جدید برای خوشه‌های انتخابی',
    icon: IconTarget,
    color: 'from-blue-500 to-purple-600',
    route: '/campaign/create'
  },
  {
    id: 'scan-qr',
    titleKey: 'dashboard.scanQR',
    description: 'اسکن کد QR دارو برای مشاهده اطلاعات خوشه‌بندی',
    icon: IconQrcode,
    color: 'from-green-500 to-teal-600',
    route: '/qr-scanner'
  },
  {
    id: 'simulate-clustering',
    title: 'شبیه‌سازی خوشه‌بندی',
    description: 'اجرای الگوریتم K-Means برای خوشه‌بندی جدید',
    icon: IconUsers,
    color: 'from-orange-500 to-red-600',
    route: '/clustering'
  },
  {
    id: 'generate-report',
    title: 'تولید گزارش',
    description: 'ساخت گزارش تحلیلی از عملکرد خوشه‌ها',
    icon: IconChartBar,
    color: 'from-purple-500 to-pink-600',
    route: '/reports'
  }
]

export const QuickActions: React.FC = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <Card>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-4 sm:mb-6">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
          {t('dashboard.quickActions')}
        </h3>
        <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          اقدامات سریع برای بهبود بازاریابی
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {quickActionItems.map((item, index) => {
          const Icon = item.icon
          const title = item.titleKey ? t(item.titleKey) : item.title

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div onClick={() => navigate(item.route)} className="cursor-pointer">
                <Card 
                  padding="none" 
                  hover 
                  className="group"
                >
                  <div className="p-3 sm:p-4">
                  {/* Icon with gradient background */}
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>

                  {/* Content */}
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors text-sm sm:text-base">
                    {title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                  {/* Action indicator */}
                  <div className="px-3 sm:px-4 py-2 sm:py-3 bg-gray-50 dark:bg-dark-card border-t border-gray-200 dark:border-dark-border group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 dark:text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400">
                        کلیک برای شروع
                      </span>
                      <IconPlus className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" />
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Additional Quick Stats */}
      <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200 dark:border-dark-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="text-center">
            <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
              ۱۲
            </div>
            <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              کمپین فعال
            </div>
          </div>
          <div className="text-center">
            <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
              ۸۵%
            </div>
            <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              نرخ موفقیت
            </div>
          </div>
          <div className="text-center">
            <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
              ۲۳۴
            </div>
            <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              ویزیت امروز
            </div>
          </div>
          <div className="text-center">
            <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
              ۱۲.۳M
            </div>
            <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              درآمد ماه
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
