import { BRAND, PRICING_PLANS, LIVE_TEMPLATES } from "@/lib/constants";

/**
 * Canonical brand & spelling variations so Google, Bing, and AI search engines
 * associate Arabic, English, and common Franco/transliterated queries with Mot7km.
 */
export const BRAND_ALTERNATE_NAMES = [
  "متحكم",
  "Mot7km",
  "Mot7km Store",
  "mot7km.store",
  "منصة متحكم",
  "تطبيق متحكم",
  "متحكم للمطاعم",
  "متحكم منيو",
  "مُتَحَكِّم",
  "Motahkem",
  "Motahkam",
  "Mutahakim",
  "Mota7km",
  "Mot7km QR",
  "Mot7km Menu",
  "Smart Business Control",
] as const;

export const OFFICIAL_LOGO_URL = `${BRAND.domain}/assets/logo/mot7km_logo%20(2).png`;
export const DEFAULT_OG_IMAGE_URL = `${BRAND.domain}/og/og-home.png`;

export const BRAND_KEYWORDS = [
  "متحكم",
  "Mot7km",
  "mot7km.store",
  "منصة متحكم",
  "تطبيق متحكم",
  "متحكم للمطاعم",
  "متحكم للكافيهات",
  "منيو متحكم",
  "Motahkem",
  "Mutahakim",
  "Mota7km",
  "Mot7km QR Menu",
  "Mot7km menu",
  "Mot7km pricing",
  "أسعار متحكم",
] as const;

export const FEATURE_KEYWORDS_AR = [
  "منيو QR",
  "منيو إلكتروني للمطاعم",
  "منيو ديجيتال",
  "منيو مطعمك",
  "منيو مكانك",
  "منيو كافيهات",
  "منيو QR في مصر",
  "بديل المنيو الورقي",
  "تحويل المنيو الورقي لمنيو QR",
  "استيراد المنيو بالذكاء الاصطناعي",
  "منيو بالذكاء الاصطناعي",
  "تعديل أسعار المنيو الجماعي",
  "تعديل أسعار المطعم بضغطة واحدة",
  "التراجع عن تعديل الأسعار 24 ساعة",
  "منيو بألوان اللوجو",
  "قوالب منيو مطاعم وكافيهات",
  "طلبات واتساب بـ 0% عمولة",
  "منيو QR مع طلبات واتساب",
  "طلبات مطاعم بدون عمولة",
  "رفع تقييمات جوجل ماب للمطاعم",
  "Google Review Boost",
  "QR Standee PDF للطاولات",
  "تصميم ستاند QR للمطاعم",
  "عروض Happy Hour المجدولة",
  "منيو رمضان الفطار والسحور",
  "باقات منيو إلكتروني بالجنيه المصري",
  "نظام تشغيل مطاعم في مصر",
] as const;

export const FEATURE_KEYWORDS_EN = [
  "QR menu Egypt",
  "digital menu Egypt",
  "restaurant QR menu",
  "cafe digital menu",
  "AI menu importer",
  "convert paper menu to QR",
  "bulk price editor for restaurants",
  "24h undo price changes",
  "branding studio menu",
  "logo-matched restaurant menu",
  "0% commission WhatsApp ordering",
  "WhatsApp restaurant orders",
  "Google Review Boost",
  "QR standee PDF",
  "scheduled Happy Hour menu",
  "Ramadan Iftar Suhoor menu",
  "restaurant software Egypt",
  "no app QR menu",
] as const;

export const LIVE_FEATURE_LIST = [
  "AI Menu Importer — استيراد المنيو الورقي بالذكاء الاصطناعي في 3 دقائق (عربي وإنجليزي)",
  "Bulk Price Editor & 24h Undo — تعديل الأسعار الجماعي بنسبة أو قيمة مع تقريب لأقرب 5 ج.م وتراجع خلال 24 ساعة",
  "Branding Studio & 10 Templates — 10 قوالب ضيافة متكيفة مع ألوان شعار المطعم بدون مصمم",
  "Direct WhatsApp Ordering (0% Commission) — طلبات واتساب مباشرة ومرتّبة بـ 0% عمولة",
  "Policy-Compliant Google Review Boost — زيادة تقييمات Google Maps بشفافية كاملة بدون حجب الرابط",
  "QR Standee PDF & Scheduled Promos — ملفات QR عالية الدقة للطاولات وجدولة عروض Happy Hour ورمضان تلقائياً",
] as const;

