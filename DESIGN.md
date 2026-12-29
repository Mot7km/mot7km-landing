# Design System: **Mot7km Web (`mot7km.store`) — v2**

> **Product:** **متحكم (`Mot7km`)** — *Smart Business Control* (Mobile-First Digital QR Menu & Restaurant Growth SaaS in Egypt)
> **Scope:** Dedicated Semantic Design System for **`mot7km.store`** (`Next.js 16` / `React 19` / `Tailwind CSS v4`).
> **Direction & Locale:** **Bilingual First-Class — Arabic (`ar-EG`, `dir="rtl"`) + English (`en`, `dir="ltr"`)** with clean isolated BiDi spans and tabular numerals.
> **Color Mode (Locked):** **Dark Obsidian Luxury ONLY (`#050914`) — NO Light/Dark theme toggle.**
> **Brand Lockup (Untouched):** Official emblem [`/assets/logo/mot7km_logo (2).png`](public/assets/logo/mot7km_logo%20(2).png) paired with **`Mot7km`** wordmark — never recolored, altered, or replaced with base64-wrapped SVGs.

---

## 1. Visual Theme & Atmosphere | النهج والجو البصري

**Mot7km Web** projects **quiet architectural authority paired with modern hospitality clarity** — disciplined like **Linear**, **Stripe**, and **Vercel**, tailored for ambitious restaurant, cafe, and bakery owners in Egypt.

- **85 / 10 / 5 Restraint Principle:**
  - **85% Quiet Obsidian & Crisp Ink:** Deep tonal obsidian canvases (`#050914` → `#0A1124` → `#0F1830`), razor-thin `1px` borders, specular top catchlights, and high-contrast arctic white/silver typography (`≥ 35%` negative space per viewport).
  - **10% Mot7km Brand Authority:** Directional top-edge Ocean-to-Sky illumination (`#106BA3 → #188AC2`) and Luminous Ice Sky (`#38BDF8`) focal emphasis.
  - **5% Strict Semantic Accents:** Growth Teal (`#14B8A6`), Champagne Gold (`#F3D98B` — `Pro Brand` & `Founding 30` only), WhatsApp Green (`#16A34A` — WhatsApp contexts only), and Muted Rose (`#F43F5E` — Before/Errors only).
- **Editorial Rhythm (No Template Monotony):**
  - Alternate between **Centered Architectural Stages** (Hero, Templates, Pricing) and **Start-Aligned Editorial Chapters** (Problem/Solution, Features Bento, How It Works, FAQ Split).
  - Alternate subtle tonal surface bands (`#050914` ↔ `#070D1D`) separated by fading `1px` hairline gradient dividers (`.divider-hairline`) instead of hard full-width borders.
  - **Zero Rainbow Headings:** Never repeat `.text-gradient` on every `H2`. Default headings are Pure Arctic White (`#F8FAFC`) with at most **one** muted or `#38BDF8` focal phrase.
- **Bilingual Coded Micro-UI First:**
  - Interactive feature cards (Bento Grid), Before/After comparison cards, and the `Founding 30` VIP card are **native bilingual React/CSS UI** so both Arabic (`RTL`) and English (`LTR`) render razor-sharp at any DPI with zero baked-in text duplication.
  - High-craft photography & live product mockups (`hero-showcase.webp`, `templates/tpl-*.webp`, `templates/app-dashboard.webp`) are presented inside clean architectural frames with zero overlapping text.

---

## 2. Color Palette & Semantic Roles | نظام الألوان وأدوارها

Pure digital black (`#000000`) and generic "AI purple/magenta" neon glows are **strictly banned**.

### 2.1 Surfaces & Tonal Depth Hierarchy (Dark Obsidian Family)

| Token Name | Hex / Value | Functional Role |
| :--- | :---: | :--- |
| **Abyssal Obsidian Void** (`--color-void`) | `#040813` | Sticky navbar backdrop (`82%` opacity + blur), footer anchor, recessed UI wells |
| **Midnight Obsidian Canvas** (`--color-obsidian`) | `#050914` | Primary page `<body>` background across every route |
| **Editorial Band Surface** (`--color-band`) | `#070D1D` | Subtle alternating section background for vertical cadence |
| **Obsidian Card Surface** (`--color-navy`) | `#0A1124` | Tonal solid cards (Bento, Pricing, FAQ, Comparison, Form containers) |
| **Elevated Slate Surface** (`--color-surface`) | `#0F1830` | Interactive panels, active hover surface, elevated modal/drawer body |
| **Whisper Glass Fill** (`--color-glass-fill`) | `rgba(255, 255, 255, 0.04)` | Nested pills, secondary ghost buttons, subtle table rows |
| **Hairline Rim Border** (`--color-border-subtle`) | `rgba(255, 255, 255, 0.08)` | Default `1px` structural border on cards and dividers |
| **Interactive Border** (`--color-border-strong`) | `rgba(255, 255, 255, 0.16)` | Hovered cards, secondary buttons, input borders |
| **Specular Top Catchlight** | `inset 0 1px 0 rgba(255, 255, 255, 0.12)` | Subtle top sheen giving dark cards physical thickness without heavy borders |
| **Architectural Grid Hairline** | `rgba(148, 163, 184, 0.055)` | Pure CSS `80px × 80px` blueprint grid masked radially (`fade-out` at edges) |

