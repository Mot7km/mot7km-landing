# Design System: **Mot7km Web (`mot7km.store`) — v3.0 (Canonical Single Source of Truth)**

> **Product:** **متحكم (`Mot7km`)** — *Smart Business Control* (Mobile-First Digital QR Menu & Restaurant Growth SaaS in Egypt)
> **Scope:** Unified Design, Component, Responsive, Motion, and Engineering System for **`mot7km.store`**, future pages, and companion web apps (`super-admin.mot7km.store` / `admin.mot7km.store`).
> **Stack:** `Next.js 16` (App Router) · `React 19` · `Tailwind CSS v4` · `Framer Motion`
> **Direction & Locale:** **Bilingual First-Class — Arabic (`ar-EG`, `dir="rtl"`) + English (`en`, `dir="ltr"`)** with strict BiDi isolation and tabular numerals.
> **Color Mode (Locked):** **Dark Obsidian Luxury ONLY (`#050914`) — NO Light/Dark theme toggle.**
> **Brand Lockup (Untouched):** Official emblem [`/assets/logo/mot7km_logo (2).png`](public/assets/logo/mot7km_logo%20(2).png) paired with **`Mot7km`** wordmark — never recolored, altered, or replaced with base64-wrapped SVGs (`logo-dark.svg`).
> **Companion Specs:** [`docs/SUPER_ADMIN_CMS_SPEC.md`](docs/SUPER_ADMIN_CMS_SPEC.md) · [`.agents/skills/responsive-and-adaptive-pro-max/SKILL.md`](.agents/skills/responsive-and-adaptive-pro-max/SKILL.md) · [`AGENTS.md`](AGENTS.md)

---

## 1. Visual Philosophy & 85 / 10 / 5 Restraint | النهج والجو البصري

**Mot7km Web** projects **quiet architectural authority paired with modern hospitality clarity** — disciplined like **Linear**, **Stripe**, and **Vercel**, built for ambitious restaurant, cafe, and bakery owners in Egypt.

- **85 / 10 / 5 Color Restraint:**
  - **85% Quiet Obsidian & Crisp Ink:** Deep tonal obsidian canvases (`#050914` → `#070D1D` → `#0A1124` → `#0F1830`), crisp `1px–1.5px` luminous perimeter bezels, specular top catchlights, and high-contrast arctic white/silver typography (`≥ 35%` negative space per viewport).
  - **10% Mot7km Brand Authority:** Ocean-to-Sky directional identity (`#106BA3 → #188AC2`), `.btn-primary` CTAs, featured Sky borders, and subtle top-edge studio lighting (`#38BDF8`).
  - **5% Strict Semantic Accents:** Growth Teal (`#14B8A6`), WhatsApp Green (`#16A34A` — WhatsApp contexts only), Brushed Champagne Gold (`#F3D98B` / `#D4AF37` — **`Pro Brand`** & **`Founding 30`** only), and Muted Rose (`#F43F5E` — Before/Errors only).
- **Editorial Rhythm (No Template Monotony):**
  - Alternate between **Centered Architectural Stages** (Hero, Templates, Pricing) and **Start-Aligned Editorial Chapters** (Problem/Solution, Features, How It Works, FAQ).
  - Step subtle surface bands (`#050914` ↔ `#070D1D`) separated by scroll-reactive `ScrollHorizonDivider` beams instead of hard flat borders.
  - **Zero Rainbow Headings:** Default headings use Pure Arctic White (`#F8FAFC`) or `.heading-metallic` with at most **one** `#38BDF8` or Champagne Gold focal phrase.
- **Bilingual Coded Micro-UI First:**
  - Interactive feature cards, `Coming Soon` OS teasers, Before/After comparisons, and the `Founding 30` VIP pass are **native bilingual React/CSS UI** so both `AR` (`RTL`) and `EN` (`LTR`) render razor-sharp at every DPI with zero baked-in Arabic-only text posters.
  - High-craft photography and mockups (`hero-showcase.webp`, `templates/tpl-*.webp`, `features/feat-*.webp`, `templates/app-dashboard.webp`) live inside clean architectural frames with **zero overlapping marketing text**.

---

## 2. Canonical Color Palette & CSS Tokens | نظام الألوان والـ Tokens

Pure digital black (`#000000`) and generic "AI purple/magenta" neon glows are **strictly banned**. All values below match [`src/app/globals.css`](src/app/globals.css) verbatim.

### 2.1 Surfaces & Depth Hierarchy (Dark Obsidian Family)

