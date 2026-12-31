# Multi-Viewport QA Verification Matrix (`320px` → `3840px` — v2.0)

Verify every production page and adaptive folder across these **12 reference viewports** before shipping. Test both **Arabic RTL (`dir="rtl"`)** and **English LTR (`dir="ltr"`)**.

---

## 1. Required 12-Viewport Matrix (Width + Height Coverage)

| # | Device Profile | Resolution (`W×H`) | Expected Layer Key | Critical Checks |
| :-: | :--- | :---: | :---: | :--- |
| 1 | **Compact Android / SE 1st** | `320 × 568` | `mobile:sm` (`short`) | Zero overflow; pills/tabs wrap or scroll horizontally cleanly; `>= 44×44px` tap targets |
| 2 | **iPhone 7 / SE 2/3** | `375 × 667` | `mobile:md` (`short`) | Hero headline + primary CTA + visual peek fit above fold; inputs `>= 16px` (`text-base`); thumb-zone live preview switcher |
| 3 | **iPhone 14 / 15 Pro** | `390 × 844` | `mobile:md` | Balanced vertical breathing room; safe-area bottom padding on drawers/sticky bars |
| 4 | **iPhone Pro Max / Plus** | `430 × 932` | `mobile:lg` | Single-column comfort; no awkward stretched mobile cards |
| 5 | **iPad Mini / Air (Portrait)** | `768 × 1024` | `tablet:sm` | 2-column grids balanced; Navbar cleanly transitioned; `>= 44×44px` tap targets |
| 6 | **iPad Pro Landscape (Touch)** | `1024 × 768` | `desktop:sm` (`coarse`, `short`) | Desktop layout fits comfortably; **zero hover-only hidden controls**; sticky panes clear Navbar |
| 7 | **Windows Laptop (Short)** | `1366 × 768` | `desktop:md` (`short`) | Sticky preview + toolbar clear Navbar completely without vertical clipping; zero orphan cards |
| 8 | **MacBook Air (Short)** | `1280 × 720` | `desktop:md` (`short`) | Hero + above-the-fold CTAs fit inside `720px` height; `isShortViewport` clamps active |
| 9 | **Design Anchor Desktop** | `1440 × 900` | `desktop:lg` | Primary visual rhythm, `--container-max: 85rem`, symmetric grids |
| 10 | **Full HD Monitor** | `1920 × 1080` | `desktop:xl` | Optical root font `17px`; `--container-max: 96rem`; full-bleed ambient grid seamless |
| 11 | **2K Ultrawide (Short+Wide)** | `2560 × 1080` | `desktop:xxl` (`short`) | Optical root font `19px`; `--container-max: 108rem`; vertical heights clamped to `1080px` height |
| 12 | **QHD / 4K UHD Display** | `3840 × 2160` | `desktop:xxl` | Optical root font `21px`; `--container-max: 118rem`; prose stays `<= 65ch`; no postage-stamp island |

---

## 2. Automated Static Checks (12-Rule Auditor)

Run before visual QA:

```bash
python .agents/skills/responsive-and-adaptive-pro-max/scripts/audit_responsive.py src --strict
npx tsc --noEmit
npm run build
```

---

## 3. Manual / Browser Acceptance Checklist

### Layout, Height & Overflow
- [ ] `document.documentElement.scrollWidth <= window.innerWidth` on all 12 viewports (zero horizontal scrollbar).
- [ ] Zero clipped `position: sticky` panels under floating Navbar (`top-[var(--navbar-clearance)]`, `overflow-x-clip` on ancestors, height clamped to `dvh`).
- [ ] Zero dangling orphan cards in symmetric desktop/tablet groups (`3 -> 3 cols`, `4 -> 2x2 or 4 cols`).
- [ ] Zero `h-screen` jumps on iOS Safari (`min-h-[100svh]` / `min-h-[100dvh]`).

### Hydration, Embeds & Core Web Vitals
- [ ] Zero React hydration mismatch warnings in DevTools console on mobile, tablet, and desktop reloads.
- [ ] `CLS === 0` during initial load and Tier 3 dynamic hydration.
- [ ] Stateful `<iframe>` / canvas workbenches mount strictly **once** (via `DynamicAdaptiveSwitch`), never duplicated in hidden CSS slots.
- [ ] LCP hero image uses `loading="eager" fetchPriority="high"` (Next.js 16+), exact asset `width`/`height`, accurate `sizes`, and zero `initial={{ opacity: 0 }}` wrapper delay.
- [ ] Touch & reduced-motion devices skip 60fps mouse-tracking canvas loops and 3D tilt springs.

### Ergonomics & Accessibility
- [ ] All buttons, pills, tabs, prev/next arrows, and dot indicators meet `>= 44×44px` hit target on `mobile`, `tablet`, and coarse-pointer `desktop:sm`.
- [ ] Every mobile `<input>`, `<select>`, and `<textarea>` uses `text-base` (`>= 16px`) on mobile (`text-base sm:text-sm`) to prevent iOS Safari zoom.
- [ ] Inner scrollable containers apply `overscroll-contain` (`overscroll-behavior: contain`).
- [ ] Multi-line headings apply `text-balance` (`text-wrap: balance`).
- [ ] No essential control requires `:hover` to become visible or clickable.

### Bilingual RTL / LTR Parity
- [ ] Arabic (`dir="rtl"`) uses logical `ms-/me-/ps-/pe-/start-/end-` spacing and `letter-spacing: 0`.
- [ ] Inline Latin brands, phone numbers, URLs, and prices use `dir="ltr"` with `[unicode-bidi:isolate]`.
- [ ] Arabic time ranges (`4:00 م – 8:00 م`) stay inside natural RTL flow.
- [ ] Directional arrow icons mirror properly (`rtl:rotate-180` or conditional icon swap).

### Device-Native UX Check (Adaptive Value)
- [ ] On `mobile`, sections with QR codes hide dead scan-on-same-screen instructions and expose a direct tap action (`Open Live Menu`).
- [ ] On `mobile`, dual-pane studios place the fast template switcher directly above the live preview so changes happen without vertical scrolling.
