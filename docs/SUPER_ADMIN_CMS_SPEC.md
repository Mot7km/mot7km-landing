# مواصفات لوحة السوبر أدمن — **`Mot7km Super Admin CMS & Ops Spec`**

> **النطاق:** الدليل الهندسي والمنتجي الشامل لبناء لوحة **السوبر أدمن (`super-admin.mot7km.store` أو مساحة `/super-admin` داخل `admin.mot7km.store`)** للتحكم الكامل والديناميكي في موقع **`mot7km.store`** بدون أي code deployments.
> **التقنيات المستهدفة:** `Next.js 16` (App Router + On-Demand ISR) · `Supabase / Postgres` (RLS) · `Cloudflare R2 / Supabase Storage` · `Dark Obsidian Luxury (#050914)`.
> **اللغات:** ثنائي اللغة بالكامل (`AR` RTL + `EN` LTR) مع الحفاظ الكامل على شعار واسم **`Mot7km`** بدون تعديل.
> **فريق التنفيذ المقترح:** إبراهيم ناصر (CTO / Architecture & Guardrails) · عمرو عاطف (Backend / Schema / RLS) · أحمد الشاذلي (Web Lead / Next.js ISR & Admin UI).

---

## 1. نظرة عامة ومعمارية الربط (`Executive Architecture Overview`)

الهدف هو أن يحتفظ موقع **`mot7km.store`** بسرعة الصفحات الثابتة (`Static / Edge CDN` + `SSG`) وتصدره في محركات البحث (`SEO`), وفي نفس الوقت يقدر فريق **متحكم (`Mot7km`)** يعدّل الأسعار، عدّاد **`Founding 30`**، المقالات، القوالب، الأسئلة الشائعة، السياسات القانونية، ويراجع طلبات `InstaPay` و`Leads` وحذف الحسابات — **ويظهر التعديل لايف خلال ثوانٍ** عبر **On-Demand ISR**.

```mermaid
flowchart LR
    Admin["Super Admin UI (super-admin.mot7km.store)"]
    DB["Supabase / Postgres + Storage (RLS Protected)"]
    Hook["Signed Webhook (POST /api/revalidate)"]
    Site["Next.js 16 App Router (mot7km.store)"]
    Cache["On-Demand ISR Cache + Dynamic sitemap.xml"]
    CDN["Edge CDN (Visitors AR / EN)"]
    Intake["Public APIs (POST /api/leads & /api/deletion-requests)"]

    Admin -->|"CRUD + Publish"| DB
    DB -->|"HMAC / Bearer Secret"| Hook
    Hook -->|"revalidateTag / revalidatePath"| Cache
    Site -->|"Server Fetch + Static Fallback"| DB
    Cache --> CDN
    CDN -->|"Forms + Ref/UTM"| Intake
    Intake -->|"Rate-Limited Write"| DB
```

### خريطة الربط الحالية (`Current-State Mapping Table`)

كل مسار عام في **`mot7km.store`** حالياً وملفه المصدري الحالي ووحدة التحكم المسؤولة عنه في لوحة السوبر أدمن:

| المسار (`Route`) | الملف المصدري الحالي (`Hardcoded Source`) | وحدة التحكم المستهدفة (`Module`) | `Cache Tag` |
| :--- | :--- | :--- | :--- |
| `/` (`Home`) | `src/lib/constants.ts`, `src/components/sections/*`, `src/messages/{ar,en}/common.json` | Module 1 + 2 + 3 + 5 + 6 | `site:brand`, `site:pricing`, `site:templates`, `site:features`, `site:faq` |
| `/features` (+ `/features/[id]`) | `src/components/features/FeaturesPageClient.tsx`, `src/lib/constants.ts` | Module 5 (`product_features`, `roadmap_modules`) | `site:features` |
| `/demo` | `src/components/demo/DemoPageClient.tsx`, `LIVE_TEMPLATES` | Module 3 (`demo_templates`, `demo_simulator_presets`) | `site:templates` |
| `/pricing` | `src/components/pricing/PricingPageClient.tsx`, `PRICING_PLANS`, `RoiCalculator.tsx` | Module 2 (`pricing_plans`, `cohort_campaigns`, `roi_settings`) | `site:pricing` |
| `/blog` & `/blog/[slug]` | `src/data/blogArticles.ts`, `src/app/sitemap.ts` | Module 4 (`blog_articles`, `blog_sections`) | `site:blog` |
| `/about` | `src/components/about/AboutPageClient.tsx` | Module 6 (`about_timeline`, `team_members`) | `site:about` |
| `/contact` | `src/components/contact/ContactPageClient.tsx`, `src/lib/constants.ts` | Module 1 + Module 8 (`leads`) | `site:brand` |
| `/privacy`, `/terms`, `/usage` | `src/messages/{ar,en}/common.json`, `LegalDocumentShell.tsx` | Module 7 (`legal_documents`, `legal_document_versions`) | `site:legal` |
| `/delete-account` | `src/components/legal/DeleteAccountClient.tsx` | Module 10 (`deletion_requests`) | `site:legal` |
| مسارات ثانوية إضافية (`solutions/[id]`, `careers`, `changelog`, `docs`, `integrations`) | `src/app/{solutions,careers,changelog,docs,integrations}/page.tsx` | خارج Phase 1 — يمكن ربطها بـ `seo_overrides` أو إدارتها لاحقاً في Phase 3 | `site:seo` |