| CSS Variable | Tailwind v4 Token | Hex / Value | Functional Role |
| :--- | :--- | :---: | :--- |
| `--bg-void` | `--color-void` | `#040813` | Sticky navbar backdrop (`82%` + blur), footer anchor, recessed wells |
| `--bg-obsidian` | `--color-obsidian` | `#050914` | Primary page canvas across every route |
| `--bg-band` | `--color-band` | `#070D1D` | Subtle alternating section background for vertical rhythm |
| `--bg-navy` | `--color-navy` | `#0A1124` | Tonal solid cards (Bento, Pricing, FAQ, Comparison, Forms) |
| `--bg-surface` | `--color-surface` | `#0F1830` | Interactive panels, active hover surface, modal/drawer body |
| `--bg-surface-elevated` | `--color-surface-elevated` | `#14203E` | Highlighted elevated interior panels |
| `--glass-fill` | — | `rgba(255, 255, 255, 0.04)` | Nested pills, secondary ghost fills, subtle table rows |
| `--glass-fill-hover` | — | `rgba(255, 255, 255, 0.08)` | Hover state for whisper glass pills & controls |
| `--border-subtle` | `--color-border-subtle` | `rgba(255, 255, 255, 0.08)` | Default `1px` structural border on dividers & quiet surfaces |
| `--border-strong` | `--color-border-strong` | `rgba(255, 255, 255, 0.16)` | Hovered cards, inputs, secondary buttons |
| `--specular-top` | — | `rgba(255, 255, 255, 0.12)` | Top-edge `inset 0 1px 0` specular glass thickness |
| `--grid-hairline` | — | `rgba(148, 163, 184, 0.055)` | Pure CSS `80px × 80px` radially-masked blueprint grid |

### 2.2 Brand Signature & Semantic Accents

| CSS Variable | Tailwind v4 Token | Hex / Value | Functional Role & Restraint Rule |
| :--- | :--- | :---: | :--- |
| `--brand-ocean` | `--color-ocean` | `#106BA3` | Official logo base, deep directional brand tint, primary gradient |
| `--brand-sky` | `--color-sky-brand` | `#188AC2` | Official logo highlight, `.btn-primary` gradient end, ambient top light |
| `--mot7km-glow` | `--color-sky-glow` | `#38BDF8` | Focal keyword (max `1` phrase), focus rings, active borders, charts |
| `--sky-soft` | `--color-sky-soft` | `#7DD3FC` | Eyebrow icons, inline links, active secondary text |
| `--growth-teal` | `--color-teal-growth` | `#14B8A6` | Positive proof (`After Mot7km`, `Undo 24h`, `AI` extraction, checkmarks) |
| `--teal-soft` | `--color-teal-soft` | `#5EEAD4` | Soft positive text & copy-success checkmark (`Copy → Check`) |
| `--whatsapp-green` | `--color-wa-green` | `#16A34A` | WhatsApp CTAs (`01289099780`) & `0% Commission` proof only |
| `--whatsapp-green-deep` | — | `#15803D` | End stop of `.btn-whatsapp-solid` gradient |
| `--color-whatsapp` | `--color-wa-soft` | `#4ADE80` | Soft WhatsApp status dots & text highlights |
| `--founding-gold-deep` | `--color-gold-deep` | `#D4AF37` | **Restricted:** `Pro Brand ★` & `Founding 30` bezel/glow base only |
| `--founding-gold` | `--color-gold-vip` | `#F3D98B` | **Restricted:** `Pro Brand ★`, `Founding 30` (`665 EGP`), Ramadan badges |
| `--rose-pain` | `--color-rose-pain` | `#F43F5E` | Strictly `Before Mot7km` pain cards, print costs & validation errors |
| `--rose-soft` | `--color-rose-soft` | `#FDA4AF` | Soft error / negative label text |
| `--color-success` | `--color-success` | `#34D399` | System success feedback |
| `--color-warning` | `--color-warning` | `#FBBF24` | Cautions, beta/pending tags |
| `--color-danger` | `--color-danger` | `#F43F5E` | Destructive actions & hard validation errors |

### 2.3 Text Hierarchy (WCAG 2.1 AA+ — `≥ 7:1` Primary / `≥ 4.5:1` Secondary)

| CSS Variable | Hex | Functional Role |
| :--- | :---: | :--- |
| `--text-primary` | `#F8FAFC` | Hero headlines, card titles, primary prices, active nav labels |
| `--text-secondary` | `#CBD5E1` | Body paragraphs, feature copy, lead subtitles |
| `--text-muted` | `#94A3B8` | Captions, timestamps, inactive tabs, footer metadata |
| `--text-subtle` | `#64748B` | Crossed-out legacy prices, disabled states, legal footnotes |
| `--text-on-primary` | `#FFFFFF` | Text on `.btn-primary` and `.btn-whatsapp-solid` |

