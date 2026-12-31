# Breakpoint Matrix, Height Budgets & 4K Optical Scaling Specification (v2.0)

Complete 3-class × 5-sub-tier viewport system covering compact smartphones (`320px`), **iPhone 7 (`375×667`)**, tablets, short-height laptops (`1280×720`, `1366×768`), 2K ultrawides (`2560×1080`, `2560×1440`), and **4K UHD (`3840×2160`)**.

---

## 1. The 15-Tier Viewport Matrix (`mobile | tablet | desktop` × `sm..xxl`)

> **Rule of Thumb:** Style with the 3 primary classes (`mobile` / `tablet` / `desktop`) + fluid CSS `clamp()` + `@container` by default. Target a specific sub-tier (`sm..xxl`) only when a real ergonomic or compositional threshold requires it.

| Viewport Key | Min–Max Width | Representative Devices | Grid Cols | Gutter | Max Container | Min Tap Target |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| `mobile:sm` | `320px – 374px` | iPhone SE (1st), ultra-compact Android | 1–4 | `16px` | `100%` | `44×44px` |
| `mobile:md` | `375px – 413px` | **iPhone 7 (`375×667`)**, iPhone 8, SE 2/3, iPhone 13 mini | 1–4 | `16px–20px` | `100%` | `44×44px` |
| `mobile:lg` | `414px – 479px` | iPhone 14/15/16 Pro, Plus/Max phones | 1–4 | `20px` | `100%` | `44×44px` |
| `mobile:xl` | `480px – 639px` | Large phablets, small foldables inner portrait | 2–4 | `20px` | `100%` | `44×44px` |
| `mobile:xxl` | `640px – 767px` | Small landscape phones, compact foldables | 2–6 | `24px` | `100%` | `44×44px` |
| `tablet:sm` | `768px – 819px` | iPad Mini / iPad (portrait) | 2–8 | `24px` | `720px` | `44×44px` |
| `tablet:md` | `820px – 899px` | iPad Air / 10th gen (portrait) | 2–8 | `28px` | `780px` | `44×44px` |
| `tablet:lg` | `900px – 959px` | Galaxy Tab / wide portrait tablets | 2–8 | `32px` | `848px` | `44×44px` |
| `tablet:xl` | `960px – 999px` | Split-screen laptop / foldable landscape | 2–8 | `32px` | `904px` | `40×40px` |
| `tablet:xxl` | `1000px – 1023px` | Upper tablet bridge before desktop | 2–8 | `32px` | `960px` | `40×40px` |
| `desktop:sm` | `1024px – 1279px` | iPad Pro landscape (touch!), small laptops | 12 | `32px` | `1024px` | `40×40px` (`44px` if coarse) |
| `desktop:md` | `1280px – 1439px` | MacBook Air 13", Windows laptops (`1366×768`) | 12 | `40px` | `78rem` (`1248px`) | `36–40px` |
| `desktop:lg` | `1440px – 1919px` | **Design Anchor (`1440×900`)**, MacBook Pro 14"/16" | 12 | `40px` | `85rem` (`1360px`) | `36–40px` |
| `desktop:xl` | `1920px – 2559px` | Full HD (`1920×1080`), 21:9 Entry Ultrawide | 12 | `40px` | `96rem` (`1632px` @17px) | `36–40px` |
| `desktop:xxl` | `2560px – 3439px` | **2K / 2K Ultrawide (`2560×1080`, `2560×1440`)** | 12 | `40px` | `108rem` (`2052px` @19px) | `36–40px` |
| `desktop:xxl` | `3440px – 3840px+` | 3440px Ultrawide, **4K UHD (`3840×2160`)** | 12 | `40px` | `118rem` (`2478px` @21px) | `36–40px` |

---

## 2. Height-Aware Viewport Budgets (Critical for Laptops & Ultrawides)

Width-only responsive design breaks on **short-height wide screens** (`1366×768` laptops, `1280×720` MacBook Air, `2560×1080` 2K Ultrawide):

| Height Class | Media Query | Risk Without Budget | Mandatory Guard |
| :--- | :--- | :--- | :--- |
| **Short Mobile** | `(max-height: 670px)` (iPhone 7) | CTA & preview pushed below fold; iframe traps touch scroll | Hero compact; embedded previews capped at `clamp(420px, 60dvh, 520px)` |
| **Short Desktop / Laptop** | `(max-height: 760px) and (min-width: 1024px)` | Sticky preview toolbar clips beneath fixed Navbar; `h-[690px]` overflows bottom | Sticky offset `top-[var(--navbar-clearance)]`; preview height `clamp(440px, calc(100dvh - var(--navbar-clearance) - 7.5rem), 620px)` |
| **Wide + Short Ultrawide** | `(min-width: 2560px) and (max-height: 1120px)` (`2560×1080`) | `19px` optical root scaling inflates `rem` vertical spacing beyond `1080px` height | Clamp vertical section gaps and hero/preview heights using `dvh` / `svh`, never giant fixed `rem` heights |

---

## 3. Tailwind v4 `@theme` Breakpoint Tokens

Paste directly inside `@theme inline` in `src/app/globals.css`.