/**
 * Canonical FAQ entries shared verbatim between the visible Homepage FAQ
 * component and the SSR `FAQPage` JSON-LD on `/`.
 */
export const HOME_FAQ_ITEMS = [
  {
    qAr: "إزاي أدفع الاشتراك عبر InstaPay؟",
    aAr: `في النسخة الحالية التفعيل يدوي وسريع: بتحوّل قيمة الباقة على InstaPay للرقم ${BRAND.instapayNumber} وتبعت إيصال التحويل على واتساب ${BRAND.whatsappDisplay}، وبنفعّل حسابك خلال 15–30 دقيقة.`,
    qEn: "How do I pay via InstaPay?",
    aEn: `Activation is manual and fast: transfer your plan fee via InstaPay to ${BRAND.instapayNumber}, send the receipt on WhatsApp (${BRAND.whatsappDisplay}), and we activate your account within 15–30 minutes.`,
  },
  {
    qAr: "إيه اللي بيحصل بعد ما تخلص تجربة الـ 14 يوم المجانية؟",
    aAr: "التجربة بدون بطاقة ائتمانية فمفيش أي خصم تلقائي. بعد الـ 14 يوم تقدر تختار الباقة المناسبة لك أو تكمل على باقة Free المجانية ومنيو مطعمك يفضل شغال بدون ما تفقد بياناتك.",
    qEn: "What happens after the 14-day free trial?",
    aEn: "No credit card is required, so there are zero surprise charges. After 14 days you can upgrade or stay on the Free plan without losing any menu data.",
  },
  {
    qAr: "هل العميل لازم ينزّل تطبيق عشان يفتح المنيو؟",
    aAr: "لا نهائياً. العميل بيمسح كود الـ QR بكاميرا الموبايل وبيفتح منيو مطعمك فوراً على المتصفح في أقل من ثانية.",
    qEn: "Do customers need to download an app?",
    aEn: "Never. Guests simply scan the QR code with their phone camera and your menu opens instantly in the browser.",
  },
  {
    qAr: "هل في أي عمولة على طلبات واتساب أو مصاريف مخفية؟",
    aAr: "لا. طلبات واتساب بـ 0% عمولة بالكامل وبتدخللك مباشرةً على رقم مطعمك، ومفيش أي مصاريف مخفية غير قيمة الباقة اللي اخترتها.",
    qEn: "Are there any commissions on WhatsApp orders?",
    aEn: "Zero. WhatsApp orders carry 0% commission and go directly to your WhatsApp number with no hidden fees.",
  },
  {
    qAr: "كام فرع مسموح بيه في باقة Pro Brand؟",
    aAr: "باقة Pro Brand بتغطي فرعين بالكامل بنفس السعر مع إدارة مستقلة للأسعار والأصناف والتقارير، ولو عندك أكثر من فرعين تواصل معنا لباقة مخصصة.",
    qEn: "How many branches are included in Pro Brand?",
    aEn: "Pro Brand includes 2 full branches with independent menus and pricing. Contact us if you operate more than 2 locations.",
  },
  {
    qAr: "إزاي ميزة Google Review Boost متوافقة مع سياسات Google؟",
    aAr: "الرابط المباشر لتقييم Google Maps بيظهر بوضوح لكل عميل بدون أي حجب أو فرز مسبق، ومعاه اختيار تواصل مباشر مع الإدارة لأي ملاحظة سريعة.",
    qEn: "Is Google Review Boost compliant with Google policies?",
    aEn: "Yes. Your direct Google Maps review link is always shown openly to every guest without gating, alongside an optional quick feedback channel.",
  },
  {
    qAr: "إيه مدة التفعيل لو بعتلك صورة المنيو الورقي؟",
    aAr: "بنرفع منيو مطعمك بالذكاء الاصطناعي وبنظبّط الأقسام والأسعار والألوان وبنبعتلك رابط المعاينة خلال نفس اليوم (غالباً 15–30 دقيقة وقت العمل).",
    qEn: "How fast is onboarding if I send menu photos?",
    aEn: "We import your paper menu with AI, organize categories, match your brand colors, and share your live preview within the same day (typically 15–30 minutes).",
  },
] as const;