> **ملاحظة تدقيق فورية (`Cleanup Note`):** أثناء مراجعة الكود وُجد بريد قديم **`support@mot7km.com`** داخل قسم **الشروط والأحكام (`terms`)** في:
> - `src/messages/ar/common.json` (سطر `719`)
> - `src/messages/en/common.json` (سطر `701`)
> بينما باقي الصفحات (`privacy`, `usage`, والفريق) تستخدم **`support@mot7km.store`**. يجب توحيده إلى **`support@mot7km.store`** عند الترحيل لقاعدة البيانات (أو فوراً في الكود).

---

## 2. وحدات التحكم الـ 10 في لوحة السوبر أدمن (`The 10 Core Modules`)

### Module 1 — الإعدادات العامة، الهوية، القنوات والإعلانات (`site_settings`)
- **الغرض:** نقطة تحكم مركزية واحدة لكل أرقام التواصل، الروابط، فترات التفعيل، وشريط الإعلان العلوي في الهيرو (`FoundingPill`).
- **الملفات المستبدلة:** `BRAND` في `src/lib/constants.ts` + شريط الإعلان في `Hero` + روابط الفوتر والواتساب.
- **الحقول القابلة للتعديل (`AR + EN`):**
  - `whatsapp_number` (`"201289099780"`) · `whatsapp_display` (`"01289099780"`)
  - `instapay_number` (`"01278988474"`)
  - `activation_window_ar` (`"15–30 دقيقة"`) · `activation_window_en` (`"15–30 minutes"`)
  - `support_email` (`"support@mot7km.store"`) · `privacy_email` (`"privacy@mot7km.store"`) · `legal_email` (`"legal@mot7km.store"`)
  - `socials`: `facebook`, `instagram`, `tiktok`, `linkedin`
  - `trial_days` (`14`)
  - `announcement_banner`: `{ enabled, badge_type: "gold" | "sky", text_ar, text_en, cta_href }`
  - `whatsapp_templates`: نصوص الرسائل الجاهزة للواتساب حسب السياق (`hero_trial`, `pricing_pro`, `founding_30`, `demo_preview`, `contact_general`)
  - `maintenance_banner`: `{ enabled, message_ar, message_en }` (إشعار قراءة فقط بدون إسقاط الموقع)
- **التحقق وواجهة التحكم:** التحقق من صيغة رقم واتساب المصري (`201XXXXXXXXX`)، التحقق من `https://` للروابط، ومعاينة فورية لشريط الإعلان قبل النشر.
- **Cache Tag:** `site:brand`.

---

### Module 2 — الباقات، عرض **`Founding 30`**، ومصفوفة المقارنة و **`ROI Calculator`**
- **الغرض:** إدارة الأسعار الشهرية/السنوية، عدّاد الأماكن المتبقية الحي لعرض **`Founding 30`**، ومؤثرات حاسبة العائد (`ROI`).
- **الملفات المستبدلة:** `PRICING_PLANS` في `src/lib/constants.ts`، `Pricing.tsx`، `PricingPageClient.tsx`، `RoiCalculator.tsx`.
- **الجداول:** `pricing_plans`, `pricing_matrix_rows`, `cohort_campaigns`, `roi_settings`.
- **الحقول القابلة للتعديل:**
  - **الباقات (`pricing_plans`):** CRUD (`free`, `starter`, `pro`, + باقة `custom_enterprise` اختيارية): `eyebrow`, `name_ar/en`, `badge_ar/en`, `tagline_ar/en`, `monthly_egp` (`0 / 590 / 950`), `annual_egp` (`0 / 5900 / 9500`), `founding_monthly_egp` (`665`), `branches_limit`, `branches_label_ar/en`, `diff_per_day_egp` (`12`), `highlight` (`boolean`), `features_ar[]`, `features_en[]`, `multi_branch_threshold` (`3` — لظهور بانر تسعير الفروع المتعددة), `sort_order`, `is_active`.
  - **حملة `Founding 30` (`cohort_campaigns`):** `code` (`"FOUNDING_30"`), `max_spots` (`30`), `claimed_spots` (يزيد تلقائياً عند اعتماد تفعيل `InstaPay` من Module 8 مع إمكانية تعديل يدوي مسجّل في الـ Audit Log), `discount_pct` (`30`), `is_active` (يتوقف ويختفي/يتبدل الشريط تلقائياً عند `claimed_spots >= max_spots`), `expires_at` (اختياري).
  - **مصفوفة المقارنة (`pricing_matrix_rows`):** 3 مجموعات (`menu_ai`, `brand_growth`, `ops_support`)، عنوان ثنائي اللغة، وقيمة كل خلية لكل باقة (`boolean | string_ar/en`) مع `sort_order`.
  - **إعدادات `ROI Calculator` (`roi_settings`):** نسبة عمولة منصات التوصيل الافتراضية (`18%`)، شرائح متوسط الفاتورة (`[150, 220, 300, 400]`), وافتراضات تكلفة إعادة طباعة المنيو الورقي.
