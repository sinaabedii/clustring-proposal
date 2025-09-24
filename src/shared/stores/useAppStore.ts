import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { persist } from 'zustand/middleware'
import { 
  Doctor, 
  Pharmacy, 
  Drug, 
  Cluster, 
  Campaign, 
  KPI, 
  MockDataConfig 
} from '@/mocks/types'
import { generateMockData } from '@/mocks/generators'

interface AppState {
  // Data
  doctors: Doctor[]
  pharmacies: Pharmacy[]
  drugs: Drug[]
  clusters: Cluster[]
  campaigns: Campaign[]
  kpis: KPI[]
  
  // UI State
  loading: boolean
  error: string | null
  sidebarCollapsed: boolean
  
  // Filters
  filters: {
    province: string[]
    city: string[]
    specialty: string[]
    rxLevel: string[]
    competitiveIndex: [number, number]
    growthScore: [number, number]
  }
  
  // Mock data config
  mockConfig: MockDataConfig
  
  // Actions
  initializeData: () => void
  regenerateData: () => void
  updateMockConfig: (config: Partial<MockDataConfig>) => void
  setSidebarCollapsed: (collapsed: boolean) => void
  setFilters: (filters: Partial<AppState['filters']>) => void
  clearFilters: () => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  
  // Data getters
  getFilteredDoctors: () => Doctor[]
  getFilteredPharmacies: () => Pharmacy[]
  getClusterById: (id: string) => Cluster | undefined
  getDoctorById: (id: string) => Doctor | undefined
  getPharmacyById: (id: string) => Pharmacy | undefined
}

const defaultMockConfig: MockDataConfig = {
  doctorCount: 8000,
  pharmacyCount: 1200,
  drugCount: 400,
  campaignCount: 60,
  clusterCount: 80,
  visitCount: 50000,
  prescriptionCount: 200000
}

const defaultFilters: AppState['filters'] = {
  province: [],
  city: [],
  specialty: [],
  rxLevel: [],
  competitiveIndex: [0, 100],
  growthScore: [0, 100]
}

export const useAppStore = create<AppState>()(
  persist(
    immer((set, get) => ({
      // Initial state
      doctors: [],
      pharmacies: [],
      drugs: [],
      clusters: [],
      campaigns: [],
      kpis: [],
      loading: false,
      error: null,
      sidebarCollapsed: false,
      filters: defaultFilters,
      mockConfig: defaultMockConfig,

      // Actions
      initializeData: () => {
        set((state) => {
          state.loading = true
          state.error = null
        })

        try {
          const mockData = generateMockData(get().mockConfig)
          
          set((state) => {
            state.doctors = mockData.doctors
            state.pharmacies = mockData.pharmacies
            state.drugs = mockData.drugs
            state.clusters = mockData.clusters
            state.campaigns = mockData.campaigns
            state.kpis = mockData.kpis
            state.loading = false
          })
        } catch (error) {
          set((state) => {
            state.error = error instanceof Error ? error.message : 'خطا در بارگذاری داده‌ها'
            state.loading = false
          })
        }
      },

      regenerateData: () => {
        get().initializeData()
      },

      updateMockConfig: (config) => {
        set((state) => {
          state.mockConfig = { ...state.mockConfig, ...config }
        })
      },

      setSidebarCollapsed: (collapsed) => {
        set((state) => {
          state.sidebarCollapsed = collapsed
        })
      },

      setFilters: (newFilters) => {
        set((state) => {
          state.filters = { ...state.filters, ...newFilters }
        })
      },

      clearFilters: () => {
        set((state) => {
          state.filters = defaultFilters
        })
      },

      setLoading: (loading) => {
        set((state) => {
          state.loading = loading
        })
      },

      setError: (error) => {
        set((state) => {
          state.error = error
        })
      },

      // Getters
      getFilteredDoctors: () => {
        const { doctors, filters } = get()
        
        return doctors.filter((doctor) => {
          // Province filter
          if (filters.province.length > 0 && !filters.province.includes(doctor.location.province)) {
            return false
          }
          
          // City filter
          if (filters.city.length > 0 && !filters.city.includes(doctor.location.city)) {
            return false
          }
          
          // Specialty filter
          if (filters.specialty.length > 0 && !filters.specialty.includes(doctor.specialty)) {
            return false
          }
          
          // Rx Level filter
          if (filters.rxLevel.length > 0 && !filters.rxLevel.includes(doctor.rxLevel)) {
            return false
          }
          
          // Competitive Index range
          if (doctor.competitiveIndex < filters.competitiveIndex[0] || 
              doctor.competitiveIndex > filters.competitiveIndex[1]) {
            return false
          }
          
          // Growth Score range
          if (doctor.growthScore < filters.growthScore[0] || 
              doctor.growthScore > filters.growthScore[1]) {
            return false
          }
          
          return true
        })
      },

      getFilteredPharmacies: () => {
        const { pharmacies, filters } = get()
        
        return pharmacies.filter((pharmacy) => {
          // Province filter
          if (filters.province.length > 0 && !filters.province.includes(pharmacy.location.province)) {
            return false
          }
          
          // City filter
          if (filters.city.length > 0 && !filters.city.includes(pharmacy.location.city)) {
            return false
          }
          
          // Competitive Index range
          if (pharmacy.competitiveIndex < filters.competitiveIndex[0] || 
              pharmacy.competitiveIndex > filters.competitiveIndex[1]) {
            return false
          }
          
          // Growth Score range
          if (pharmacy.growthScore < filters.growthScore[0] || 
              pharmacy.growthScore > filters.growthScore[1]) {
            return false
          }
          
          return true
        })
      },

      getClusterById: (id) => {
        return get().clusters.find(cluster => cluster.id === id)
      },

      getDoctorById: (id) => {
        return get().doctors.find(doctor => doctor.id === id)
      },

      getPharmacyById: (id) => {
        return get().pharmacies.find(pharmacy => pharmacy.id === id)
      }
    })),
    {
      name: 'pharma-app-storage',
      partialize: (state) => ({
        mockConfig: state.mockConfig,
        sidebarCollapsed: state.sidebarCollapsed,
        filters: state.filters
      })
    }
  )
)
