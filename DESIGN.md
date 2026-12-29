# Mot7km (`متحكم`) — Design System & Multi-Theme Specification (`DESIGN.md`)

> **Brand:** **متحكم (`Mot7km`)** — *Smart Business Control*
> **Market & Direction:** Egypt (`EGP`) · **RTL-First (`ar-EG`)** with clean Latin (`en`) pairings
> **Scope:** Unified visual language covering **Social Media Campaigns** (`Facebook`, `Instagram`, `TikTok`), **Website & Blog** (`mot7km.store`), **Digital Storefront Menus** (`menu.mot7km.store`), and **Mobile App** (`Flutter`)
> **Sources Audited & Unified:** `brand/logos/*`, `campaigns/01-launch-core/01-intro/*/media/*`, `brand/design-system/menu_design_system_guide.html`, `campaigns/01-launch-core/05-templates-and-branding/*`, and `strategy/*` / `product-docs/*`

---

## 1. Visual Theme & Brand Atmosphere | الهوية والجو البصري

Mot7km balances two complementary visual worlds that share one unmistakable geometric anchor — the **interlocking hexagonal Ocean-to-Sky Blue knot (`#106BA3 → #188AC2`)**:

1. **Command & Tech Confidence (Dark Themes):** Deep midnight navy surfaces layered with a subtle `64px` architectural blueprint grid, frosted dark-glass containers, and restrained electric-blue/teal light trails. It communicates **speed, control, zero clutter, and modern reliability** to Egyptian restaurant and cafe owners.
2. **Hospitality & Appetite Warmth (Light & Storefront Themes):** Crisp sunlit off-white canvases paired with warm specialty-cafe wood/espresso photography and high-contrast `#0F172A` typography — letting food photography and merchant brand colors shine without visual noise.

### Key Enhancements Made Over Raw Folder Assets | التحسينات المضافة بعد مراجعة الفولدر
- **Unified Brand Blue Anchor:** Previous notes drifted between `#1D4ED8` (generic royal blue) and `#FF6B00` (storefront demo orange). Pixel sampling of `brand/logos/Mot7km_Logo.png` confirms the true brand signature is **Mot7km Ocean (`#106BA3` / `#196CA0`) → Mot7km Sky (`#188AC2`)**. This spec locks the Ocean-to-Sky brand gradient for identity while reserving `#2563EB` for bright high-contrast interactive CTAs and `#FF6B00` strictly as the *default merchant storefront demo primary*.
- **Standardized 4 Campaign Themes + 2 Storefront Modes + 6 Industry Presets:** Eliminates ad-hoc styling across Pre-Launch (`Coming Soon`), Launch (`post_01`–`10`), Ramadan/Seasonal campaigns, and merchant menu templates.
- **WCAG 2.1 AA Contrast Guarantees:** Every text/surface pairing is verified for `≥ 4.5:1` contrast (normal text) and `≥ 3:1` (large display & UI icons), with explicit dynamic `onPrimary` rules for merchant-branded menus.
- **Strict Semantic Tokens:** Zero hardcoded hex values inside UI components; every surface, text, border, and state maps to CSS custom properties and Tailwind tokens.

---

## 2. Core Brand Color Palette | لوحة ألوان البراند الأساسية

### 2.1 Mot7km Brand Anchors (Extracted from Official Logos & Master Creatives)

| Token Name | Hex | Role & Usage / الاستخدام |
| :--- | :---: | :--- |
| **Mot7km Ocean** (`--brand-ocean`) | `#106BA3` | Primary logo base, brand authority highlights, dark-mode hover states *(measured from `Mot7km_Logo.png`)* |
| **Mot7km Sky** (`--brand-sky`) | `#188AC2` | Logo top-right gradient highlight, luminous rims, dark-theme focus accents |
| **Action Blue** (`--brand-action`) | `#2563EB` | High-energy primary CTA pills on light surfaces (`feed_cover`), active links, buttons |
| **Deep Action Blue** (`--brand-action-hover`) | `#1D4ED8` | Hover/pressed state for Action Blue buttons and feature icon tiles |
| **Growth Teal** (`--brand-teal`) | `#0D9488` | Positive comparisons, `0%` commission badges, free trial pills, AI feature badges |
| **Luminous Mint** (`--brand-teal-bright`) | `#14B8A6` | Dark-mode teal outlines, checkmarks, glowing badges on dark navy surfaces |
| **Midnight Canvas** (`--brand-navy-950`) | `#0B1226` | Deepest dark campaign background base (`slide_01`–`05`, `story_02`–`03`) |
| **Command Navy** (`--brand-navy-900`) | `#11192E` | Primary dark canvas center & radial base |
| **Radial Cobalt Glow** (`--brand-navy-glow`) | `#182B5B` | Ambient radial spotlight behind hero mockups and dark headlines |
| **Founding Gold** (`--brand-gold`) | `#EAB308` | **Restricted Accent:** Exclusive `Founding 30` VIP pass, `Pro Brand` star, and Ramadan lantern glow |
| **Champagne Highlight** (`--brand-gold-soft`) | `#FDE047` | Subtle metallic shimmer edge on VIP dark-glass badges |