---

## 3. Bilingual Typography, Headings & RTL/BiDi Rules | الخطوط والعربي/الإنجليزي

Mot7km uses a **4-font precision system** loaded via `next/font/google` (`display: "swap"`) in [`src/app/layout.tsx`](src/app/layout.tsx). Switching `<html lang="en">` swaps `--font-display-active` and `--font-sans-active` automatically in `globals.css`.

### 3.1 Locked Font Stack

| Role | Arabic (`lang="ar"`, `dir="rtl"`) | English (`lang="en"`, `dir="ltr"`) | Weights | Usage |
| :--- | :--- | :--- | :---: | :--- |
| **Display & Headlines** | **`Alexandria`** *(`arabic`, `latin`)* | **`Plus Jakarta Sans`** *(`latin`)* | `600, 700, 800` | `H1`, `H2`, `H3`, primary CTAs |
| **Body & UI Copy** | **`IBM Plex Sans Arabic`** *(`arabic`, `latin`)* | **`Plus Jakarta Sans`** *(`latin`)* | `400, 500, 600, 700` | Subtitles, Bento body, FAQ, blog, legal |
| **Pricing & Display Numbers** | **`Plus Jakarta Sans`** (`tabular-nums`) | **`Plus Jakarta Sans`** (`tabular-nums`) | `500, 700, 800` | Prices (`590`, `950`, `665`), KPIs (`0%`, `+15%`) |
| **Technical Monospace** | **`JetBrains Mono`** (`tabular-nums`) | **`JetBrains Mono`** (`tabular-nums`) | `500, 600, 700` | Handles (`@mot7km`), URLs, phone/InstaPay numbers, step indices (`01`) |

> **Strictly Banned Fonts:** `Inter`, `Roboto`, generic system Arabic fallbacks, and UI serifs (`Times New Roman`, `Georgia`, `Amiri`).

### 3.2 Fluid Responsive Type Scale (`rem`-based for 2K/4K Optical Scaling)

| Level | Size (`clamp`) | Weight | Line Height | Tracking (`AR` / `EN`) |
| :--- | :---: | :---: | :---: | :---: |
| **Hero `H1`** | `clamp(2.15rem, 4.6vw, 3.75rem)` | `800` | `1.16` (AR) / `1.08` (EN) | `0` / `-0.03em` |
| **Section `H2`** | `clamp(1.65rem, 3.1vw, 2.65rem)` | `800` | `1.24` (AR) / `1.14` (EN) | `0` / `-0.025em` |
| **Card / Feature `H3`** | `clamp(1.15rem, 1.5vw, 1.375rem)` | `700` | `1.34` (AR) / `1.25` (EN) | `0` / `-0.015em` |
| **Lead / Subtitle** | `clamp(1rem, 1.3vw, 1.1875rem)` | `400–500` | `1.65` | `0` (`max-w-[58ch]`) |
| **Body Copy** | `0.9375rem–1rem` (min `14px`) | `400–500` | `1.65` | `0` (`max-w-[65ch]`) |
| **Eyebrow Label** | `0.75rem` | `700` | `1.2` | `0` (AR) / `0.12em` uppercase (EN) |
| **Pricing Figure** | `clamp(2.5rem, 3.6vw, 3.25rem)` | `800` | `1.0` | `-0.025em` (`tabular-nums`) |

### 3.3 Canonical Typography Utility Classes (`globals.css`)
- **`.heading-metallic`:** Crisp subtle arctic vertical gradient (`#FFFFFF → #CFDCEB`) for monumental headings.
- **`.heading-metallic-muted`:** Muted slate tone (`#94A3B8`) for secondary contrasting phrase inside a heading.
- **`.text-accent-sky`:** Luminous Ice Sky (`#38BDF8`) — safe inside `.heading-metallic` via `-webkit-text-fill-color`.
- **`.text-gradient`:** Sky gradient (`#7DD3FC → #38BDF8 → #188AC2`) — use sparingly (max `1` short focal phrase).
- **`.text-gradient-gold`:** Champagne Gold gradient (`#F8E7B2 → #F3D98B → #D4AF37`) — strictly `Pro Brand` & `Founding 30`.
- **`.num-display` / `.num-mono`:** Tabular numeral enforcement (`font-variant-numeric: tabular-nums`).
- **`.eyebrow-latin`:** Uppercase tracked Latin eyebrows; automatically resets to `letter-spacing: 0` & `text-transform: none` under `html[lang="ar"]`.