- **التحقق:** `annual_egp` لا يتخطى `12 × monthly_egp`، منع نشر باقة بدون مميزات بكلتا اللغتين.
- **Cache Tag:** `site:pricing`.

---

### Module 3 — مدير القوالب الحيّة وبيئة التجربة (`demo_templates`, `demo_simulator_presets`)
- **الغرض:** التحكم في القوالب المعروضة في الصفحة الرئيسية (`/`) وصفحة التجربة (`/demo`) بما في ذلك **محاكي الاسم واللون المباشر (`Live Brand Simulator`)**.
- **الملفات المستبدلة:** `LIVE_TEMPLATES` في `src/lib/constants.ts`, `TemplatesShowcase`, `DemoPageClient.tsx`.
- **الحقول القابلة للتعديل:**
  - **القوالب (`demo_templates`):** `slug` (`cafe`, `bakery`, `qsr`, `dining` + قابل للتوسع حتى 10 قوالب), `name_ar/en`, `sample_brand_ar/en`, `layout_ar/en` (`Grid Layout` / `List Layout`), `desc_ar/en`, `image_url` (WebP), `live_url` (`https://menu.mot7km.store/...`), `accent_rgb` (Color Picker يولّد `"200, 155, 110"` تلقائياً), `is_featured_on_home` (اختيار 4 فقط للرئيسية بينما `/demo` يعرض الكل), `sort_order`, `is_active`.
  - **إعدادات المحاكي (`demo_simulator_presets`):** أنواع الأنشطة (`VENUE_TYPES`), لوحات الألوان المعتمدة (`BRAND_COLORS`), أصناف نموذجية لكل نشاط، وصور **Owner View** (`hero-admin-dashboard.webp`, `app-dashboard.webp`).
- **التحقق:** فرض اختيار **4 قوالب بالضبط** للـ `Home Showcase` (أو تحذير واضح)، والتحقق من أن `live_url` يرجع `200 OK` أو ينتمي لنطاق `menu.mot7km.store`.
- **Cache Tag:** `site:templates`.

---

### Module 4 — نظام إدارة المدونة والـ SEO الديناميكي (`blog_articles`, `blog_sections`)
- **الغرض:** نشر وتحديث مقالات الـ SEO ثنائية اللغة دون تعديل الكود، مع مزامنة تلقائية لـ **`sitemap.xml`** و**`BlogPosting` JSON-LD**.
- **الملفات المستبدلة:** `src/data/blogArticles.ts`, `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/sitemap.ts`.
- **الحقول القابلة للتعديل:**
  - `slug` (ثابت بعد النشر؛ إذا تغيّر يولّد `301 Redirect` تلقائياً في جدول `url_redirects`)
  - `category` (`launch`, `growth`, `pricing`, `operations`, `tips`)
  - `status`: `draft | scheduled | published | archived`
  - `is_featured` (`boolean` — يحدد مقال الواجهة في `/blog`)
  - `published_at` · `updated_at` · `read_min`
  - `cover_webp_url` (`16:9` WebP) · `og_image_url` (`1200×630` JPG)
  - محتوى ثنائي اللغة: `title_ar/en`, `excerpt_ar/en`, `takeaways_ar/en[]`, `keywords_ar/en[]`
  - `sections[]` (`blog_sections`): `anchor_id`, `heading_ar/en`, `paragraphs_ar/en[]`, `callout_ar/en` (اختياري), `sort_order`
  - `related_slugs[]` (اختيار متعدد للمقالات ذات الصلة)
- **فاحص ما قبل النشر (`Pre-Publish SEO & Guardrail Checker`):**
  1. اكتمال المحتوى بالعربي والإنجليزي.
  2. أبعاد صورة `OG` هي `1200×630` بدقة وحجم مناسب.
  3. خلو النص من أسماء المنافسين المحظورة أو المصطلحات العربية غير المعتمدة (راجع قسم 6).
  4. عند النشر يتم إطلاق `revalidateTag("site:blog")` + `revalidatePath("/sitemap.xml")` فوراً.