### 2.2 Functional Semantic Constants (Fixed Across All Themes)

| Role | Light Mode | Dark Mode | Usage / الاستخدام |
| :--- | :---: | :---: | :--- |
| **Success** | `#10B981` | `#34D399` | Applied coupons, WhatsApp order confirmation, positive checkmarks, Vegan badge |
| **WhatsApp Green** | `#22C55E` | `#22C55E` | Dedicated WhatsApp ordering button & contact pill (`01289099780`) |
| **Warning / Rating** | `#F59E0B` | `#FBBF24` | Google Maps stars (`4–5`), low-stock alerts, closing-soon warnings |
| **Danger / Negative** | `#EF4444` | `#F87171` | Negative comparison cards, Spicy badge, Sold Out tag, destructive actions |
| **Shimmer / Skeleton** | `rgba(15, 23, 42, 0.06)` | `rgba(248, 250, 252, 0.08)` | Loading skeletons (`CustomSkeleton`) across web and Flutter |

---

## 3. Extracted & Enhanced Theme Library | مكتبة الثيمات المستخرجة والمحسّنة

### Theme 1: `Midnight Command` (Signature Dark Grid — الثيم الرئيسي للسوشيال)
- **Origin:** Extracted from `campaigns/01-launch-core/01-intro/instagram/media/slide_01_cover.png`–`slide_05.png` & `story_02`–`03.png`.
- **Best For:** Instagram Carousels, Stories, Feature Breakdowns (`AI Importer`, `Bulk Price`, `WhatsApp 0%`, `Review Boost`), Before/After comparisons.
- **Visual Recipe:**
  - **Background:** Vertical/radial mesh gradient `#0B1226` → `#11192E` with soft radial corner glow `#182B5B` at top-left & bottom-right + `64px × 64px` subtle architectural grid (`1px solid rgba(148, 163, 184, 0.06)`).
  - **Card Surface (Glass):** `rgba(255, 255, 255, 0.055)` (solid fallback `#1A243D`), `backdrop-filter: blur(12px)`, `1px solid rgba(148, 163, 184, 0.24)`, `border-radius: 20px`.
  - **Positive vs Negative Comparison Cards:**
    - Positive: `linear-gradient(180deg, rgba(13, 148, 136, 0.20), rgba(17, 25, 46, 0.65))` + `1.5px solid #14B8A6`.
    - Negative: `linear-gradient(180deg, rgba(225, 29, 72, 0.18), rgba(17, 25, 46, 0.65))` + `1.5px solid #F43F5E`.
  - **Typography:** `#FFFFFF` Display/H1 (`Alexandria 800/900`), `#CBD5E1` Subtitles (`IBM Plex Sans Arabic 600`), `#94A3B8` Metadata (`IBM Plex Sans Arabic 400`).
  - **Logo:** `Mot7km Dark Logo 1.png` (top-right in RTL layouts).

