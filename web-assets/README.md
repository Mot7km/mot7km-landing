# حزمة أصول موقع **متحكم (`mot7km.store`)** الجاهزة للتركيب (`web-assets/`)

> انسخ محتوى هذا المجلد مباشرة إلى `public/` داخل مشروع Next.js (مع وضع ملفات `favicons/` في `app/` أو `public/`) — جميع الصور مضغوطة `WebP` فائق الخفّة (`25–150 KB`)، وصور `OG` بصيغة `PNG/JPG` (`< 250 KB`) لضمان التوافق 100% مع معاينات واتساب وفيسبوك، وموك أبس الـ Hero جاهزة للتركيب الفوري كطبقات شفافة (`Admin Dashboard` + `Mobile Mockups`)!
> **المرجع التنفيذي الكامل للمطور:** [`product-docs/mvp-roadmap/WEB_WEBSITE_HANDOFF_PLAN.md`](../product-docs/mvp-roadmap/WEB_WEBSITE_HANDOFF_PLAN.md) · **الثيم المعتمد:** Dark Obsidian Luxury (`#050914` فقط بدون Light/Dark Toggle).

---

## 1. خريطة الملفات وأماكن تركيبها في `mot7km.store`

| المسار داخل `web-assets/` | المقاس | الحجم | الاستخدام في الموقع |
| :--- | :---: | :---: | :--- |
| **`hero-showcase.webp`** ★ | `1440×960` (شفاف) | `~150 KB` | **Hero Section الرئيسي (مجمّع):** `Admin Dashboard` + منيو العميل + تطبيق المالك |
| **`hero-admin-dashboard.webp`** | `1280×800` (شفاف) | `~74 KB` | **لوحة تحكم الويب المستقلة (`Admin Dashboard`)** — مثالية للـ Parallax أو قسم الإدارة |
| **`hero-mobile-pair.webp`** | `1080×960` (شفاف) | `~130 KB` | **موك أب مزدوج نظيف للموبايلين** (`Flutter App` + `menu.mot7km.store`) |
| **`compare-before.webp`** | `800×600` | `27 KB` | مقارنة «قبل متحكم» (المنيو الورقي والستيكر الأبيض والـ PDF) |
| **`compare-after.webp`** | `800×600` | `28 KB` | مقارنة «بعد متحكم» (المنيو الديجيتال السريع وواتساب `0%`) |
| **`features/feat-ai.webp`** | `960×640` | `35 KB` | كارت Bento #1: `AI Menu Importer` (عربي + إنجليزي في 3 دقايق) |
| **`features/feat-bulk.webp`** | `960×640` | `35 KB` | كارت Bento #2: `Bulk Price Editor` (`+15%` + تقريب لأقرب 5 ج.م + `Undo 24h`) |
| **`features/feat-brand.webp`** | `960×640` | `34 KB` | كارت Bento #3: `Branding Studio` + `10` قوالب متخصصة |
| **`features/feat-whatsapp.webp`** | `960×640` | `35 KB` | كارت Bento #4: طلبات واتساب `0%` عمولة (`60,000 EGP` توفير سنوي) |
| **`features/feat-reviews.webp`** | `960×640` | `38 KB` | كارت Bento #5: `Google Review Boost` (شفاف ومتوافق مع سياسات Google) |
| **`features/feat-standee.webp`** | `960×640` | `29 KB` | كارت Bento #6: `QR Standee PDF` + عروض الفطار والسحور المجدولة |
| **`templates/tpl-cafe.webp`** | `600×1200` (شفاف) | `60 KB` | معرض القوالب — تاب **كافيه** (`روستري كافيه` · Grid Layout) |
| **`templates/tpl-bakery.webp`** | `600×1200` (شفاف) | `49 KB` | معرض القوالب — تاب **مخبز** (`لو بريوش بيكري` · List Layout) |
| **`templates/tpl-qsr.webp`** | `600×1200` (شفاف) | `70 KB` | معرض القوالب — تاب **برجر QSR** (`أنجوس سماش هاوس` · Grid Layout) |
| **`templates/tpl-dining.webp`** | `600×1200` (شفاف) | `52 KB` | معرض القوالب — تاب **مطعم فاخر** (`ميزون جريل` · List Layout) |
| **`templates/app-dashboard.webp`** | `600×1200` (شفاف) | `41 KB` | سكشن تطبيق الموبايل / تحميل التطبيق (مطابق لداشبورد Flutter الحقيقي!) |
| **`founding30-vip-card.webp`** | `900×540` (شفاف) | `28 KB` | بانر عرض **`Founding 30`** (`665 ج.م/شهر` + `InstaPay`) في قسم الأسعار |
| **`pricing/plan-free.webp`** | `800×1040` (شفاف) | `46 KB` | بطاقة الباقة المجانية **`Free` (`0 ج.م`)** جاهزة للويب والواتساب |
| **`pricing/plan-starter.webp`** | `800×1040` (شفاف) | `63 KB` | بطاقة الباقة الأساسية **`Starter` (`590 ج.م/شهر`)** |
| **`pricing/plan-pro-brand.webp`** | `800×1040` (شفاف) | `66 KB` | بطاقة **`Pro Brand ★` (`950 ج.م/شهر` · `Founding 30: 665`)** |
| **`pricing/plans-comparison.webp`** | `1440×880` | `86 KB` | صورة مقارنة الـ **3 باقات جنباً إلى جنب** للويب ولينكدإن وواتساب |
| **`og/og-home.png`** | `1200×630` | `228 KB` | `og:image` للصفحة الرئيسية (متوافق 100% مع واتساب وفيسبوك ولينكدإن) |
| **`og/og-pricing.png`** | `1200×630` | `242 KB` | `og:image` لصفحة الأسعار |
| **`brand/*`** | `SVG` + `PNG` | خفيف | `logo-dark.svg` (للـ Navbar والفوتر) + `emblem.svg` / `emblem.png` |
| **`favicons/*`** | متعدد | `< 40 KB` | `favicon.ico` · `favicon-32x32.png` · `apple-touch-icon.png` · `icon-192.png` · `icon-512.png` |
| **`blog/*.webp` + `*-og.jpg`** | `1200×630` | `25–78 KB` | أغلفة الـ **`13` مقال SEO** (`00a–00c` + `01–10`) بـ `WebP` للمدونة و`JPG` للـ OG! |

