<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Design System Rules & Guidelines (`mot7km.store` — v2)

- **Adhere to `DESIGN.md`:** All UI modifications and new components must strictly follow the locked design tokens and standards in `DESIGN.md`.
- **Untouched Brand Lockup:** Always keep the official Mot7km emblem (`/assets/logo/mot7km_logo%20(2).png`) and brand name (`Mot7km`) intact without recoloring, altering, or replacing with the base64-wrapped `logo-dark.svg`.
- **Dark Obsidian Luxury Only:** `mot7km.store` uses **Dark Obsidian Luxury (`#050914` / `#070D1D` / `#0A1124` / `#0F1830`) only** — no Light/Dark theme toggle.
- **85 / 10 / 5 Color Restraint:**
  - `85%` Crisp Full-Perimeter Obsidian Glass cards (`.glass-bezel` / `.glass-bezel-sky` / `.glass-bezel-gold` + `.glass-obsidian`) with defined `1px–1.5px` luminous outlines and specular top catchlights.
  - `10%` Mot7km Brand Blue (`--color-ocean: #106BA3`, `--color-sky-brand: #188AC2`, `--color-sky-glow: #38BDF8`) for identity, `.btn-primary` Ocean→Sky CTAs, featured Sky borders, and directional top lighting.
  - `5%` Strict Semantic Accents: Growth Teal (`#14B8A6`), WhatsApp Green (`#16A34A` — WhatsApp CTAs only), Brushed Champagne Gold (`#F3D98B` / `#D4AF37` — restricted to `Pro Brand` & `Founding 30` only), and Muted Rose (`#F43F5E` — Before/Errors only).
- **Pure CSS Backdrop:** Rely on the pure CSS radially-masked `80px` blueprint grid (`.bg-blueprint-radial`) + subtle `2.5%` film grain (`.bg-film-grain`) in `Mot7kmBackground.tsx` — never stack 60fps canvas grid loops or giant CSS blur orbs.
- **Strict SVG Icons (No Emojis):** Never use raw emojis in UI chrome, badges, or buttons. Use `lucide-react` SVG components strictly.
- **Bilingual Typography (`AR` RTL + `EN` LTR):**
  - Arabic Display: `Alexandria` (`600, 700, 800`, `subsets: ['arabic', 'latin']`, `letter-spacing: 0`).
  - Arabic Body: `IBM Plex Sans Arabic` (`400, 500, 600, 700`, `subsets: ['arabic', 'latin']`).
  - English Display/UI & Large Tabular Pricing Figures: `Plus Jakarta Sans` (`500, 600, 700, 800`, `.num-display`).
  - Technical Handles/URLs/Phone Numbers: `JetBrains Mono` (`500, 600, 700`, `.num-mono`) with isolated `dir="ltr"` (`[unicode-bidi:isolate]`). Never wrap Arabic time suffixes (`4:00 م – 8:00 م`) in `dir="ltr"`.
  - Prefer bilingual coded Micro-UI components over baked Arabic-only image posters so both `AR` and `EN` look native.
- **Compliance & Copy Guardrails:**
  - Never fabricate metrics, testimonials, or fake sponsor marquees.
  - Never mention competitor names (`Talabat`, `elmenus`).
  - Never use banned Arabic wording; always use **`منيو مطعمك`** or **`منيو مكانك`**.
  - Keep `Google Review Boost` 100% policy-compliant (never gate or hide the Google review link).
