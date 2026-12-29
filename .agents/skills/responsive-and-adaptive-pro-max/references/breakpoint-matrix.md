# Breakpoint Matrix & 4K Optical Scaling Specification

Complete 3-class × 5-sub-tier viewport system covering compact smartphones (`320px`), **iPhone 7 (`375×667`)**, modern phones, tablets, laptops, ultrawides, and **4K UHD (`3840×2160`)**.

---

## 1. The 15-Tier Viewport Matrix (`mobile | tablet | desktop` × `sm..xxl`)

> **Rule of Thumb:** Style with the 3 primary classes (`mobile` / `tablet` / `desktop`) + fluid CSS `clamp()` by default. Target a specific sub-tier (`sm..xxl`) only when a real ergonomic or compositional threshold requires it.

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
| `desktop:md` | `1280px – 1439px` | MacBook Air 13", standard laptops (`1280×720`) | 12 | `40px` | `78rem` (`1248px`) | `36–40px` |
| `desktop:lg` | `1440px – 1919px` | **Design Anchor (`1440×900`)**, MacBook Pro 14"/16" | 12 | `40px` | `85rem` (`1360px`) | `36–40px` |
| `desktop:xl` | `1920px – 2559px` | Full HD (`1920×1080`), 21:9 Entry Ultrawide | 12 | `40px` | `96rem` (`1632px` @17px) | `36–40px` |
| `desktop:xxl` | `2560px – 3439px` | **2K / 2K Ultrawide (`2560×1080`, `2560×1440`)** | 12 | `40px` | `108rem` (`2052px` @19px) | `36–40px` |
| `desktop:xxl` | `3440px – 3840px+` | 3440px Ultrawide, **4K UHD (`3840×2160`)** | 12 | `40px` | `118rem` (`2478px` @21px) | `36–40px` |

---

## 2. Tailwind v4 `@theme` Breakpoint Tokens

Paste directly inside `@theme` (or `@theme inline`) in `src/app/globals.css`. Tailwind v4 uses `min-width` mobile-first breakpoints and compiles values in `rem` for consistent zoom behavior.

```css
@theme inline {
  /* Mobile Sub-tiers (320px default base -> 767px) */
  --breakpoint-mob-md: 23.4375rem; /* 375px — iPhone 7 / SE2 / SE3 */
  --breakpoint-mob-lg: 25.875rem;  /* 414px — Large phones / Pro Max */
  --breakpoint-mob-xl: 30rem;      /* 480px — Phablets / compact landscape */
  --breakpoint-sm: 40rem;          /* 640px — mobile:xxl / small tablet edge */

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

> **Note:** Keep the 3 primary device switches synchronized strictly on `md` (`768px`) and `lg` (`1024px`):
> - Mobile: `< md` (`< 768px`)
> - Tablet: `md` to `< lg` (`768px – 1023px`)
> - Desktop: `>= lg` (`>= 1024px`)

---

## 3. 4K & Ultrawide Optical Scaling Rules

On `2560px`–`3840px` monitors, two opposite failures ruin SaaS sites:
1. **Stretched edge-to-edge layout:** Paragraphs become 180 characters wide and cards flatten into awkward ribbons.
2. **Postage-stamp island:** A rigid `1280px` container at `16px` root font leaves 66% empty void and tiny hard-to-read text.

**Solution: CSS-Variable `--container-max` + Gentle Optical Root Scaling + Full-Bleed Atmospheric Backdrops:**

```css
@import "tailwindcss";
@source "../"; /* Ensures Tailwind v4 + Turbopack dev scans Adaptive subfolders */

:root {
  --container-max: 78rem; /* 1248px @ 16px (Laptop 1280px) */
}

html {
  font-size: 16px;
}

@media (min-width: 1440px) {
  :root {
    --container-max: 85rem; /* 1360px @ 16px (Desktop 1440px) */
  }
}

@media (min-width: 1920px) {
  html {
    font-size: 17px;
  }
  :root {
    --container-max: 96rem; /* 1632px @ 17px (~85% of FHD 1920px) */
  }
}