```css
@theme inline {
  /* Mobile Sub-tiers (320px base -> 767px) */
  --breakpoint-mob-md: 23.4375rem; /* 375px — iPhone 7 / SE2 / SE3 */
  --breakpoint-mob-lg: 25.875rem;  /* 414px — Large phones / Pro Max */
  --breakpoint-mob-xl: 30rem;      /* 480px — Phablets / compact landscape */
  --breakpoint-sm: 40rem;          /* 640px — mobile:xxl */

  /* Tablet Sub-tiers (768px -> 1023px) */
  --breakpoint-md: 48rem;          /* 768px — tablet:sm (iPad portrait) */
  --breakpoint-tab-md: 51.25rem;   /* 820px — tablet:md (iPad Air portrait) */
  --breakpoint-tab-lg: 56.25rem;   /* 900px — tablet:lg */

  /* Desktop Sub-tiers (1024px -> 3840px+) */
  --breakpoint-lg: 64rem;          /* 1024px — desktop:sm */
  --breakpoint-xl: 80rem;          /* 1280px — desktop:md */
  --breakpoint-2xl: 90rem;         /* 1440px — desktop:lg (primary anchor) */
  --breakpoint-fhd: 120rem;        /* 1920px — desktop:xl (FHD) */
  --breakpoint-qhd: 160rem;        /* 2560px — desktop:xxl (QHD / 2K) */
  --breakpoint-4k: 215rem;         /* 3440px — desktop:xxl (Ultrawide / 4K UHD) */
}
```

---

## 4. 4K Optical Scaling + Sticky Clearance Tokens (`globals.css`)

```css
@import "tailwindcss";
@source "../"; /* Guarantees Tailwind v4 + Turbopack scans Adaptive subfolders */

:root {
  --container-max: 78rem;       /* 1248px @ 16px (Laptop 1280px) */
  --navbar-clearance: 6.5rem;   /* Safely clears fixed floating navbar on sticky panes */
}

html {
  font-size: 16px;
  scrollbar-gutter: stable;     /* Eliminates 15px modal/drawer shift on Windows */
}

@media (max-height: 760px) and (min-width: 1024px) {
  :root {
    --navbar-clearance: 5.5rem;
  }
}

@media (min-width: 1440px) {
  :root {
    --container-max: 85rem;     /* 1360px @ 16px (Desktop 1440px) */
  }
}

@media (min-width: 1920px) {
  html { font-size: 17px; }
  :root {
    --container-max: 96rem;     /* 1632px @ 17px (~85% of FHD 1920px) */
  }
}

@media (min-width: 2560px) {
  html { font-size: 19px; }
  :root {
    --container-max: 108rem;    /* 2052px @ 19px (~80% of 2K 2560px) */
  }
}

@media (min-width: 3440px) {
  html { font-size: 21px; }
  :root {
    --container-max: 118rem;    /* 2478px @ 21px (~65-72% of 3440px / 4K 3840px) */
  }
}
```

---

## 5. CSS Container Queries (`@container`) & Orphan-Free Grid Math

### Container-Aware Reusable Cards (Tier 1.5)
Mark parent grids or panels with `@container` so child cards adapt to their **actual slot width** instead of the browser window:

```tsx
<div className="@container">
  <div className="grid grid-cols-1 @[28rem]:grid-cols-2 @[40rem]:grid-cols-3 gap-3">
    {/* Adapts whether placed in a 7-col studio panel or a full-width gallery */}
  </div>
</div>
```

### Cardinality-Matched Grids (Zero Orphans)
- **3 items:** `grid-cols-1 sm:grid-cols-3` or `@[34rem]:grid-cols-3` (never leave item #3 dangling alone on desktop).
- **4 items:** `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` (or `grid-cols-2` 2×2 inside compact panels).
- **6 items:** `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`.

---

## 6. iPhone 7 (`375×667`) Critical Ergonomics Checklist

- **Navbar height:** Compact mobile navbar (`60px–64px`, desktop `72px`).
- **Above-the-fold Hero budget:** Eyebrow + `H1` (`text-balance`, max 3 short lines) + crisp 2-line subtitle + primary CTA + visual peek inside `~550px`.
- **`svh` vs `dvh`:** Use `min-h-[100svh]` for hero containers (stable against Safari toolbar collapse); use `100dvh` for full-height drawers and clamped sticky previews.
- **Anti-Zoom Inputs:** Every `<input>`, `<select>`, `<textarea>` MUST use `text-base sm:text-sm` (`>= 16px` on mobile) to prevent iOS Safari auto-zoom on focus.
- **Safe-area & Overscroll:** Apply `env(safe-area-inset-*)` on drawers/bars and `overscroll-contain` on scrollable lists/drawers.

---

## 7. Pointer Safety & Bilingual RTL / LTR Logical Spacing

```css
@media (hover: hover) and (pointer: fine) {
  .hover-elevate:hover {
    transform: translateY(-3px);
  }
}
```

- Always use logical utilities: `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, `border-s-*`, `border-e-*`.
- Zero `letter-spacing` on connected Arabic glyphs; isolate inline Latin brands, handles, URLs, and numbers with `dir="ltr"` and `[unicode-bidi:isolate]`.
- Never wrap Arabic time suffixes (`4:00 م – 8:00 م`) in `dir="ltr"`.