### 3.4 Mandatory RTL & BiDi Engineering Rules
1. **Zero Letter-Spacing on Arabic:** Never apply `tracking-tight` or `tracking-wide` to Arabic glyphs (`letter-spacing: 0` / `tracking-normal`).
2. **Isolate Inline Latin Spans via [`LtrNumber`](src/components/ui/LtrNumber.tsx):** Always wrap Latin handles, prices, URLs, and phone numbers in `<LtrNumber variant="mono" | "display">` (applies `dir="ltr"` + `[unicode-bidi:isolate]`). Note: `LtrNumber` accepts `variant` and `className` — **not** `style`; wrap it in a `<span>` if dynamic inline style is needed.
3. **Never Wrap Arabic Time Suffixes in `dir="ltr"`:** Keep Cairo schedules (`4:00 م – 8:00 م`, `11:00 م – 3:00 ص`) in natural `RTL` flow.
4. **Arabic Descender Safety on Masked Reveals:** Whenever clipping Arabic headlines for slide-up reveals (`overflow-hidden`), add `pb-[0.12em] -mb-[0.12em]` so Arabic letters (`ي، ر، ج، ح، ن`) never get sliced.
5. **Logical Tailwind Utilities Only:** Always use `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end` — never physical `ml-/mr-/pl-/pr-/left-/right-` on directional UI.

---

## 4. Obsidian Glass Materiality, Surfaces & Backdrop | الأسطح والزجاج والخلفية

### 4.1 Crisp Full-Perimeter Obsidian Glass System (Unified with Pricing)
- **`.glass-bezel`:** `1px` specular gradient frame (`rgba(255,255,255,0.19 → 0.10)`) + deep obsidian drop shadow.
- **`.glass-bezel-sky`:** `1.5px` Mot7km Sky frame (`rgba(56,189,248,0.62 → 0.32)`) + subtle sky ambient glow.
- **`.glass-bezel-gold`:** `1.5px` Champagne Gold frame (`rgba(243,217,139,0.78 → 0.42)`) — **`Pro Brand ★` & `Founding 30` only**.
- **`.glass-obsidian`:** Frosted interior body (`rgba(13,19,34,0.90) → rgba(7,11,22,0.96)`, `backdrop-filter: blur(20px)`, `inset 0 1px 0 rgba(255,255,255,0.14)`).
- **`.glass-obsidian-recessed`:** Deeper inset panel for inner widgets & comparison rows.
- **`.surface-card` / `.surface-card-interactive` / `.surface-card-elevated` / `.surface-card-gold`:** Single-element equivalents when wrapper nesting isn't needed.
- **`.comparison-card-positive` / `.comparison-card-negative`:** Subtle Teal (`8%`) vs Rose (`8%`) gradient wash cards for Before/After proofs.
- **`.eyebrow-pill`:** Whisper-glass pill badge with `1px` subtle rim and `inset` top highlight.

### 4.2 Corner Radius System & Bezel Nesting Rule
- `--radius-sm: 8px` · `--radius-md: 12px` · `--radius-lg: 16px` · `--radius-xl: 20px` · `--radius-2xl: 24px` · `--radius-pill: 9999px`.
- **Bezel Nesting Rule:** Whenever an inner `.glass-obsidian` sits inside a `1px–1.5px` `.glass-bezel`, subtract the bezel width from the inner radius (e.g., outer `rounded-[24px]` → inner `rounded-[22.5px]`) so corners stay concentric.

### 4.3 Pure CSS Backdrop & Performance Budget
- Global backdrop is mounted once via [`Mot7kmBackground`](src/components/ui/Mot7kmBackground.tsx) (`mode="fixed"` in `layout.tsx`): pure CSS radially-masked `80px` blueprint grid (`.bg-blueprint-radial`) + zero-network `2.5%` SVG film grain (`.bg-film-grain`) + restrained top directional studio lighting.
- [`InteractiveGrid`](src/components/ui/InteractiveGrid.tsx) canvas is reserved strictly for the Hero stage — **never** stack 60fps canvas grids across full pages or stack giant `blur-[130px]` orbs.

---

## 5. Buttons, Controls & Interactive States | الأزرار وحالات التفاعل