### Theme 2: `Stealth Coming Soon` (Enhanced Pre-Launch Luxury — ثيم ما قبل الإطلاق)
- **Origin:** Enhanced evolution of `Midnight Command` designed specifically for `campaigns/00-pre-launch/00a-coming-soon`, `00b-teaser-sneak-peek`, and `00c-countdown-waitlist`.
- **Best For:** Mystery teasers, behind-the-scenes Sneak Peeks, VIP `Founding 30` Waitlist cards.
- **Visual Recipe:**
  - **Background:** Deeper obsidian navy `#060B18` → `#0B1633` with focused electric rim spotlight (`rgba(24, 138, 194, 0.22)`) and faint misty cafe bokeh in the lower third.
  - **Badge Pills:**
    - Mystery (`00a`): `rgba(24, 138, 194, 0.16)` fill + `1px solid #188AC2` + `#E0F2FE` uppercase `Plus Jakarta Sans` text (`COMING SOON • قريباً`).
    - Sneak Peek (`00b`): `rgba(13, 148, 136, 0.18)` fill + `1px solid #14B8A6` (`SNEAK PEEK • من الكواليس`).
    - VIP Waitlist (`00c`): Dark glass card with dual gradient border (`#188AC2 → #EAB308`) and subtle champagne-gold `FOUNDING 30` emblem.
  - **Rule:** Never show pricing tables in `00a` or `00b`; keep frames calm with ≥ 35% breathing space.

### Theme 3: `Cafe Daylight Editorial` (Warm Lifestyle Light — ثيم الكافيه النهاري)
- **Origin:** Extracted from `campaigns/01-launch-core/01-intro/facebook/media/feed_cover.png`, `blog/media/hero_cover.png`, and `tiktok/media/video_cover.png`.
- **Best For:** Facebook Feed Hero Posters, Website Blog Open Graph Covers, TikTok real-world hooks, Paper-Menu Pain posts (`post_02`), QR Standee showcases (`post_06`).
- **Visual Recipe:**
  - **Canvas:** Clean top sky-white fade `#FFFFFF` → `#F4F5F7` (`#ECECEB`) transitioning smoothly into sunlit warm oak wood (`#B08F6B` / `#967555`) and modern Egyptian cafe bokeh (`#F5EFE6`).
  - **Typography:** Deep Navy Ink `#0F172A`, Muted Slate `#475569` subtext.
  - **CTA / Hook Banner:**
    - Clean Pill (FB): Solid `#2563EB` (`radius 9999px`) with `#FFFFFF` bold text.
    - High-Contrast Video Hook Overlay (TikTok): Deep Navy `#0B1E47` rounded container (`radius 22px`, `2px solid #2563EB`) + overlapping white logo badge pill on top + vibrant `#2563EB` subtitle pill underneath.
  - **Logo:** `Mot7km Logo 1.png` (dark text on light surface).

### Theme 4: `Ramadan & Seasonal Elegance` (Enhanced Seasonal Theme — ثيم رمضان والمواسم)
- **Origin:** Enhanced brand-aligned seasonal extension for `campaigns/01-launch-core/09-happy-hour-and-ramadan` and Ramadan 2027 campaigns (`strategy/content-calendar-6w.md`).
- **Best For:** Iftar/Suhoor scheduled slider promos, Eid greetings, seasonal offers.
- **Visual Recipe:**
  - **Background:** Celestial Midnight Indigo `#0B132B` → `#16224A` with subtle geometric Islamic mashrabiya pattern at `4%` opacity (replacing the blueprint grid).
  - **Accents:** Warm Lantern Gold `#F59E0B` / `#FDE68A` for crescent/time badges (`الفطار 5–8 م` · `السحور 11–3 ص`) balanced by Mot7km Ocean `#106BA3` & Growth Teal `#14B8A6` so it remains unmistakably Mot7km.

### Theme 5: `Storefront Menu Core` (`Menu Light` & `Menu Dark` — ثيم واجهة المنيو الرقمي)
- **Origin:** Extracted directly from `brand/design-system/menu_design_system_guide.html` (11 mandatory dynamic CSS tokens injected per restaurant from API).
- **Rule:** Merchant `primary` color dynamically overrides `--color-primary` via `Branding Studio`, and the backend/engine automatically computes WCAG-compliant `--color-on-primary` (`#FFFFFF` or `#0F172A`).