- **Cache Tag:** `site:blog`.

---

### Module 5 — المميزات الحالية وخارطة طريق النظام **`Coming Soon OS Roadmap`**
- **الغرض:** إدارة المميزات المتاحة الآن وترقية الوحدات المستقبلية (**`Cloud POS`**, **`Staff Operations`**, **`Kitchen Display KDS`**, **`Inventory & Recipe Costing`**) من `Coming Soon` إلى `Live` دون تدخل برمجي.
- **الملفات المستبدلة:** قسم `Features` بالرئيسية + `FeaturesPageClient.tsx` (`/features` Stacking Deck + Coming Soon 2×2 + Capability Matrix).
- **الجداول:** `product_features`, `roadmap_modules`.
- **الحقول القابلة للتعديل:**
  - **المميزات الحيّة (`product_features`):** `key`, `category`, `title_ar/en`, `subtitle_ar/en`, `bullets_ar/en[]`, `asset_webp_url` (`/features/feat-*.webp`), `interactive_widget_type` (للتبديل مع `renderStageWidget`), `sort_order`, `is_visible`.
  - **وحدات خارطة الطريق (`roadmap_modules`):** `module_key` (`pos | staff_ops | kds | inventory`), `status` (`coming_soon | private_beta | live`), `eta_label_ar/en`, `teaser_desc_ar/en`, `waitlist_enabled` (`boolean`), `internal_waitlist_count` (للاستخدام الداخلي فقط — **لا يُعرض أي رقم وهمي للزوار**).
- **Cache Tag:** `site:features`.

---

### Module 6 — نصوص الهوم، الأسئلة الشائعة، وصفحة عن متحكم (`faq_items`, `about_timeline`, `team_members`)
- **الغرض:** تعديل الأسئلة الشائعة في الرئيسية وصفحة الأسعار، بالإضافة لتاريخ الشركة ومعايير المنتج وبطاقات المؤسسين في `/about`.
- **الملفات المستبدلة:** `FAQ.tsx`, `PricingPageClient.tsx` (قسم الأسئلة), `AboutPageClient.tsx`.
- **الحقول القابلة للتعديل:**
  - **الأسئلة الشائعة (`faq_items`):** `scope` (`home | pricing | both`), `question_ar/en`, `answer_ar/en`, `sort_order`, `is_published`.
  - **المخطط الزمني (`about_timeline`):** `stage_label_ar/en`, `title_ar/en`, `desc_ar/en`, `sort_order`.
  - **معايير/ركائز المنتج (`about_pillars`):** `title_ar/en`, `desc_ar/en`, `icon_key` (اسم أيقونة `lucide-react` فقط — بدون إيموجي).
  - **الفريق المؤسس (`team_members`):** `name_ar/en`, `role_ar/en`, `pillar_ar/en`, `bio_ar/en`, `email` (`ibrahim@mot7km.store`, `amr@mot7km.store`, `ahmed@mot7km.store`), `sort_order`, `is_visible`.
- **Cache Tags:** `site:faq`, `site:about`.

---

### Module 7 — مركز السياسات القانونية والثقة (`legal_documents`, `legal_document_versions`)
- **الغرض:** إدارة موثّقة ومؤرخة (بإصدارات `v1.0`, `v1.1`...) لصفحات `/privacy`, `/terms`, `/usage`, وتوجيهات `/delete-account`.
- **الملفات المستبدلة:** نصوص `privacy`, `terms`, `usage` داخل `src/messages/{ar,en}/common.json` و`LegalDocumentShell.tsx`.
- **المميزات والحقول:**
  - رقم إصدار (`version`), حالة (`draft | published`), وتاريخ آخر تحديث (`last_updated_at`) يتحدث تلقائياً عند النشر.
  - **3 بطاقات ملخص تنفيذي مبسط** (`summary_cards_ar/en[3]`) أعلى كل وثيقة.
  - بنود مرتّبة (`clauses[]`: `anchor_id`, `title_ar/en`, `body_ar/en`).
  - عارض فروقات (`Diff Viewer`) بين الإصدار الحالي والسابق.
  - فحص إلزامي لتطابق عدد البنود بين `AR` و`EN` قبل السماح بالنشر.
  - **إصلاح مطلوب:** تصحيح `support@mot7km.com` إلى `support@mot7km.store` في بنود `/terms`.
- **Cache Tag:** `site:legal`.

---