### 5.1 Unified Button Hierarchy (`globals.css`)
- **Primary Brand CTA (`.btn-primary`):** Mot7km **Ocean → Sky** gradient (`#0D5A8A → #188AC2`), crisp `#FFFFFF` ink, `1px solid rgba(56,189,248,0.42)`, `inset 0 1px 0 rgba(255,255,255,0.28)`, diagonal hover sheen sweep (`::after` `112deg`, `620ms`). **Unified across Navbar, Hero, Pricing `Starter`, and every primary conversion flow.** (`rounded-xl` inside sections, `rounded-full` in floating Navbar; `min-h-[46px]`).
- **Secondary Ghost (`.btn-secondary`):** `rgba(255,255,255,0.08)` fill, `1px solid rgba(255,255,255,0.15)` border, `#F8FAFC` ink, hover `0.14` fill / `0.24` border.
- **WhatsApp Direct (`.btn-whatsapp-solid`):** `#16A34A → #15803D`, crisp white ink — reserved **exclusively** for Final CTA, Contact composer submit, and direct send-menu moments.
- **VIP Founding 30 CTA (`.btn-vip-gold`):** `#E5C158 → #F3D98B` with `#050914` obsidian ink (`> 11:1` contrast) — strictly inside **`Pro Brand`** & **`Founding 30`**.
- **`.btn-shimmer`:** Utility class adding the diagonal specular sweep to any custom button/pill.

### 5.2 Inputs, Sliders & Interactive State Matrix
- **Form Inputs:** `#0B1226` fill, `1px solid rgba(255,255,255,0.14)` stroke, label always cleanly above input (never floating labels), inline validation below in `--rose-soft` (`#FDA4AF`).
- **Range Sliders (`.roi-slider`):** `20px` circular `#FFFFFF` thumb with `2.5px solid #38BDF8` ring & subtle sky glow.
- **Focus Visible:** `outline-none ring-2 ring-[#38BDF8] ring-offset-2 ring-offset-[#050914]`.
- **Hover Guard:** Elevation lifts (`.hover-elevate`) and 3D tilt run strictly inside `@media (hover: hover) and (pointer: fine)` to protect iPad/touch users.
- **Active Press:** `active:scale-[0.98]`.
- **Disabled:** `opacity-45 cursor-not-allowed pointer-events-none`.
- **Copy Feedback:** Instant icon swap (`Copy` → `Check` in `#5EEAD4`) for `2000ms`.
- **Loading Skeletons:** Pulse `rgba(248, 250, 252, 0.06)` (`--color-shimmer`) matching container geometry — never raw spinning circles.

---

## 6. Canonical Reusable Primitives | المكونات الأساسية الموحّدة

Reuse these primitives before writing custom CSS wrappers:

| Component | Path | Key Props / API | Purpose |
| :--- | :--- | :--- | :--- |
| **`SpotlightCard`** | [`src/components/ui/SpotlightCard.tsx`](src/components/ui/SpotlightCard.tsx) | `variant: "default" \| "sky" \| "gold"`, `radiusClass`, `innerRadiusClass`, `topGlowGradient` | Zero-re-render 60fps cursor-tracking specular glass bezel (`--mx`/`--my`, touch-safe) |
| **`ScrollHorizonDivider`** | [`src/components/ui/ScrollHorizonDivider.tsx`](src/components/ui/ScrollHorizonDivider.tsx) | `variant: "sky" \| "gold"`, `position: "bottom" \| "top"` | Scroll-reactive center-expanding luminous horizon beam matching Footer |
| **`ScrollProgressBar`** | [`src/components/ui/ScrollProgressBar.tsx`](src/components/ui/ScrollProgressBar.tsx) | Mounted inside `I18nProvider` | GPU `translateX` top hairline with RTL/LTR-correct comet tip + floating circular SVG progress Back-to-Top button (after `22%` scroll) |
| **`LtrNumber`** | [`src/components/ui/LtrNumber.tsx`](src/components/ui/LtrNumber.tsx) | `variant: "mono" \| "display"`, `className` | Isolates Latin numbers, URLs, prices, and phones in `dir="ltr"` + `[unicode-bidi:isolate]` |
| **`ResponsiveContainer`** | [`src/components/responsive/ResponsiveContainer.tsx`](src/components/responsive/ResponsiveContainer.tsx) | `size: "narrow" \| "default" \| "wide" \| "stage" \| "full"`, `padded` | Unified optical width rail (`--container-max`, `60rem` for `narrow` prose) |
| **`AdaptiveSwitch`** | [`src/components/responsive/AdaptiveSwitch.tsx`](src/components/responsive/AdaptiveSwitch.tsx) | `CssAdaptiveSlot` (Tier 2) / `DynamicAdaptiveSwitch` (Tier 3) | Zero-CLS device switching without SSR hydration mismatches |
| **`SegmentedTabbar`** | [`src/components/ui/SegmentedTabbar.tsx`](src/components/ui/SegmentedTabbar.tsx) | Spring-animated tab options | Shared segmented toggle pattern (Monthly/Annual, Guest/Owner, categories) |
| **`RoiCalculator`** | [`src/components/ui/RoiCalculator.tsx`](src/components/ui/RoiCalculator.tsx) | Interactive savings calculator | Commission savings & paper reprint comparison |
| **`LegalDocumentShell`** | [`src/components/legal/LegalDocumentShell.tsx`](src/components/legal/LegalDocumentShell.tsx) | `LegalHubTabs`, 3 executive cards, search, sticky TOC | Unified Trust & Legal Center layout (`/privacy`, `/terms`, `/usage`, `/delete-account`) |
| **`PageHero`** | [`src/components/ui/PageHero.tsx`](src/components/ui/PageHero.tsx) | Eyebrow, title, subtitle | Standardized sub-page header framing |