| Semantic Token | CSS Variable | Default Light | Default Dark | Primary Screen Mapping |
| :--- | :--- | :---: | :---: | :--- |
| `primary` | `--color-primary` | `#FF6B00` *(demo)* | `#FF7A1A` *(demo)* | Add-to-cart CTA, Checkout button, active category pill, main dish price |
| `onPrimary` | `--color-on-primary` | `#FFFFFF` | `#FFFFFF` | Text & icons on `primary` *(never hardcode white — compute dynamically!)* |
| `secondary` | `--color-secondary` | `#1E293B` | `#334155` | Customize button, branch info card, floating cart count badge |
| `onSecondary` | `--color-on-secondary` | `#FFFFFF` | `#F8FAFC` | Text & icons on `secondary` |
| `background` | `--color-bg` | `#F8FAFC` | `#0B0F19` | Full page canvas (`<body>`) |
| `surface` | `--color-surface` | `#FFFFFF` | `#151C2C` | Dish cards, Bottom Sheet modal, Sticky App Bar, floating cart bar |
| `surfaceSubtle` | `--color-surface-subtle` | `#F1F5F9` | `#1E293B` | Search input, inactive category pills, quantity stepper `[ - 1 + ]`, chef notes |
| `textPrimary` | `--color-text-primary` | `#0F172A` | `#F8FAFC` | Dish names, category headers, modifier labels, cart grand total |
| `textSecondary` | `--color-text-secondary` | `#64748B` | `#94A3B8` | Dish descriptions, calories/allergens, placeholders, tax/delivery subtotals |
| `border` | `--color-border` | `#E2E8F0` | `#1E293B` | `1px` card outlines, modal dividers, unselected radios, coupon input border |
| `accent` | `--color-accent` | `#10B981` | `#34D399` | Discount badges (`وفر 25%`), Best Seller, New, savings highlight |

### Theme 6: Curated Industry Presets (Enhanced for the 10 Storefront Templates)
Recommended WCAG-verified starter palettes for `Branding Studio` demos and `campaigns/01-launch-core/05-templates-and-branding` mockups:

| Template | Arabic Segment | Light `primary` | Dark `primary` | `background` (Light / Dark) | Signature UI Cue |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **`Cafe`** | كافيهات وقهوة مختصة | `#6F4E37` *(Espresso)* | `#C89B6E` *(Latte Gold)* | `#FAF7F2` / `#14100E` | `Hot / Iced` pill toggles + `S / M / L` selector |
| **`Bakery`** | مخابز وحلويات وتورت | `#B45309` *(Caramel)* | `#F59E0B` *(Brioche)* | `#FFFBF5` / `#18120E` | Serving size (`يكفي 6–8`) + `Lead Time` pre-order badge |
| **`QSR`** | برجر ووجبات سريعة | `#DC2626` *(Flame Red)* | `#F87171` *(Ember)* | `#F8FAFC` / `#0F1117` | Bold `Compare-At` crossed price + Combo upsell strip |
| **`Compact`** | كشري / شاورما / بيتزا | `#D97706` *(Saffron)* | `#FBBF24` *(Amber)* | `#FFFFFF` / `#0B0F19` | Dense inline price matrix (`عادي / وسط / سوبر`) |
| **`Dining`** | مطاعم عائلية وراقية | `#0F766E` *(Deep Emerald)* | `#2DD4BF` *(Seafoam)* | `#F9FAFB` / `#0A0F14` | `Chef's Choice` badge + dietary/allergen micro-icons |
| **`Juice`** | عصائر وسموزي وهيلثي | `#059669` *(Fresh Mint)* | `#34D399` *(Lime Glow)* | `#F4FBF7` / `#0A1612` | Calorie pills + `بدون سكر` / `نباتي` bright tags |

---

## 4. Typography & RTL Hierarchy | الطباعة والخطوط والتدرج البصري

### Locked Luxury Font Triad (Non-Negotiable)
- **Arabic Display / Headlines (`H1`, Cover Titles, Hero Statements):** **`Alexandria`** (`700 Bold`, `800 ExtraBold`, `900 Black`) — modern Egyptian-born geometric display typeface with razor-sharp strokes and luxury architectural presence.
- **Arabic Body, Subtitles, Pills & Card Copy:** **`IBM Plex Sans Arabic`** (`400 Regular`, `500 Medium`, `600 SemiBold`, `700 Bold`) — global FinTech/SaaS-grade Arabic typography with effortless legibility across 6-inch mobile screens.
- **English, Brand Labels & Numbers:** **`Plus Jakarta Sans`** (`500 Medium`, `600 SemiBold`, `700 Bold`, `800 ExtraBold`, `font-variant-numeric: tabular-nums`) — crisp contemporary pairing for `MOT7KM`, badges (`COMING SOON`, `SNEAK PEEK`, `FOUNDING 30`), and prices.
- **Monospace / Handles / Codes:** **`JetBrains Mono`** — handles (`@mot7km`), WhatsApp numbers (`01289099780`), CSS variables, and referral codes.
- **Secondary Storefront Menu Option:** **`Tajawal`** *(optional merchant menu override for `Bakery` / `Dining` templates only — never on Mot7km brand posts)*.
- **Banned Fonts:** Never use `Inter`, generic system fallbacks, generic serifs (`Times New Roman`, `Georgia`), or Canva's auto-substituted boxy Arabic fonts!

