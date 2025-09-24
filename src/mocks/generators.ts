import { faker } from '@faker-js/faker'
import { 
  Doctor, 
  Pharmacy, 
  Drug, 
  Company, 
  Cluster, 
  Campaign, 
  Visit, 
  Prescription,
  KPI,
  ClusterColor,
  MockDataConfig
} from './types'

// Persian locale setup - faker.js doesn't need explicit locale for our use case

 
// Major Iranian cities with coordinates
const IRANIAN_CITIES = [
  { name: 'تهران', province: 'تهران', lat: 35.6892, lng: 51.3890 },
  { name: 'مشهد', province: 'خراسان رضوی', lat: 36.2605, lng: 59.6168 },
  { name: 'اصفهان', province: 'اصفهان', lat: 32.6546, lng: 51.6680 },
  { name: 'شیراز', province: 'فارس', lat: 29.5918, lng: 52.5837 },
  { name: 'تبریز', province: 'آذربایجان شرقی', lat: 38.0962, lng: 46.2738 },
  { name: 'کرج', province: 'البرز', lat: 35.8327, lng: 50.9916 },
  { name: 'اهواز', province: 'خوزستان', lat: 31.3183, lng: 48.6706 },
  { name: 'قم', province: 'قم', lat: 34.6401, lng: 50.8764 },
  { name: 'کرمانشاه', province: 'کرمانشاه', lat: 34.3142, lng: 47.0650 },
  { name: 'ارومیه', province: 'آذربایجان غربی', lat: 37.5527, lng: 45.0761 },
  { name: 'رشت', province: 'گیلان', lat: 37.2808, lng: 49.5906 },
  { name: 'زاهدان', province: 'سیستان و بلوچستان', lat: 29.4963, lng: 60.8629 },
  { name: 'همدان', province: 'همدان', lat: 34.7992, lng: 48.5146 },
  { name: 'یزد', province: 'یزد', lat: 31.8974, lng: 54.3569 },
  { name: 'کرمان', province: 'کرمان', lat: 30.2839, lng: 57.0834 }
]

// Medical specialties in Persian
const MEDICAL_SPECIALTIES = [
  'پزشک عمومی',
  'قلب و عروق',
  'غدد و متابولیسم',
  'گوارش و کبد',
  'ریه و تنفس',
  'کلیه و مجاری ادراری',
  'مغز و اعصاب',
  'روانپزشکی',
  'ارتوپدی',
  'چشم پزشکی',
  'گوش و حلق و بینی',
  'پوست و مو',
  'زنان و زایمان',
  'کودکان',
  'جراحی عمومی',
  'بیهوشی',
  'رادیولوژی',
  'پاتولوژی',
  'طب اورژانس',
  'طب خانواده'
]

// Drug categories
const DRUG_CATEGORIES = [
  'آنتی‌بیوتیک',
  'ضد التهاب',
  'قلبی عروقی',
  'دیابت',
  'فشار خون',
  'ضد افسردگی',
  'ضد تشنج',
  'ضد سرطان',
  'هورمونی',
  'ویتامین و مکمل',
  'گوارشی',
  'تنفسی',
  'چشمی',
  'پوستی',
  'مسکن'
]

// Company names
const PHARMA_COMPANIES = [
  'داروسازی ایران',
  'کوثر',
  'سبحان دارو',
  'دانا فارما',
  'رازک',
  'فارابی',
  'اکسیر فارمد',
  'زهراوی',
  'ابوریحان',
  'هکسال ایران',
  'نوین دارو',
  'پارس دارو',
  'کیمیا دارو',
  'آریا دارو',
  'پویا فارمد'
]

// Cluster colors
const CLUSTER_COLORS: ClusterColor[] = [
  '#10b981', '#f59e0b', '#ef4444', '#6366f1', '#8b5cf6',
  '#f97316', '#ec4899', '#84cc16', '#06b6d4', '#8b5cf6',
  '#f59e0b', '#ef4444', '#22c55e', '#3b82f6'
]

// Utility functions
const randomCity = () => faker.helpers.arrayElement(IRANIAN_CITIES)
const randomSpecialty = () => faker.helpers.arrayElement(MEDICAL_SPECIALTIES)
const randomDrugCategory = () => faker.helpers.arrayElement(DRUG_CATEGORIES)
const randomCompany = () => faker.helpers.arrayElement(PHARMA_COMPANIES)


