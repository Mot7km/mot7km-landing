---
name: responsive-and-adaptive-pro-max
description: "Production-grade Responsive and Adaptive UI architecture for React, Next.js App Router, and Tailwind CSS v4 covering 320px/375px (iPhone 7) through 3840px (4K UHD). Defines a 3-class device layer (mobile, tablet, desktop) with optional SM/MD/LG/XL/XXL sub-tiers, folder-per-adaptive-component patterns, SSR-safe hydration rules, RTL/LTR logical styling, and 4K optical scaling. Use when planning, building, refactoring, or auditing multi-device responsive and adaptive web layouts."
license: MIT
metadata:
  author: mot7km-team
  version: "1.0.0"
  integrates: "frontend-design, nextjs-best-practices, tailwind-design-system, web-design-guidelines"
---

# Responsive and Adaptive Pro Max

Production architecture for building genuinely **device-appropriate, zero-CLS, SSR-safe** interfaces across `320px` (compact phones), `375px` (iPhone 7 anchor), tablets, laptops, ultrawides, and `3840px` (4K UHD displays).

## Core Philosophy & Skill Synergy

This skill integrates four design engineering disciplines into one unified layout layer:

- **Intentional Craft (`frontend-design`):** Every device class earns an intentional visual composition and DFII balance — never a squished desktop shrunk onto a phone or a tiny website floating on a 4K monitor.
- **App Router Discipline (`nextjs-best-practices`):** Keep Server Components default, prevent SSR/client hydration mismatches, lazy-load heavy device-specific bundles with `next/dynamic`, and declare accurate `next/image` `sizes`.
- **Tokenized Styling (`tailwind-design-system`):** Use Tailwind v4 `@theme` breakpoints, CVA container/grid variants, `@container` queries, and semantic CSS custom properties instead of ad-hoc magic numbers.
- **Interface Quality (`web-design-guidelines`):** Enforce `44×44px` minimum tap targets, `100dvh` viewport safety, `env(safe-area-inset-*)`, `prefers-reduced-motion`, pointer/hover detection, and RTL/LTR logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`).

## The 3×5 Viewport Layer

Every viewport resolves to a primary **device class** (`mobile` | `tablet` | `desktop`) plus an optional **sub-tier** (`sm` | `md` | `lg` | `xl` | `xxl`) and **input capability flags**.

| Device Class | Width Range | Sub-tiers (`sm` → `xxl`) | Anchor Device |
| :--- | :--- | :--- | :--- |
| **`mobile`** | `320px – 767px` | `sm` (320–374) · `md` (375–413) · `lg` (414–479) · `xl` (480–639) · `xxl` (640–767) | iPhone 7 (`375×667`) |
| **`tablet`** | `768px – 1023px` | `sm` (768–819) · `md` (820–899) · `lg` (900–959) · `xl` (960–999) · `xxl` (1000–1023) | iPad (`768×1024`) |
| **`desktop`** | `1024px – 3840px+` | `sm` (1024–1279) · `md` (1280–1439) · `lg` (1440–1919) · `xl` (1920–2559) · `xxl` (2560–3840+) | MacBook (`1440px`) → 4K (`3840px`) |

**Capability Signals (mandatory alongside width):**
- `pointer`: `'coarse'` (touch) vs `'fine'` (mouse/trackpad) — protects iPad Pro landscape from hover-only UI.
- `canHover`: `window.matchMedia('(hover: hover) and (pointer: fine)')`.
- `orientation`: `'portrait'` vs `'landscape'`.
- `reducedMotion`: `window.matchMedia('(prefers-reduced-motion: reduce)')`.

**Sub-tier Restraint Rule:** Default every layout to the 3 primary classes (`mobile` / `tablet` / `desktop`) plus fluid CSS `clamp()`. Reach for `sm..xxl` sub-tiers **only** when real ergonomics require a distinct step (for example, `mobile:md` iPhone 7 `667px` fold fitting or `desktop:xxl` 4K optical scaling).

For full device tables, Tailwind v4 `@theme` breakpoints, and 4K optical scaling math, read [references/breakpoint-matrix.md](./references/breakpoint-matrix.md).

## 3-Tier Rendering Decision Tree

Choose the lightest tier that solves the real UX problem:

```text
Does this component need different DOM, UX flow, or interaction model per device?
├── NO (~80% of UI: typography, cards, grids, pricing, FAQ, forms, footer)
│   └── TIER 1: Pure Responsive (single component, CSS Grid/Flex + @container + clamp())
│       → Zero JS overhead, 100% SSR/Server-Component safe, zero CLS.
└── YES (~20% of UI: structural chrome or heavy interaction choreography)
    ├── Is it ABOVE the fold (Navbar, Hero)?
    │   └── TIER 2: CSS-Slot Adaptive
    │       → Folder with Mobile/Tablet/Desktop components mounted via CSS visibility
    │         breakpoints (`md:hidden`, `hidden md:block lg:hidden`, `hidden lg:block`).
    │       → Full SSR HTML, zero hydration mismatch, zero CLS flash.
    └── Is it BELOW the fold with heavy JS/motion (Sticky Scroll Morph, 3D Carousel, Multi-Act Studio)?
        └── TIER 3: Dynamic Runtime Adaptive
            → Folder with `useViewport()` (`useSyncExternalStore` + `matchMedia`)
              + `next/dynamic` code splitting + height-reserved skeleton fallback.
            → Mobile never downloads desktop-only scroll/3D bundles.