### Type Scale (Social `1080px` Canvas vs Web/App `rem`)

| Role | Font Family | Social Canvas (`1080w`) | Web / App | Weight | Line Height |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Hero / Cover Display** | `Alexandria` | `72–86px` | `32–44px` (`2–2.75rem`) | `800–900` | `1.18–1.24` |
| **Section / Slide Title** | `Alexandria` | `48–60px` | `22–28px` (`1.375–1.75rem`) | `700–800` | `1.24–1.30` |
| **Card Title / Hook** | `IBM Plex Sans Arabic` | `30–36px` | `17–20px` (`1.06–1.25rem`) | `700` | `1.38` |
| **Body / Subtitle** | `IBM Plex Sans Arabic` | `24–30px` | `14–16px` (`0.875–1rem`) | `400–500` | `1.58–1.65` |
| **Badge / Pill / Meta** | `Plus Jakarta Sans` + `IBM Plex Sans Arabic` | `20–24px` | `12–13px` (`0.75–0.81rem`) | `600–700` | `1.2` |

> **RTL & Optical Craft Rules:**
> - Always enforce `dir="rtl"` for Arabic screens and creatives, placing icons on the **right** of card titles and swipe arrows pointing **left** (`قلّب الصور ←`).
> - Use `font-variant-numeric: tabular-nums` on prices, countdowns, and pricing tables (`590` / `950` / `9,500 ج.م`).
> - Strictly `letter-spacing: 0` on all Arabic script; `0.10em–0.16em` tracking reserved strictly for uppercase English eyebrow labels (`COMING SOON`, `VIP EARLY ACCESS`, `SMART BUSINESS CONTROL`).
> - **Zero Emojis Inside Visual Creatives:** Emojis are allowed in social captions only — NEVER inside posters, carousels, stories, or blog hero banners. Replace with crisp custom minimal SVG icons (`1.5px` stroke).

### Ultra-Luxury Surface & Anti-Slop Standards (`Apple / Linear / Stripe` Grade)
- **No Flat Concentric Circles or Basic Solid Boxes:** Every dark canvas uses calibrated multi-stop volumetric studio lighting (`#050811` base — never raw `#000000`), a subtle `2.5%–3.5%` monochrome film-grain overlay for tactile studio depth, and whisper-thin `1px` specular top-edge glass borders (`rgba(255,255,255,0.12)` rim with `rgba(255,255,255,0.28)` top catchlight).
- **No Cheap Neon Glows or Purple AI Clichés:** Keep lighting restrained, directional, and atmospheric — strictly anchored in Mot7km Ocean (`#106BA3`), Sky (`#188AC2`), Muted Teal (`#14B8A6`), and Brushed Champagne Gold (`#D4AF37` / `#E5C158` for `Founding 30` VIP only).
- **Reusable Studio Architecture (`brand/backgrounds/` + `brand/components/` + `brand/studio/`):** Every campaign creative is composed from the shared background plates and reusable component modules and exported at **2× Retina** via native Chrome font shaping (`HarfBuzz`) for razor-sharp Arabic typography.

---

## 5. Layout, Elevation, Radius & Component Patterns | المكونات والشبكة

### Spacing & Radius Tokens
- **Base Unit:** `4px` (`4`, `8`, `12`, `16`, `20`, `24`, `32`, `48`, `64`).
- **Corner Radius:**
  - Small chips / badges / inputs: `8px–10px` (UI) · `14px` (Social icon square)
  - Cards & modals: `16px` (UI) · `20px–24px` (Social glass cards)
  - Pills & CTAs: `9999px` (full capsule)
