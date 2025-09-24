import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// Persian translations
const fa = {
  common: {
    loading: 'در حال بارگذاری...',
    save: 'ذخیره',
    cancel: 'لغو',
    delete: 'حذف',
    edit: 'ویرایش',
    add: 'افزودن',
    search: 'جستجو',
    filter: 'فیلتر',
    export: 'خروجی',
    import: 'ورودی',
    refresh: 'بروزرسانی',
    close: 'بستن',
    yes: 'بله',
    no: 'خیر',
    confirm: 'تأیید',
    back: 'بازگشت',
    next: 'بعدی',
    previous: 'قبلی',
    submit: 'ارسال',
    reset: 'بازنشانی'
  },
  navigation: {
    dashboard: 'داشبورد',
    clustering: 'خوشه‌بندی',
    campaign: 'کمپین',
    qrScanner: 'اسکن QR',
    reports: 'گزارش‌ها',
    settings: 'تنظیمات',
    profile: 'پروفایل'
  },
  dashboard: {
    title: 'داشبورد اصلی',
    totalClusters: 'تعداد خوشه‌ها',
    monthlyRevenue: 'درآمد ماهانه',
    lastCampaignROI: 'ROI آخرین کمپین',
    avgRxGrowth: 'میانگین رشد نسخه',
    clusterComparison: 'مقایسه خوشه‌ها',
    rxTrend: 'روند نسخه در ۶ ماه',
    specialtyShare: 'سهم تخصص‌ها',
    quickActions: 'اقدامات سریع',
    createCampaign: 'ساخت کمپین جدید',
    scanQR: 'اسکن QR دارو'
  },
  clustering: {
    title: 'خوشه‌بندی پزشکان و داروخانه‌ها',
    filters: 'فیلترها',
    province: 'استان',
    city: 'شهر',
    specialty: 'تخصص',
    rxLevel: 'سطح نسخه',
    competitors: 'رقبا',
    pharmacyCapacity: 'ظرفیت داروخانه',
    simulateClustering: 'شبیه‌سازی خوشه‌بندی',
    downloadTargetList: 'دانلود لیست هدف',
    silhouetteScore: 'امتیاز Silhouette'
  },
  campaign: {
    title: 'مدیریت کمپین',
    wizard: {
      step1: 'انتخاب خوشه‌ها',
      step2: 'تنظیم بودجه و نوع',
      step3: 'شبیه‌سازی ROI'
    },
    budget: 'بودجه',
    campaignType: 'نوع کمپین',
    sampleTherapy: 'نمونه درمانی',
    webinar: 'وبینار',
    gift: 'ارمغان',
    whatIf: 'تحلیل What-If',
    schedule: 'زمان‌بندی',
    preview: 'پیش‌نمایش'
  },
  qrScanner: {
    title: 'اسکن QR دارو',
    scanInstruction: 'دوربین را روی کد QR دارو قرار دهید',
    drugInfo: 'اطلاعات دارو',
    nearbyPharmacies: 'داروخانه‌های نزدیک',
    navigate: 'مسیریابی'
  }
}

// English translations
const en = {
  common: {
    loading: 'Loading...',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    search: 'Search',
    filter: 'Filter',
    export: 'Export',
    import: 'Import',
    refresh: 'Refresh',
    close: 'Close',
    yes: 'Yes',
    no: 'No',
    confirm: 'Confirm',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    submit: 'Submit',
    reset: 'Reset'
  },
  navigation: {
    dashboard: 'Dashboard',
    clustering: 'Clustering',
    campaign: 'Campaign',
    qrScanner: 'QR Scanner',
    reports: 'Reports',
    settings: 'Settings',
    profile: 'Profile'
  },
  dashboard: {
    title: 'Main Dashboard',
    totalClusters: 'Total Clusters',
    monthlyRevenue: 'Monthly Revenue',
    lastCampaignROI: 'Last Campaign ROI',
    avgRxGrowth: 'Avg Rx Growth',
    clusterComparison: 'Cluster Comparison',
    rxTrend: '6-Month Rx Trend',
    specialtyShare: 'Specialty Share',
    quickActions: 'Quick Actions',
    createCampaign: 'Create New Campaign',
    scanQR: 'Scan Drug QR'
  },
  clustering: {
    title: 'Doctor & Pharmacy Clustering',
    filters: 'Filters',
    province: 'Province',
    city: 'City',
    specialty: 'Specialty',
    rxLevel: 'Rx Level',
    competitors: 'Competitors',
    pharmacyCapacity: 'Pharmacy Capacity',
    simulateClustering: 'Simulate Clustering',
    downloadTargetList: 'Download Target List',
    silhouetteScore: 'Silhouette Score'
  },
  campaign: {
    title: 'Campaign Management',
    wizard: {
      step1: 'Select Clusters',
      step2: 'Set Budget & Type',
      step3: 'ROI Simulation'
    },
    budget: 'Budget',
    campaignType: 'Campaign Type',
    sampleTherapy: 'Sample Therapy',
    webinar: 'Webinar',
    gift: 'Gift',
    whatIf: 'What-If Analysis',
    schedule: 'Schedule',
    preview: 'Preview'
  },
  qrScanner: {
    title: 'Drug QR Scanner',
    scanInstruction: 'Point camera at drug QR code',
    drugInfo: 'Drug Information',
    nearbyPharmacies: 'Nearby Pharmacies',
    navigate: 'Navigate'
  }
}

const resources = {
  fa: { translation: fa },
  en: { translation: en }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'fa', // default language
    fallbackLng: 'fa',
    
    interpolation: {
      escapeValue: false
    },
    
    react: {
      useSuspense: false
    }
  })

export default i18n
