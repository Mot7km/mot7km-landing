# Live Demo Studio — Phase 2 Plan (Auto Color Extraction & Mobile QR Sync)

> **Status:** Planned (Scheduled after Phase 1 Live Sandbox Preview ships)  
> **Scope:** `mot7km.store/demo` (`mot7km-landing`) + `menu.mot7km.store/[locale]/preview` (`mot7km-web`) + Backend Draft Endpoint  
> **Owner Prerequisite:** Port the official `generateColorPalette` algorithm from the Mot7km Mobile App so Web Preview, Owner Mobile App, and Live Menu render **100% identical** 11-token Light & Dark palettes.

---

## 1. Objective

Phase 1 delivers a **100% authentic interactive menu preview** inside `mot7km.store/demo` powered by the real `mot7km-web` template renderer (`10` templates across `Free`, `Starter`, and `Pro Brand`) over `postMessage`.

Phase 2 upgrades the Demo Studio into a full **Branding Studio & Mobile Handoff** experience with two high-conversion capabilities:
1. **Automatic Logo Color Extraction (`generateColorPalette` Parity):** When a restaurant owner uploads their logo in `/demo`, automatically extract dominant brand hues and generate the exact same 11-token Light & Dark semantic palettes used in the Mot7km Mobile App.
2. **Real-Phone Mobile QR Sync (Ephemeral Preview Drafts):** Generate a scannable QR code so the owner can open **their exact customized menu** (including uploaded logo, custom dishes, prices, colors, and chosen template) directly on their real smartphone camera in 1 second.

---

## 2. Track A — Automatic Logo Color Extraction (`generateColorPalette`)

### 2.1 Why Wait for the Mobile App Code
- The Mot7km Owner Mobile App already contains a tuned `generateColorPalette(...)` algorithm (dominant swatch clustering, neutral/white/black filtering, WCAG contrast clamping for `onPrimary` / `onSecondary`, and Light/Dark surface derivation).
- Keeping a single canonical palette derivation formula across Mobile App (`Flutter/Dart`) and Web (`TypeScript`) guarantees zero color drift between what an owner previews on `mot7km.store/demo` and what ships on `menu.mot7km.store/<slug>`.

### 2.2 Technical Architecture (100% Client-Side, Zero Upload Cost)
1. **Shared Module:** `src/lib/branding/generateColorPalette.ts` in `mot7km-landing` (and optionally mirrored in `mot7km-web/src/config/theme.ts`).
2. **Image Sampling Pipeline (Browser Canvas):**
   - When the user selects/drops a logo image (`PNG` / `JPG` / `WebP` / `SVG`), decode it onto an offscreen `<canvas>` downsampled to `96×96px` (`willReadFrequently: true`).
   - Strip transparent pixels (`alpha < 128`) and near-white/near-black neutral backgrounds before quantization.
   - Feed extracted candidate swatches into the ported `generateColorPalette(swatches)` function.
3. **Output Contract:**
   - Returns `{ primary, secondary, accent }` + optional full 11-token `ApiBrandColors` (`light` & `dark` objects) + 2–3 alternative harmony presets so the owner can cycle between extracted brand vibes with one click.
   - Sends the full `ApiBrandColors` object straight into `MOT7KM_PREVIEW_UPDATE` over `postMessage` — `mot7km-web`'s `applyThemePalette()` already natively consumes full `ApiBrandColors` (`light` + `dark` 11-token palettes)!
4. **UX Details in `/demo`:**
   - Upload dropzone shows extracted color chips with `"تم استخراج ألوان اللوجو تلقائياً"` / `"Brand colors extracted from logo"`.
   - Manual override color pickers remain active if the owner wants to tweak Primary / Secondary / Accent.
   - Client-side logo compression (`canvas.toDataURL('image/webp', 0.82)` max `256×256px`, `< 40 KB`) keeps `postMessage` instant (`< 4ms`).

---

## 3. Track B — Real-Phone Mobile QR Sync (Ephemeral Preview Drafts)

### 3.1 Why Ephemeral Drafts Beat Query-Only URLs
- `mot7km-landing`'s dependency-free SVG QR generator (`src/lib/qr.ts`) targets compact Version 1–4 QR codes (`<= 78 bytes`) for instant, ultra-reliable mobile camera scanning.
- A full customized demo with Arabic restaurant name, custom items/prices, and uploaded logo cannot fit inside a short URL query string.
- An ephemeral short-ID draft keeps the QR URL at **~37 bytes** (`https://menu.mot7km.store/ar/preview/a7k9m2`), making it scan instantaneously on every phone camera.