@media (min-width: 2560px) {
  html {
    font-size: 19px;
  }
  :root {
    --container-max: 108rem; /* 2052px @ 19px (~80% of 2K Ultrawide 2560px) */
  }
}

@media (min-width: 3440px) {
  html {
    font-size: 21px;
  }
  :root {
    --container-max: 118rem; /* 2478px @ 21px (~65–72% of 3440px UW / 4K 3840px) */
  }
}
```

> **Production Lessons Verified Live:**
> - **`rem` Desktop Typography:** Always use `rem`-based text utilities (`text-sm`, `text-base`, `text-[1.1875rem]`) on desktop instead of fixed pixel overrides (`text-[15.5px]`, `text-[13.5px]`) so body copy and UI controls scale harmoniously with `html { font-size }` on 2K Ultrawide & 4K while reading measure stays capped at `max-w-[44ch–65ch]`.
> - **Single Editorial Rail:** Share `max-w-[var(--container-max)]` across Navbar, Hero, and all primary sections so edges align down one razor-straight vertical line on every desktop width.
> - **Full-Bleed Atmospheric Canvas:** Keep blueprint grids, subtle grain, and hairline dividers spanning `100%` width across `2560px–3840px` so there are never hard vertical box edges.
> - **Tailwind v4 `@source "../";`:** Adding `@source "../";` directly under `@import "tailwindcss";` guarantees newly created Adaptive component subfolders are reliably scanned by Turbopack dev mode (avoiding missing-utility races when editing CSS and TSX together).
> - **Accessibility:** Use `px` media queries for `html { font-size }` and verify browser zoom (`125%–200%`) does not clip sticky headers.

---

## 4. iPhone 7 (`375×667`) Critical Ergonomics Checklist

iPhone 7 is only `667px` tall (`~550px` usable height after Safari chrome):
- **Navbar height:** Keep mobile navbar compact (`60px–64px`, desktop `72px`).
- **Above-the-fold Hero budget:** Eyebrow pill + `H1` (max 3 short lines) + crisp 2-line subtitle + primary CTA button + visual peek MUST all stay legible inside `~550px` height.
- **No `h-screen`:** Always use `min-h-[100dvh]` or content-driven height so iOS Safari's collapsing address bar never causes layout jumps.
- **Input font size:** Keep `<input>`, `<select>`, `<textarea>` at `>= 16px` (`text-base`) on mobile to prevent iOS Safari auto-zoom on focus.
- **Safe-area insets:** Add `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)` padding on sticky bars, mobile drawers, and bottom sheets:
  ```css
  .pb-safe { padding-bottom: max(1rem, env(safe-area-inset-bottom)); }
  .pt-safe { padding-top: max(0.75rem, env(safe-area-inset-top)); }
  ```

---

## 5. Pointer & Hover Media Safety

Never assume `width >= 1024px` means a mouse user (iPad Pro 12.9" landscape is `1366×1024` touch!).

```css
/* Apply hover lift / spotlight effects strictly when a fine pointer can hover */
@media (hover: hover) and (pointer: fine) {
  .hover-elevate:hover {
    transform: translateY(-3px);
  }
}
```

---

## 6. Bilingual RTL / LTR Logical Spacing Rules

Always prefer CSS logical utilities over physical left/right utilities:
- Margin: `ms-*` / `me-*` instead of `ml-*` / `mr-*`.
- Padding: `ps-*` / `pe-*` instead of `pl-*` / `pr-*`.
- Position: `start-*` / `end-*` instead of `left-*` / `right-*`.
- Alignment: `text-start` / `text-end` instead of `text-left` / `text-right`.
- Borders: `border-s-*` / `border-e-*` instead of `border-l-*` / `border-r-*`.
- **Arabic Typography:** Zero `letter-spacing` on connected Arabic glyphs; isolate inline Latin brands/numbers/handles with `dir="ltr"` and `[unicode-bidi:isolate]`.
