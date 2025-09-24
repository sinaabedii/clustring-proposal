import React, { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/shared/stores/useAppStore'
import { Card } from '@/shared/components/Card'
import { Button } from '@/shared/components/Button'
import { LoadingSpinner } from '@/shared/components/LoadingSpinner'
import { 
  IconQrcode, 
  IconCamera, 
  IconX, 
  IconCheck,
  IconAlertCircle,
  IconRefresh,
  IconPill,
  IconMapPin,
  IconBarcode
} from '@tabler/icons-react'
import { Drug } from '@/mocks/types'

interface QRScanResult {
  drugId: string
  scannedAt: string
  isValid: boolean
}

export const QRScanner: React.FC = () => {
  const { drugs, clusters } = useAppStore()
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<QRScanResult | null>(null)
  const [scannedDrug, setScannedDrug] = useState<Drug | null>(null)
  const [scanHistory, setScanHistory] = useState<QRScanResult[]>([])
  const [error, setError] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  
  // Simulate QR code scanning
  const simulateQRScan = useCallback(() => {
    if (drugs.length === 0) {
      setError('هیچ دارویی در سیستم یافت نشد')
      return
    }
    
    // Simulate scanning delay
    setTimeout(() => {
      const randomDrug = drugs[Math.floor(Math.random() * drugs.length)]
      const result: QRScanResult = {
        drugId: randomDrug.id,
        scannedAt: new Date().toISOString(),
        isValid: Math.random() > 0.1 // 90% success rate
      }
      
      setScanResult(result)
      setScannedDrug(randomDrug)
      setScanHistory(prev => [result, ...prev.slice(0, 9)]) // Keep last 10 scans
      setIsScanning(false)
      setError(null)
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
        streamRef.current = null
      }
    }, 2000)
  }, [drugs])
  
  const startScanning = async () => {
    setError(null)
    setScanResult(null)
    setScannedDrug(null)
    setIsScanning(true)
    
    try {
      // Request camera access
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
      }
      
      // Simulate QR detection after a delay
      simulateQRScan()
    } catch (err) {
      console.error('Camera access denied:', err)
      // Fallback to simulation without camera
      simulateQRScan()
    }
  }
  
  const stopScanning = () => {
    setIsScanning(false)
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
  }
  
  const getRelatedClusters = () => {
    // Find clusters that might be relevant to this drug
    return clusters.filter(cluster => 
      cluster.dominantSpecialty.includes('پزشک عمومی') || 
      Math.random() > 0.7 // Simulate some relevance
    ).slice(0, 3)
  }
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('fa-IR')
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          اسکنر QR دارو
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
          اسکن کد QR دارو برای مشاهده اطلاعات خوشه‌بندی و تحلیل بازار
        </p>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
        {/* Scanner Section */}
        <div className="xl:col-span-2">
          <Card>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                اسکنر QR دارو
              </h3>
              
              {!isScanning && !scanResult && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-12"
                >
                  <IconQrcode className="w-24 h-24 text-gray-400 mx-auto mb-6" />
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    برای شروع اسکن کد QR دارو، روی دکمه زیر کلیک کنید
                  </p>
                  <Button 
                    variant="primary"
                    size="lg"
                    icon={<IconCamera className="w-5 h-5" />}
                    onClick={startScanning}
                  >
                    شروع اسکن
                  </Button>
                </motion.div>
              )}
              
              {isScanning && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-8"
                >
                  <div className="relative bg-black rounded-lg overflow-hidden mb-4" style={{ aspectRatio: '16/9' }}>
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="border-2 border-white rounded-lg" style={{ width: '200px', height: '200px' }}>
                        <div className="w-full h-full border-2 border-dashed border-white/50 rounded-lg flex items-center justify-center">
                          <LoadingSpinner size="lg" className="text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    کد QR را در مرکز فریم قرار دهید...
                  </p>
                  <Button 
                    variant="outline"
                    icon={<IconX className="w-4 h-4" />}
                    onClick={stopScanning}
                  >
                    لغو اسکن
                  </Button>
                </motion.div>
              )}
              
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8"
                >
                  <IconAlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-red-600 dark:text-red-400 mb-2">
                    خطا در اسکن
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {error}
                  </p>
                  <Button 
                    variant="primary"
                    icon={<IconRefresh className="w-4 h-4" />}
                    onClick={startScanning}
                  >
                    تلاش مجدد
                  </Button>
                </motion.div>
              )}
            </div>
          </Card>
        </div>
        
        {/* Scan History */}
        <div>
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              تاریخچه اسکن
            </h3>
            {scanHistory.length === 0 ? (
              <div className="text-center py-8">
                <IconBarcode className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  هنوز هیچ کد QR اسکن نشده
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {scanHistory.map((scan, index) => {
                  const drug = drugs.find(d => d.id === scan.drugId)
                  return (
                    <motion.div
                      key={`${scan.drugId}-${scan.scannedAt}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`p-3 rounded-lg border ${
                        scan.isValid 
                          ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
                          : 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          {scan.isValid ? (
                            <IconCheck className="w-4 h-4 text-green-600 dark:text-green-400 ml-2" />
                          ) : (
                            <IconX className="w-4 h-4 text-red-600 dark:text-red-400 ml-2" />
                          )}
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {drug?.name || 'داروی نامشخص'}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDate(scan.scannedAt)}
                      </p>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </Card>
        </div>
      </div>
      
      {/* Scan Result Modal */}
      <AnimatePresence>
        {scanResult && scannedDrug && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => {
              setScanResult(null)
              setScannedDrug(null)
            }}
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
                  <div className="flex items-center">
                    {scanResult.isValid ? (
                      <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg ml-3">
                        <IconCheck className="w-6 h-6 text-green-600 dark:text-green-400" />
                      </div>
                    ) : (
                      <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg ml-3">
                        <IconX className="w-6 h-6 text-red-600 dark:text-red-400" />
                      </div>
                    )}
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        {scanResult.isValid ? 'اسکن موفق' : 'اسکن ناموفق'}
                      </h2>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {formatDate(scanResult.scannedAt)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setScanResult(null)
                      setScannedDrug(null)
                    }}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <IconX className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
                
                {scanResult.isValid && scannedDrug && (
                  <div className="space-y-6">
                    {/* Drug Information */}
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                        <IconPill className="w-5 h-5 ml-2" />
                        اطلاعات دارو
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">نام تجاری:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{scannedDrug.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">نام علمی:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{scannedDrug.genericName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">شرکت سازنده:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{scannedDrug.companyName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">دسته‌بندی:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{scannedDrug.category}</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">قیمت:</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {scannedDrug.price.toLocaleString('fa-IR')} تومان
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">فرم دارویی:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{scannedDrug.dosageForm}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">قدرت:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{scannedDrug.strength}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">تعداد در بسته:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{scannedDrug.packSize}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Related Clusters */}
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                        <IconMapPin className="w-5 h-5 ml-2" />
                        خوشه‌های مرتبط
                      </h3>
                      <div className="grid grid-cols-1 gap-3">
                        {getRelatedClusters().map((cluster) => (
                          <div key={cluster.id} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                                {cluster.name}
                              </h4>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {cluster.totalDoctors} پزشک
                              </span>
                            </div>
                            <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
                              <span>پتانسیل: {(cluster.monthlyPotential / 1000000).toFixed(1)}M</span>
                              <span>رشد: {cluster.avgGrowthScore.toFixed(1)}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-dark-border">
                      <Button 
                        variant="primary"
                        className="flex-1"
                        onClick={() => {
                          setScanResult(null)
                          setScannedDrug(null)
                          startScanning()
                        }}
                      >
                        اسکن مجدد
                      </Button>
                      <Button 
                        variant="outline"
                        className="flex-1"
                        onClick={() => {
                          setScanResult(null)
                          setScannedDrug(null)
                        }}
                      >
                        بستن
                      </Button>
                    </div>
                  </div>
                )}
                
                {!scanResult.isValid && (
                  <div className="text-center py-8">
                    <IconAlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-red-600 dark:text-red-400 mb-2">
                      کد QR نامعتبر
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      کد QR اسکن شده معتبر نیست یا در سیستم وجود ندارد.
                    </p>
                    <Button 
                      variant="primary"
                      onClick={() => {
                        setScanResult(null)
                        setScannedDrug(null)
                        startScanning()
                      }}
                    >
                      تلاش مجدد
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
