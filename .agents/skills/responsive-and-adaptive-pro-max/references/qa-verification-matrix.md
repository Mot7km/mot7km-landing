# Multi-Viewport QA Verification Matrix (`375px` → `3840px`)

Verify every production page and adaptive folder across these reference viewports before shipping. Test both **Arabic RTL (`dir="rtl"`)** and **English LTR (`dir="ltr"`)**.

---

## 1. Required Viewport Matrix

| # | Device Profile | Resolution (`W×H`) | Expected Layer Key | Critical Checks |
| :-: | :--- | :---: | :---: | :--- |
| 1 | **iPhone 7 / SE 2/3** | `375 × 667` | `mobile:md` | Hero headline + primary CTA + visual peek fit above fold; zero horizontal overflow; inputs `>= 16px` |
| 2 | **iPhone 14 / 15 Pro** | `390 × 844` | `mobile:md` | Balanced vertical breathing room; safe-area bottom padding on drawers/sticky bars |
| 3 | **iPhone Pro Max / Plus** | `430 × 932` | `mobile:lg` | Single-column comfort; no awkward stretched mobile cards |
| 4 | **iPad Mini / Air (Portrait)** | `768 × 1024` | `tablet:sm` | 2-column grids balanced; Navbar cleanly transitioned; `>= 44×44px` tap targets |
| 5 | **iPad Pro Landscape (Touch)** | `1024 × 768` | `desktop:sm` (`pointer: coarse`) | Desktop layout fits comfortably; **zero hover-only hidden controls** |
| 6 | **MacBook Air / Laptop** | `1280 × 720` | `desktop:md` | Sticky header + hero stage fit inside `720px` height cleanly |
| 7 | **Design Anchor Desktop** | `1440 × 900` | `desktop:lg` | Primary visual rhythm, asymmetric balance, typography contrast |
| 8 | **Full HD Monitor** | `1920 × 1080` | `desktop:xl` | Optical root font scales to `17px`; full-bleed ambient grid seamless |
| 9 | **QHD / 2K Monitor** | `2560 × 1440` | `desktop:xxl` | Optical root font scales to `18px`; prose stays `<= 65ch` |
| 10 | **4K UHD Display** | `3840 × 2160` | `desktop:xxl` | Optical root font scales to `20px`; bounded container feels commanding (no postage-stamp island, no stretched text) |

---

## 2. Automated Static Checks

Run before visual QA:

```bash
python .agents/skills/responsive-and-adaptive-pro-max/scripts/audit_responsive.py src
npx tsc --noEmit
npm run build
```

---

## 3. Manual / Browser Acceptance Checklist

### Layout & Overflow
- [ ] `document.documentElement.scrollWidth <= window.innerWidth` on all 10 viewports (zero horizontal scrollbar).
- [ ] Zero clipped `position: sticky` sections (`overflow-x-clip` instead of `overflow-x-hidden`).
- [ ] Zero `h-screen` jumps when scrolling on iOS Safari (`min-h-[100dvh]`).

### Hydration & Performance (Next.js App Router)
- [ ] Zero React hydration mismatch warnings in DevTools console on mobile, tablet, and desktop reloads.
- [ ] `CLS === 0` (Cumulative Layout Shift) during initial load and hydration of Tier 3 dynamic sections.
- [ ] Every `<Image fill />` specifies an accurate `sizes` attribute.
- [ ] Above-the-fold hero imagery uses `priority` / proper preload without bloated desktop assets on mobile.

### Ergonomics & Accessibility
- [ ] All buttons, pills, tabs, and accordion headers meet `>= 44×44px` tap target on `mobile` and `tablet` (and coarse-pointer `desktop:sm`).
- [ ] No essential control or link requires `:hover` to become visible or clickable.
- [ ] Mobile forms use `>= 16px` font size to prevent iOS Safari zoom jump.
- [ ] `@media (prefers-reduced-motion: reduce)` cleanly disables parallax/scrubbing motion.

### Bilingual RTL / LTR Parity
- [ ] Arabic (`dir="rtl"`) uses logical `ms-/me-/ps-/pe-/start-/end-` spacing and `letter-spacing: 0`.
- [ ] Inline Latin brands, phone numbers, URLs, and prices use `dir="ltr"` with `[unicode-bidi:isolate]`.
- [ ] Arabic time ranges (`4:00 م – 8:00 م`) stay inside natural RTL flow.
- [ ] Directional arrow icons mirror properly (`rtl:rotate-180` or conditional icon swap).

### Device-Native UX Check (Adaptive Value)
- [ ] On `mobile`, sections requiring camera scanning (e.g., QR standee) expose a primary direct tap action (`Open Live Menu`) instead of dead QR instructions.
- [ ] On `desktop`, sticky scroll choreography, hover spotlights, and 3D depth previews operate smoothly at `60fps`.