### 3.2 Two-Tier Rollout

#### Tier B1 — Lightweight Query Sync (No Backend Needed — Instant Fallback)
- For users who did **not** upload a custom logo or edit items (only picked a template, venue preset, color hex, and light/dark mode):
  - Generate compact URL: `https://menu.mot7km.store/ar/p?t=cafe&v=cafe&c=188AC2&m=dark` (`~62 bytes` — fits directly inside `src/lib/qr.ts` Version 4!).
  - Route `mot7km-web/app/[locale]/preview/page.tsx` already reads these query params on initial load!

#### Tier B2 — Full Ephemeral Draft Sync (With Custom Logo + Custom Dishes + 24h TTL)
1. **Backend / API Contract (`mot7km-web` API or main backend):**
   - `POST /api/public/preview-drafts`
     - **Rate limit:** e.g. `10 requests / IP / hour`.
     - **Payload size cap:** `<= 120 KB` JSON (logo pre-compressed client-side to WebP `< 40 KB`, max `12` items, strict schema validation & string length caps, stripped HTML).
     - **Storage:** Redis / Supabase table `demo_preview_drafts (id text primary key, payload jsonb, created_at timestamptz, expires_at timestamptz)` with **24-hour TTL** auto-cleanup.
     - **Response:** `{ id: "a7k9m2", url: "https://menu.mot7km.store/ar/preview/a7k9m2", expiresAt: "..." }`.
   - `GET /api/public/preview-drafts/[id]`
     - Returns normalized `LivePreviewPayload` or `404` if expired (renders friendly fallback CTA to create a new preview).
2. **Route in `mot7km-web`:**
   - `app/[locale]/preview/[draftId]/page.tsx` (`robots: { index: false, follow: false }`).
   - Fetches draft server-side or client-side, renders the exact `<PreviewSandboxClient initialPayload={draft} standalone />` with a slim dismissible top pill (`"معاينة تجريبية مؤقتة • اعتمد المنيو عبر واتساب"`).
3. **UX in `mot7km.store/demo`:**
   - Button: **"افتح المنيو على موبايلك (QR)" / "Open on Your Phone (QR)"**.
   - Opens a clean Obsidian modal showing:
     - Crisp scannable SVG QR code (`menu.mot7km.store/ar/preview/<draftId>`).
     - Copy shareable link button (so a restaurant manager can send it to their business partner on WhatsApp!).
     - Direct WhatsApp CTA carrying `draftId` so Mot7km's onboarding team receives the exact colors, template, logo, and dishes the owner already built!

---

## 4. Security & Abuse Guardrails

- **No Persistent User Data:** Ephemeral drafts auto-expire after 24 hours and are excluded from search indexing (`noindex, nofollow`).
- **XSS & Content Sanitization:** All user text rendered strictly as React text nodes; `logoDataUrl` validated to start with `data:image/(png|jpeg|webp);base64,` and capped at `50 KB`.
- **Origin Enforcement:** `postMessage` listeners verify exact origin allowlist (`https://mot7km.store`, `https://www.mot7km.store`, `https://menu.mot7km.store`, and `http://localhost:*` in dev).
- **Zero Analytics Pollution:** Preview tenant ID (`__preview__`) never posts to `/api/public/menu/*/events` or `/api/public/referrals/click`.

---

## 5. Implementation Checklist (When Ready for Phase 2)

- [ ] Receive & audit `generateColorPalette` source code from Mot7km Mobile App.
- [ ] Port `generateColorPalette` to TypeScript with unit tests verifying identical 11-token Light/Dark outputs against mobile fixtures.
- [ ] Connect Canvas logo pixel extractor in `mot7km-landing/src/components/demo/LiveMenuStudio.tsx`.
- [ ] Add `POST/GET /api/public/preview-drafts` endpoint with rate limiting + 24h TTL.
- [ ] Add `mot7km-web/app/[locale]/preview/[draftId]/page.tsx` standalone mobile route.
- [ ] Add `"جرّبه على موبايلك (QR)"` modal + WhatsApp onboarding handoff carrying `draftId`.