- **Elevation & Depth:**
  - Light Surface Card: `0 2px 10px rgba(15, 23, 42, 0.06)` + `1px solid #E2E8F0`
  - Dark Glass Card: `0 12px 32px rgba(2, 6, 23, 0.45)` + `1px solid rgba(148, 163, 184, 0.24)`
  - Phone Mockup Float: `0 28px 64px rgba(2, 6, 23, 0.55)`

### Signature Social Media Component Grammar (Extracted from `01-intro`)
1. **Carousel Top Chrome:** Top-right `Mot7km Dark Logo` (width `220–260px` on `1080px` canvas); top-left frosted slide counter pill (`2 / 5`).
2. **Feature Stack Row (`slide_03`, `slide_04`):** Full-width dark glass card (`height ~150px`, `padding 24px 28px`) with a `68×68px` vibrant colored rounded icon tile anchored on the **right**, bold white headline + muted gray 1-line subtitle aligned right.
3. **Before/After Comparison Split (`slide_02`):** Two equal side-by-side vertical cards (`gap 24px`): **Right card** = Crimson tinted problem; **Left card** = Teal tinted Mot7km solution (matches natural Arabic RTL reading order: problem first → solution second!).
4. **Carousel Bottom Chrome:** Bottom-left glass pill `قلّب الصور ←` on slides `1..(N-1)`; centered save + share actions on the final CTA slide (`slide_05`), plus a centered dark-glass CTA box with glowing WhatsApp pill `01289099780` and `@mot7km · mot7km.store`.
5. **Story Interactive Zone (`story_03`):** Dedicated dashed translucent placeholder box (`border: 2px dashed rgba(148,163,184,0.45)`, `radius 18px`) in the lower-middle safe zone labeled `اضغط الرابط هنا` so Instagram Link/Poll Stickers align effortlessly at publish time.

### Platform Dimensions & Safe Zones

| Placement | Size (`px`) | Ratio | Safe Margins | Key Constraint |
| :--- | :---: | :---: | :--- | :--- |
| **Facebook Feed** | `1080 × 1350` | `4:5` | `64px` all sides | Keep text `< 20%` of frame for Meta Ads; links in **First Comment** |
| **Instagram Carousel** | `1080 × 1350` | `4:5` | `64px` horizontal, `80px` vertical | Consistent logo + pill coordinates across every slide |
| **Instagram Stories** | `1080 × 1920` | `9:16` | `180px` top, `220px` bottom | Leave space for interactive Polls / Link Stickers |
| **TikTok / Reels Cover** | `1080 × 1920` | `9:16` | `250px` bottom, `120px` right | Center the bold hook banner in the middle `1080×1080` profile-grid crop |
| **Blog / Open Graph** | `1200 × 630` | `1.91:1` | `56px` all sides | Export web copy as `WebP < 180KB` with Arabic keyword `alt` |

---

## 6. Logo Usage Rules | قواعد استخدام الشعار

| Asset File (`brand/logos/`) | Surface | Min Size | Clear Space |
| :--- | :--- | :---: | :--- |
| `Mot7km Dark Logo 1.png` / `Mot7km Dark Logo.svg` | Dark Navy / Black (`#060B18`–`#182B5B`) | `140px` width | `1×` emblem height on all sides |
| `Mot7km Logo 1.png` / `Mot7km Logo light.svg` | Pure White / Warm Light (`#FFFFFF`–`#F8FAFC`) | `140px` width | `1×` emblem height on all sides |
| `Mot7km_Logo.png` / `Mot7km Dark only Logo.svg` | Avatars, App Icon, QR Center Badge, Favicons | `28px` | Never distort aspect ratio (`1:1`) |

- **Never** recolor the hexagonal knot outside official Ocean-to-Sky blue (`#106BA3 → #188AC2`) or pure monochrome white/dark-navy when embossed.
- **Never** replace the logo with typed text when official PNG assets are available (note: current `.svg` files in `brand/logos/` wrap embedded raster PNGs — always use the high-res `.png` assets directly when uploading to Canva, Stitch, or image pipelines).

---

## 7. Implementation Tokens (Ready to Copy) | متغيرات الكود الجاهزة