### Module 8 — إدارة العملاء المحتملين (`CRM`)، تأكيد **`InstaPay`** وقائمة انتظار الميزات
- **الغرض:** تحويل الإرسال الحالي (المعتمد على فتح واتساب فقط من المتصفح) إلى تدفق مزدوج: **تسجيل صامت في قاعدة البيانات عبر `POST /api/leads` + فتح واتساب بسلاسة للمستخدم**.
- **الجداول:** `leads`, `instapay_activations`, `roadmap_waitlist`.
- **الأقسام الفرعية:**
  1. **خط أنابيب المبيعات (`Leads Pipeline`):**
     - الحالات: `New → Preview Built → 14-Day Trial → Paid (Starter/Pro) → Lost`.
     - البيانات الملتقطة: `venue_name`, `phone`, `industry`, `branches_count`, `source_page` (`/contact`, `/demo#custom-preview`, `/pricing`), `brand_color_hex` (من المحاكي), `selected_plan`, `ref_code`, `utm_source`, `utm_medium`, `utm_campaign`.
  2. **طابور التحقق من `InstaPay` و`Founding 30` (`instapay_activations`):**
     - رقم مرجع التحويل / صورة الإيصال، المبلغ (`590` / `665` / `950` / `5900` / `9500`), معرّف المطعم (`tenant_id`) في نظام متحكم الأساسي، المدة المستغرقة مقابل وعد التفعيل (`15–30 دقيقة`).
     - زر واحد: **«اعتماد وتفعيل الباقة»** → يفعّل باقة المطعم في النظام + يزيد `claimed_spots` في **`Founding 30`** + يسجّل العملية في `audit_logs`.
  3. **قائمة انتظار الميزات القادمة (`roadmap_waitlist`):**
     - فلترة أصحاب المطاعم حسب الوحدة (`pos`, `staff_ops`, `kds`, `inventory`) لدعوتهم إلى **`Private Beta`** ولاحقاً تصدير القائمة كـ CSV.

---