### 2.2 Brand Signature & Action Accents

| Token Name | Hex / Value | Functional Role & Restraint Rule |
| :--- | :---: | :--- |
| **Primary CTA Ocean→Sky** (`--color-cta-bg` / `--color-cta-ink`) | `#0D5A8A → #188AC2` / `#FFFFFF` | **Dominant Primary CTA (Unified with Pricing Starter & Logo):** Crisp Ocean-to-Sky signature gradient with `#38BDF8` rim + white specular top edge |
| **Mot7km Ocean** (`--color-ocean`) | `#106BA3` | Official logo base, deep directional brand tint, active nav indicators |
| **Mot7km Sky** (`--color-sky-brand`) | `#188AC2` | Official logo highlight, directional ambient top spotlight (`18%–24%` radial) |
| **Luminous Ice Sky** (`--color-sky-glow`) | `#38BDF8` | Focal keyword accent (max `1` phrase), focus rings, active tab icons, charts |
| **Soft Sky Tint** (`--color-sky-soft`) | `#7DD3FC` | Eyebrow icons, inline links, subtle active text |
| **Growth Teal** (`--color-teal-growth`) | `#14B8A6` *(Soft text: `#5EEAD4`)* | Positive product proof (`After Mot7km`, checkmarks, `Undo 24h`, `AI` extraction) — muted `8%–12%` fills |
| **WhatsApp Green** (`--color-wa-green`) | `#16A34A` → `#15803D` *(Soft text: `#4ADE80`)* | **Dedicated exclusively** to WhatsApp CTAs (`01289099780`) and `0% Commission` proof. Use subtle icon/outline tint on secondary placements; reserve Solid Green strictly for the Final CTA & WhatsApp send-menu moments |
| **Brushed Champagne Gold** (`--color-gold-deep` / `--color-gold-vip`) | `#D4AF37` / `#F3D98B` | **Strictly Restricted Prestige Accent:** Reserved ONLY for **`Pro Brand ★`**, **`Founding 30` VIP Pass (`665 EGP`)**, and Ramadan badges — used as hairline `1px` border & micro-badge, never loud solid blocks |
| **Muted Crimson Rose** (`--color-rose-pain`) | `#F43F5E` *(Soft text: `#FDA4AF`)* | Strictly for `Before Mot7km` pain state, crossed-out print costs, and form validation errors |

### 2.3 Text Hierarchy (WCAG 2.1 AA+ Verified — `≥ 7:1` Primary / `≥ 4.5:1` Secondary)

| Token Name | Hex | Role |
| :--- | :---: | :--- |
| **Pure Arctic White** (`--color-text-primary`) | `#F8FAFC` | Hero headlines, card titles, primary pricing figures, active labels |
| **Cool Silver Ink** (`--color-text-secondary`) | `#CBD5E1` | Body paragraphs, feature descriptions, lead subtitles |
| **Muted Slate Meta** (`--color-text-muted`) | `#94A3B8` | Secondary captions, inactive nav/tabs, footer metadata |
| **Quiet Steel** (`--color-text-subtle`) | `#64748B` | Crossed-out legacy prices, disabled states, legal footnotes |

---

## 3. Bilingual Typography & RTL/BiDi Architecture | الخطوط والعربي/الإنجليزي

Mot7km uses a **4-font precision system** self-hosted via `next/font/google` (`display: "swap"`). Fonts automatically adapt to `<html lang="ar">` (`RTL`) vs `<html lang="en">` (`LTR`).

### 3.1 Locked Font Stack

| Role | Arabic (`lang="ar"`) | English (`lang="en"`) | Weights | Usage |
| :--- | :--- | :--- | :---: | :--- |
| **Display & Headlines** | **`Alexandria`** *(subsets: `arabic`, `latin`)* | **`Plus Jakarta Sans`** | `600`, `700`, `800` | `H1`, `H2`, `H3`, primary CTAs |
| **Body & UI Copy** | **`IBM Plex Sans Arabic`** *(subsets: `arabic`, `latin`)* | **`Plus Jakarta Sans`** | `400`, `500`, `600`, `700` | Subtitles, Bento body copy, FAQ, legal, blog |
| **Pricing & Display Numbers** | **`Plus Jakarta Sans`** (`tabular-nums`) | **`Plus Jakarta Sans`** (`tabular-nums`) | `700`, `800` | Large prices (`590`, `950`, `665`), KPI figures (`0%`, `+15%`) |
| **Technical Monospace** | **`JetBrains Mono`** (`tabular-nums`) | **`JetBrains Mono`** (`tabular-nums`) | `500`, `600`, `700` | Handles (`@mot7km`), URLs (`menu.mot7km.store`), WhatsApp/InstaPay numbers (`01289099780`), step indices (`01`) |

