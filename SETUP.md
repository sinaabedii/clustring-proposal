# راهنمای راه‌اندازی سریع

## 🚀 شروع سریع

### گام ۱: نصب وابستگی‌ها
```bash
npm install
```

### گام ۲: اجرای برنامه
```bash
npm run dev
```

یا می‌توانید فایل `start.bat` را اجرا کنید.

### گام ۳: مشاهده برنامه
برنامه روی آدرس زیر اجرا می‌شود:
```
http://localhost:3000
```

---

## 📁 فایل‌های کلیدی ایجاد شده

### ساختار اصلی
- ✅ **package.json** - وابستگی‌ها و اسکریپت‌ها
- ✅ **vite.config.ts** - تنظیمات Vite و PWA
- ✅ **tailwind.config.js** - تم و RTL support
- ✅ **tsconfig.json** - تنظیمات TypeScript

### کامپوننت‌های اصلی
- ✅ **src/app/App.tsx** - کامپوننت ریشه
- ✅ **src/routes/AppRoutes.tsx** - مسیریابی
- ✅ **src/widgets/Layout.tsx** - چیدمان اصلی
- ✅ **src/widgets/Sidebar.tsx** - نوار کناری
- ✅ **src/widgets/Header.tsx** - هدر

### صفحات
- ✅ **src/pages/Dashboard.tsx** - داشبورد اصلی
- ✅ **src/pages/Onboarding.tsx** - راه‌اندازی اولیه
- ✅ **src/pages/Clustering.tsx** - خوشه‌بندی
- ✅ **src/pages/Campaign.tsx** - مدیریت کمپین
- ✅ **src/pages/QRScanner.tsx** - اسکنر QR
- ✅ **src/pages/Reports.tsx** - گزارش‌ها
- ✅ **src/pages/Settings.tsx** - تنظیمات

### مدیریت State
- ✅ **src/shared/stores/useAppStore.ts** - Zustand store
- ✅ **src/shared/providers/ThemeProvider.tsx** - مدیریت تم

### داده‌های Mock
- ✅ **src/mocks/types.ts** - تعریف انواع داده
- ✅ **src/mocks/generators.ts** - تولید داده‌های جعلی

### UI Components
- ✅ **src/shared/components/Button.tsx**
- ✅ **src/shared/components/Card.tsx**
- ✅ **src/shared/components/Modal.tsx**
- ✅ **src/shared/components/LoadingSpinner.tsx**

### Widgets
- ✅ **src/widgets/KPICard.tsx** - کارت‌های KPI
- ✅ **src/widgets/ChartContainer.tsx** - نمودارها
- ✅ **src/widgets/QuickActions.tsx** - اقدامات سریع
- ✅ **src/widgets/ClusterMap.tsx** - نقشه خوشه‌ها

---

## 🎯 ویژگی‌های پیاده‌سازی شده

### ✅ آماده
- [x] ساختار پروژه کامل
- [x] تنظیمات TypeScript و Vite
- [x] تم دارک/لایت با انیمیشن
- [x] پشتیبانی کامل RTL
- [x] مدیریت state با Zustand
- [x] i18n (فارسی/انگلیسی)
- [x] کامپوننت‌های UI پایه
- [x] داشبورد با KPI و نمودارها
- [x] تولید داده‌های Mock واقعی‌نما
- [x] نقشه تعاملی با Leaflet
- [x] صفحه Onboarding
- [x] مسیریابی کامل

### 🚧 نیاز به توسعه بیشتر
- [ ] پیاده‌سازی کامل صفحه خوشه‌بندی
- [ ] ویزارد ساخت کمپین
- [ ] اسکنر QR با دوربین
- [ ] گزارش‌ساز Drag & Drop
- [ ] جداول مجازی
- [ ] فیلترهای پیشرفته
- [ ] شبیه‌سازی K-Means در WebWorker

---

## 🔧 دستورات مفید

```bash
# اجرای محیط توسعه
npm run dev

# ساخت برای production
npm run build

# پیش‌نمایش build
npm run preview

# لینت کردن کد
npm run lint

# اجرای تست‌ها
npm run test

# اجرای Storybook
npm run storybook
```

---

## 🎨 تم و استایل

### رنگ‌های اصلی
- **Primary**: `#0ea5e9` (آبی آسمانی)
- **Secondary**: `#10b981` (سبز زمردی)
- **۱۴ رنگ** برای خوشه‌ها

### فونت‌ها
- **Vazirmatn**: فونت اصلی فارسی
- **Tabler Icons**: آیکون‌های خطی

### انیمیشن‌ها
- **Framer Motion**: انیمیشن‌های صفحه
- **Micro-interactions**: تعامل‌های ریز
- **60fps**: عملکرد روان

---

## 📱 صفحات اصلی

1. **Onboarding** (`/onboarding`) - راه‌اندازی اولیه
2. **Dashboard** (`/dashboard`) - داشبورد اصلی
3. **Clustering** (`/clustering`) - خوشه‌بندی
4. **Campaign** (`/campaign`) - مدیریت کمپین
5. **QR Scanner** (`/qr-scanner`) - اسکنر QR
6. **Reports** (`/reports`) - گزارش‌ها
7. **Settings** (`/settings`) - تنظیمات

---

## 🐛 عیب‌یابی

### مشکلات رایج
1. **خطای نصب**: مطمئن شوید Node.js 18+ نصب است
2. **خطای port**: پورت 3000 آزاد باشد
3. **خطای TypeScript**: `npm run build` را اجرا کنید

### لاگ‌ها
- مرورگر: F12 → Console
- ترمینال: خروجی npm run dev

---

## 📞 پشتیبانی

در صورت بروز مشکل:
1. README.md را مطالعه کنید
2. Issues در GitHub بررسی کنید
3. با تیم توسعه تماس بگیرید

---

**موفق باشید! 🚀**
