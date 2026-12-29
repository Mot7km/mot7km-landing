<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Design System Rules & Guidelines (`mot7km.store`)

- **Adhere to `DESIGN.md`**: All UI modifications and new components must strictly follow the locked design tokens and standards in `DESIGN.md`.
- **Dark Obsidian Luxury Only**: The marketing website (`mot7km.store`) uses **Dark Obsidian Luxury (`#050914` / `#0B1226` / `#11192E`) only** — no Light/Dark theme toggle.
- **Glassmorphism, Specular Borders & Blueprint Grid**: Rely on `1px` specular glass borders (`rgba(255, 255, 255, 0.10)` / `rgba(148, 163, 184, 0.24)`), `.glass-panel` / `.glass-card-specular` frosted dark-glass cards, and subtle `64px` architectural blueprint grid backdrops (`.bg-blueprint-grid`).
- **Strict SVG Icons (No Emojis)**: Never use raw emojis in component text, badges, or buttons. Use `lucide-react` SVG components strictly.
- **Typography & RTL (`ar-EG`)**:
  - Display/Headings: `Alexandria` (`600, 700, 800, 900`) — `letter-spacing: 0` for Arabic.
  - Body/UI: `IBM Plex Sans Arabic` (`400, 500, 600, 700`).
  - English/Badges: `Plus Jakarta Sans` (`500, 600, 700, 800`).
  - Numbers/Prices/Handles: `JetBrains Mono` (`500, 600, 700`) with `tabular-nums` and isolated `dir="ltr"` for Latin numerals ONLY (never wrap Arabic time suffixes like `4:00 م` in `ltr`).
- **Locked Brand Colors**:
  - Mot7km Ocean (`--brand-ocean`): `#106BA3`
  - Mot7km Sky (`--brand-sky`): `#188AC2`
  - Glow Sky (`--mot7km-glow`): `#38BDF8`
  - Action Blue (`--brand-action`): `#2563EB` / Hover `#1D4ED8`
  - Growth Teal (`--brand-teal` / `--growth-teal`): `#0D9488` / `#14B8A6`
  - WhatsApp Green (`--whatsapp-green` / `--color-whatsapp`): `#16A34A` / `#22C55E`
  - Founding 30 VIP Gold (`--founding-gold` / `--founding-gold-deep` / `--brand-gold`): `#F3D98B` / `#D4AF37` / `#EAB308` (restricted to Founding 30 & Pro Brand)
- **Compliance & Copy Guardrails**:
  - Never mention competitor names (`Talabat`, `elmenus`).
  - Never use banned Arabic wording; always use **`منيو مطعمك`** or **`منيو مكانك`**.
  - Keep `Google Review Boost` 100% policy-compliant (never gate or hide the Google review link).
