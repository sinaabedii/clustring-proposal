import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  IconDashboard,
  IconUsers,
  IconTarget,
  IconQrcode,
  IconChartBar,
  IconSettings,
  IconMenu2,
  IconPill
} from '@tabler/icons-react'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

const navigationItems = [
  {
    name: 'dashboard',
    href: '/dashboard',
    icon: IconDashboard
  },
  {
    name: 'clustering',
    href: '/clustering',
    icon: IconUsers
  },
  {
    name: 'campaign',
    href: '/campaign',
    icon: IconTarget
  },
  {
    name: 'qrScanner',
    href: '/qr-scanner',
    icon: IconQrcode
  },
  {
    name: 'reports',
    href: '/reports',
    icon: IconChartBar
  },
  {
    name: 'settings',
    href: '/settings',
    icon: IconSettings
  }
]

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const { t } = useTranslation()
  const location = useLocation()

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="bg-white dark:bg-dark-surface border-r border-gray-200 dark:border-dark-border shadow-sm flex flex-col h-full"
    >
      {/* Header */}
      <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-dark-border">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center space-x-2 sm:space-x-3 space-x-reverse"
            >
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <IconPill className="w-3 h-3 sm:w-5 sm:h-5 text-white" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                  داشبورد دارویی
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  خوشه‌بندی هوشمند
                </p>
              </div>
            </motion.div>
          )}
          
          <button
            onClick={onToggle}
            className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-card transition-colors focus-ring"
          >
            <IconMenu2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname.startsWith(item.href)
          
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) => `
                group flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-all duration-200
                ${isActive 
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-card hover:text-gray-900 dark:hover:text-white'
                }
              `}
            >
              <Icon className={`flex-shrink-0 w-5 h-5 ${collapsed ? 'mx-auto' : 'ml-3'}`} />
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {t(`navigation.${item.name}`)}
                </motion.span>
              )}
              
              {/* Active indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute right-0 w-1 h-8 bg-white rounded-r-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-dark-border">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center"
          >
            <p className="text-xs text-gray-500 dark:text-gray-400">
              نسخه ۰.۱.۰
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              PoC - فقط Front-End
            </p>
          </motion.div>
        )}
      </div>
    </motion.aside>
  )
}