const generateCoordinatesNear = (lat: number, lng: number, radiusKm: number = 50) => {
  const radiusInDegrees = radiusKm / 111 // Rough conversion
  return {
    lat: lat + (Math.random() - 0.5) * radiusInDegrees * 2,
    lng: lng + (Math.random() - 0.5) * radiusInDegrees * 2
  }
}

const addNoise = (value: number, noisePercent: number = 0.1) => {
  const noise = (Math.random() - 0.5) * 2 * noisePercent
  return Math.max(0, value * (1 + noise))
}

// Persian names
const PERSIAN_FIRST_NAMES = [
  'احمد', 'علی', 'محمد', 'حسن', 'حسین', 'رضا', 'مهدی', 'امیر', 'سعید', 'مجید',
  'فاطمه', 'زهرا', 'مریم', 'نرگس', 'سارا', 'لیلا', 'نسرین', 'شیما', 'مینا', 'الهام'
]

const PERSIAN_LAST_NAMES = [
  'احمدی', 'محمدی', 'حسینی', 'رضایی', 'موسوی', 'کریمی', 'حسنی', 'صادقی', 'مرادی', 'نوری',
  'فتحی', 'رحیمی', 'عباسی', 'جعفری', 'علوی', 'باقری', 'اکبری', 'نجفی', 'طاهری', 'قاسمی'
]