---

## 2. كود التركيب السريع في `Next.js` (جاهز للنسخ)

### تركيب موك أب الـ Hero الرئيسي (`Next.js <Image>` — تحميل فوري `priority`)
```tsx
import Image from 'next/image';

{/* خيار 1: التكوين الكامل المجمّع (Admin Dashboard + تطبيق المالك + المنيو الحيّ) */}
<div className="relative mx-auto w-full max-w-6xl">
  <Image
    src="/hero-showcase.webp"
    alt="لوحة تحكم متحكم ومنيو QR التفاعلي على الموبايل"
    width={1440}
    height={960}
    priority
    className="w-full h-auto drop-shadow-[0_32px_80px_rgba(2,6,23,0.9)]"
  />
</div>

{/* أو خيار 2: تحريك طبقة الداشبورد والموبايلين بشكل منفصل (Parallax) باستخدام:
    /hero-admin-dashboard.webp + /hero-mobile-pair.webp */}
```

### ميتاداتا الصفحة الرئيسية (`app/layout.tsx`)
```tsx
export const metadata = {
  metadataBase: new URL('https://mot7km.store'),
  title: 'متحكم | Mot7km — منيو QR ذكي لمطعمك بالـ AI في 3 دقايق',
  description:
    'حوّل منيو مطعمك الورقي لمنيو QR فخم بألوان اللوجو بالذكاء الاصطناعي، تعديل أسعار جماعي بضغطة، وطلبات واتساب بـ 0% عمولة.',
  icons: {
    icon: '/favicons/favicon.ico',
    apple: '/favicons/apple-touch-icon.png',
  },
  openGraph: {
    images: [{ url: '/og/og-home.png', width: 1200, height: 630, alt: 'متحكم Mot7km' }],
    locale: 'ar_EG',
    type: 'website',
  },
};
```