> **Strictly Banned Fonts:** `Inter`, `Roboto`, generic system Arabic fallbacks, and UI serifs (`Times New Roman`, `Georgia`, `Amiri`).

### 3.2 Fluid Responsive Type Scale (`clamp()`)

| Level | Size (`clamp`) | Weight | Line Height | Tracking (`AR` / `EN`) |
| :--- | :---: | :---: | :---: | :---: |
| **Hero `H1`** | `clamp(2.15rem, 4.6vw, 3.75rem)` (`34px → 60px`) | `800` | `1.16` (AR) / `1.08` (EN) | `0` / `-0.03em` |
| **Section `H2`** | `clamp(1.65rem, 3.1vw, 2.65rem)` (`26px → 42px`) | `800` | `1.24` (AR) / `1.14` (EN) | `0` / `-0.025em` |
| **Card / Feature `H3`** | `clamp(1.15rem, 1.5vw, 1.375rem)` (`18px → 22px`) | `700` | `1.34` (AR) / `1.25` (EN) | `0` / `-0.015em` |
| **Lead / Subtitle** | `clamp(1rem, 1.3vw, 1.1875rem)` (`16px → 19px`) | `400–500` | `1.65` | `0` (`max-w-[58ch]`) |
| **Body Copy** | `0.9375rem–1rem` (`15px–16px`, min `14px`) | `400–500` | `1.65` | `0` (`max-w-[65ch]`) |
| **Eyebrow Label** | `0.75rem` (`12px`) | `700` | `1.2` | `0` (AR) / `0.12em` uppercase (EN) |
| **Pricing Figure** | `clamp(2.5rem, 3.6vw, 3.25rem)` (`40px → 52px`) | `800` | `1.0` | `-0.025em` (`tabular-nums`) |

### 3.3 Mandatory RTL & BiDi Engineering Rules
1. **Zero Letter-Spacing on Arabic:** Never apply `tracking-tight` or `tracking-wide` to Arabic text (`letter-spacing: 0` strictly).
2. **Isolate Inline Latin Spans (`unicode-bidi: isolate`):** Wrap inline Latin brands/prices inside `<span dir="ltr" className="inline-block [unicode-bidi:isolate]">Pro Brand</span>` so punctuation never flips.
3. **Never Wrap Arabic Time Suffixes in `dir="ltr"`:** Keep Cairo schedule ranges (`4:00 م – 8:00 م`, `11:00 م – 3:00 ص`) in natural `RTL` flow.
4. **Logical CSS Only:** Always use `start-*`, `end-*`, `ps-*`, `pe-*`, `ms-*`, `me-*`, `text-start`, `text-end` so `AR (RTL)` and `EN (LTR)` mirror effortlessly.

---

## 4. Geometry, Elevation & Performance Budget | الأشكال والعمق والأداء

- **Corner Language:**
  - Major Section & Showcase Containers: `24px` (`rounded-3xl`).
  - Feature Bento, Pricing & FAQ Cards: `20px` (`rounded-[20px]`).
  - Nested UI Widgets, Inputs & Rows: `12px–16px` (`rounded-xl` / `rounded-2xl`).
  - Buttons, Nav Pills, Category Tabs & Badges: Full capsule (`rounded-full`).
- **Machined Frosted Obsidian Glass Materiality (Unified Across Navbar, Hero & Cards):**
  - Cards share the exact **Machined Specular Gradient Bezel** (`.glass-bezel` / `.glass-bezel-sky` / `.glass-bezel-gold`: `1px` vertical light-catching gradient frame) wrapping translucent frosted obsidian glass (`.glass-obsidian`: `rgba(16,25,48,0.72) → rgba(7,12,26,0.86)`, `backdrop-filter: blur(20px)`, `inset 0 1px 0 rgba(255,255,255,0.14)`) with subtle top-center specular micro-beams.
  - Keep ambient backgrounds as pure CSS `radial-gradient` directional studio lighting + `80px` blueprint grid + `2.5%` film grain (and reserve `InteractiveGrid` canvas strictly for the Hero) — never stack giant CSS `blur-[130px]` orbs.

---

## 5. Information Architecture, Components & Interactive States | المكونات والتفاعل

