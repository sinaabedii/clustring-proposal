import React, { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from '@/widgets/Layout'
import { LoadingSpinner } from '@/shared/components/LoadingSpinner'

// Lazy load pages for better performance
const Dashboard = React.lazy(() => import('@/pages/Dashboard').then(m => ({ default: m.Dashboard })))
const Clustering = React.lazy(() => import('@/pages/Clustering').then(m => ({ default: m.Clustering })))
const Campaign = React.lazy(() => import('@/pages/Campaign').then(m => ({ default: m.Campaign })))
const QRScanner = React.lazy(() => import('@/pages/QRScanner').then(m => ({ default: m.QRScanner })))
const Reports = React.lazy(() => import('@/pages/Reports').then(m => ({ default: m.Reports })))
const DoctorProfile = React.lazy(() => import('@/pages/DoctorProfile').then(m => ({ default: m.DoctorProfile })))
const PharmacyProfile = React.lazy(() => import('@/pages/PharmacyProfile').then(m => ({ default: m.PharmacyProfile })))
const Settings = React.lazy(() => import('@/pages/Settings').then(m => ({ default: m.Settings })))
const Onboarding = React.lazy(() => import('@/pages/Onboarding').then(m => ({ default: m.Onboarding })))

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* Onboarding route */}
        <Route path="/onboarding" element={<Onboarding />} />
        
        {/* Main app routes with layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="clustering" element={<Clustering />} />
          <Route path="campaign/*" element={<Campaign />} />
          <Route path="qr-scanner" element={<QRScanner />} />
          <Route path="reports" element={<Reports />} />
          <Route path="doctor/:id" element={<DoctorProfile />} />
          <Route path="pharmacy/:id" element={<PharmacyProfile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        
        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  )
}