// Generator functions
export const generateDoctor = (id?: string): Doctor => {
  const city = randomCity()
  const coords = generateCoordinatesNear(city.lat, city.lng, 20)
  
  return {
    id: id || faker.string.uuid(),
    firstName: faker.helpers.arrayElement(PERSIAN_FIRST_NAMES),
    lastName: faker.helpers.arrayElement(PERSIAN_LAST_NAMES),
    specialty: randomSpecialty(),
    icdCategory: faker.helpers.arrayElement(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']),
    rxLevel: faker.helpers.arrayElement(['A', 'B', 'C', 'D']),
    location: {
      lat: coords.lat,
      lng: coords.lng,
      city: city.name,
      province: city.province,
      medicalRegion: `منطقه ${faker.number.int({ min: 1, max: 8 })}`,
      address: `خیابان ${faker.helpers.arrayElement(['ولیعصر', 'انقلاب', 'آزادی', 'مطهری', 'کریمخان'])} پلاک ${faker.number.int({ min: 1, max: 999 })}`
    },
    growthScore: addNoise(faker.number.int({ min: 10, max: 95 })),
    competitiveIndex: addNoise(faker.number.int({ min: 5, max: 90 })),
    monthlyRxAverage: addNoise(faker.number.int({ min: 50, max: 500 })),
    registrationNumber: faker.string.numeric(8),
    phoneNumber: `09${faker.string.numeric(9)}`,
    email: `${faker.internet.userName()}@gmail.com`,
    totalVisits: faker.number.int({ min: 0, max: 50 }),
    sampleAcceptanceRate: faker.number.float({ min: 0.1, max: 0.9, precision: 0.01 })
  }
}

export const generatePharmacy = (id?: string): Pharmacy => {
  const city = randomCity()
  const coords = generateCoordinatesNear(city.lat, city.lng, 15)
  const isChain = faker.datatype.boolean(0.3)
  
  return {
    id: id || faker.string.uuid(),
    name: `داروخانه ${faker.helpers.arrayElement(['شفا', 'سلامت', 'درمان', 'بهداشت', 'طبیعت', 'نور', 'امید', 'آرامش'])}`,
    ownerName: `${faker.helpers.arrayElement(PERSIAN_FIRST_NAMES)} ${faker.helpers.arrayElement(PERSIAN_LAST_NAMES)}`,
    licenseNumber: `PH${faker.string.numeric(6)}`,
    location: {
      lat: coords.lat,
      lng: coords.lng,
      city: city.name,
      province: city.province,
      address: `خیابان ${faker.helpers.arrayElement(['ولیعصر', 'انقلاب', 'آزادی', 'مطهری', 'کریمخان'])} پلاک ${faker.number.int({ min: 1, max: 999 })}`
    },
    monthlyTurnover: addNoise(faker.number.int({ min: 100000000, max: 2000000000 })), // Rials
    capacity: faker.helpers.arrayElement(['small', 'medium', 'large', 'chain']),
    competitiveIndex: addNoise(faker.number.int({ min: 10, max: 85 })),
    growthScore: addNoise(faker.number.int({ min: 15, max: 90 })),
    phoneNumber: `021${faker.string.numeric(8)}`,
    isChain,
    chainName: isChain ? faker.helpers.arrayElement(['داروخانه‌های زنجیره‌ای شفا', 'گروه داروخانه‌های سلامت', 'شبکه داروخانه‌های درمان']) : undefined
  }
}

export const generateDrug = (id?: string): Drug => {
  const company = randomCompany()
  const category = randomDrugCategory()
  
  return {
    id: id || faker.string.uuid(),
    name: `${faker.helpers.arrayElement(['آموکسی', 'سیپرو', 'آزیترو', 'کلاریترو', 'دوکسی'])}${faker.helpers.arrayElement(['سیلین', 'فلوکساسین', 'مایسین', 'تتراسایکلین'])}`,
    genericName: faker.helpers.arrayElement(['Amoxicillin', 'Ciprofloxacin', 'Azithromycin', 'Clarithromycin', 'Doxycycline']),
    brandName: `${faker.helpers.arrayElement(['نئو', 'سوپر', 'فورت', 'پلاس', 'مکس'])}${faker.helpers.arrayElement(['سین', 'فلوکس', 'مایسین', 'سیلین'])}`,
    companyId: faker.string.uuid(),
    companyName: company,
    category,
    icdCode: `${faker.helpers.arrayElement(['J', 'A', 'C', 'N', 'R'])}${faker.string.numeric(2)}`,
    price: faker.number.int({ min: 50000, max: 500000 }), // Rials
    organizationalDiscount: faker.number.float({ min: 0.05, max: 0.25, precision: 0.01 }),
    dosageForm: faker.helpers.arrayElement(['قرص', 'کپسول', 'شربت', 'آمپول', 'قطره']),
    strength: `${faker.number.int({ min: 250, max: 1000 })}mg`,
    packSize: faker.helpers.arrayElement([10, 14, 20, 30, 50]),
    barcode: faker.string.numeric(13),
    qrCode: faker.string.alphanumeric(20),
    registrationNumber: `IR${faker.string.numeric(6)}`
  }
}

export const generateCompany = (id?: string): Company => {
  return {
    id: id || faker.string.uuid(),
    name: randomCompany(),
    type: faker.helpers.arrayElement(['local', 'multinational']),
    marketShare: faker.number.float({ min: 0.5, max: 15, precision: 0.1 }),
    totalDrugs: faker.number.int({ min: 10, max: 200 }),
    establishedYear: faker.number.int({ min: 1950, max: 2020 }),
    headquarters: faker.helpers.arrayElement(['تهران', 'اصفهان', 'شیراز', 'تبریز'])
  }
}

// K-means clustering simulation
export const performKMeansClustering = (
  doctors: Doctor[], 
  pharmacies: Pharmacy[], 
  k: number = 8
): Cluster[] => {
  const allEntities = [
    ...doctors.map(d => ({ ...d, type: 'doctor' as const })),
    ...pharmacies.map(p => ({ ...p, type: 'pharmacy' as const }))
  ]
  
  // Initialize centroids randomly
  const centroids = Array.from({ length: k }, () => {
    const entity = faker.helpers.arrayElement(allEntities)
    return {
      lat: entity.location.lat,
      lng: entity.location.lng,
      growthScore: entity.growthScore,
      competitiveIndex: entity.competitiveIndex
    }
  })
  
  // Simple K-means iteration (simplified for demo)
  const clusters: Cluster[] = centroids.map((centroid, i) => {
    const nearbyDoctors = doctors.filter(d => {
      const distance = Math.sqrt(
        Math.pow(d.location.lat - centroid.lat, 2) + 
        Math.pow(d.location.lng - centroid.lng, 2)
      )
      return distance < 0.5 // Rough distance threshold
    })
    
    const nearbyPharmacies = pharmacies.filter(p => {
      const distance = Math.sqrt(
        Math.pow(p.location.lat - centroid.lat, 2) + 
        Math.pow(p.location.lng - centroid.lng, 2)
      )
      return distance < 0.5
    })
    
    const avgGrowthScore = nearbyDoctors.length > 0 
      ? nearbyDoctors.reduce((sum, d) => sum + d.growthScore, 0) / nearbyDoctors.length
      : 50
      
    const avgCompetitiveIndex = nearbyDoctors.length > 0
      ? nearbyDoctors.reduce((sum, d) => sum + d.competitiveIndex, 0) / nearbyDoctors.length  
      : 50
    
    const dominantCity = nearbyDoctors.length > 0 
      ? faker.helpers.arrayElement(nearbyDoctors).location.city
      : 'تهران'
      
    const dominantProvince = nearbyDoctors.length > 0
      ? faker.helpers.arrayElement(nearbyDoctors).location.province
      : 'تهران'
      
    const dominantSpecialty = nearbyDoctors.length > 0
      ? faker.helpers.arrayElement(nearbyDoctors).specialty
      : 'پزشک عمومی'
    
    return {
      id: faker.string.uuid(),
      name: `خوشه ${i + 1} - ${dominantCity}`,
      description: `خوشه‌ای شامل ${nearbyDoctors.length} پزشک و ${nearbyPharmacies.length} داروخانه در منطقه ${dominantCity}`,
      color: CLUSTER_COLORS[i % CLUSTER_COLORS.length],
      doctorIds: nearbyDoctors.map(d => d.id),
      pharmacyIds: nearbyPharmacies.map(p => p.id),
      centerLat: centroid.lat,
      centerLng: centroid.lng,
      radius: faker.number.int({ min: 10, max: 50 }),
      totalDoctors: nearbyDoctors.length,
      totalPharmacies: nearbyPharmacies.length,
      avgGrowthScore,
      avgCompetitiveIndex,
      monthlyPotential: nearbyDoctors.reduce((sum, d) => sum + d.monthlyRxAverage * 50000, 0),
      dominantSpecialty,
      dominantCity,
      dominantProvince,
      silhouetteScore: faker.number.float({ min: 0.3, max: 0.8, precision: 0.01 }),
      createdAt: new Date().toISOString()
    }
  })
  
  return clusters
}

export const generateCampaign = (id?: string, clusterIds: string[] = []): Campaign => {
  const startDate = faker.date.recent({ days: 30 })
  const endDate = faker.date.future({ years: 1, refDate: startDate })
  
  return {
    id: id || faker.string.uuid(),
    name: `کمپین ${faker.helpers.arrayElement(['آنتی‌بیوتیک', 'ضد فشار', 'دیابت', 'قلبی'])} ${faker.date.recent().getFullYear()}`,
    description: faker.lorem.sentence(),
    type: faker.helpers.arrayElement(['sample', 'webinar', 'gift', 'educational']),
    status: faker.helpers.arrayElement(['draft', 'active', 'completed', 'paused']),
    budget: faker.number.int({ min: 50000000, max: 1000000000 }), // Rials
    spentBudget: faker.number.int({ min: 0, max: 500000000 }),
    targetClusterIds: clusterIds.length > 0 ? clusterIds : [faker.string.uuid()],
    drugIds: Array.from({ length: faker.number.int({ min: 1, max: 5 }) }, () => faker.string.uuid()),
    startDate: startDate.toISOString(),
    endDate: endDate.toISOString(),
    expectedROI: faker.number.float({ min: 1.1, max: 3.5, precision: 0.1 }),
    actualROI: faker.datatype.boolean(0.7) ? faker.number.float({ min: 0.8, max: 4.0, precision: 0.1 }) : undefined,
    sampleDistributed: faker.number.int({ min: 100, max: 5000 }),
    rxIncrease: faker.number.int({ min: 50, max: 2000 }),
    conversionRate: faker.number.float({ min: 0.1, max: 0.6, precision: 0.01 }),
    createdAt: faker.date.recent({ days: 60 }).toISOString(),
    createdBy: `${faker.helpers.arrayElement(PERSIAN_FIRST_NAMES)} ${faker.helpers.arrayElement(PERSIAN_LAST_NAMES)}`
  }
}

export const generateVisit = (doctorId: string, campaignId?: string): Visit => {
  return {
    id: faker.string.uuid(),
    doctorId,
    campaignId,
    visitDate: faker.date.recent({ days: 90 }).toISOString(),
    duration: faker.number.int({ min: 15, max: 60 }),
    samplesGiven: faker.number.int({ min: 0, max: 20 }),
    drugIds: Array.from({ length: faker.number.int({ min: 1, max: 3 }) }, () => faker.string.uuid()),
    feedback: faker.helpers.arrayElement(['عالی', 'خوب', 'متوسط', 'ضعیف']),
    rating: faker.number.int({ min: 1, max: 5 }),
    followUpRequired: faker.datatype.boolean(0.3),
    nextVisitDate: faker.datatype.boolean(0.6) ? faker.date.soon({ days: 30 }).toISOString() : undefined,
    visitType: faker.helpers.arrayElement(['planned', 'cold', 'follow-up']),
    representativeName: `${faker.helpers.arrayElement(PERSIAN_FIRST_NAMES)} ${faker.helpers.arrayElement(PERSIAN_LAST_NAMES)}`
  }
}

export const generatePrescription = (doctorId: string, pharmacyId: string, drugId: string): Prescription => {
  const prescriptionDate = faker.date.recent({ days: 180 })
  const filledDate = faker.date.soon({ days: 7, refDate: prescriptionDate })
  
  return {
    id: faker.string.uuid(),
    doctorId,
    pharmacyId,
    drugId,
    patientAge: faker.number.int({ min: 1, max: 90 }),
    patientGender: faker.helpers.arrayElement(['male', 'female']),
    quantity: faker.number.int({ min: 1, max: 3 }),
    dosage: faker.helpers.arrayElement(['1x1', '2x1', '3x1', '1x2', '2x2']),
    duration: faker.number.int({ min: 3, max: 30 }),
    prescriptionDate: prescriptionDate.toISOString(),
    filledDate: filledDate.toISOString(),
    price: faker.number.int({ min: 50000, max: 500000 }),
    discount: faker.number.float({ min: 0, max: 0.3, precision: 0.01 }),
    campaignId: faker.datatype.boolean(0.2) ? faker.string.uuid() : undefined
  }
}

export const generateKPI = (name: string, category: KPI['category']): KPI => {
  const currentValue = faker.number.int({ min: 100, max: 10000 })
  const previousValue = faker.number.int({ min: 80, max: 12000 })
  const change = currentValue - previousValue
  const changePercent = (change / previousValue) * 100
  
  return {
    id: faker.string.uuid(),
    name,
    value: currentValue,
    previousValue,
    change,
    changePercent,
    target: faker.number.int({ min: currentValue, max: currentValue * 1.5 }),
    unit: category === 'revenue' ? 'تومان' : category === 'growth' ? 'درصد' : 'عدد',
    category,
    period: 'ماهانه',
    updatedAt: new Date().toISOString()
  }
}

// Main data generation function
export const generateMockData = (config: MockDataConfig) => {
  console.log('Generating mock data...', config)
  
  // Generate base entities
  const companies = Array.from({ length: 15 }, () => generateCompany())
  const drugs = Array.from({ length: config.drugCount }, () => generateDrug())
  const doctors = Array.from({ length: config.doctorCount }, () => generateDoctor())
  const pharmacies = Array.from({ length: config.pharmacyCount }, () => generatePharmacy())
  
  // Perform clustering
  const clusters = performKMeansClustering(doctors, pharmacies, config.clusterCount)
  
  // Assign cluster IDs to doctors and pharmacies
  clusters.forEach(cluster => {
    cluster.doctorIds.forEach(doctorId => {
      const doctor = doctors.find(d => d.id === doctorId)
      if (doctor) doctor.clusterId = cluster.id
    })
    cluster.pharmacyIds.forEach(pharmacyId => {
      const pharmacy = pharmacies.find(p => p.id === pharmacyId)
      if (pharmacy) pharmacy.clusterId = cluster.id
    })
  })
  
  // Generate campaigns
  const campaigns = Array.from({ length: config.campaignCount }, () => 
    generateCampaign(undefined, faker.helpers.arrayElements(clusters.map(c => c.id), { min: 1, max: 3 }))
  )
  
  // Generate visits
  const visits = Array.from({ length: config.visitCount }, () => 
    generateVisit(
      faker.helpers.arrayElement(doctors).id,
      faker.datatype.boolean(0.6) ? faker.helpers.arrayElement(campaigns).id : undefined
    )
  )
  
  // Generate prescriptions
  const prescriptions = Array.from({ length: config.prescriptionCount }, () => 
    generatePrescription(
      faker.helpers.arrayElement(doctors).id,
      faker.helpers.arrayElement(pharmacies).id,
      faker.helpers.arrayElement(drugs).id
    )
  )
  
  // Generate KPIs
  const kpis = [
    generateKPI('تعداد خوشه‌ها', 'efficiency'),
    generateKPI('درآمد ماهانه', 'revenue'),
    generateKPI('ROI آخرین کمپین', 'efficiency'),
    generateKPI('میانگین رشد نسخه', 'growth'),
    generateKPI('سهم بازار', 'market'),
    generateKPI('نرخ پذیرش نمونه', 'efficiency')
  ]
  
  return {
    companies,
    drugs,
    doctors,
    pharmacies,
    clusters,
    campaigns,
    visits,
    prescriptions,
    kpis,
    metadata: {
      generatedAt: new Date().toISOString(),
      config,
      totalRecords: companies.length + drugs.length + doctors.length + pharmacies.length + 
                   clusters.length + campaigns.length + visits.length + prescriptions.length
    }
  }
}
