import React from 'react'
import { motion } from 'framer-motion'
import { IconTrendingUp, IconTrendingDown } from '@tabler/icons-react'
import { Card } from '@/shared/components/Card'

interface KPICardProps {
  title: string
  value: string
  change: number
  trend: 'up' | 'down'
  icon: React.ReactNode
  color: 'blue' | 'green' | 'purple' | 'orange' | 'red'
  unit?: string
}

const colorClasses = {
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    icon: 'text-blue-600 dark:text-blue-400',
    trend: 'text-blue-600 dark:text-blue-400'
  },
  green: {
    bg: 'bg-green-50 dark:bg-green-900/20',
    icon: 'text-green-600 dark:text-green-400',
    trend: 'text-green-600 dark:text-green-400'
  },
  purple: {
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    icon: 'text-purple-600 dark:text-purple-400',
    trend: 'text-purple-600 dark:text-purple-400'
  },
  orange: {
    bg: 'bg-orange-50 dark:bg-orange-900/20',
    icon: 'text-orange-600 dark:text-orange-400',
    trend: 'text-orange-600 dark:text-orange-400'
  },
  red: {
    bg: 'bg-red-50 dark:bg-red-900/20',
    icon: 'text-red-600 dark:text-red-400',
    trend: 'text-red-600 dark:text-red-400'
  }
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  change,
  trend,
  icon,
  color,
  unit
}) => {
  const colors = colorClasses[color]
  const isPositive = trend === 'up'
  const TrendIcon = isPositive ? IconTrendingUp : IconTrendingDown

  return (
    <Card hover className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-secondary-500" />
      
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-1 truncate">
            {title}
          </p>
          <div className="flex items-baseline space-x-2 space-x-reverse">
            <motion.h3
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white"
            >
              {value}
            </motion.h3>
            {unit && (
              <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                {unit}
              </span>
            )}
          </div>
          
          {/* Change Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="flex flex-col sm:flex-row sm:items-center mt-2 gap-1 sm:gap-0"
          >
            <div className={`flex items-center ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              <TrendIcon className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
              <span className="text-xs sm:text-sm font-medium">
                {Math.abs(change)}%
              </span>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400 sm:mr-2">
              نسبت به ماه قبل
            </span>
          </motion.div>
        </div>
        
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`p-2 sm:p-3 rounded-xl ${colors.bg} shrink-0`}
        >
          <div className={colors.icon}>
            {icon}
          </div>
        </motion.div>
      </div>
    </Card>
  )
}