export function buildOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${BRAND.domain}/#organization`,
    name: BRAND.nameAr,
    legalName: "Mot7km — متحكم",
    alternateName: [...BRAND_ALTERNATE_NAMES],
    slogan: BRAND.tagline,
    description:
      "منصة متحكم (Mot7km) المصرية لتحويل منيو المطعم الورقي لمنيو QR ذكي بألوان اللوجو بالذكاء الاصطناعي، تعديل أسعار جماعي مع Undo 24h، وطلبات واتساب مباشرة بـ 0% عمولة.",
    url: BRAND.domain,
    logo: {
      "@type": "ImageObject",
      url: OFFICIAL_LOGO_URL,
      width: 512,
      height: 512,
    },
    image: DEFAULT_OG_IMAGE_URL,
    email: "support@mot7km.store",
    foundingLocation: {
      "@type": "Place",
      name: "Cairo, Egypt",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cairo",
        addressCountry: "EG",
      },
    },
    areaServed: {
      "@type": "Country",
      name: "Egypt",
      sameAs: "https://en.wikipedia.org/wiki/Egypt",
    },
    knowsLanguage: ["ar", "en"],
    knowsAbout: [
      "Digital QR Menu",
      "AI Menu Importer",
      "Bulk Price Editor",
      "Restaurant Branding Studio",
      "Zero-Commission WhatsApp Ordering",
      "Google Review Boost",
      "QR Standee Design",
      "Scheduled Restaurant Promotions",
      "منيو QR للمطاعم والكافيهات في مصر",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+${BRAND.whatsappNumber}`,
        contactType: "sales",
        email: "support@mot7km.store",
        areaServed: "EG",
        availableLanguage: ["ar", "en"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "support@mot7km.store",
        areaServed: "EG",
        availableLanguage: ["ar", "en"],
      },
    ],
    sameAs: [
      BRAND.socials.facebook,
      BRAND.socials.instagram,
      BRAND.socials.tiktok,
      BRAND.socials.linkedin,
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${BRAND.domain}/#website`,
    url: BRAND.domain,
    name: "متحكم | Mot7km",
    alternateName: [...BRAND_ALTERNATE_NAMES],
    description:
      "منيو QR ذكي للمطاعم والكافيهات في مصر بالذكاء الاصطناعي — تعديل أسعار جماعي، هوية بألوان اللوجو، وطلبات واتساب بـ 0% عمولة.",
    inLanguage: ["ar-EG", "en"],
    publisher: { "@id": `${BRAND.domain}/#organization` },
  };
}

