import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Card } from '@/shared/components/Card'
import { Button } from '@/shared/components/Button'
import {
  IconChevronRight,
  IconChevronLeft,
  IconBell,
  IconPill,
  IconUsers,
  IconChartBar,
  IconTarget
} from '@tabler/icons-react'

const onboardingSteps = [
  {
    id: 1,
    title: 'به داشبورد خوشه‌بندی دارویی خوش آمدید',
    description: 'سیستم هوشمند تحلیل و خوشه‌بندی پزشکان و داروخانه‌ها برای بهینه‌سازی کمپین‌های بازاریابی',
    icon: IconPill,
    color: 'from-blue-500 to-purple-600'
  },
  {
    id: 2,
    title: 'خوشه‌بندی هوشمند',
    description: 'با استفاده از الگوریتم K-Means، پزشکان و داروخانه‌ها را بر اساس موقعیت، تخصص، و پتانسیل رشد خوشه‌بندی کنید',
    icon: IconUsers,
    color: 'from-green-500 to-teal-600'
  },
  {
    id: 3,
    title: 'تحلیل و گزارش‌گیری',
    description: 'داشبوردهای تعاملی و نمودارهای زنده برای نظارت بر عملکرد کمپین‌ها و محاسبه ROI',
    icon: IconChartBar,
    color: 'from-orange-500 to-red-600'
  },
  {
    id: 4,
    title: 'کمپین‌های هدفمند',
    description: 'ساخت کمپین‌های بازاریابی بر اساس خوشه‌های شناسایی شده و پیش‌بینی نتایج',
    icon: IconTarget,
    color: 'from-purple-500 to-pink-600'
  }
]

export const Onboarding: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedLanguage, setSelectedLanguage] = useState('fa')
  const [selectedRole, setSelectedRole] = useState('')
  const [notificationsEnabled, setNotificationsEnabled] = useState(false)
  const navigate = useNavigate()
  const { i18n } = useTranslation()

  const isLastStep = currentStep === onboardingSteps.length - 1

  const handleNext = () => {
    if (isLastStep) {
      // Save preferences and navigate to dashboard
      localStorage.setItem('onboarding-completed', 'true')
      localStorage.setItem('user-language', selectedLanguage)
      localStorage.setItem('user-role', selectedRole)
      localStorage.setItem('notifications-enabled', notificationsEnabled.toString())
      
      i18n.changeLanguage(selectedLanguage)
      navigate('/dashboard')
    } else {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    localStorage.setItem('onboarding-completed', 'true')
    navigate('/dashboard')
  }

  const currentStepData = onboardingSteps[currentStep]
  const Icon = currentStepData.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-dark-bg dark:to-dark-surface flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              مرحله {currentStep + 1} از {onboardingSteps.length}
            </span>
            <button
              onClick={handleSkip}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            >
              رد کردن
            </button>
          </div>
          <div className="w-full bg-gray-200 dark:bg-dark-border rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / onboardingSteps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Main Content */}
        <Card className="text-center" padding="lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              {/* Icon */}
              <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${currentStepData.color} flex items-center justify-center`}>
                <Icon className="w-10 h-10 text-white" />
              </div>

              {/* Title */}
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {currentStepData.title}
              </h1>

              {/* Description */}
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-2xl mx-auto">
                {currentStepData.description}
              </p>

              {/* Step-specific content */}
              {currentStep === 0 && (
                <div className="space-y-6">
                  {/* Language Selection */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                      انتخاب زبان
                    </h3>
                    <div className="flex justify-center space-x-4 space-x-reverse">
                      <button
                        onClick={() => setSelectedLanguage('fa')}
                        className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg border-2 transition-colors ${
                          selectedLanguage === 'fa'
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                            : 'border-gray-300 dark:border-dark-border text-gray-700 dark:text-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <span>🇮🇷</span>
                        <span>فارسی</span>
                      </button>
                      <button
                        onClick={() => setSelectedLanguage('en')}
                        className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg border-2 transition-colors ${
                          selectedLanguage === 'en'
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                            : 'border-gray-300 dark:border-dark-border text-gray-700 dark:text-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <span>🇺🇸</span>
                        <span>English</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                    نقش شما در سازمان
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { id: 'marketing-manager', title: 'مدیر بازاریابی', desc: 'تحلیل و برنامه‌ریزی کمپین‌ها' },
                      { id: 'sales-rep', title: 'نماینده فروش', desc: 'ویزیت و ارتباط با پزشکان' },
                      { id: 'analyst', title: 'تحلیل‌گر', desc: 'تجزیه و تحلیل داده‌ها' }
                    ].map((role) => (
                      <button
                        key={role.id}
                        onClick={() => setSelectedRole(role.id)}
                        className={`p-4 rounded-lg border-2 transition-colors text-center ${
                          selectedRole === role.id
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                            : 'border-gray-300 dark:border-dark-border hover:border-gray-400'
                        }`}
                      >
                        <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                          {role.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {role.desc}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                    تنظیمات نهایی
                  </h3>
                  <div className="flex items-center justify-center space-x-3 space-x-reverse">
                    <IconBell className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-300">
                      دریافت اعلان‌های مرورگر
                    </span>
                    <button
                      onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        notificationsEnabled ? 'bg-primary-500' : 'bg-gray-300 dark:bg-dark-border'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          notificationsEnabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <Button
              variant="ghost"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              icon={<IconChevronRight className="w-4 h-4" />}
              iconPosition="right"
            >
              قبلی
            </Button>

            <div className="flex space-x-2 space-x-reverse">
              {onboardingSteps.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentStep
                      ? 'bg-primary-500'
                      : index < currentStep
                      ? 'bg-primary-300'
                      : 'bg-gray-300 dark:bg-dark-border'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="primary"
              onClick={handleNext}
              icon={<IconChevronLeft className="w-4 h-4" />}
              iconPosition="left"
            >
              {isLastStep ? 'شروع کنید' : 'بعدی'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
