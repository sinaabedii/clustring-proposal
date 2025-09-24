// Base types for mock data
export interface Doctor {
  id: string
  firstName: string
  lastName: string
  specialty: string
  icdCategory: string
  rxLevel: 'A' | 'B' | 'C' | 'D'
  location: {
    lat: number
    lng: number
    city: string
    province: string
    medicalRegion: string
    address: string
  }
  growthScore: number // 0-100
  competitiveIndex: number // 0-100
  monthlyRxAverage: number
  registrationNumber: string
  phoneNumber: string
  email: string
  clusterId?: string
  lastVisitDate?: string
  totalVisits: number
  sampleAcceptanceRate: number
}

export interface Pharmacy {
  id: string
  name: string
  ownerName: string
  licenseNumber: string
  location: {
    lat: number
    lng: number
    city: string
    province: string
    address: string
  }
  monthlyTurnover: number
  capacity: 'small' | 'medium' | 'large' | 'chain'
  competitiveIndex: number // 0-100
  growthScore: number // 0-100
  phoneNumber: string
  clusterId?: string
  isChain: boolean
  chainName?: string
}

export interface Drug {
  id: string
  name: string
  genericName: string
  brandName: string
  companyId: string
  companyName: string
  category: string
  icdCode: string
  price: number
  organizationalDiscount: number
  dosageForm: string
  strength: string
  packSize: number
  barcode: string
  qrCode: string
  registrationNumber: string
}

export interface Company {
  id: string
  name: string
  type: 'local' | 'multinational'
  marketShare: number
  totalDrugs: number
  establishedYear: number
  headquarters: string
}

export interface Cluster {
  id: string
  name: string
  description: string
  color: string
  doctorIds: string[]
  pharmacyIds: string[]
  centerLat: number
  centerLng: number
  radius: number // in km
  totalDoctors: number
  totalPharmacies: number
  avgGrowthScore: number
  avgCompetitiveIndex: number
  monthlyPotential: number // revenue potential
  dominantSpecialty: string
  dominantCity: string
  dominantProvince: string
  silhouetteScore: number
  createdAt: string
}

export interface Campaign {
  id: string
  name: string
  description: string
  type: 'sample' | 'webinar' | 'gift' | 'educational'
  status: 'draft' | 'active' | 'completed' | 'paused'
  budget: number
  spentBudget: number
  targetClusterIds: string[]
  drugIds: string[]
  startDate: string
  endDate: string
  expectedROI: number
  actualROI?: number
  sampleDistributed?: number
  rxIncrease?: number
  conversionRate?: number
  createdAt: string
  createdBy: string
}

export interface Visit {
  id: string
  doctorId: string
  campaignId?: string
  visitDate: string
  duration: number // in minutes
  samplesGiven: number
  drugIds: string[]
  feedback: string
  rating: number // 1-5
  followUpRequired: boolean
  nextVisitDate?: string
  visitType: 'planned' | 'cold' | 'follow-up'
  representativeName: string
}

export interface Prescription {
  id: string
  doctorId: string
  pharmacyId: string
  drugId: string
  patientAge: number
  patientGender: 'male' | 'female'
  quantity: number
  dosage: string
  duration: number // days
  prescriptionDate: string
  filledDate: string
  price: number
  discount: number
  campaignId?: string // if influenced by campaign
}

export interface KPI {
  id: string
  name: string
  value: number
  previousValue: number
  change: number
  changePercent: number
  target: number
  unit: string
  category: 'revenue' | 'growth' | 'efficiency' | 'market'
  period: string
  updatedAt: string
}

// Utility types
export type ClusterColor = 
  | '#10b981' // emerald
  | '#f59e0b' // amber  
  | '#ef4444' // red
  | '#6366f1' // indigo
  | '#8b5cf6' // violet
  | '#f97316' // orange
  | '#ec4899' // pink
  | '#84cc16' // lime
  | '#06b6d4' // cyan
  | '#8b5cf6' // purple
  | '#f59e0b' // yellow
  | '#ef4444' // rose
  | '#22c55e' // green
  | '#3b82f6' // blue

export interface MockDataConfig {
  doctorCount: number
  pharmacyCount: number
  drugCount: number
  campaignCount: number
  clusterCount: number
  visitCount: number
  prescriptionCount: number
}

export interface GeographicBounds {
  north: number
  south: number
  east: number
  west: number
}
