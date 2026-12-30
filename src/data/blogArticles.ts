export type BlogCategory = "ai" | "growth" | "branding" | "pricing";

export interface BlogSection {
  id: string;
  headingAr: string;
  headingEn: string;
  paragraphsAr: string[];
  paragraphsEn: string[];
  calloutAr?: string;
  calloutEn?: string;
}

export interface BlogArticle {
  slug: string;
  image: string;
  ogImage: string;
  category: BlogCategory;
  featured?: boolean;
  publishedAt: string;
  updatedAt: string;
  readMin: number;
  titleAr: string;
  titleEn: string;
  excerptAr: string;
  excerptEn: string;
  keywordsAr: string[];
  keywordsEn: string[];
  takeawaysAr: string[];
  takeawaysEn: string[];
  sections: BlogSection[];
  relatedSlugs: string[];
}

export const BLOG_CATEGORIES = [
  { id: "all", ar: "كل المقالات", en: "All Guides" },
  { id: "ai", ar: "الذكاء الاصطناعي والأسعار", en: "AI & Pricing" },
  { id: "growth", ar: "زيادة المبيعات", en: "Growth & Orders" },
  { id: "branding", ar: "الهوية والـ QR", en: "Branding & QR" },
  { id: "pricing", ar: "العروض والباقات", en: "Offers & Plans" },
] as const;

