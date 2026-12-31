---
name: responsive-and-adaptive-pro-max
description: "Production-grade Responsive and Adaptive UI architecture (v2.1) for React, Next.js App Router, and Tailwind CSS v4 covering 320px/375px (iPhone 7) through 3840px (4K UHD) across BOTH width and viewport height. Defines a 3-class × 5-sub-tier viewport layer, short-height discipline (1366×768 & 2560×1080), CSS Container Queries (@container), orphan-free grid symmetry, interactive dual-pane workbench adaptive patterns, folder-per-adaptive-component conventions, SSR-safe hydration, Core Web Vitals coupling, RTL/LTR logical styling, and a 13-rule static auditor."
license: MIT
metadata:
  author: mot7km-team
  version: "2.1.0"
  integrates: "frontend-design, nextjs-best-practices, tailwind-design-system, web-design-guidelines"
---

# Responsive and Adaptive Pro Max (v2.0)

Production architecture for building genuinely **device-appropriate, height-aware, zero-CLS, SSR-safe** interfaces across `320px` (compact phones), `375×667` (iPhone 7 anchor), tablets, short-height laptops (`1280×720`, `1366×768`), 2K ultrawides (`2560×1080`, `2560×1440`), and **4K UHD (`3840×2160`)**.

## Core Philosophy & Skill Synergy

This skill integrates four design engineering disciplines into one unified layout layer:

- **Intentional Craft (`frontend-design`):** Every device class earns an intentional visual composition, symmetric orphan-free grids, and balanced viewport pacing — never a squished desktop shrunk onto a phone or a tiny island floating on a 4K monitor.
- **App Router & CWV Discipline (`nextjs-best-practices`):** Keep Server Components default, prevent SSR/client hydration mismatches, lazy-load heavy device-specific bundles with `next/dynamic`, use `loading="eager" fetchPriority="high"` for LCP imagery (Next.js 16+), declare accurate `next/image` `sizes`, and never delay LCP behind `initial={{ opacity: 0 }}`.
- **Tokenized & Container-Aware Styling (`tailwind-design-system`):** Combine Tailwind v4 `@theme` breakpoints, `@container` component queries, CSS `clamp()`, `--container-max`, `--navbar-clearance`, and semantic CSS custom properties instead of ad-hoc magic numbers.
- **Interface Quality (`web-design-guidelines`):** Enforce `44×44px` minimum tap targets, `svh`/`dvh` viewport safety, `env(safe-area-inset-*)`, `text-base sm:text-sm` anti-zoom mobile inputs, `text-wrap: balance`, `overscroll-behavior: contain`, `prefers-reduced-motion`, pointer/hover detection, and RTL/LTR logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`).

## The 3×5 Viewport Layer (+ Height & Capability Signals)

Every viewport resolves to a primary **device class** (`mobile` | `tablet` | `desktop`), an optional **sub-tier** (`sm` | `md` | `lg` | `xl` | `xxl`), and **capability + height signals**.

| Device Class | Width Range | Sub-tiers (`sm` → `xxl`) | Anchor Device |
| :--- | :--- | :--- | :--- |
| **`mobile`** | `320px – 767px` | `sm` (320–374) · `md` (375–413) · `lg` (414–479) · `xl` (480–639) · `xxl` (640–767) | iPhone 7 (`375×667`) |
| **`tablet`** | `768px – 1023px` | `sm` (768–819) · `md` (820–899) · `lg` (900–959) · `xl` (960–999) · `xxl` (1000–1023) | iPad (`768×1024`) |
| **`desktop`** | `1024px – 3840px+` | `sm` (1024–1279) · `md` (1280–1439) · `lg` (1440–1919) · `xl` (1920–2559) · `xxl` (2560–3840+) | MacBook (`1440×900`) → 4K (`3840×2160`) |

**Mandatory Capability & Height Signals (alongside width):**
- `pointer`: `'coarse'` (touch) vs `'fine'` (mouse/trackpad) — protects iPad Pro landscape (`1366×1024`) from hover-only UI.
- `canHover`: `window.matchMedia('(hover: hover) and (pointer: fine)')`.
- `isShortViewport`: `window.matchMedia('(max-height: 760px)')` — protects short laptops (`1366×768`, `1280×720`) and iPhone 7 (`375×667`) from sticky clipping and vertical fold overflow.
- `orientation`: `'portrait'` vs `'landscape'`.
- `reducedMotion`: `window.matchMedia('(prefers-reduced-motion: reduce)')`.

**Sub-tier Restraint Rule:** Default every layout to the 3 primary classes (`mobile` / `tablet` / `desktop`) + fluid CSS `clamp()` + `@container`. Reach for `sm..xxl` sub-tiers **only** when real ergonomics require a distinct step.

For full device tables, Tailwind v4 `@theme` breakpoints, height budgets, and 4K optical scaling math, read [references/breakpoint-matrix.md](./references/breakpoint-matrix.md).

## 4-Tier Rendering Decision Tree

Choose the lightest tier that solves the real UX problem:

```text
Does this component need different DOM, UX flow, or interaction model per device?
├── NO (~75% of UI: typography, simple grids, pricing, FAQ, forms, footer)
│   ├── Adapts to viewport width only
│   │   └── TIER 1: Pure Responsive (CSS Grid/Flex + clamp() + orphan-free grid math)
│   └── Reused inside varying slot widths (sidebars, 7-col studios, split panes, cards)
│       └── TIER 1.5: Container-Query Responsive (`@container` + `@sm:/@md:/@lg:` + `cqi`)
└── YES (~25% of UI: structural chrome, stateful embeds, or heavy interaction choreography)
    ├── Is it ABOVE the fold and lightweight (Navbar, Hero)?
    │   └── TIER 2: CSS-Slot Adaptive (`CssAdaptiveSlot`)
    │       → Mobile/Tablet/Desktop mounted via CSS visibility (`md:hidden`, `hidden md:block lg:hidden`, `hidden lg:block`).
    │       → Full SSR HTML, zero hydration mismatch, zero CLS flash.
    │       → NEVER use Tier 2 for stateful `<iframe>`, `<canvas>`, or media embeds (would double-mount!).
    └── Is it BELOW the fold, heavy JS/motion, or a stateful embed (Live Preview Studio, 3D Carousel, Sticky Morph)?
        └── TIER 3: Dynamic Runtime Adaptive (`DynamicAdaptiveSwitch`)
            → `useViewport()` (`useSyncExternalStore` + `matchMedia`) + `next/dynamic` + height-reserved fallback.
            → Mounts strictly ONE live tree/iframe; mobile never downloads desktop-only bundles.
