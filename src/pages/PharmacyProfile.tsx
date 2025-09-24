import React from 'react'
import { motion } from 'framer-motion'
import { useParams } from 'react-router-dom'
import { Card } from '@/shared/components/Card'
import { IconBuilding } from '@tabler/icons-react'

export const PharmacyProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>()

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          پروفایل داروخانه
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          شناسه داروخانه: {id}
        </p>
      </motion.div>

      <Card>
        <div className="text-center py-12">
          <IconBuilding className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            پروفایل داروخانه
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            این صفحه در حال توسعه است.
          </p>
        </div>
      </Card>
    </div>
  )
}