---

## 7. Responsive & Adaptive Pro Max Architecture (`320px → 3840px`)

Governed by [`.agents/skills/responsive-and-adaptive-pro-max/SKILL.md`](.agents/skills/responsive-and-adaptive-pro-max/SKILL.md).

### 7.1 The 3×5 Viewport Layer

| Device Class | Width Range | Sub-tiers (`sm → xxl`) | Anchor Device |
| :--- | :--- | :--- | :--- |
| **`mobile`** | `320px – 767px` | `sm` (320–374) · `md` (375–413) · `lg` (414–479) · `xl` (480–639) · `xxl` (640–767) | iPhone 7 (`375×667`) |
| **`tablet`** | `768px – 1023px` | `sm` (768–819) · `md` (820–899) · `lg` (900–959) · `xl` (960–999) · `xxl` (1000–1023) | iPad (`768×1024`) |
| **`desktop`** | `1024px – 3840px+` | `sm` (1024–1279) · `md` (1280–1439) · `lg` (1440–1919) · `xl` (1920–2559) · `xxl` (2560–3840+) | `1440px` → `2K` → `4K` |

**Custom Tailwind v4 `@theme` Breakpoints (`globals.css`):**
`mob-md: 375px` · `mob-lg: 414px` · `mob-xl: 480px` · `tab-md: 820px` · `tab-lg: 900px` · `fhd: 1920px` · `qhd: 2560px` · `4k: 3440px`. Always keep **`@source "../";`** at top of `globals.css` so Turbopack scans adaptive subfolders cleanly.

### 7.2 2K / Ultrawide / 4K Optical Root Scaling (`globals.css`)

| Min Viewport | Root `html font-size` | `--container-max` | Approximate Screen Coverage |
| :--- | :---: | :---: | :--- |
| `< 1440px` | `16px` | `78rem` (`1248px`) | Laptop `1280px` |
| `≥ 1440px` | `16px` | `85rem` (`1360px`) | Desktop `1440px` |
| `≥ 1920px` | `17px` | `96rem` (`1632px`) | Full HD (`~85%`) |
| `≥ 2560px` | `19px` | `108rem` (`2052px`) | 2K / QHD (`~80%`) |
| `≥ 3440px` | `21px` | `118rem` (`2478px`) | Ultrawide / 4K (`~65–72%`) |

### 7.3 3-Tier Adaptive Folder Convention
- **Tier 1 (Pure Responsive — `~80%` of UI):** Single component using `ResponsiveContainer`, CSS Grid/Flex, and fluid `clamp()`. Used on `HowItWorks`, `Pricing`, `FAQ`, `FinalCTA`, `Footer`, and interior pages.
- **Tier 2 (CSS-Slot Adaptive — above-the-fold structural chrome):** `Navbar/` and `Hero/` folders (`index.tsx`, `shared.tsx`, `Mobile.tsx`, `Tablet.tsx`, `Desktop.tsx`) toggled via CSS breakpoints for full SSR HTML & zero CLS.
- **Tier 3 (Dynamic Runtime Adaptive — below-the-fold heavy choreography):** `ProblemSolution/`, `Features/`, and `TemplatesShowcase/` folders loaded via `useViewport` (`useSyncExternalStore` + `matchMedia`) + `next/dynamic`.