```

## Canonical Adaptive Folder Convention

Whenever a section qualifies for **Tier 2** or **Tier 3**, place it inside a dedicated folder with zero duplicated business data:

```text
src/components/<group>/<ComponentName>/
├── index.tsx        # Orchestrator (CssAdaptiveSlot or DynamicAdaptiveSwitch)
├── shared.tsx       # Shared data, types, state hook, pure helpers, reusable sub-blocks
├── Mobile.tsx       # 320px–767px: thumb-zone controls, tap-first, zero scroll-hunting
├── Tablet.tsx       # 768px–1023px: balanced 2-column or filtered hybrid, coarse-pointer safe
└── Desktop.tsx      # 1024px–3840px+: single-screen balance, top-[var(--navbar-clearance)], 4K bounded
```

Copy-ready TypeScript implementations for `breakpoints.ts`, `useViewport.ts`, `AdaptiveSwitch.tsx`, `ResponsiveContainer.tsx`, and the **Interactive Workbench Pattern** live in [references/adaptive-architecture.md](./references/adaptive-architecture.md).

## v2.0 Production Layout Rules (Battle-Tested)

1. **Height-Safe Sticky & Navbar Clearance:** Never hardcode `h-[680px]` or `top-20` on sticky sidebars/previews, and never write unspaced `calc(100dvh-8rem)` inside Tailwind arbitrary brackets (browsers discard `calc()` without spaces around `+`/`-`). Always anchor sticky panes at `top-[var(--navbar-clearance)]` (`>= navbarHeight + 1.5rem`) and prefer semantic CSS custom properties in `globals.css` (e.g. `--phone-w` / `--phone-h` media-query matrix) or properly spaced `calc(100dvh_-_var(--navbar-clearance)_-_6.5rem)` so the entire sticky block + dock stays visible on `1280×720`, `1366×768`, `1440×900`, `2560×1080`, and `4K`.
2. **Orphan-Free Grid Symmetry:** Match desktop/tablet grid column counts to card cardinality (`3 items → grid-cols-3`, `4 items → grid-cols-2` or `grid-cols-4`, `6 items → grid-cols-2 lg:grid-cols-3`), or wrap the card container with `@container` (`@[34rem]:grid-cols-3`) so cards never dangle alone on an orphan row.
3. **Interactive Dual-Pane Workbench (Controls + Live Preview):**
   - Always mount via **Tier 3 (`DynamicAdaptiveSwitch`)** so strictly ONE `<iframe>`/`<canvas>` exists in the DOM.
   - **Mobile (`320–767px`):** Never stack a `700px` form above a `650px` preview (forces endless scroll-hunting). Put the fast switcher ribbon directly above the preview and toggle a 2-mode pill (`Preview` | `Customize`), hiding the preview with CSS `hidden` during editing so the `<iframe>` never reloads!
   - **Tablet (`768–1023px`):** Use a compact `6/6` split with category/tier filter pills to prevent vertical sprawl.
   - **Desktop (`1024px+`):** Single-screen `7/5` split with balanced control height matching the sticky preview stage.
4. **`svh` vs `dvh` Discipline:** Use `min-h-[100svh]` (or content-driven height) for above-the-fold heroes so mobile address-bar collapse never shifts the hero; use `dvh` for drawers, modals, and clamped sticky preview panes.
5. **Typography & Micro-Ergonomics:**
   - Apply `text-balance` (`text-wrap: balance`) on multi-line display headings (`h1`, `h2`) to eliminate single orphan words.
   - Apply `overscroll-contain` (`overscroll-behavior: contain`) on scrollable panels, drawers, and inner lists so scrolling inside them never chains to the main document.
   - Use `text-base sm:text-sm` (`>= 16px` on mobile) on every `<input>`, `<select>`, and `<textarea>` to prevent iOS Safari auto-zoom.
   - Use `loading="eager" fetchPriority="high"` (Next.js 16+) on LCP images, accurate real-asset `width`/`height`, and never wrap LCP elements in `initial={{ opacity: 0 }}`.
   - Skip 60fps mouse-tracking canvas loops and 3D pointer tilt when `isTouch || reducedMotion`.

## 5-Step Execution Workflow

1. **Audit & Classify:** Run `python <skill-dir>/scripts/audit_responsive.py src --strict` and classify every page/section into Tier `1`, `1.5`, `2`, or `3` before writing code.
2. **Install Foundation Layer:** Configure `@source "../";`, `@theme` breakpoints, `--container-max`, `--navbar-clearance`, `scrollbar-gutter: stable`, and 2K/4K optical root scaling (`16px → 17px → 19px → 21px`) in `globals.css`, plus `src/lib/responsive/{breakpoints,useViewport}.ts` and `src/components/responsive/{AdaptiveSwitch,ResponsiveContainer}.tsx`.
3. **Upgrade Responsive Primitives:** Replace ad-hoc `max-w-*`, `h-screen`, `overflow-x-hidden` on sticky parents, tiny tap targets, and `text-sm` mobile inputs with compliant v2.0 primitives.
4. **Build Adaptive Folders:** Refactor Tier 2 & Tier 3 sections into `<ComponentName>/{index,shared,Mobile,Tablet,Desktop}.tsx`, giving each device genuinely better UX (direct tap links on mobile instead of dead scan-QR boxes; thumb-zone ribbons above live previews).
5. **Verify Across All Viewports:** Run the 13-rule static auditor, `tsc --noEmit`, production build, and verify the 12-viewport matrix in [references/qa-verification-matrix.md](./references/qa-verification-matrix.md) (`320px` through `3840×2160` 4K, including `1366×768` and `2560×1080`, in both AR RTL and EN LTR).

## Strict Anti-Patterns

- **Never** branch JSX directly on `window.innerWidth` during render (causes React hydration mismatch & CLS).
- **Never** attach unthrottled `window.addEventListener('resize', ...)` that sets React state on every pixel — subscribe exclusively to `window.matchMedia` boundary changes via `useSyncExternalStore`.
- **Never** use `h-screen` on mobile heroes — always use `min-h-[100svh]` / `min-h-[100dvh]` + `env(safe-area-inset-*)`.
- **Never** put `overflow-x-hidden` on ancestors of `position: sticky` elements — use `overflow-x-clip`.
- **Never** hardcode unclamped tall heights (`h-[680px]`, `h-[720px]`) inside `sticky` panels — clamp to `dvh` minus `--navbar-clearance`.
- **Never** mount duplicate `<iframe>` or stateful media components inside `CssAdaptiveSlot` — use `DynamicAdaptiveSwitch`.
- **Never** put `<input>` / `<select>` / `<textarea>` below `16px` (`text-base`) on mobile (triggers iOS Safari auto-zoom).
- **Never** gate primary actions behind `:hover` on touch devices or tablets (`pointer: coarse`).
- **Never** use physical `ml-/mr-/pl-/pr-/left-/right-` when logical `ms-/me-/ps-/pe-/start-/end-` supports RTL/LTR cleanly.
- **Never** leave dangling orphan rows on Desktop/Tablet grids when cardinality cleanly divides (e.g., 3 items in `grid-cols-2`).
- **Never** omit `@source "../";` in Tailwind v4 `globals.css` when creating Adaptive component subfolders.

## Validation & Tooling

- **Deterministic 13-rule static audit:** Run [scripts/audit_responsive.py](./scripts/audit_responsive.py):
  ```bash
  python <skill-dir>/scripts/audit_responsive.py src
  python <skill-dir>/scripts/audit_responsive.py src --strict
  ```
- **Visual & ergonomic QA:** Follow [references/qa-verification-matrix.md](./references/qa-verification-matrix.md) (static checks catch code patterns only and complement real viewport inspection).

## Limitations

- Viewport detection cannot replace real device testing for iOS Safari dynamic toolbars, virtual keyboards, or hardware notches.
- Always follow project-specific `DESIGN.md` / `AGENTS.md` tokens, brand lockups, and RTL/BiDi rules alongside this skill.