export function buildSoftwareAppSchema(url: string = BRAND.domain) {
  return {
    "@type": "SoftwareApplication",
    "@id": `${BRAND.domain}/#application`,
    name: "متحكم | Mot7km",
    alternateName: [...BRAND_ALTERNATE_NAMES],
    operatingSystem: "Web, iOS, Android",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Digital Menu & Restaurant Operations SaaS",
    description:
      "منصة متحكم لتحويل المنيو الورقي لمنيو QR تفاعلي بألوان اللوجو بالذكاء الاصطناعي، تعديل الأسعار الجماعي مع Undo خلال 24 ساعة، وطلبات واتساب بـ 0% عمولة.",
    url,
    image: DEFAULT_OG_IMAGE_URL,
    screenshot: [
      `${BRAND.domain}/hero-showcase.webp`,
      `${BRAND.domain}/features/feat-ai.webp`,
      `${BRAND.domain}/features/feat-bulk.webp`,
      `${BRAND.domain}/features/feat-brand.webp`,
      `${BRAND.domain}/features/feat-whatsapp.webp`,
      `${BRAND.domain}/features/feat-reviews.webp`,
      `${BRAND.domain}/features/feat-standee.webp`,
    ],
    inLanguage: ["ar", "en"],
    availableLanguage: ["ar", "en"],
    countriesSupported: "EG",
    featureList: [...LIVE_FEATURE_LIST],
    keywords: [...BRAND_KEYWORDS, ...FEATURE_KEYWORDS_AR, ...FEATURE_KEYWORDS_EN].join(", "),
    author: { "@id": `${BRAND.domain}/#organization` },
    publisher: { "@id": `${BRAND.domain}/#organization` },
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "0",
      highPrice: "950",
      priceCurrency: "EGP",
      offerCount: "4",
      offers: [
        ...PRICING_PLANS.map((plan) => ({
          "@type": "Offer",
          name: `${plan.nameEn} (${plan.nameAr})`,
          price: String(plan.monthlyEgp),
          priceCurrency: "EGP",
          description: plan.taglineAr,
          url: `${BRAND.domain}/pricing`,
        })),
        {
          "@type": "Offer",
          name: "Founding 30 (Pro Brand Launch Cohort)",
          price: String(BRAND.foundingProMonthlyEgp),
          priceCurrency: "EGP",
          description:
            "خصم 30% ثابت لأول 30 مطعم وكافيه على باقة Pro Brand مع تجهيز مجاني للمنيو",
          url: `${BRAND.domain}/pricing`,
        },
      ],
    },
  };
}

export function buildBreadcrumbSchema(
  items: ReadonlyArray<{ name: string; item: string }>
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

export function buildFeaturesItemListSchema() {
  return {
    "@type": "ItemList",
    name: "مميزات منصة متحكم (Mot7km Features)",
    url: `${BRAND.domain}/features`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "AI Menu Importer — استيراد المنيو الورقي بالذكاء الاصطناعي في 3 دقائق",
        description:
          "استخراج الأقسام والأصناف والأحجام والأسعار عربي وإنجليزي من صور المنيو الورقي.",
        url: `${BRAND.domain}/blog/ai-menu-importer`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Bulk Price Editor & Undo 24h — تعديل الأسعار الجماعي",
        description:
          "تعديل قسم كامل بنسبة أو قيمة مع تقريب لأقرب 5 ج.م وإمكانية التراجع الكامل خلال 24 ساعة.",
        url: `${BRAND.domain}/blog/bulk-price-editor`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Branding Studio & 10 Templates — هوية بصرية بألوان اللوجو",
        description:
          "تخصيص المنيو بألوان شعار المطعم تلقائياً عبر 10 قوالب مصممة للكافيهات والمطاعم.",
        url: `${BRAND.domain}/blog/templates-and-branding`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Direct WhatsApp Orders — طلبات واتساب بـ 0% عمولة",
        description:
          "استلام طلبات دليفري وتيك أواي مرتّبة مباشرة على واتساب المطعم بدون أي عمولة.",
        url: `${BRAND.domain}/blog/whatsapp-zero-commission`,
      },
      {
        "@type": "ListItem",
        position: 5,
        name: "Google Review Boost — رفع تقييمات Google Maps بشفافية",
        description:
          "رابط تقييم Google Maps مفتوح لكل عميل بدون حجب، مع قناة تواصل داخلية سريعة.",
        url: `${BRAND.domain}/blog/google-review-boost`,
      },
      {
        "@type": "ListItem",
        position: 6,
        name: "QR Standee PDF & Scheduled Promos — ستاند QR وجدولة العروض",
        description:
          "تصدير ملفات QR عالية الدقة للطاولات وجدولة تلقائية لعروض Happy Hour والفطار والسحور.",
        url: `${BRAND.domain}/blog/qr-mistakes-and-standee`,
      },
    ],
  };
}

export function buildTemplatesItemListSchema() {
  return {
    "@type": "ItemList",
    name: "نماذج منيو QR حيّة من متحكم (Mot7km Live Templates)",
    url: `${BRAND.domain}/demo`,
    itemListElement: LIVE_TEMPLATES.map((tpl, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${tpl.nameAr} — ${tpl.sampleBrandEn}`,
      description: tpl.descAr,
      url: tpl.url,
    })),
  };
}