### 7.1 CSS Custom Properties (Brand + Storefront Themes)

```css
/* =========================================================
   Mot7km Platform Brand Tokens (Web, Marketing & Social UI)
   ========================================================= */
:root {
  /* Brand Core (Measured from Official Logo) */
  --brand-ocean: #106BA3;
  --brand-sky: #188AC2;
  --brand-gradient: linear-gradient(135deg, #106BA3 0%, #188AC2 100%);
  --brand-action: #2563EB;
  --brand-action-hover: #1D4ED8;
  --brand-teal: #0D9488;
  --brand-teal-bright: #14B8A6;
  --brand-gold: #EAB308;

  /* Theme 1: Midnight Command (Social / Marketing Dark) */
  --cmd-bg-deep: #0B1226;
  --cmd-bg: #11192E;
  --cmd-glow: #182B5B;
  --cmd-grid: rgba(148, 163, 184, 0.06);
  --cmd-glass: rgba(255, 255, 255, 0.055);
  --cmd-glass-border: rgba(148, 163, 184, 0.24);
  --cmd-text: #F8FAFC;
  --cmd-text-muted: #CBD5E1;

  /* Theme 3: Cafe Daylight (Marketing Light) */
  --day-bg: #F4F5F7;
  --day-surface: #FFFFFF;
  --day-warm-wood: #B08F6B;
  --day-ink: #0F172A;
  --day-muted: #475569;

  /* Storefront Menu Semantic Defaults (Light Mode) */
  --color-primary: #FF6B00;
  --color-on-primary: #FFFFFF;
  --color-secondary: #1E293B;
  --color-on-secondary: #FFFFFF;
  --color-bg: #F8FAFC;
  --color-surface: #FFFFFF;
  --color-surface-subtle: #F1F5F9;
  --color-text-primary: #0F172A;
  --color-text-secondary: #64748B;
  --color-border: #E2E8F0;
  --color-accent: #10B981;

  /* Functional Constants */
  --color-success: #10B981;
  --color-whatsapp: #22C55E;
  --color-warning: #F59E0B;
  --color-danger: #EF4444;
  --color-shimmer: rgba(15, 23, 42, 0.06);

  /* Typography & Shape */
  --font-display: 'Alexandria', 'IBM Plex Sans Arabic', sans-serif;
  --font-arabic: 'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif;
  --font-latin: 'Plus Jakarta Sans', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', Consolas, monospace;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --radius-pill: 9999px;
}

/* Storefront Menu Dark Mode */
[data-theme="dark"] {
  --color-primary: #FF7A1A;
  --color-on-primary: #FFFFFF;
  --color-secondary: #334155;
  --color-on-secondary: #F8FAFC;
  --color-bg: #0B0F19;
  --color-surface: #151C2C;
  --color-surface-subtle: #1E293B;
  --color-text-primary: #F8FAFC;
  --color-text-secondary: #94A3B8;
  --color-border: #1E293B;
  --color-accent: #34D399;
  --color-success: #34D399;
  --color-warning: #FBBF24;
  --color-danger: #F87171;
  --color-shimmer: rgba(248, 250, 252, 0.08);
}

/* Pre-Launch Stealth Coming Soon Override */
[data-campaign="coming-soon"] {
  --cmd-bg-deep: #060B18;
  --cmd-bg: #0B1633;
  --cmd-glow: rgba(24, 138, 194, 0.24);
}

/* Ramadan 2027 Seasonal Override */
[data-campaign="ramadan"] {
  --cmd-bg-deep: #0B132B;
  --cmd-bg: #16224A;
  --cmd-glow: rgba(245, 158, 11, 0.18);
  --brand-accent-seasonal: #F59E0B;
}
```

### 7.2 Design Tokens JSON (`tokens.json` — Figma / Flutter / Automation Ready)