### 7.4 Mandatory Viewport Safety Rules
- Use **`min-h-[100dvh]`** (never `h-screen`) to avoid iOS Safari toolbar jumps.
- Use **`overflow-x-clip`** (never `overflow-x-hidden` on ancestors of `position: sticky`).
- Minimum **`44×44px`** tap targets on every button, tab, link, and accordion trigger.
- Apply `.safe-padding`, `.pt-safe`, and `.pb-safe` (`env(safe-area-inset-*)`) on edge-hugging mobile chrome.
- Never branch JSX directly on `typeof window !== "undefined" ? window.innerWidth : ...` during render.

---

## 8. Motion & Micro-Interaction Standards | الحركة والتفاعل

- **Canonical Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (exponential deceleration) — no linear ramps or bouncy cartoon springs.
- **Springs:** Taut physical damping (`stiffness: 140–150, damping: 24–28`, `mass: 0.35` on scroll springs).
- **GPU-Only Properties:** Animate exclusively `transform` and `opacity` (never `top`, `left`, `width`, `height`).
- **Scroll Reveal Cadence:** `viewport={{ once: true, amount: 0.2 }}`, subtle `16px` rise, `60ms` sibling stagger.
- **Signature Interactions:**
  - **Masked Line Reveal** on Hero `H1` (`pb-[0.12em] -mb-[0.12em]` for Arabic descenders).
  - **Sticky Scroll-Effect Stacking Deck** (`useScroll` + `useSpring` on `/features`).
  - **Sliding Spring Indicators** (`layoutId`) on Navbar active pill, `HowItWorks`, `FAQ`, and category filters.
  - **3D Pointer Tilt** strictly on fine-pointer desktops (`pointer: fine`).
- **Accessibility:** `@media (prefers-reduced-motion: reduce)` globally collapses animations & smooth scroll (already enforced in `globals.css`).

---

## 9. Global Chrome & Page Blueprint Standards | الهيكل الموحد للصفحات

### 9.1 Floating Glass Navbar ([`src/components/layout/Navbar/`](src/components/layout/Navbar))
- **Start:** Untouched Mot7km emblem (`36×36px`) + `Mot7km` + subtle live status dot, smooth hover rotation (`rotate-12`), clicking returns to `/` top.
- **Center (Dedicated Pages — 5 links):** `الرئيسية` (`/`) · `المميزات` (`/features`) · `نماذج حيّة` (`/demo`) · `الأسعار` (`/pricing`) · `المدونة` (`/blog`) inside a `1px` specular bezel with spring active pill.
- **End:** 1-click glass `EN / عربي` toggle + `.btn-primary` CTA (`جرّب 14 يوم مجاناً`).
- **Desktop:** Cursor rim spotlight (`--nx`/`--ny`) + scroll-reactive padding/elevation. **Tablet:** Spring `layoutId="navbar-tablet-active"`. **Mobile:** Staggered obsidian drawer + quick-access `تواصل معنا` / `لوحة التحكم` row.

### 9.2 3-Layer Monumental Footer ([`src/components/layout/Footer.tsx`](src/components/layout/Footer.tsx))
- **Layer 1:** `Back-to-Top` capsule (`أعلى الصفحة ↑` / `Top ↑`), active route highlighting, 4-column structure (Brand · Pages · Support & Legal · Social).
- **Layer 2:** Hover-reactive mirrored horizon reflection with subtle emblem echo.
- **Layer 3:** Click-to-top monumental emblem + wordmark (`clipPath: "inset(-64px -120px 0px -120px)"` preventing glow clipping, soft `0.26` resting opacity, cursor spotlight aligned to inner `textStageRef`) + bottom copyright & domain rail.

### 9.3 Canonical Home Page Chapter Order (`/` — `01 → 07`)
`Hero` → **`01`** `ProblemSolution` → **`02`** `Features` → **`03`** `TemplatesShowcase` → **`04`** `HowItWorks` → **`05`** `Pricing` → **`06`** `FAQ` → **`07`** `FinalCTA` → `Footer` (each separated by `ScrollHorizonDivider`).

