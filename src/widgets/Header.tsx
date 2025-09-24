import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '@/shared/providers/ThemeProvider'
import { useAppStore } from '@/shared/stores/useAppStore'
import {
  IconSearch,
  IconBell,
  IconSun,
  IconMoon,
  IconUser,
  IconSettings,
  IconLogout,
  IconLanguage,
  IconCommand,
  IconUsers,
  IconBuilding,
  IconPill,
  IconTarget,
  IconX
} from '@tabler/icons-react'

interface HeaderProps {
  sidebarCollapsed: boolean
}

interface SearchResult {
  id: string
  type: 'doctor' | 'pharmacy' | 'drug' | 'cluster' | 'campaign'
  title: string
  subtitle: string
  description?: string
}

export const Header: React.FC<HeaderProps> = ({ sidebarCollapsed: _sidebarCollapsed }) => {
  const { i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const { doctors, pharmacies, drugs, clusters, campaigns } = useAppStore()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const searchInputRef = useRef<HTMLInputElement>(null)
  const searchContainerRef = useRef<HTMLDivElement>(null)

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fa' ? 'en' : 'fa'
    i18n.changeLanguage(newLang)
    document.documentElement.dir = newLang === 'fa' ? 'rtl' : 'ltr'
    document.documentElement.lang = newLang
  }
  
  // Search functionality
  const performSearch = (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      setShowSearchResults(false)
      return
    }
    
    const results: SearchResult[] = []
    const searchTerm = query.toLowerCase().trim()
    
    // Search doctors
    doctors.forEach(doctor => {
      if (
        doctor.firstName.toLowerCase().includes(searchTerm) ||
        doctor.lastName.toLowerCase().includes(searchTerm) ||
        doctor.specialty.toLowerCase().includes(searchTerm) ||
        doctor.location.city.toLowerCase().includes(searchTerm)
      ) {
        results.push({
          id: doctor.id,
          type: 'doctor',
          title: `${doctor.firstName} ${doctor.lastName}`,
          subtitle: doctor.specialty,
          description: `${doctor.location.city} - ${doctor.location.province}`
        })
      }
    })
    
    // Search pharmacies
    pharmacies.forEach(pharmacy => {
      if (
        pharmacy.name.toLowerCase().includes(searchTerm) ||
        pharmacy.ownerName.toLowerCase().includes(searchTerm) ||
        pharmacy.location.city.toLowerCase().includes(searchTerm)
      ) {
        results.push({
          id: pharmacy.id,
          type: 'pharmacy',
          title: pharmacy.name,
          subtitle: pharmacy.ownerName,
          description: `${pharmacy.location.city} - ${pharmacy.capacity}`
        })
      }
    })
    
    // Search drugs
    drugs.forEach(drug => {
      if (
        drug.name.toLowerCase().includes(searchTerm) ||
        drug.genericName.toLowerCase().includes(searchTerm) ||
        drug.companyName.toLowerCase().includes(searchTerm) ||
        drug.category.toLowerCase().includes(searchTerm)
      ) {
        results.push({
          id: drug.id,
          type: 'drug',
          title: drug.name,
          subtitle: drug.genericName,
          description: `${drug.companyName} - ${drug.category}`
        })
      }
    })
    
    // Search clusters
    clusters.forEach(cluster => {
      if (
        cluster.name.toLowerCase().includes(searchTerm) ||
        cluster.dominantCity.toLowerCase().includes(searchTerm) ||
        cluster.dominantSpecialty.toLowerCase().includes(searchTerm)
      ) {
        results.push({
          id: cluster.id,
          type: 'cluster',
          title: cluster.name,
          subtitle: cluster.dominantSpecialty,
          description: `${cluster.totalDoctors} پزشک، ${cluster.totalPharmacies} داروخانه`
        })
      }
    })
    
    // Search campaigns
    campaigns.forEach(campaign => {
      if (
        campaign.name.toLowerCase().includes(searchTerm) ||
        campaign.description.toLowerCase().includes(searchTerm) ||
        campaign.type.toLowerCase().includes(searchTerm)
      ) {
        results.push({
          id: campaign.id,
          type: 'campaign',
          title: campaign.name,
          subtitle: campaign.type,
          description: `وضعیت: ${campaign.status} - بودجه: ${(campaign.budget / 1000000).toFixed(1)}M`
        })
      }
    })
    
    // Limit results and sort by relevance
    const limitedResults = results.slice(0, 8)
    setSearchResults(limitedResults)
    setShowSearchResults(limitedResults.length > 0)
  }
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value
    setSearchQuery(query)
    performSearch(query)
  }
  
  const handleSearchResultClick = (result: SearchResult) => {
    setSearchQuery('')
    setShowSearchResults(false)
    
    // Navigate based on result type
    switch (result.type) {
      case 'doctor':
      case 'pharmacy':
        navigate('/clustering')
        break
      case 'drug':
        navigate('/qr-scanner')
        break
      case 'cluster':
        navigate('/clustering')
        break
      case 'campaign':
        navigate('/campaign')
        break
    }
  }
  
  const clearSearch = () => {
    setSearchQuery('')
    setSearchResults([])
    setShowSearchResults(false)
  }
  
  const getResultIcon = (type: SearchResult['type']) => {
    switch (type) {
      case 'doctor':
        return <IconUser className="w-4 h-4" />
      case 'pharmacy':
        return <IconBuilding className="w-4 h-4" />
      case 'drug':
        return <IconPill className="w-4 h-4" />
      case 'cluster':
        return <IconUsers className="w-4 h-4" />
      case 'campaign':
        return <IconTarget className="w-4 h-4" />
    }
  }
  
  const getResultTypeLabel = (type: SearchResult['type']) => {
    switch (type) {
      case 'doctor':
        return 'پزشک'
      case 'pharmacy':
        return 'داروخانه'
      case 'drug':
        return 'دارو'
      case 'cluster':
        return 'خوشه'
      case 'campaign':
        return 'کمپین'
    }
  }
  
  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
      if (e.key === 'Escape') {
        setShowSearchResults(false)
        searchInputRef.current?.blur()
      }
    }
    
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])
  
  // Handle click outside to close search results
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowSearchResults(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const notifications = [
    {
      id: 1,
      title: 'کمپین جدید تکمیل شد',
      message: 'کمپین آنتی‌بیوتیک خوزستان با موفقیت به پایان رسید',
      time: '۵ دقیقه پیش',
      type: 'success'
    },
    {
      id: 2,
      title: 'خوشه جدید شناسایی شد',
      message: 'خوشه‌ای با پتانسیل بالا در منطقه تهران شناسایی شد',
      time: '۱۵ دقیقه پیش',
      type: 'info'
    },
    {
      id: 3,
      title: 'هشدار بودجه',
      message: 'بودجه کمپین فشار خون به ۸۰٪ رسیده است',
      time: '۱ ساعت پیش',
      type: 'warning'
    }
  ]

  return (
    <header className="bg-white dark:bg-dark-surface border-b border-gray-200 dark:border-dark-border shadow-sm">
      <div className="px-3 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Search */}
          <div className="flex-1 max-w-xs sm:max-w-lg" ref={searchContainerRef}>
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-2 sm:pr-3 flex items-center pointer-events-none">
                <IconSearch className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
              </div>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => searchQuery && setShowSearchResults(true)}
                className="block w-full pr-8 sm:pr-10 pl-3 py-1.5 sm:py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-dark-card text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-xs sm:text-sm"
                placeholder="جستجو..."
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute inset-y-0 left-0 pl-2 sm:pl-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <IconX className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              )}
              {!searchQuery && (
                <div className="absolute inset-y-0 left-0 pl-2 sm:pl-3 flex items-center">
                  <kbd className="hidden sm:inline-flex items-center px-2 py-1 border border-gray-200 dark:border-dark-border rounded text-xs font-sans font-medium text-gray-400 dark:text-gray-500">
                    <IconCommand className="w-3 h-3 ml-1" />
                    K
                  </kbd>
                </div>
              )}
              
              {/* Search Results Dropdown */}
              <AnimatePresence>
                {showSearchResults && searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-dark-surface rounded-lg shadow-lg border border-gray-200 dark:border-dark-border z-50 max-h-96 overflow-y-auto"
                  >
                    <div className="p-2">
                      <div className="text-xs text-gray-500 dark:text-gray-400 px-3 py-2 border-b border-gray-100 dark:border-gray-700">
                        {searchResults.length} نتیجه یافت شد
                      </div>
                      {searchResults.map((result, index) => (
                        <motion.button
                          key={`${result.type}-${result.id}`}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => handleSearchResultClick(result)}
                          className="w-full text-right p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors group"
                        >
                          <div className="flex items-center">
                            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg ml-3 group-hover:bg-primary-100 dark:group-hover:bg-primary-900/20 transition-colors">
                              <div className="text-gray-600 dark:text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400">
                                {getResultIcon(result.type)}
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                  {result.title}
                                </h4>
                                <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                                  {getResultTypeLabel(result.type)}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                                {result.subtitle}
                              </p>
                              {result.description && (
                                <p className="text-xs text-gray-500 dark:text-gray-500 truncate mt-1">
                                  {result.description}
                                </p>
                              )}
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                    
                    {searchResults.length === 8 && (
                      <div className="p-3 border-t border-gray-100 dark:border-gray-700 text-center">
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          برای مشاهده نتایج بیشتر، جستجوی دقیق‌تری انجام دهید
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* No Results */}
              <AnimatePresence>
                {showSearchResults && searchQuery && searchResults.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-dark-surface rounded-lg shadow-lg border border-gray-200 dark:border-dark-border z-50"
                  >
                    <div className="p-6 text-center">
                      <IconSearch className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        نتیجه‌ای برای "{searchQuery}" یافت نشد
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        کلمات کلیدی دیگری امتحان کنید
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4 space-x-reverse">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="p-1.5 sm:p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-dark-card rounded-lg transition-colors focus-ring"
              title={i18n.language === 'fa' ? 'English' : 'فارسی'}
            >
              <IconLanguage className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-1.5 sm:p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-dark-card rounded-lg transition-colors focus-ring"
              title={theme === 'dark' ? 'حالت روشن' : 'حالت تاریک'}
            >
              {theme === 'dark' ? (
                <IconSun className="w-4 h-4 sm:w-5 sm:h-5" />
              ) : (
                <IconMoon className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-1.5 sm:p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-dark-card rounded-lg transition-colors focus-ring relative"
                title="اعلانات"
              >
                <IconBell className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="absolute top-0.5 sm:top-1 right-0.5 sm:right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full"></span>
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 mt-2 w-80 bg-white dark:bg-dark-surface rounded-lg shadow-lg border border-gray-200 dark:border-dark-border z-50"
                  >
                    <div className="p-4 border-b border-gray-200 dark:border-dark-border">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                        اعلان‌ها
                      </h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className="p-4 border-b border-gray-100 dark:border-dark-border last:border-b-0 hover:bg-gray-50 dark:hover:bg-dark-card transition-colors"
                        >
                          <div className="flex items-start space-x-3 space-x-reverse">
                            <div className={`w-2 h-2 rounded-full mt-2 ${
                              notification.type === 'success' ? 'bg-green-500' :
                              notification.type === 'warning' ? 'bg-yellow-500' :
                              'bg-blue-500'
                            }`} />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {notification.title}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                {notification.message}
                              </p>
                              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                                {notification.time}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t border-gray-200 dark:border-dark-border">
                      <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium">
                        مشاهده همه اعلان‌ها
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-3 space-x-reverse p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-card transition-colors focus-ring"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                  <IconUser className="w-4 h-4 text-white" />
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    احمد محمدی
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    مدیر بازاریابی
                  </p>
                </div>
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 mt-2 w-48 bg-white dark:bg-dark-surface rounded-lg shadow-lg border border-gray-200 dark:border-dark-border z-50"
                  >
                    <div className="py-1">
                      <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-card transition-colors">
                        <IconUser className="w-4 h-4 ml-3" />
                        پروفایل کاربری
                      </button>
                      <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-card transition-colors">
                        <IconSettings className="w-4 h-4 ml-3" />
                        تنظیمات
                      </button>
                      <hr className="my-1 border-gray-200 dark:border-dark-border" />
                      <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-dark-card transition-colors">
                        <IconLogout className="w-4 h-4 ml-3" />
                        خروج
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
