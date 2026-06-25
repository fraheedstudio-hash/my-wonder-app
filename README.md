# Wonder — نافذة استلام وتسليم آمنة للمبدعين

> سلّم أعمالك بثقة. استلم حقك أولاً.

---

## 🚀 تشغيل المشروع

### المتطلبات
- Node.js 18+
- npm أو yarn أو pnpm

### التثبيت

```bash
npm install
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000)

---

## 📁 هيكل المشروع

```
src/
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata)
│   ├── page.tsx            # الصفحة الرئيسية
│   ├── login/page.tsx      # صفحة تسجيل الدخول
│   ├── dashboard/page.tsx  # لوحة تحكم المصوّر
│   └── projects/[id]/page.tsx  # صفحة المشروع المحمية
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx      # النافذة التفاعلية
│   │   ├── HowItWorksSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── DiscoverySection.tsx  # اكتشاف المبدعين مع فلاتر
│   │   ├── PricingSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── CTASection.tsx
│   └── ui/
│       └── SubscriptionPopup.tsx  # نافذة الاشتراك المنبثقة
├── lib/
│   └── utils.ts
└── types/
    └── index.ts  # جميع الأنواع والثوابت
```

---

## 🎨 نظام التصميم

| المتغير        | القيمة      | الاستخدام        |
|---------------|-------------|-----------------|
| `--bg`        | `#0E1215`   | الخلفية الرئيسية |
| `--surf`      | `#141A1E`   | الأسطح          |
| `--card`      | `#1C2428`   | البطاقات        |
| `--teal`      | `#2BA8C8`   | اللون الأساسي   |
| `--teal-l`    | `#5DC8E0`   | تيل فاتح        |
| `--orange`    | `#E8943A`   | CTA والمميز     |
| `--orange-l`  | `#F5B06A`   | برتقالي فاتح    |

---

## ⚙️ المتغيرات البيئية المطلوبة

أنشئ ملف `.env.local`:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_SUPABASE_URL=https://...supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 🗂️ الصفحات المخططة

| الصفحة                  | الحالة        |
|------------------------|--------------|
| `/` الرئيسية           | ✅ مكتملة    |
| `/login`               | ✅ مكتملة    |
| `/signup`              | 🔧 قريباً    |
| `/dashboard`           | ✅ مكتملة    |
| `/projects/new`        | 🔧 قريباً    |
| `/projects/[id]`       | ✅ مكتملة    |
| `/photographers`       | 🔧 قريباً    |
| `/pricing`             | 🔧 قريباً    |
| `/how-it-works`        | 🔧 قريباً    |

---

## 🔌 التقنيات المستخدمة

- **Next.js 14** — App Router + Server Components
- **TypeScript** — أمان الأنواع
- **Tailwind CSS** — التنسيق
- **Stripe** — بوابة الدفع + Escrow
- **Supabase** — قاعدة البيانات والمصادقة
- **Vercel** — الاستضافة

---

## 📦 النشر على Vercel

```bash
npm run build
vercel deploy
```

---

Made with ❤️ by Wonder Team