### 9.4 Flagship Interior Page Blueprints
| Route | Canonical Pattern |
| :--- | :--- |
| **`/features`** | 12-col Architecture Hero · Filterable sticky Scroll-Effect Stacking Deck (`feat-*.webp` + flip to live interactive widget) · 2×2 `Coming Soon` OS bilingual Micro-UI teasers (`Cloud POS`, `Staff Operations`, `KDS`, `Inventory`) · 9-row Capability Matrix |
| **`/demo`** | Dual-perspective sandbox (`Guest View` 4 templates + 3D tilt + QR vs `Owner View` dashboard previews) · 4-template gallery · Live Brand Name & Color Phone Simulator (`#custom-preview`) |
| **`/pricing`** | Dual controls (Monthly/Annual + Branch selector `1/2/3+`) · 3 signature cards + Multi-branch banner · `RoiCalculator` · 3-group sticky matrix (`lg:top-[74px]`) · 3D `Founding 30` card + 3-step `InstaPay` flow · Pricing FAQ |
| **`/blog` & `/blog/[slug]`** | Server Component SSG (`generateStaticParams` + `BlogPosting` & `BreadcrumbList` JSON-LD) · Featured Spotlight Hero · Category spring filter + search · Sticky `IntersectionObserver` TOC · Takeaways · Related guides |
| **`/about`** | 12-col Hero + identity card · Scroll-lit 3-stage Story Timeline · Asymmetric `7/5` + `5/7` Bento pillars · Founding Team cards with 1-click Copy Email |
| **`/contact`** | Smart Inquiry Composer (5 topic chips + `.btn-whatsapp-solid`) · Direct Concierge panel with scannable desktop WhatsApp QR + Copy Phone/InstaPay |
| **`/privacy`, `/terms`, `/usage`, `/delete-account`** | Unified `LegalDocumentShell` (`LegalHubTabs`, 3 plain-language executive summary cards, in-doc search, sticky TOC, copy clause link, Print/PDF) + `DeleteAccountClient` (Google Play / App Store compliant 7-business-day workflow & `mailto:privacy@mot7km.store`) |

---

## 10. SEO, Attribution & Extending the System | التوسع ولوحات التحكم المستقبلية

- **Server + Client Pattern:** Every new route exposes a Server Component `page.tsx` with `metadata` (`title`, `description`, `alternates.canonical`, `openGraph` `1200×630`), route-specific `JSON-LD` (`BreadcrumbList` + domain schema), and mounts a focused `*Client.tsx` interactive shell. Register every dynamic/static route in [`src/app/sitemap.ts`](src/app/sitemap.ts).
- **Attribution Preservation:** Keep [`src/lib/attribution.ts`](src/lib/attribution.ts) intact (`mot7km_attribution` localStorage + `mot7km_ref` cookie, `30-day` TTL) and route all WhatsApp links through `buildWhatsAppUrl(message, getActiveRefCode())`.
- **Companion Apps (Including `super-admin.mot7km.store`):** Reuse the exact same Dark Obsidian Luxury palette (`#050914 / #0A1124 / #0F1830`), Ocean→Sky primary CTAs, 4-font stack, `lucide-react` SVG icons, `LtrNumber` BiDi rules, and side-by-side `AR (RTL) | EN (LTR)` patterns documented in [`docs/SUPER_ADMIN_CMS_SPEC.md`](docs/SUPER_ADMIN_CMS_SPEC.md).

---

## 11. Strict Anti-Patterns, Guardrails & Verification Gate | الممنوعات وقائمة الفحص

### Hard Brand & Technical Guardrails
- ❌ **NO altering the Mot7km logo or name** — keep `/assets/logo/mot7km_logo%20(2).png` + `Mot7km` intact; never swap in the base64-wrapped `logo-dark.svg`.
- ❌ **NO Light/Dark Mode Toggle** — Dark Obsidian Luxury (`#050914`) only.
- ❌ **NO Pure Black (`#000000`)**, **NO AI Purple/Magenta Neon Glows**, and **NO multi-color icon rainbows**.
- ❌ **NO `Inter` / `Roboto` / UI Serif fonts**, and **NO raw emojis** in UI chrome (use `lucide-react` SVGs exclusively).
- ❌ **NO Fabricated Metrics, Fake Testimonials, or Fake Sponsor Marquees**.
- ❌ **NO Competitor Names** or **banned Arabic wording** — always use **`منيو مطعمك`** or **`منيو مكانك`** / **`المنيو الورقي`** / **`المنيو الديجيتال`**.
- ❌ **NO Review-Gating Copy** — `Google Review Boost` always keeps the direct Google Maps review link visible for every rating.
- ❌ **NO `letter-spacing` on Arabic**, **NO wrapping Arabic time suffixes (`4:00 م`) in `dir="ltr"`**, **NO `h-screen`**, and **NO `overflow-x-hidden` on sticky ancestors**.

### Mandatory 3-Command Verification Gate (Before Shipping Any UI Change)
```powershell
python .agents/skills/responsive-and-adaptive-pro-max/scripts/audit_responsive.py src --strict
npx tsc --noEmit
npx next build --webpack
```
*(Target: `0 error(s), 0 warning(s)` on responsive audit, exit code `0` on TypeScript, and clean Static/SSG production build.)*