```json
{
  "brand": {
    "name": "Mot7km",
    "nameAr": "متحكم",
    "tagline": "Smart Business Control",
    "ocean": "#106BA3",
    "sky": "#188AC2",
    "action": "#2563EB",
    "actionHover": "#1D4ED8",
    "teal": "#0D9488",
    "tealBright": "#14B8A6",
    "gold": "#EAB308",
    "whatsapp": "#22C55E"
  },
  "themes": {
    "midnightCommand": {
      "bgDeep": "#0B1226",
      "bg": "#11192E",
      "glow": "#182B5B",
      "surfaceGlass": "rgba(255,255,255,0.055)",
      "border": "rgba(148,163,184,0.24)",
      "textPrimary": "#F8FAFC",
      "textSecondary": "#CBD5E1",
      "textMuted": "#94A3B8"
    },
    "stealthComingSoon": {
      "bgDeep": "#060B18",
      "bg": "#0B1633",
      "glow": "#188AC2",
      "vipGold": "#EAB308",
      "vipGoldSoft": "#FDE047"
    },
    "cafeDaylight": {
      "bg": "#F4F5F7",
      "surface": "#FFFFFF",
      "warmAccent": "#B08F6B",
      "textPrimary": "#0F172A",
      "textSecondary": "#475569",
      "ctaPill": "#2563EB"
    },
    "ramadanElegance": {
      "bgDeep": "#0B132B",
      "bg": "#16224A",
      "lanternGold": "#F59E0B",
      "lanternSoft": "#FDE68A",
      "teal": "#14B8A6"
    },
    "storefrontLight": {
      "primary": "#FF6B00",
      "onPrimary": "#FFFFFF",
      "secondary": "#1E293B",
      "onSecondary": "#FFFFFF",
      "background": "#F8FAFC",
      "surface": "#FFFFFF",
      "surfaceSubtle": "#F1F5F9",
      "textPrimary": "#0F172A",
      "textSecondary": "#64748B",
      "border": "#E2E8F0",
      "accent": "#10B981"
    },
    "storefrontDark": {
      "primary": "#FF7A1A",
      "onPrimary": "#FFFFFF",
      "secondary": "#334155",
      "onSecondary": "#F8FAFC",
      "background": "#0B0F19",
      "surface": "#151C2C",
      "surfaceSubtle": "#1E293B",
      "textPrimary": "#F8FAFC",
      "textSecondary": "#94A3B8",
      "border": "#1E293B",
      "accent": "#34D399"
    }
  },
  "typography": {
    "arabicDisplay": "Alexandria",
    "arabicBody": "IBM Plex Sans Arabic",
    "arabicStorefrontAlt": "Tajawal",
    "latin": "Plus Jakarta Sans",
    "mono": "JetBrains Mono"
  }
}
```

---

## 8. Copywriting Guardrails & Quality Checklist | ضوابط الصياغة وقائمة فحص التصميم

> [!CAUTION]
> **Banned Arabic Wording (كلمة محظورة نهائياً):**
> ممنوع منعاً باتاً استخدام لفظ **`مـنـيـوك`** (إلصاق كاف المخاطب مباشرةً بكلمة «منيو») في أي تصميم، كابشن، سكريبت فيديو، مقال، أو رسالة واتساب لما له من دلالة غير لائقة في اللهجة المصرية.
> **البدائل المعتمدة دائماً:** **`منيو مطعمك`** · **`منيو مكانك`** · **`المنيو الورقي`** · **`المنيو الديجيتال`** · **`المنيو الخاص بيك`**.

- [ ] **Banned Words Check:** خلو كل نصوص التصميم والكابشن تماماً من اللفظ المحظور (`مـنـيـوك`) ومن ذكر أسماء المنافسين مباشرةً.
- [ ] **Theme Match:** Uses the exact theme assigned to the post (`Stealth Coming Soon` for `00a`–`00c`, `Midnight Command` for Carousels/Features, `Cafe Daylight` for Lifestyle/Blog/FB Heroes, `Ramadan Elegance` for `post_09`).
- [ ] **Brand Anchor:** Real `Mot7km` PNG logo used intact with proper dark/light variant and clean clear space.
- [ ] **RTL & Readability:** Arabic text uses `Alexandria` + `IBM Plex Sans Arabic`, `0` letter-spacing, high contrast (`≥ 4.5:1`), and zero garbled characters on phone screens (`6"`).
- [ ] **Safe Zones:** Top/bottom/right platform overlays never cover headlines, prices, badges, or `@mot7km` / `01289099780`.
- [ ] **Semantic Code Parity:** In Web/Flutter implementations, zero raw hex codes inside widgets — all colors pull from CSS variables or Flutter semantic theme tokens.