```

## Canonical Adaptive Folder Convention

Whenever a section or component qualifies for **Tier 2** or **Tier 3**, place it inside a dedicated folder with zero duplicated business data:

```text
src/components/<group>/<ComponentName>/
├── index.tsx        # Orchestrator (CssAdaptiveSlot or DynamicAdaptiveSwitch)
├── shared.ts        # Shared data, types, i18n keys, pure helpers
├── Mobile.tsx       # 320px–767px: thumb-zone, tap-first, direct actions
├── Tablet.tsx       # 768px–1023px: hybrid 2-column, coarse-pointer safe
└── Desktop.tsx      # 1024px–3840px+: pointer-precision, sticky choreography, 4K bounded
```

Copy-ready TypeScript implementations for `breakpoints.ts`, `useViewport.ts`, `AdaptiveSwitch.tsx`, and `ResponsiveContainer.tsx` live in [references/adaptive-architecture.md](./references/adaptive-architecture.md).

## 5-Step Execution Workflow

1. **Audit & Classify:** Run `python <skill-dir>/scripts/audit_responsive.py src` and classify every page/section as **Tier 1 (Responsive)**, **Tier 2 (CSS-Slot Adaptive)**, or **Tier 3 (Dynamic Adaptive)** before coding.
2. **Install Foundation Layer:** Add Tailwind v4 `@source "../";`, `@theme` breakpoints, `--container-max`, and 2K/4K root optical scaling (`16px` → `17px` @ `1920px` → `19px` @ `2560px` → `21px` @ `3440px+`) to `globals.css`, plus `src/lib/responsive/{breakpoints,useViewport}.ts` and `src/components/responsive/{AdaptiveSwitch,ResponsiveContainer}.tsx`.
3. **Upgrade Responsive Primitives:** Replace raw ad-hoc `max-w-*`, `h-screen`, and `overflow-x-hidden` on sticky parents with `ResponsiveContainer`, `min-h-[100dvh]`, and `overflow-x-clip`.
4. **Build Adaptive Folders:** Refactor only Tier 2 & Tier 3 sections into `<ComponentName>/{index,shared,Mobile,Tablet,Desktop}.tsx`, giving each device genuinely better UX (e.g., direct "Open Live Menu" tap CTA on mobile instead of asking mobile users to scan a QR on their own screen).
5. **Verify Across All Viewports:** Run the deterministic auditor script, TypeScript check, production build, and test the matrix in [references/qa-verification-matrix.md](./references/qa-verification-matrix.md) (`375×667` iPhone 7 through `3840×2160` 4K UHD, both RTL Arabic and LTR English).

## Strict Anti-Patterns

- **Never** branch JSX directly on `typeof window !== 'undefined' ? window.innerWidth : ...` during render (causes React hydration mismatch & CLS).
- **Never** attach unthrottled `window.addEventListener('resize', ...)` that sets React state on every pixel — subscribe exclusively to `window.matchMedia` boundary changes via `useSyncExternalStore`.
- **Never** use `h-screen` on mobile heroes (causes iOS Safari address-bar jump) — always use `min-h-[100dvh]` or `svh`/`dvh` + `env(safe-area-inset-*)`.
- **Never** put `overflow-x-hidden` on ancestors of `position: sticky` elements (breaks sticky) — use `overflow-x-clip`.
- **Never** gate primary actions behind `:hover` on touch devices or tablets (`pointer: coarse`).
- **Never** stretch prose edge-to-edge on 2K Ultrawide/4K monitors (`max-w-[65ch]` reading cap) **nor** lock the outer container to `~1280px` leaving a tiny island on `2560px–3840px` screens (use `--container-max` scaling `78rem → 118rem` + optical root `rem` scaling + `rem`-based desktop font sizes, never hardcoded `px` prose sizes).
- **Never** omit `@source "../";` in Tailwind v4 `globals.css` when creating new Adaptive component subfolders (prevents Turbopack dev scanning races).
- **Never** use physical `ml-/mr-/pl-/pr-/left-/right-` when logical `ms-/me-/ps-/pe-/start-/end-` supports RTL/LTR cleanly.
- **Never** render duplicate heavy DOM or download desktop 3D/scroll JS bundles on Tier 3 mobile views.

## Validation & Tooling

- **Deterministic static audit:** Run [scripts/audit_responsive.py](./scripts/audit_responsive.py):
  ```bash
  python <skill-dir>/scripts/audit_responsive.py src
  python <skill-dir>/scripts/audit_responsive.py src --strict
  ```
- **Visual & ergonomic QA:** Follow [references/qa-verification-matrix.md](./references/qa-verification-matrix.md) (note: static script checks catch code patterns only and do not replace real browser viewport testing).

## Limitations

- Viewport detection cannot replace real device testing for iOS Safari dynamic toolbars, virtual keyboards, or hardware notches.
- Server-side `User-Agent` / `Sec-CH-UA-Mobile` hints are optional progressive enhancements and must never be trusted for security or strict layout invariants.
- Always follow project-specific `DESIGN.md` / `AGENTS.md` tokens, brand lockups, and RTL/BiDi rules alongside this skill.