### 5.1 Floating Machined Obsidian Glass Navbar
- **Brand Lockup (Start — Untouched):** `/assets/logo/mot7km_logo%20(2).png` (`36×36px`) + `Mot7km` + subtle live status dot, smooth hover rotation (`rotate-12`), clicking always returns to Hero (`/` top).
- **Center Floating Glass Pill (Dedicated Pages — Zero 404s):** `الرئيسية` (`/`) · `المميزات` (`/features`) · `نماذج حيّة` (`/demo`) · `الأسعار` (`/pricing`) · `المدونة` (`/blog`) inside a `1px` specular gradient bezel with illuminated glass active pill and magnetic sliding hover highlight.
- **End Actions:** Machined glass `AR / EN` language switcher dropdown · Linear Ivory Primary CTA pill (`جرّب 14 يوم مجاناً` / `Try 14 Days Free`).
- **Mobile (`< 1024px`):** Untouched Logo + language toggle + `44×44px` menu toggle opening a floating obsidian rounded drawer.

### 5.2 Button Hierarchy & Interactive States
- **Primary CTA (`.btn-primary`):** Sleek `rounded-xl` inside sections (`rounded-full` in floating Navbar), Mot7km Ocean→Sky gradient (`#0D5A8A → #188AC2`), crisp white ink, `1px solid rgba(56,189,248,0.42)`, `inset 0 1px 0 rgba(255,255,255,0.28)`, `min-h-[46px]`, `active:scale-[0.98]`.
- **Secondary Ghost (`.btn-secondary`):** `rounded-xl`, `rgba(255,255,255,0.08)` fill, `1px solid rgba(255,255,255,0.15)`, white ink, hover `rgba(255,255,255,0.14)`.
- **WhatsApp Direct (`.btn-whatsapp-solid`):** Solid `#16A34A → #15803D`, crisp white ink — reserved for Final CTA and explicit WhatsApp send-menu actions.
- **VIP Founding 30 CTA (`.btn-vip-gold`):** Brushed Champagne Gold (`#E5C158 → #F3D98B`) with `#050914` obsidian ink (`> 11:1` contrast) — strictly inside `Pro Brand` & `Founding 30`.
- **Interactive States Matrix:**
  - **Focus Visible:** `outline-none ring-2 ring-[#38BDF8] ring-offset-2 ring-offset-[#050914]`.
  - **Card Hover:** `border-color: rgba(255,255,255,0.16)`, `transform: translateY(-2px)` over `200ms cubic-bezier(0.16, 1, 0.3, 1)`.
  - **Disabled:** `opacity-45 cursor-not-allowed pointer-events-none`.
  - **Copy Feedback:** Instant icon swap (`Copy` → `Check` in `#5EEAD4`) for `2000ms`.
  - **Skeleton Loading:** Subtle pulse `rgba(248,250,252,0.05)` matching container geometry.

---

## 6. Layout, Spacing & Motion | التخطيط والحركة

- **Container:** `max-w-[1240px]` (`max-w-7xl`) centered with `px-5 sm:px-8` horizontal safety padding.
- **Section Rhythm:** `py-20 sm:py-24 lg:py-28` (`clamp(5rem, 7vw, 7rem)`), `overflow-x: clip` (preserves `position: sticky`!).
- **Viewport Safety:** Use `min-h-[100dvh]` when framing full-screen views — never `h-screen`.
- **Motion Physics:** Exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) or taut spring (`stiffness: 140, damping: 24`). Hardware-accelerated `transform` & `opacity` only. Respect `@media (prefers-reduced-motion: reduce)` globally.

---

## 7. Strict Anti-Patterns & Guardrails | الممنوعات الصارمة

- ❌ **NO altering the Mot7km logo or name** — always keep `/assets/logo/mot7km_logo%20(2).png` + `Mot7km` intact, and never use the 175KB base64-wrapped `logo-dark.svg`.
- ❌ **NO Light/Dark Mode Toggle** — locked to Dark Obsidian Luxury (`#050914`).
- ❌ **NO Pure Black (`#000000`)**, **NO AI Purple/Magenta Neon Glows**, and **NO 6-color icon rainbows**.
- ❌ **NO Emojis in UI chrome** — use `1.75px`-stroke `lucide-react` SVG icons exclusively.
- ❌ **NO Fabricated Metrics, Fake Testimonials, or Competitor Names** (`+1,200`, `99.98%`, fake sponsor marquees, `Talabat`, `elmenus`).
- ❌ **NO Review-Gating Copy** — `Google Review Boost` always keeps the direct Google Maps review link accessible to every rating.
- ❌ **NO Banned Arabic Contraction** — always write **`منيو مطعمك`** / **`منيو مكانك`** / **`المنيو الورقي`** / **`المنيو الديجيتال`**.