export const BLOG_ARTICLES: readonly BlogArticle[] = [
  {
    slug: "ai-menu-importer",
    image: "/blog/03-ai-menu-importer.webp",
    ogImage: "/blog/03-ai-menu-importer-og.jpg",
    category: "ai",
    featured: true,
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-29",
    readMin: 4,
    titleAr: "إزاي تحوّل منيو مطعمك الورقي لمنيو QR بالـ AI في 3 دقايق",
    titleEn:
      "How to convert your paper menu into a live QR menu in 3 minutes with AI",
    excerptAr:
      "ودّع إدخال الأصناف والأحجام يدوياً — دليلك العملي لمسح منيو مطعمك الورقي بالذكاء الاصطناعي واستخراج الأسعار عربي وإنجليزي بدقة.",
    excerptEn:
      "Stop manually typing every item and size — your practical playbook for converting printed menus into a live bilingual QR storefront with AI.",
    keywordsAr: [
      "تحويل المنيو الورقي لمنيو QR",
      "AI Menu Importer",
      "منيو مطعمك بالذكاء الاصطناعي",
      "منيو إلكتروني في مصر",
    ],
    keywordsEn: [
      "AI menu importer",
      "convert paper menu to QR menu",
      "digital menu Egypt",
      "Mot7km AI",
    ],
    takeawaysAr: [
      "صوّر صفحات منيو مطعمك الورقي بإضاءة واضحة وارفعها مباشرةً من موبايلك.",
      "الذكاء الاصطناعي يرتّب الأقسام والأسماء والأسعار والأحجام عربي وإنجليزي تلقائياً.",
      "راجع البيانات، طبّق ألوان اللوجو بضغطة، وانشر رابط المنيو وملف QR للطباعة فوراً.",
    ],
    takeawaysEn: [
      "Photograph your printed menu pages in clear lighting straight from your phone.",
      "AI extracts categories, dish names, sizes, and bilingual pricing automatically.",
      "Review everything in one clean workspace, match your logo colors, and publish instantly.",
    ],
    sections: [
      {
        id: "why-manual-fails",
        headingAr: "ليه إدخال الأصناف يدوياً بيأخّر إطلاق منيو مكانك؟",
        headingEn: "Why manual menu entry delays your digital launch",
        paragraphsAr: [
          "أكبر سبب بيخلّي أصحاب المطاعم والكافيهات في مصر يأجّلوا التحوّل لمنيو ديجيتال هو مش التكلفة — بل ساعات إدخال كل قسم، وكل صنف، وأحجام S و M و L، والإضافات والأسعار يدوياً بدون أخطاء.",
          "النتيجة المعتادة إن المنيو يفضل على ملف PDF تقيل أو مطبوع عليه ستيكر أسعار، لحد ما يتوفر وقت فراغ لترتيب البيانات — وغالباً الوقت ده مبيجيش في وسط ضغط التشغيل اليومي.",
        ],
        paragraphsEn: [
          "The biggest barrier keeping restaurants and cafes from going digital is rarely cost — it is spending hours manually typing every category, dish, size option, and modifier without making pricing typos.",
          "As a result, venues stay stuck on heavy PDFs or stickered paper menus while waiting for a quiet afternoon that rarely arrives during busy service.",
        ],
      },
      {
        id: "step-by-step-ai",
        headingAr: "خطوات التحويل الفوري باستخدام AI Menu Importer",
        headingEn: "Step-by-step import with AI Menu Importer",
        paragraphsAr: [
          "في لوحة تحكم متحكم، كل المطلوب تلتقط صورة واضحة لكل صفحة من المنيو الورقي أو تبعتلنا الصور مباشرةً على واتساب. المحرك بيقرأ الخطوط العربية والإنجليزية وبيفرّق بين اسم القسم، وصف الطبق، السعر، وخيارات الأحجام.",
          "خلال دقايق بتلاقي منيو مطعمك منظّم داخل مسودة تفاعلية جاهزة للمراجعة: تقدر تعدّل أي وصف، تضيف صور أطباقك عالية الدقة، أو ترتّب الأقسام الأكثر مبيعاً في أعلى الشاشة.",
        ],
        paragraphsEn: [
          "Inside Mot7km, simply capture clear photos of each printed page or share them directly on WhatsApp. The parser reads both Arabic and English layouts, separating categories, descriptions, base prices, and sizing tiers.",
          "Within minutes your entire menu lands in a clean draft workspace where you can refine copy, attach crisp dish photography, and reorder top-selling sections to the top.",
        ],
        calloutAr:
          "نصيحة عملية: صوّر كل صفحة بشكل عمودي في إضاءة متوازنة وتجنب انعكاس الفلاش على الورق اللامع عشان تطلع أدق نتيجة من أول محاولة.",
        calloutEn:
          "Practical tip: shoot each page straight-on under even light and avoid harsh flash glare on glossy paper for the cleanest extraction on the first pass.",
      },
      {
        id: "publish-and-brand",
        headingAr: "ربط ألوان اللوجو ونشر الـ QR في نفس الجلسة",
        headingEn: "Match your logo palette and go live the same session",
        paragraphsAr: [
          "بعد مراجعة الأصناف، مش محتاج مصمم يظبط شكل المنيو: اختار القالب المناسب لنشاطك (كافيه، مخبز، برجر QSR، أو مطعم فاخر) وطبّق ألوان شعارك تلقائياً عبر Branding Studio مع ضمان وضوح وتباين القراءة.",
          "بضغطة واحدة بتستلم رابط المنيو المباشر بدون تطبيق للعميل، ومعاه ملف QR Standee PDF عالي الدقة جاهز للطباعة على الطاولات فوراً.",
        ],
        paragraphsEn: [
          "Once items are verified, you do not need a designer to style the storefront. Select the template tailored to your concept and apply your brand palette inside Branding Studio with accessible text contrast.",
          "With one click you receive an instant app-less storefront link alongside a print-ready QR Standee PDF built for table display.",
        ],
      },
    ],
    relatedSlugs: [
      "bulk-price-editor",
      "templates-and-branding",
      "qr-mistakes-and-standee",
    ],
  },
  {
    slug: "mot7km-qr-menu-egypt",
    image: "/blog/01-intro.webp",
    ogImage: "/blog/01-intro-og.jpg",
    category: "growth",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-28",
    readMin: 4,
    titleAr: "دليل منصة متحكم: كل ما يحتاجه مطعمك لإدارة منيو QR احترافي في مصر",
    titleEn:
      "Meet Mot7km: everything your venue needs for a modern QR menu in Egypt",
    excerptAr:
      "تعرّف على منظومة متحكم الكاملة — من استيراد المنيو بالـ AI وتعديل الأسعار الجماعي، لطلبات واتساب بـ 0% عمولة وتقييمات Google الشفافة.",
    excerptEn:
      "Explore the complete Mot7km toolkit — from AI menu onboarding and bulk pricing to 0% commission WhatsApp ordering and compliant Google reviews.",
    keywordsAr: [
      "منصة متحكم",
      "Mot7km",
      "منيو QR في مصر",
      "منيو رقمي للمطاعم والكافيهات",
    ],
    keywordsEn: [
      "Mot7km platform",
      "QR menu Egypt",
      "restaurant digital menu",
      "smart business control",
    ],
    takeawaysAr: [
      "تجربة تصفح فورية بدون تنزيل تطبيق وبألوان وهوية مطعمك الخاصة.",
      "لوحة تحكم سحابية + تطبيق مالك المطعم لتعديل الأسعار ومتابعة الأداء لحظياً.",
      "تفعيل سريع في مصر عبر InstaPay وتجربة مجانية 14 يوم بدون بطاقة ائتمانية.",
    ],
    takeawaysEn: [
      "Instant app-less guest browsing styled directly around your venue identity.",
      "Cloud web dashboard plus owner mobile app for real-time price and menu control.",
      "Fast local activation via InstaPay and a 14-day free trial with no card required.",
    ],
    sections: [
      {
        id: "built-for-egypt",
        headingAr: "ليه بنينا متحكم خصيصاً لواقع تشغيل المطاعم في مصر؟",
        headingEn: "Built specifically for how Egyptian venues operate",
        paragraphsAr: [
          "المطاعم والكافيهات في مصر بتحتاج نظام سريع، خفيف، وبيتكلم عربي وإنجليزي بطبيعية — مش لوحة تحكم معقدة أو تسعير بالدولار بيرهق الميزانية الشهرية.",
          "متحكم بيجمعلك كل أدوات التحكم في المنيو والأسعار والعروض في مكان واحد بأسعار واضحة بالجنيه المصري ودعم مباشر عبر واتساب وتفعيل فوري عبر InstaPay.",
        ],
        paragraphsEn: [
          "Restaurants and cafes in Egypt need tools that are fast, lightweight, and natively bilingual — not bloated enterprise software billed in foreign currency.",
          "Mot7km unifies menu styling, bulk pricing, scheduled promotions, and direct orders in one calm workspace priced transparently in EGP with local InstaPay activation.",
        ],
      },
      {
        id: "core-pillars",
        headingAr: "الأدوات الأساسية اللي بتشتغل معاك من أول يوم",
        headingEn: "The core tools working for you from day one",
        paragraphsAr: [
          "البداية بتكون مع AI Menu Importer لتحويل المنيو الورقي خلال دقايق، وبعدها Bulk Price Editor اللي بيسمحلك تحدّث أسعار قسم كامل بنسبة أو مبلغ ثابت مع تقريب لأقرب 5 ج.م وحماية Undo 24h.",
          "أما على جانب المبيعات والهوية، فبتاخد 10 قوالب ضيافة متخصصة، ملف QR Standee PDF جاهز للطباعة، طلبات واتساب مرتّبة بـ 0% عمولة، وميزة Google Review Boost المتوافقة تماماً مع سياسات Google.",
        ],
        paragraphsEn: [
          "Start by importing printed pages in minutes with AI Menu Importer, then keep margins protected using Bulk Price Editor with smart 5 EGP rounding and a 24-hour safety undo.",
          "On the guest side, you get 10 hospitality templates, print-ready QR Standee PDFs, structured 0% fee WhatsApp orders, and fully policy-compliant Google Review Boost.",
        ],
      },
      {
        id: "start-risk-free",
        headingAr: "إزاي تبدأ تجربتك بدون أي مخاطرة؟",
        headingEn: "How to start your trial with zero risk",
        paragraphsAr: [
          "تقدر تبدأ بـ 14 يوم تجربة مجانية لباقة Pro Brand بدون بطاقة ائتمانية — ولو حبيت تبعتلنا صور المنيو الورقي على واتساب، فريقنا بيجهزلك المعاينة الحيّة مجاناً عشان تشوف النتيجة بنفسك قبل ما تختار باقتك.",
          "بعد انتهاء التجربة، تقدر تكمل على الباقة المجانية أو تشترك في Starter أو Pro Brand أو تلحق عرض الإطلاق الحصري Founding 30.",
        ],
        paragraphsEn: [
          "Start with a 14-day free Pro Brand trial requiring zero credit card details. Send your menu photos on WhatsApp and our team prepares your live preview free so you can judge it first-hand.",
          "After the trial, keep running on the Free plan or upgrade smoothly to Starter, Pro Brand, or the Founding 30 launch cohort.",
        ],
      },
    ],
    relatedSlugs: [
      "ai-menu-importer",
      "pricing-and-founding30",
      "whatsapp-zero-commission",
    ],
  },
  {
    slug: "paper-menu-pain",
    image: "/blog/02-paper-menu-pain.webp",
    ogImage: "/blog/02-paper-menu-pain-og.jpg",
    category: "growth",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-27",
    readMin: 3,
    titleAr: "التكلفة المخفية للمنيو الورقي وملفات الـ PDF في المطاعم المصرية",
    titleEn: "The hidden cost of reprinting paper menus and static PDFs",
    excerptAr:
      "كل تعديل أسعار بيكلفك طباعة جديدة أو ستيكر أبيض يضعف شكل البراند — اعرف التكلفة الحقيقية والبديل الأسرع.",
    excerptEn:
      "Every supplier price shift triggers reprints or awkward stickers that erode brand trust — see what static menus really cost.",
    keywordsAr: [
      "تكلفة طباعة المنيو",
      "بديل منيو PDF",
      "منيو مطعمك بدون طباعة",
      "تحويل المنيو لـ QR",
    ],
    keywordsEn: [
      "paper menu printing cost",
      "PDF menu alternative",
      "digital menu benefits",
      "QR menu Egypt",
    ],
    takeawaysAr: [
      "ستيكرات تعديل الأسعار والشطب اليدوي بتأثر مباشرةً على انطباع العميل عن جودة المكان.",
      "ملفات الـ PDF التقيلة بتبطّأ فتح المنيو على باقة الموبايل وبتجبر العميل على Zoom متكرر.",
      "منيو QR تفاعلي بيلغي مصاريف إعادة الطباعة وبيسمحلك بتحديث الأسعار في ثانية واحدة.",
    ],
    takeawaysEn: [
      "Price stickers and crossed-out ink directly weaken guest perception of quality.",
      "Heavy static PDFs burn mobile data and force frustrating pinch-zooming.",
      "A live QR menu eliminates reprint cycles and updates every table in seconds.",
    ],
    sections: [
      {
        id: "reprint-cycle",
        headingAr: "دورة إعادة الطباعة اللي بتستنزف الميزانية",
        headingEn: "The endless reprint cycle draining margins",
        paragraphsAr: [
          "مع تغيّر أسعار البن والألبان واللحوم والتغليف خلال السنة، أي منيو مطبوع بيبقى قديم خلال أسابيع قليلة. بين إعادة الطباعة الكاملة أو تأجيلها مع لصق ستيكر أبيض فوق كل رقم، التكلفة المباشرة وتكلفة الصورة الذهنية بيزيدوا باستمرار.",
          "الـ QR الثابت على الترابيزة مع منيو رقمي بيفصل بين تصميم الطاولة وبين الأسعار المتغيرة: تطبع الـ Standee مرة واحدة، وتحدّث المنيو عدد لا نهائي من المرات من موبايلك.",
        ],
        paragraphsEn: [
          "When bean, dairy, meat, and packaging costs move throughout the year, printed menus become outdated fast — forcing either repeated print bills or awkward price stickers over old figures.",
          "Table QR standees separate your physical print from your live data: print once and update dishes, photos, and pricing unlimited times from your phone.",
        ],
      },
      {
        id: "why-pdf-hurts",
        headingAr: "ليه ملف PDF على الموبايل مش بديل حقيقي؟",
        headingEn: "Why hosting a static PDF is not a real solution",
        paragraphsAr: [
          "كتير من المطاعم بتحط رابط PDF على كود الـ QR، لكن النتيجة إن العميل بينتظر ملف تقيل يتحمّل وبيكبّر الشاشة بصعوبة عشان يقرأ وصف الطبق أو يلاقي السعر.",
          "المنيو التفاعلي المبني للموبايل بيفتح فوراً في أقل من ثانية بخط واضح، وأقسام سهلة التمرير، وأزرار اختيار الأحجام والإضافات وإرسال الطلب مباشرةً.",
        ],
        paragraphsEn: [
          "Many venues link their QR code to a PDF export of their printed layout, forcing guests to wait for a heavy download and pinch-zoom through dense columns.",
          "A mobile-first digital menu opens smoothly in under a second with crisp typography, thumb-friendly category navigation, and instant add-to-order flows.",
        ],
        calloutAr:
          "اختبار سريع: افتح منيو مطعمك الحالي من موبايلك على باقة 4G بدون Wi-Fi — لو احتجت تعمل Zoom عشان تقرأ السعر، فده وقت التحوّل لمنيو ديجيتال.",
        calloutEn:
          "Quick check: open your current menu on a phone over mobile data — if you have to pinch-zoom to read a price, guests are experiencing that friction too.",
      },
      {
        id: "hidden-opportunity",
        headingAr: "إزاي المنيو الرقمي بيزوّد رضا العميل وسرعة الطلب؟",
        headingEn: "Turning menu friction into smoother hospitality",
        paragraphsAr: [
          "لما العميل يشوف صور واضحة للأصناف المتاحة فقط (بدون أصناف خلصت من المطبخ)، وأسعار دقيقة، وخيارات منظّمة، وقت الاختيار بيقل وأخطاء الطلب بتتلاشى.",
          "وده بيخلّي فريقك يركّز على الضيافة وجودة التقديم بدل الاعتذار عن أسعار قديمة في المنيو الورقي.",
        ],
        paragraphsEn: [
          "Showing clear photography, only available dishes (hiding sold-out items instantly), and transparent modifier pricing shortens decision time and reduces order confusion.",
          "Your floor team spends more time delivering great hospitality instead of apologizing for outdated printed prices.",
        ],
      },
    ],
    relatedSlugs: [
      "ai-menu-importer",
      "bulk-price-editor",
      "qr-mistakes-and-standee",
    ],
  },
  {
    slug: "bulk-price-editor",
    image: "/blog/04-bulk-price-editor.webp",
    ogImage: "/blog/04-bulk-price-editor-og.jpg",
    category: "ai",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-28",
    readMin: 3,
    titleAr: "تعديل الأسعار الجماعي مع تقريب لأقرب 5 ج.م وحماية Undo 24h",
    titleEn: "Bulk Price Editor with smart 5 EGP rounding and 24-hour Undo",
    excerptAr:
      "حدّث أسعار قسم القهوة أو البرجر بالكامل بنسبة أو مبلغ ثابت بدون أرقام كسرية مزعجة وبشبكة أمان كاملة للتراجع.",
    excerptEn:
      "Adjust entire categories by percentage or fixed EGP with clean rounded menu prices and a one-click 24-hour rollback.",
    keywordsAr: [
      "تعديل أسعار المنيو الجماعي",
      "Bulk Price Editor",
      "Undo 24h",
      "إدارة أسعار المطعم",
    ],
    keywordsEn: [
      "bulk price editor",
      "restaurant price updates",
      "smart rounding menu prices",
      "24 hour undo",
    ],
    takeawaysAr: [
      "حدّث قسم واحد أو المنيو بالكامل بنسبة مئوية أو زيادة ثابتة بالجنيه المصري.",
      "التقريب التلقائي لأقرب 5 ج.م يحافظ على أرقام شيك ومريحة في الحساب والكاشير.",
      "كل تعديل جماعي محفوظ بلقطة أمان Undo 24h تقدر تتراجع عنها بضغطة واحدة.",
    ],
    takeawaysEn: [
      "Target one category or your entire menu with percentage or fixed EGP adjustments.",
      "Automatic rounding to the nearest 5 EGP keeps menu pricing clean and cashier-friendly.",
      "Every batch update stores a 24-hour Undo snapshot for instant one-click rollback.",
    ],
    sections: [
      {
        id: "speed-without-risk",
        headingAr: "سرعة التحديث في وقت ضغط التشغيل",
        headingEn: "Fast updates without spreadsheet stress",
        paragraphsAr: [
          "لما سعر خامة أساسية زي البن أو الجبنة يتغيّر، تعديل 40 أو 60 صنف واحد ورا التاني بيستهلك وقت كبير وبيزوّد احتمالية إن صنف يتنسي بسعر قديم يسبّب خسارة أو إحراج مع العميل.",
          "أداة Bulk Price Editor في متحكم بتسمحلك تحدّد القسم المستهدف، تدخل نسبة التغيير (مثلاً +10%) أو مبلغ ثابت، وتراجع المعاينة قبل وبعد في نفس الشاشة قبل الاعتماد.",
        ],
        paragraphsEn: [
          "When a core ingredient shifts in price, manually editing 50 individual menu items invites mistakes — and forgetting a single dish creates awkward billing discrepancies.",
          "Mot7km's Bulk Price Editor lets you choose the target category, enter a percentage or fixed EGP step, and preview exact before-and-after values before confirming.",
        ],
      },
      {
        id: "smart-rounding",
        headingAr: "ليه التقريب لأقرب 5 ج.م فرق كبير؟",
        headingEn: "Why rounding to the nearest 5 EGP matters",
        paragraphsAr: [
          "زيادة 10% على مشروب سعره 115 ج.م بتطلّع 126.5 ج.م — وده رقم غير مريح للعميل ولا في الفكة اليومية للكاشير.",
          "بتفعيل التقريب الذكي لأقرب 5 ج.م، السعر بيتحوّل تلقائياً إلى 125 أو 130 ج.م بشكل متناسق في كل أصناف القسم بدون ما تحسب رقم واحد بإيدك.",
        ],
        paragraphsEn: [
          "Applying a flat 10% lift to a 115 EGP drink creates 126.5 EGP — clunky on a luxury menu and slow to handle at the cash register.",
          "Enabling smart rounding to the nearest 5 EGP automatically snaps every updated item to clean, easy-to-read hospitality pricing.",
        ],
      },
      {
        id: "undo-safety",
        headingAr: "شبكة أمان Undo 24h لراحة بالك",
        headingEn: "Peace of mind with 24-hour Undo snapshots",
        paragraphsAr: [
          "أكبر قلق في التعديلات الجماعية هو الضغط بالخطأ على قسم غير مقصود. عشان كده كل عملية Bulk Edit في متحكم بتحتفظ بنسخة مرجعية لمدة 24 ساعة.",
          "بضغطة واحدة على زر Undo، الأسعار بترجع فوراً لحالتها السابقة لكل الأصناف بدون ما تضيع أي مجهود.",
        ],
        paragraphsEn: [
          "The main hesitation with bulk editing is accidentally applying a change to the wrong category. Every batch update in Mot7km captures an automatic rollback snapshot for 24 hours.",
          "Clicking Undo restores every affected dish instantly to its exact prior pricing with zero guesswork.",
        ],
      },
    ],
    relatedSlugs: [
      "ai-menu-importer",
      "happy-hour-and-ramadan",
      "paper-menu-pain",
    ],
  },
  {
    slug: "templates-and-branding",
    image: "/blog/05-templates-and-branding.webp",
    ogImage: "/blog/05-templates-and-branding-og.jpg",
    category: "branding",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-28",
    readMin: 4,
    titleAr: "10 قوالب ضيافة مخصصة وBranding Studio بألوان لوجو مطعمك",
    titleEn: "10 hospitality templates & Branding Studio matched to your logo",
    excerptAr:
      "ليه منيو الكافيه المختص يختلف عن منيو المخبز أو البرجر؟ اختار التخطيط المناسب واضبط ألوان براندك بدون مصمم.",
    excerptEn:
      "Why specialty cafes, bakeries, and burger venues each need distinct layouts — and how to match your logo palette automatically.",
    keywordsAr: [
      "قوالب منيو QR",
      "Branding Studio",
      "تصميم منيو كافيه",
      "هوية منيو مطعمك",
    ],
    keywordsEn: [
      "QR menu templates",
      "restaurant branding studio",
      "cafe digital menu design",
      "brand matched menu",
    ],
    takeawaysAr: [
      "كل نوع نشاط له طريقة عرض مختلفة تساعد العميل يختار أسرع ويطلب إضافات أكتر.",
      "Branding Studio يطبّق ألوان اللوجو مع الحفاظ على وضوح وتباين القراءة على كل الشاشات.",
      "يمكنك إزالة شعار متحكم بالكامل واستخدام دومينك الخاص على باقة Pro Brand.",
    ],
    takeawaysEn: [
      "Every hospitality concept needs tailored item presentation to guide faster decisions.",
      "Branding Studio matches your logo colors while protecting readable text contrast.",
      "Pro Brand removes Mot7km branding completely and supports your own custom domain.",
    ],
    sections: [
      {
        id: "template-per-concept",
        headingAr: "اختيار القالب الصح بيبدأ من طبيعة نشاطك",
        headingEn: "Start with a layout designed for your venue type",
        paragraphsAr: [
          "منيو الكافيه المختص بيعتمد على خيارات ساخن/بارد، أحجام S و M و L، وإضافات الحليب والسيروب. في المقابل، منيو المخبز والتورت بيبرز عدد الأفراد ووقت التجهيز المسبق بجانب الصور عالية الدقة.",
          "أما مطاعم البرجر والـ QSR فبتستفيد من أسعار قبل وبعد الخصم وشريط الكومبو والإضافات السريعة، بينما المطاعم الراقية بتحتاج تنسيق تحريري هادئ مع وسوم اختيارات الشيف وتنبيهات الحساسية.",
        ],
        paragraphsEn: [
          "A specialty coffee bar relies on Hot/Iced toggles, cup sizing, and syrup modifiers, whereas a bakery highlights cake serving counts and pre-order lead times alongside crisp pastry shots.",
          "Burger QSRs thrive on combo upsell strips and quick-add buttons, while fine dining shines with calm editorial lists, Chef's Choice tags, and dietary markers.",
        ],
      },
      {
        id: "branding-studio",
        headingAr: "إزاي Branding Studio بيوحد شكل مكانك في دقايق؟",
        headingEn: "Unify your visual identity inside Branding Studio",
        paragraphsAr: [
          "بدل القوالب المتشابهة اللي بتبان كأنها موقع واحد مكرر لكل المطاعم، متحكم بيخلّي منيو مكانك امتداد حقيقي لهويتك البصرية — من ألوان الأزرار والتابات لحد شعارك في الهيدر وتصاميم الـ QR.",
          "وتقدر تعاين التغييرات على الموبايل لايف قبل ما تحفظها عشان تتأكد إن كل عنوان وسعر ظاهر بأفضل وضوح في إضاءة المطعم.",
        ],
        paragraphsEn: [
          "Instead of generic templates that make every restaurant look identical, Mot7km makes your storefront feel like a bespoke extension of your logo, accent colors, and dining atmosphere.",
          "Preview every adjustment live on mobile before saving so headings and prices stay razor-sharp under both daylight and dim evening lighting.",
        ],
      },
      {
        id: "white-label",
        headingAr: "تجربة White-Label كاملة على باقة Pro Brand",
        headingEn: "Full white-label presence with Pro Brand",
        paragraphsAr: [
          "للبراندات اللي بتهتم بكل تفصيلة أمام الضيف، باقة Pro Brand بتتيحلك إزالة شعارنا 100%، ربط دومينك الخاص، وتصدير كل الـ 10 قوالب مع دعم فرعين مشمولين بنفس السعر.",
          "وبكده العميل بيشوف براندك بس من لحظة مسح كود الطاولة لحد إرسال طلب واتساب.",
        ],
        paragraphsEn: [
          "For brands focused on complete guest ownership, Pro Brand removes our branding 100%, connects your custom domain, unlocks all 10 templates, and includes 2 full branches.",
          "Guests see nothing but your identity from the moment they scan the table QR to the moment they place a direct order.",
        ],
      },
    ],
    relatedSlugs: [
      "qr-mistakes-and-standee",
      "ai-menu-importer",
      "pricing-and-founding30",
    ],
  },
  {
    slug: "qr-mistakes-and-standee",
    image: "/blog/06-qr-mistakes-and-standee.webp",
    ogImage: "/blog/06-qr-mistakes-and-standee-og.jpg",
    category: "branding",
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-28",
    readMin: 3,
    titleAr: "أشهر أخطاء طباعة QR الطاولات وإزاي تصمم Standee يتقري من أول ثانية",
    titleEn: "Common table QR printing mistakes & how to design scannable standees",
    excerptAr:
      "مساحة الأمان، التباين، واختيار الخامة — قواعد عملية لتصميم QR Standee شيك يشتغل فوراً حتى في الإضاءة الهادئة.",
    excerptEn:
      "Quiet zones, high contrast, and matte finishes — practical rules for table QR standees that scan effortlessly in any lighting.",
    keywordsAr: [
      "طباعة QR للمطاعم",
      "QR Standee PDF",
      "أخطاء كود QR",
      "تصميم ستاند طاولات",
    ],
    keywordsEn: [
      "table QR printing tips",
      "QR standee PDF",
      "QR code mistakes restaurants",
      "scannable menu QR",
    ],
    takeawaysAr: [
      "حافظ دائماً على تباين قوي بين الكود والخلفية (داكن على فاتح) مع مساحة أمان بيضاء واضحة.",
      "اختار طباعة مطفية (Matte) بدل اللامعة لمنع انعكاس إضاءة الكافيه فوق الكود.",
      "صدّر ملف PDF بدقة 300 DPI من متحكم مع شعارك وعبارة دعوة قصيرة للمسح.",
    ],
    takeawaysEn: [
      "Always preserve strong contrast (dark code on clean light backing) with a generous quiet zone.",
      "Choose matte finishes over glossy lamination to avoid glare under warm overhead lamps.",
      "Export print-ready 300 DPI PDF standees directly from Mot7km with your logo included.",
    ],
    sections: [
      {
        id: "contrast-and-size",
        headingAr: "التباين والحجم ومساحة الأمان",
        headingEn: "Contrast, physical size, and quiet zones",
        paragraphsAr: [
          "أكتر خطأ شائع هو تلوين كود الـ QR بدرجات فاتحة أو وضعه مباشرةً فوق صورة مزخرفة — وده بيخلي كاميرا الموبايل تتعطل لثوانٍ طويلة أو تفشل في القراءة.",
          "القاعدة الآمنة هي كود واضح بحجم لا يقل عن 3×3 سم على ستاند الترابيزة مع إطار أبيض فارغ حول الحواف الأربعة (Quiet Zone) وتباين صريح بين الخلفية والنقاط.",
        ],
        paragraphsEn: [
          "The most common mistake is tinting a QR code in pastel brand hues or placing it over busy photography, forcing phone cameras to struggle or fail completely.",
          "A reliable rule is at least 3×3 cm on table tents, dark modules on a crisp white base, and an unobstructed quiet zone border around all four sides.",
        ],
      },
      {
        id: "material-and-lighting",
        headingAr: "اختيار الخامة المناسبة لإضاءة الكافيه والمطعم",
        headingEn: "Matte finishes beat glare in warm dining rooms",
        paragraphsAr: [
          "الطاولات تحت الإضاءة الموجهة أو بجانب الشباك بتعكس لمعة السلوفان اللامع مباشرةً على الكود. استخدام خامة Matte أو أكريليك مصنفر بيحل المشكلة دي تماماً وبيخلي شكل الستاند أفخم بكتير.",
          "وحط الستاند في زاوية واضحة وسهلة الوصول من غير ما يزاحم الأطباق، مع جملة مباشرة زي: امسح الكود لمشاهدة منيو مطعمك.",
        ],
        paragraphsEn: [
          "Direct spotlights and sunlit windows bounce glare right off glossy lamination. Choosing matte card stock or frosted acrylic prevents reflection and immediately elevates the table aesthetic.",
          "Position the standee cleanly at the corner of the table with a short, unmistakable prompt inviting guests to scan.",
        ],
      },
      {
        id: "pdf-export",
        headingAr: "تصدير QR Standee PDF جاهز للمطبعة بضغطة",
        headingEn: "One-click print-ready PDF exports",
        paragraphsAr: [
          "مش محتاج تراجع ملفات SVG أو تعيد ضبط المقاسات مع المطبعة — في متحكم، أداة QR Studio بتجهزلك ملف PDF عالي الدقة متضمّن شعار مطعمك ورابط المنيو جاهز للإرسال للطباعة فوراً.",
          "وتقدر تجرب مسحه بنفسك بكاميرا أي موبايل قبل ما تعتمد كمية الطباعة النهائية.",
        ],
        paragraphsEn: [
          "No need to chase vector files or resize margins manually. Mot7km's QR Studio generates a crisp print-ready PDF featuring your logo, proper quiet zones, and verified routing.",
          "Always test-scan one printed proof on two different phones before ordering the full batch for your dining room.",
        ],
      },
    ],
    relatedSlugs: [
      "templates-and-branding",
      "paper-menu-pain",
      "ai-menu-importer",
    ],
  },
  {
    slug: "whatsapp-zero-commission",
    image: "/blog/07-whatsapp-zero-commission.webp",
    ogImage: "/blog/07-whatsapp-zero-commission-og.jpg",
    category: "growth",
    publishedAt: "2026-12-24",
    updatedAt: "2026-12-29",
    readMin: 5,
    titleAr: "إزاي تستلم طلبات دليفري وتيك أواي على واتساب بـ 0% عمولة",
    titleEn: "How to take direct delivery & pickup orders on WhatsApp at 0% fee",
    excerptAr:
      "حوّل عملائك الدائمين لطلبات مباشرة على واتساب برسالة منظّمة بكل الإضافات والأحجام واحتفظ بـ 100% من هامش ربحك.",
    excerptEn:
      "Turn loyal guests into direct 0% commission WhatsApp orders with clean itemized tickets and modifiers.",
    keywordsAr: [
      "طلبات واتساب بدون عمولة",
      "منيو واتساب للمطاعم",
      "0% عمولة",
      "زيادة أرباح المطعم",
    ],
    keywordsEn: [
      "WhatsApp menu ordering",
      "zero commission restaurant orders",
      "direct delivery Egypt",
      "0% fee WhatsApp orders",
    ],
    takeawaysAr: [
      "الطلب بيوصل منظم بالكامل: اسم الصنف، الحجم، الإضافات، الكمية، والإجمالي الصافي.",
      "0% عمولة على كل طلب — كامل الإيراد بيدخل مباشرةً لمطعمك بدون وسطاء.",
      "انشر رابط المنيو في بايو إنستجرام، رسالة الترحيب في واتساب، وعلى كيس الدليفري.",
    ],
    takeawaysEn: [
      "Orders arrive neatly structured with dish names, sizes, modifiers, quantities, and totals.",
      "Zero commission per order — you keep 100% of every direct sale.",
      "Place your menu link in Instagram bios, WhatsApp greetings, and takeaway packaging.",
    ],
    sections: [
      {
        id: "direct-relationship",
        headingAr: "ليه الطلب المباشر هو أعلى هامش ربح لمطعمك؟",
        headingEn: "Why direct ordering protects your healthiest margins",
        paragraphsAr: [
          "العميل اللي داق أكلك وعجبه سهل جداً يطلب منك مباشرةً في المرة الجاية لو الطريق قدامه سهل وواضح. لما توفرله رابط منيو سريع على الموبايل بيفتح في ثانية، بتحوّل كل زيارة لتكرار طلب بدون ما تتنازل عن نسبة من الفاتورة.",
          "والأهم إنك بتبني علاقة مباشرة مع عميلك: تعرف أكتر الأصناف طلباً، تتواصل معاه بسرعة لو فيه ملاحظة، وتعرضله عروضك الحصرية فوراً.",
        ],
        paragraphsEn: [
          "Once a guest loves your food, reordering directly is effortless if you give them a fast, clear path. A mobile menu that opens in under a second keeps repeat demand inside your own channel.",
          "Just as importantly, direct ordering lets you own the guest relationship, clarify preferences quickly, and highlight seasonal specials without paying per-order cuts.",
        ],
      },
      {
        id: "structured-ticket",
        headingAr: "شكل رسالة طلب واتساب المنظّمة في متحكم",
        headingEn: "Clean itemized tickets straight into WhatsApp",
        paragraphsAr: [
          "بعكس رسائل الدردشة العشوائية أو المكالمات السريعة اللي بتسبب أخطاء في الإضافات، سلة متحكم بتبني رسالة واتساب مرتبة فيها كل صنف بالكمية والحجم والملاحظات وإجمالي السعر.",
          "الموظف بيقرأ الطلب في ثانية ويبدأ التنفيذ مباشرةً بدون ما يضيع وقت في الاستفسار عن تفاصيل ناقصة.",
        ],
        paragraphsEn: [
          "Instead of messy voice notes or rushed phone calls missing key modifiers, Mot7km's cart compiles a crisp WhatsApp ticket listing every item, size, add-on, and calculated subtotal.",
          "Your team reads the order cleanly in seconds and moves straight to prep with far fewer misunderstandings.",
        ],
        calloutAr:
          "فكرة بسيطة بترفع الطلب المباشر: ضيف كود الـ QR الخاص بمنيو مكانك على ستيكر كيس الدليفري مع رسالة صغيرة تشجّع العميل يطلب المرة الجاية مباشرةً على واتساب.",
        calloutEn:
          "Simple repeat-order habit: add your direct menu QR sticker onto takeaway bags so happy customers can reorder directly next time in one tap.",
      },
      {
        id: "zero-fee-growth",
        headingAr: "كيف تروّج لرابط منيو مكانك بذكاء؟",
        headingEn: "Where to place your menu link for daily traction",
        paragraphsAr: [
          "ابدأ بأربع نقاط واضحة: رابط البايو على إنستجرام وتيك توك، رسالة الترحيب التلقائية في WhatsApp Business، صفحة Google Maps الخاصة بمطعمك، والـ QR Standee داخل الصالة.",
          "كل نقطة منهم بتشتغل 24 ساعة عشان توصل العميل لمنيو مطعمك الرسمي بـ 0% عمولة.",
        ],
        paragraphsEn: [
          "Start with four high-intent placements: your Instagram and TikTok bio, your WhatsApp Business auto-greeting, your Google Business Profile menu link, and your table QR standees.",
          "Each touchpoint funnels ready-to-order guests directly into your branded menu at zero commission.",
        ],
      },
    ],
    relatedSlugs: [
      "google-review-boost",
      "mot7km-qr-menu-egypt",
      "pricing-and-founding30",
    ],
  },
  {
    slug: "google-review-boost",
    image: "/blog/08-google-review-boost.webp",
    ogImage: "/blog/08-google-review-boost-og.jpg",
    category: "growth",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-29",
    readMin: 4,
    titleAr: "كيف ترفع تقييم مطعمك على Google Maps بطريقة شفافة ومتوافقة 100%",
    titleEn: "Grow your Google Maps reviews transparently & 100% policy-safe",
    excerptAr:
      "ابعد عن أخطاء حجب التقييمات اللي بتعرض صفحتك للمخالفة — شوف الطريقة السليمة لكسب ثقة الضيوف وتقييمات حقيقية.",
    excerptEn:
      "Avoid risky review-gating practices — discover the transparent, policy-safe way to earn genuine Google Maps reviews.",
    keywordsAr: [
      "زيادة تقييمات جوجل ماب",
      "Google Review Boost",
      "سياسة تقييمات Google",
      "سمعة المطعم",
    ],
    keywordsEn: [
      "Google Maps reviews restaurant",
      "Google Review Boost",
      "policy compliant reviews",
      "avoid review gating",
    ],
    takeawaysAr: [
      "سياسات Google بتمنع تماماً إخفاء رابط التقييم عن أي عميل بناءً على رأيه (Review Gating).",
      "Google Review Boost في متحكم بيعرض رابط Google Maps بوضوح لكل ضيف بدون أي فرز.",
      "قناة تواصل مباشرة مع الإدارة بتساعدك تحل الملاحظات السريعة وتحوّلها لثقة حقيقية.",
    ],
    takeawaysEn: [
      "Google policies strictly prohibit hiding the review link based on guest sentiment.",
      "Mot7km keeps your direct Google Maps review link open and transparent for every guest.",
      "An optional direct feedback line helps management resolve urgent service notes fast.",
    ],
    sections: [
      {
        id: "policy-compliance",
        headingAr: "ليه لازم تبعد عن حجب رابط التقييم (Review Gating)؟",
        headingEn: "Why policy compliance protects your Google listing",
        paragraphsAr: [
          "بعض الأدوات بتحاول تخفي رابط Google Maps عن العملاء اللي اختاروا تقييم منخفض وتفتح الرابط فقط للي اختار 5 نجوم. الممارسة دي مخالفة صريحة لسياسات Google وممكن تعرض تقييماتك للحذف أو تقييد صفحتك.",
          "السمعة القوية على المدى الطويل بتتبني بالشفافية الكاملة واحترام رأي كل عميل — وده اللي بتدعمه تجربة متحكم بالكامل.",
        ],
        paragraphsEn: [
          "Some tools try to hide the Google review link from unhappy guests while forwarding only 5-star responses. That tactic violates Google policy and puts genuine reviews and listings at risk.",
          "Durable local trust is built through transparency and listening to every guest — which is exactly how Mot7km designs the review prompt.",
        ],
      },
      {
        id: "how-boost-works",
        headingAr: "إزاي ميزة Google Review Boost بتشتغل في متحكم؟",
        headingEn: "How Google Review Boost works cleanly",
        paragraphsAr: [
          "داخل منيو مطعمك، العميل بيشوف رابط واضح ومباشر لترك تقييمه على Google Maps في أي وقت وبدون أي شروط أو حجب مسبق.",
          "وجنبه مباشرةً، بيلاقي اختيار هادئ لإرسال ملاحظة فورية لإدارة المكان لو احتاج أي مساعدة أو تعليق سريع قبل ما يغادر الطاولة.",
        ],
        paragraphsEn: [
          "Inside your menu, guests always see a clear, unobstructed link to leave their public review on Google Maps with zero filtering or preconditions.",
          "Right beside it sits an optional private feedback line so guests can also reach management immediately if anything needs attention during their visit.",
        ],
      },
      {
        id: "timing-matters",
        headingAr: "أفضل توقيت لطلب التقييم من ضيفك",
        headingEn: "Inviting feedback at the right hospitality moment",
        paragraphsAr: [
          "أفضل لحظة يشارك فيها العميل تجربته هي بعد ما يستمتع بالطلب مباشرةً وقبل ما ينسى تفاصيله — وجود الرابط جوه منيو مكانك بيسهّل الخطوة دي في ثوانٍ بدون إزعاج.",
          "ومع متابعة إدارة المكان للملاحظات اليومية والرد اللبق على التقييمات، بتبني حضوراً قوياً وجذاباً لأي عميل جديد بيدور على مطعم في منطقتك.",
        ],
        paragraphsEn: [
          "The most natural time for a guest to share an honest review is right after enjoying their meal. Keeping the link inside your menu makes that step effortless without pushy interruptions.",
          "Pairing open invitations with thoughtful manager replies turns your Google Maps listing into a steady source of new local diners.",
        ],
      },
    ],
    relatedSlugs: [
      "whatsapp-zero-commission",
      "mot7km-qr-menu-egypt",
      "templates-and-branding",
    ],
  },
  {
    slug: "happy-hour-and-ramadan",
    image: "/blog/09-happy-hour-and-ramadan.webp",
    ogImage: "/blog/09-happy-hour-and-ramadan-og.jpg",
    category: "pricing",
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-29",
    readMin: 3,
    titleAr: "جدولة عروض Happy Hour ومنيو الفطار والسحور تلقائياً بتوقيت القاهرة",
    titleEn: "Automate Happy Hour, Iftar & Suhoor menus on Cairo time",
    excerptAr:
      "اضبط مواعيد العروض الموسمية واليومية مرة واحدة والمنيو يبدّل البانرات والأقسام أوتوماتيكياً في ميعادها.",
    excerptEn:
      "Schedule recurring Happy Hour banners and Ramadan menus once so they publish and hide right on time.",
    keywordsAr: [
      "جدولة عروض المطعم",
      "منيو رمضان والفطار والسحور",
      "Happy Hour",
      "توقيت القاهرة",
    ],
    keywordsEn: [
      "schedule restaurant promos",
      "Ramadan Iftar Suhoor menu",
      "Happy Hour digital menu",
      "Cairo time scheduler",
    ],
    takeawaysAr: [
      "مواعيد ثابتة بتوقيت القاهرة لتشغيل وإيقاف البانرات والأقسام تلقائياً بدون تدخل يومي.",
      "مناسبة تماماً لعروض Happy Hour أو قوائم الفطار والسحور في مواسم رمضان.",
      "تمنع أي تضارب في الأسعار أو ظهور عرض منتهي أمام العميل في وقت غير مناسب.",
    ],
    takeawaysEn: [
      "Cairo-time automation publishes and hides promotional banners and sections hands-free.",
      "Ideal for daily Happy Hour windows as well as seasonal Iftar and Suhoor menus.",
      "Prevents expired promos or off-hour prices from lingering on guest screens.",
    ],
    sections: [
      {
        id: "why-automate-promos",
        headingAr: "ليه التبديل اليدوي للعروض بيضيع فرص بيع؟",
        headingEn: "Why manual promo toggles cost busy teams sales",
        paragraphsAr: [
          "في أوقات الذروة، سهل جداً الموظف ينسى يفعّل بانر عرض الساعة السعيدة من 4:00 م – 8:00 م، أو يسيب عرض الفطار ظاهر بعد انتهاء ميعاده — وده بيسبب لخبطة عند الكاشير وضياع مبيعات.",
          "الجدولة التلقائية بتوقيت القاهرة بتريحك من المتابعة اليومية: بتضبط البداية والنهاية مرة واحدة، ومنيو مكانك بيلتزم بالميعاد بالثانية.",
        ],
        paragraphsEn: [
          "During peak service rushes, it is easy for staff to forget turning on a Happy Hour banner or leave an evening promo live too long — creating confusion at checkout and missed upsells.",
          "Cairo-time scheduling removes daily reminders completely: set start and end windows once and your storefront handles every switch right on time.",
        ],
      },
      {
        id: "ramadan-readiness",
        headingAr: "استعد لمواسم رمضان بمنيو الفطار والسحور بدون طباعة جديدة",
        headingEn: "Run Iftar & Suhoor menus seamlessly during Ramadan",
        paragraphsAr: [
          "في شهر رمضان، إيقاع التشغيل بيتغير بالكامل بين صواني الفطار (4:00 م – 8:00 م) ومنيو السحور (11:00 م – 3:00 ص). بدل طباعة منيو مؤقت يكلفك وقت ومصاريف، بتجهّز القسمين مرة واحدة جوه متحكم.",
          "المنيو بيعرض لكل عميل الأصناف المناسبة للوقت الحالي بالظبط، مع بانر ترحيبي ذهبي أنيق يعكس أجواء الموسم.",
        ],
        paragraphsEn: [
          "During Ramadan, dining shifts sharply between Iftar sets and late-night Suhoor menus. Instead of printing temporary inserts, build both sections once inside Mot7km.",
          "Your storefront surfaces the exact menu active for the current hour, paired with refined seasonal banners matching your brand.",
        ],
      },
      {
        id: "smart-combinations",
        headingAr: "دمج الجدولة مع تعديل الأسعار الجماعي",
        headingEn: "Combine scheduling with fast seasonal updates",
        paragraphsAr: [
          "لو عندك عروض ثابتة أسبوعياً أو قوائم موسمية للصيف والشتاء، تقدر تحتفظ بالأقسام مخفية ومجهزة بالكامل وترجع تشغّلها وقت الموسم بضغطة واحدة.",
          "ده بيخلّي منيو مطعمك دايماً متجدد وحيّ قدام عملائك الدائمين بدون أي مجهود تشغيلي زايد.",
        ],
        paragraphsEn: [
          "Keep recurring seasonal sections safely saved as drafts and activate them in seconds whenever a new menu window rolls around.",
          "Your regulars always experience a fresh, timely menu without adding extra workload for your managers.",
        ],
      },
    ],
    relatedSlugs: [
      "bulk-price-editor",
      "pricing-and-founding30",
      "templates-and-branding",
    ],
  },
  {
    slug: "pricing-and-founding30",
    image: "/blog/10-pricing-and-founding30.webp",
    ogImage: "/blog/10-pricing-and-founding30-og.jpg",
    category: "pricing",
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-29",
    readMin: 4,
    titleAr: "باقات وأسعار متحكم في مصر: مقارنة Free وStarter وPro Brand وعرض Founding 30",
    titleEn:
      "Mot7km pricing in Egypt: Free vs Starter vs Pro Brand & Founding 30",
    excerptAr:
      "مقارنة واضحة بالجنيه المصري لكل الباقات بدون مصاريف مخفية، وإزاي تستفيد من خصم 30% الثابت في عرض Founding 30.",
    excerptEn:
      "A clear EGP breakdown of every Mot7km plan with zero hidden fees, plus how to lock in 30% off through Founding 30.",
    keywordsAr: [
      "أسعار متحكم",
      "باقات منيو QR مصر",
      "Founding 30",
      "دفع InstaPay",
    ],
    keywordsEn: [
      "Mot7km pricing",
      "QR menu cost Egypt",
      "Founding 30 offer",
      "InstaPay setup",
    ],
    takeawaysAr: [
      "3 باقات واضحة بالجنيه المصري: Free (0 ج.م)، Starter (590 ج.م/شهر)، وPro Brand (950 ج.م/شهر).",
      "عرض الإطلاق Founding 30 يثبّت خصم 30% (665 ج.م/شهر) لأول 30 مطعم وكافيه مع تجهيز مجاني.",
      "الاشتراك السنوي = 10 شهور فقط (شهرين هدية)، والتفعيل فوري عبر InstaPay خلال 15–30 دقيقة.",
    ],
    takeawaysEn: [
      "Three transparent EGP tiers: Free (0 EGP), Starter (590 EGP/mo), and Pro Brand (950 EGP/mo).",
      "Founding 30 locks in 30% off (665 EGP/mo) for the first 30 venues with free onboarding.",
      "Annual billing equals 10 months only (2 months free) with fast InstaPay activation in 15–30 minutes.",
    ],
    sections: [
      {
        id: "plan-comparison",
        headingAr: "أي باقة تناسب حجم مكانك الحالي؟",
        headingEn: "Which plan fits your venue today?",
        paragraphsAr: [
          "لو عايز تبدأ وتجرب الفكرة سريعاً، الباقة المجانية (0 ج.م/للأبد) بتديك فرع واحد وحتى 20 صنف مع 3 قوالب و1 استيراد بالـ AI شهرياً. أما باقة Starter (590 ج.م/شهر أو 5,900 ج.م/سنة) فهي ممتازة لفرع واحد بأصناف بلا حدود، بدون إعلانات Google، 6 قوالب، وواتساب كامل بـ 0% عمولة.",
          "وباقة Pro Brand (950 ج.م/شهر أو 9,500 ج.م/سنة) مصممة للبراندات الطموحة: فرعين مشمولين، إزالة شعارنا 100%، دومين خاص، كل الـ 10 قوالب مع Branding Studio، Bulk Price Editor + Undo 24h، عروض رمضان المجدولة، QR Standee PDF، وGoogle Review Boost.",
        ],
        paragraphsEn: [
          "To test quickly, the Free tier (0 EGP/forever) covers 1 branch, up to 20 items, 3 templates, and 1 AI import per month. Starter (590 EGP/mo or 5,900/yr) unlocks unlimited items for 1 branch, zero ads, 6 templates, and full 0% commission WhatsApp ordering.",
          "Pro Brand (950 EGP/mo or 9,500/yr) is built for growing brands: 2 included branches, 100% white-label branding, custom domain, all 10 templates with Branding Studio, Bulk Price Editor with 24h Undo, scheduled Ramadan promos, print-ready QR Standee PDFs, and Google Review Boost.",
        ],
      },
      {
        id: "founding-30-details",
        headingAr: "مميزات عرض الإطلاق الحصري Founding 30",
        headingEn: "What you get with Founding 30",
        paragraphsAr: [
          "لأول 30 مطعم وكافيه ينضموا إلينا في مرحلة الإطلاق، عرض Founding 30 بيوفر باقة Pro Brand الكاملة بسعر 665 ج.م/شهر بدلاً من 950 ج.م/شهر (خصم 30% ثابت).",
          "بالإضافة للخصم، فريقنا بيجهزلك منيو مطعمك بالكامل مجاناً من صور المنيو الورقي مع 14 يوم تجربة مجانية بدون بطاقة ائتمانية.",
        ],
        paragraphsEn: [
          "For the first 30 venues joining during launch, Founding 30 locks in the full Pro Brand plan at 665 EGP/mo instead of 950 EGP/mo (a flat 30% launch discount).",
          "On top of the savings, our team imports and polishes your menu free from your printed photos, backed by a 14-day card-free trial.",
        ],
        calloutAr:
          "الدفع والتفعيل بسيط ومباشر في مصر: تحويل يدوي آمن عبر InstaPay على الرقم 01278988474 وإرسال الإيصال على واتساب 01289099780 للتفعيل خلال 15–30 دقيقة.",
        calloutEn:
          "Activation is fast and local: transfer via InstaPay to 01278988474, share the receipt on WhatsApp (01289099780), and we activate within 15–30 minutes.",
      },
      {
        id: "trial-next-step",
        headingAr: "ماذا يحدث بعد تجربة الـ 14 يوم المجانية؟",
        headingEn: "What happens after the 14-day free trial?",
        paragraphsAr: [
          "لأننا مش بنطلب بطاقة ائتمانية في التجربة، مفيش أي خصم تلقائي أو مفاجآت. في نهاية الـ 14 يوم بتختار الباقة الأنسب لك — أو بتكمّل على باقة Free المجانية ومن غير ما تفقد أي بيانات.",
          "والتركيز دايماً على شفافية كاملة: سعر الباقة الواضح فقط و0% عمولة على كل طلب واتساب بيوصلك.",
        ],
        paragraphsEn: [
          "Because no credit card is collected up front, there are zero surprise renewals. At day 14 you simply pick the tier you want — or stay on Free without losing your data.",
          "You only pay your clear plan rate while keeping 100% of every direct WhatsApp order.",
        ],
      },
    ],
    relatedSlugs: [
      "mot7km-qr-menu-egypt",
      "whatsapp-zero-commission",
      "happy-hour-and-ramadan",
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedArticles(article: BlogArticle): BlogArticle[] {
  return article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is BlogArticle => Boolean(item));
}

export function getCategoryLabel(
  category: BlogCategory,
  isRtl: boolean
): string {
  const found = BLOG_CATEGORIES.find((cat) => cat.id === category);
  return found ? (isRtl ? found.ar : found.en) : category;
}