### Module 9 — محرك الإحالات والشركاء وتتبع الحملات (`referral_codes`, `attribution_events`)
- **التوافق المباشر مع الكود:** مبني على [`src/lib/attribution.ts`](file:///e:/SaaS%20ERP%20System/mot7km-landing/src/lib/attribution.ts) الذي يلتقط ويحفظ:
  - `STORAGE_KEY`: `"mot7km_attribution"`
  - `COOKIE_NAME`: `"mot7km_ref"` (صلاحية `30` يوماً — `SameSite=Lax`)
  - المعاملات: `ref`, `utm_source`, `utm_medium`, `utm_campaign`
- **المميزات:**
  - إنشاء/إيقاف أكواد شركاء ومندوبي مبيعات (`?ref=ahmed_sales`, `?ref=cairo_foodies`).
  - نسبة/قيمة العمولة أو المكافأة لكل شريك.
  - قمع تحويل (`Funnel Analytics`): الزيارات → فتح `/demo` → الضغط على واتساب / تسجيل Lead → التحويل لاشتراك مدفوع.

---

### Module 10 — طابور الامتثال وحذف الحسابات والبيانات (`deletion_requests`)
- **الغرض:** إدارة طلبات **`/delete-account`** (`DeleteAccountClient.tsx`) بما يضمن الامتثال الكامل لسياسات **Google Play** و**Apple App Store**.
- **الحقول:** `request_id`, `restaurant_name`, `owner_phone_or_email`, `reason_code`, `channel` (`web_form | whatsapp | email`), `submitted_at`, **عدّاد SLA تنازلي (`7` أيام عمل)**.
- **قائمة التحقق الإلزامية قبل الإغلاق:**
  - [ ] التحقق من ملكية الحساب (`ownership_verified`)
  - [ ] مراجعة/إلغاء الاشتراك النشط (`active_subscription_checked`)
  - [ ] حذف سجلات قاعدة البيانات نهائياً (`db_records_purged`)
  - [ ] حذف الصور والملفات من التخزين (`storage_assets_purged`)
  - [ ] إرسال تأكيد الإتمام لصاحب المطعم (`confirmation_sent`)
- **التدقيق:** تصدير سجل امتثال (`CSV / PDF`) غير قابل للتعديل جاهز لمراجعات المتاجر.

---

## 3. الـ SEO، التحويلات (`Redirects`)، ومكتبة الوسائط

| المكوّن | الجدول | الوظيفة الأساسية |
| :--- | :--- | :--- |
| **تجاوزات الـ SEO** | `seo_overrides` | `route_path`, `title_ar/en`, `description_ar/en`, `og_image_url`, `noindex`, `json_ld_extra` (Tag: `site:seo`) |
| **مدير التحويلات (`301/302`)** | `url_redirects` | `source_path`, `destination_path`, `status_code` (`301` أو `302`), `is_active` (يُقرأ في طبقة التوجيه/الـ Middleware لحماية روابط المقالات القديمة) |
| **مكتبة الوسائط** | `media_assets` | متصلة بـ Supabase Storage / Cloudflare R2 مع فحص تلقائي لامتداد `WebP`، التحقق من مقاس `1200×630` لصور `OG`، وحساب نسبة العرض والحجم قبل القبول |

---

## 4. مخطط قاعدة البيانات المقترح (`Supabase / Postgres Blueprint`)

معايير موحّدة لكل الجداول: مفتاح أساسي `uuid` (`gen_random_uuid()`)، أعمدة توقيت `timestamptz` (`created_at`, `updated_at`)، استخدام `_ar` / `_en` (أو `jsonb` للبنود المعقدة)، وفهارس على أعمدة الحالة والترتيب والـ `slug`.

| الجدول | أهم الأعمدة | سياسة `RLS` |
| :--- | :--- | :--- |
| `site_settings` | `id`, `key` (unique), `value_json`, `updated_by`, `updated_at` | `SELECT` عام لغير الحسّاس فقط؛ كتابة لـ `Super Admin` |
| `pricing_plans` | `id`, `slug`, `monthly_egp`, `annual_egp`, `founding_monthly_egp`, `features_ar`, `features_en`, `highlight`, `sort_order`, `is_active` | `SELECT` عام للنشط؛ كتابة لـ `Super Admin` |
| `pricing_matrix_rows` | `id`, `group_key`, `label_ar`, `label_en`, `values_json`, `sort_order` | `SELECT` عام؛ كتابة لـ `Super Admin` |
| `cohort_campaigns` | `id`, `code`, `max_spots`, `claimed_spots`, `discount_pct`, `is_active`, `expires_at` | `SELECT` عام؛ كتابة/زيادة عبر RPC أو `Super Admin`/`Ops` |
| `roi_settings` | `id`, `default_commission_pct`, `ticket_presets_json`, `reprint_assumptions_json` | `SELECT` عام؛ كتابة لـ `Super Admin` |
| `demo_templates` | `id`, `slug`, `name_ar/en`, `sample_brand_ar/en`, `image_url`, `live_url`, `accent_rgb`, `is_featured_on_home`, `sort_order`, `is_active` | `SELECT` عام للنشط؛ كتابة لـ `Content/Super Admin` |
| `blog_articles` | `id`, `slug`, `category`, `status`, `is_featured`, `published_at`, `updated_at`, `read_min`, `cover_webp_url`, `og_image_url`, `title_ar/en`, `excerpt_ar/en`, `takeaways_ar/en`, `keywords_ar/en`, `related_slugs` | `SELECT` عام لـ `status = 'published'` فقط |
| `blog_sections` | `id`, `article_id` (FK), `anchor_id`, `heading_ar/en`, `paragraphs_ar/en`, `callout_ar/en`, `sort_order` | موروث من حالة المقال المنشور |
| `product_features` | `id`, `key`, `category`, `title_ar/en`, `subtitle_ar/en`, `bullets_ar/en`, `asset_webp_url`, `interactive_widget_type`, `sort_order`, `is_visible` | `SELECT` عام للظاهر |
| `roadmap_modules` | `id`, `module_key`, `status`, `eta_label_ar/en`, `teaser_desc_ar/en`, `waitlist_enabled`, `updated_at` | `SELECT` عام |
| `faq_items` | `id`, `scope`, `question_ar/en`, `answer_ar/en`, `sort_order`, `is_published` | `SELECT` عام للمنشور |
| `about_timeline` / `team_members` | `id`, `sort_order`, `is_visible`, حقول ثنائية اللغة + `email` | `SELECT` عام للظاهر |
| `legal_documents` & `legal_document_versions` | `id`, `doc_key` (`privacy`/`terms`/`usage`), `version`, `status`, `summary_cards_json`, `clauses_json`, `published_at` | `SELECT` عام لآخر نسخة `published` فقط |
| `leads` | `id`, `venue_name`, `phone`, `industry`, `branches_count`, `source_page`, `brand_color_hex`, `selected_plan`, `ref_code`, `utm_json`, `stage`, `assigned_to`, `created_at` | **لا يوجد `SELECT` عام نهائياً** (إدخال عبر API فقط؛ قراءة لـ `Ops/Super Admin`) |
| `instapay_activations` | `id`, `lead_id`, `tenant_id`, `amount_egp`, `receipt_ref`, `receipt_url`, `status`, `approved_by`, `approved_at`, `created_at` | **خاص بالكامل** (`Ops/Super Admin` فقط) |
| `roadmap_waitlist` | `id`, `module_key`, `venue_name`, `phone`, `email`, `ref_code`, `created_at` | **خاص بالكامل** (إدخال عبر API فقط) |
| `referral_codes` & `attribution_events` | `code` (unique), `partner_name`, `reward_tier`, `is_active`, `event_type`, `created_at` | **خاص بالكامل** |
| `deletion_requests` | `id`, `request_code`, `restaurant_name`, `contact`, `reason_code`, `channel`, `status`, `due_at`, `checklist_json`, `completed_at` | **خاص بالكامل** (`Privacy Officer/Super Admin`) |
| `seo_overrides` / `url_redirects` / `media_assets` | حسب جدول القسم 3 | `SELECT` عام لـ `seo_overrides` و`url_redirects` |
| `super_admin_users` | `user_id` (FK `auth.users`), `role`, `is_active`, `mfa_enabled` | خاص بالكامل |
| `audit_logs` | `id`, `actor_id`, `role`, `entity`, `entity_id`, `action`, `before_json`, `after_json`, `ip_address`, `created_at` | **إضافة فقط (`Append-Only`)** — ممنوع الحذف أو التعديل |

> **قاعدة أمان إلزامية:** تفعيل **`ROW LEVEL SECURITY`** على 100% من الجداول، واستخدام `service_role` داخل الخادم/الـ API Routes فقط — لا يُكشف أبداً في المتصفح.

---

## 5. عقد الربط والتحديث اللحظي في `Next.js 16` (`Integration Contract`)

### 5.1 طبقة تحميل البيانات مع Fallback ثابت (`src/lib/cms.ts`)
- تُضاف وحدة موحدة `src/lib/cms.ts` تغلّف كل قراءة من Supabase/API بـ Next.js Cache Tags:
  `site:brand`, `site:pricing`, `site:templates`, `site:blog`, `site:features`, `site:faq`, `site:about`, `site:legal`, `site:seo`.
- **قاعدة عدم التوقف (`Resilient Static Fallback`):** لو كانت قاعدة البيانات أو الـ API غير متاحة مؤقتاً أثناء الـ Build أو التشغيل، ترجع `src/lib/cms.ts` تلقائياً إلى البيانات المحلية في `src/lib/constants.ts`, `src/data/blogArticles.ts`, و`src/messages/{ar,en}/common.json` — بحيث **لا يسقط موقع `mot7km.store` أبداً**.

### 5.2 Endpoint تحديث الكاش اللحظي (`POST /api/revalidate`)
- محمي بـ Header سرّي (`Authorization: Bearer <REVALIDATE_SECRET>` أو توقيع `HMAC-SHA256`).
- يستقبل:
```json
{
  "tags": ["site:pricing", "site:blog"],
  "paths": ["/pricing", "/blog", "/sitemap.xml"]
}
```
- ينفّذ `revalidateTag(tag)` و`revalidatePath(path)` لكل عنصر مسموح، ويرجع:
```json
{
  "revalidated": true,
  "tags": ["site:pricing", "site:blog"],
  "timestamp": "2026-12-30T01:00:00.000Z"
}
```

### 5.3 Endpoints استقبال البيانات العامة (من المتصفح)
| Endpoint | الوظيفة | الحماية |
| :--- | :--- | :--- |
| `POST /api/leads` | تسجيل طلبات `/contact`, `/demo#custom-preview`, `/pricing`, و`roadmap_waitlist` مع قراءة `mot7km_ref` من الـ Cookie + الـ UTM من الـ body | Rate limiting + Honeypot (ويمكن إضافة Turnstile) + Zod validation |
| `POST /api/deletion-requests` | إنشاء طلب حذف حساب من `/delete-account`، توليد `request_code`، حساب `due_at` (+7 أيام عمل)، وإرسال إشعار فوري لـ `privacy@mot7km.store` | Rate limiting + تحقق من مربع الموافقة + تسجيل القناة |

---

## 6. الصلاحيات (`RBAC`)، سجل التدقيق، وضوابط العلامة التجارية

### 6.1 مصفوفة الصلاحيات (`4 Roles Matrix`)

| الوحدة | `Super Admin` | `Content & SEO Editor` | `Sales & Onboarding Ops` | `Legal & Privacy Officer` |
| :--- | :---: | :---: | :---: | :---: |
| Module 1 (`BRAND` & Banners) | Full | Read | Read | — |
| Module 2 (`Pricing` & `Founding 30`) | Full | Read | Read + View Spots | — |
| Module 3 (`Templates` & Simulator) | Full | Create / Edit / Publish | Read | — |
| Module 4 (`Blog` & SEO) | Full | Create / Edit / Publish | Read | — |
| Module 5 (`Features` & `Roadmap`) | Full | Edit Drafts | Read Waitlist | — |
| Module 6 (`FAQs` & `About`) | Full | Create / Edit / Publish | Read | — |
| Module 7 (`Legal` & Versions) | Full | Read | — | Create / Edit / Publish |
| Module 8 (`Leads` & `InstaPay`) | Full | — | Read / Update / Approve | — |
| Module 9 (`Referrals` / `?ref=`) | Full | Read Reports | Create / Edit / Reports | — |
| Module 10 (`Deletion Requests`) | Full | — | Read Status | Full + Export Audit |
| `RBAC` / `Audit Logs` / `Redirects` | Full | Redirects Only | — | Export Deletion Audit |

- تفعيل **`2FA / MFA`** إلزامي لحسابات `Super Admin`, `Sales Ops` (اعتماد مدفوعات), و`Legal/Privacy Officer`.
- أي تعديل أو اعتماد يسجل تلقائياً في `audit_logs` بالنسخة قبل (`before_json`) وبعد (`after_json`) والفاعل والوقت وعنوان IP.

### 6.2 فاحص القواعد التلقائي قبل النشر (`Automated Brand & Compliance Linter`)
يُشغّل تلقائياً داخل واجهة السوبر أدمن عند الضغط على **Save / Publish** للتحقق من قواعد `AGENTS.md` و`DESIGN.md`:
- منع ذكر أسماء المنافسين المحظورة في المحتوى العام.
- منع الصيغ العربية المختصرة غير المعتمدة وإلزام استخدام **`منيو مطعمك`** أو **`منيو مكانك`**.
- منع أي صياغة توحي بحجب/فلترة رابط تقييمات جوجل (`Google Review Boost` يجب أن يظل متاحاً للجميع التزاماً بسياسات Google).
- منع الأرقام أو الشهادات الوهمية أو العلامات التجارية المحمية كأمثلة.
- التحقق من اكتمال الحقول باللغتين **`AR` و`EN`** وعدم استخدام إيموجي في عناصر الواجهة الثابتة.
- الحفاظ الكامل على شعار **`Mot7km`** (`/assets/logo/mot7km_logo%20(2).png`) واسمه بدون تعديل أو تلوين.

---

## 7. توجه تصميم واجهة السوبر أدمن (`UI / UX Direction`)

- متناسق بصرياً مع **`mot7km.store`** بنظام **Dark Obsidian Luxury** فقط (`#050914` / `#0B1226` / `#11192E` — بدون زر Light/Dark).
- أزرار الإجراء الأساسية بتدرج **`Ocean → Sky` (`#106BA3 → #188AC2`)**، مع حجز **`Champagne Gold` (`#F3D98B`)** فقط لبطاقات `Founding 30` و`Pro Brand`.
- أيقونات **`lucide-react` SVG** فقط (بدون إيموجي).
- تجربة تحرير سريعة:
  - محرر مبوّب جنباً إلى جنب **`AR` (RTL) | `EN` (LTR)**.
  - **`Live Preview Drawer`** لمعاينة التعديل قبل النشر.
  - زر علوي واضح: **«نشر وتحديث الموقع الحي» (`Publish & Revalidate Live Site`)** يعرض تأكيداً فورياً بنجاح تحديث الـ Cache Tags.

---

## 8. خطة التنفيذ المرحلية (`Phased Delivery Roadmap`)

| المرحلة | المدة التقديرية | النطاق والأولويات (`Scope`) | توزيع الفريق المقترح |
| :--- | :---: | :--- | :--- |
| **Phase 1 — High-ROI Operations MVP** | الأسبوع 1–2 | `site_settings` (`BRAND` + شريط الإعلان) · `pricing_plans` + عدّاد **`Founding 30`** الحي · `blog_articles` + `blog_sections` + مزامنة `sitemap.xml` · `POST /api/revalidate` + `src/lib/cms.ts` بالـ Fallback الثابت · تصحيح `support@mot7km.com` | **عمرو:** Schema + RLS + Storage · **أحمد:** `cms.ts` + `/api/revalidate` + Admin MVP UI · **إبراهيم:** المعمارية ومراجعة الـ Security |
| **Phase 2 — Conversion Engine & Compliance** | الأسبوع 3–4 | `POST /api/leads` (الربط مع `/contact`, `/demo`, `/pricing`) · طابور **`InstaPay`** وزر الاعتماد المرتبط بـ `Founding 30` · محرك **`?ref=`** وتتبع التحويلات · `roadmap_waitlist` · `POST /api/deletion-requests` وطابور الـ `7` أيام عمل لـ `/delete-account` | **عمرو:** Intake APIs + RPC اعتماد `InstaPay` + SLA Alerts · **أحمد:** شاشات CRM/InstaPay/Deletion · **إبراهيم:** جسر تفعيل المطعم في Mot7km ERP |
| **Phase 3 — Full Self-Serve CMS & Governance** | الأسبوع 5–6 | `demo_templates` + إعدادات المحاكي · `legal_documents` بالإصدارات و`Diff Viewer` · `product_features` + ترقية `roadmap_modules` · `seo_overrides` + `url_redirects` + مكتبة الوسائط · `RBAC` + `2FA` + `audit_logs` + فاحص القواعد التلقائي | **الفريق بالكامل:** ربط الصلاحيات + اختبار الاختراق الخفيف + توثيق التشغيل |
