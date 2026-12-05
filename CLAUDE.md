# CLAUDE.md — Frontend Website Rules

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.

## Reference Images
- If a reference image is provided: match layout, spacing, typography, and color exactly. Swap in placeholder content (images via `https://placehold.co/`, generic copy). Do not improve or add to the design.
- If no reference image: design from scratch with high craft (see guardrails below).
- Screenshot your output, compare against reference, fix mismatches, re-screenshot. Do at least 2 comparison rounds. Stop only when no visible differences remain or user says so.

## Local Server
- **Always serve on localhost** — never screenshot a `file:///` URL.
- Start the dev server: `npm run dev` (Astro dev server at `http://localhost:3000`, port set in `astro.config.mjs`)
- Start it in the background before taking any screenshots.
- If the server is already running, do not start a second instance.
- Production build: `npm run build` (outputs to `dist/`), preview it with `npm run preview`.

## Screenshot Workflow
- Puppeteer is a devDependency. `screenshot.mjs` uses the system Chrome/Edge automatically (or `PUPPETEER_EXECUTABLE_PATH` if set).
- **Always screenshot from localhost:** `node screenshot.mjs http://localhost:3000`
- Screenshots are saved automatically to `./temporary screenshots/screenshot-N.png` (auto-incremented, never overwritten).
- Optional label suffix: `node screenshot.mjs http://localhost:3000 label` → saves as `screenshot-N-label.png`
- `screenshot.mjs` lives in the project root. Use it as-is.
- After screenshotting, read the PNG from `temporary screenshots/` with the Read tool — Claude can see and analyze the image directly.
- When comparing, be specific: "heading is 32px but reference shows ~24px", "card gap is 16px but should be 24px"
- Check: spacing/padding, font size/weight/line-height, colors (exact hex), alignment, border-radius, shadows, image sizing

## Output Defaults
- Stack: **Astro + React + Tailwind CSS v4** (via `@tailwindcss/vite`). No Tailwind CDN.
- Pages live in `src/pages/` (`index.astro`), the HTML shell in `src/layouts/BaseLayout.astro`.
- Static sections are Astro components in `src/components/*.astro`.
- Anything interactive (state, event handlers) is a React component in `src/components/react/*.tsx`, used as an island with a `client:*` directive (`client:load` above the fold, `client:visible` below).
- Brand tokens (colors `cbp-*`, fonts `font-heading` / `font-body`) and shared component classes (`.btn-primary`, `.reveal`, etc.) are in `src/styles/global.css`. Custom classes go inside `@layer components` so Tailwind utilities can still override them.
- Local images go in `src/assets/` and are rendered with Astro's `<Image />` (or `getImage()` when passing to React).
- Placeholder images: `https://placehold.co/WIDTHxHEIGHT`
- Mobile-first responsive
- `legacy/` holds the original single-file site for reference only — do not edit or serve it.

## Content & Data (editable without touching the design)
- Site map: `/` (summary + finder), `/servicios`, `/exportar`, `/importar`, `/zona-libre-colon` (includes the ZLC test; `/herramientas/zona-libre-colon` redirects there via `astro.config.mjs`), `/hub` (buyers book a call from there; there is no buyer quote tool), `/hub/postula-tu-producto`, `/nosotros`, `/contacto`, plus `/herramientas/pre-diagnostico-exportacion` and `/herramientas/costo-importacion`.
- `src/data/site.ts` — email, WhatsApp number, booking URL, page routes (`PAGES`) and tool routes (`TOOLS`).
- `src/data/processes.ts` — the step-by-step routes (export, import, ZLC, Hub producer/buyer) shown by `ProcessRoute.tsx`. `src/data/faqs.ts` — FAQs per page (also emitted as FAQPage JSON-LD).
- "Agendar" (`scheduleService` in `src/lib/contact.ts`) goes to `/contacto#formulario-contacto` with the service and note pre-filled (or to `bookingUrl` if set).
- Hero video: `public/video/proceso-comercio-exterior-{720,480}.mp4` + poster, a montage of 7 clips (Mixkit free license) built with ffmpeg. `HeroVideo.tsx` just plays it muted in a loop, with no controls or chapter bar (the client asked to remove them); with "reduce motion" on it stays on the poster.
- `src/data/services.ts` — the 7 services (name, includes, duration, price) + the "¿Cuál servicio necesito?" situations. `null` price/duration renders "Cotización a medida" / "Según alcance".
- `src/data/export-check.ts`, `import-costs.ts`, `zlc.ts` — questions, reference rates and ZLC figures for each tool.
- `src/data/clients.ts` — client logos in the home "Marcas con las que hemos trabajado" band (`ClientLogos.astro`). Originals live in `logos/`; `npm run logos` (`scripts/build-client-logos.mjs`) turns them into white transparent PNGs in `src/assets/clients/`.
- `src/lib/leads.ts` — every form posts here; set `PUBLIC_LEADS_ENDPOINT` in `.env` (see `.env.example`).
- Search the code for `PENDIENTE` to find values the CrossBorder team still has to confirm.
- Sample report PDF: edit `scripts/sample-report/report.html`, then `npm run report` (writes `public/descargas/…pdf` and the page previews in `src/assets/report/`). Favicons: `npm run icons`.
- Photos live in `src/assets/photos/` (free Unsplash license). Team/gallery photos are stand-ins until real ones are provided.
- Brand colors follow `brand_assets/Brand Guidelines` exactly (#2BB04A, #4FD063, #C9A635, #000000, #808080). Raleway ships with old-style numerals: keep `font-variant-numeric: lining-nums` (set on `body`).

## Brand Assets
- Always check the `brand_assets/` folder before designing. It may contain logos, color guides, style guides, or images.
- If assets exist there, use them. Do not use placeholders where real assets are available.
- If a logo is present, use it. If a color palette is defined, use those exact values — do not invent brand colors.
- The logos used by the site are copied into `src/assets/brand/` so Astro can optimize them.

## Visual Direction (agency look, not "AI template")
Reference: Khaoscore projects (Almabro, Proyecto E, Hotel Zulevar in `D:\Empresas\Khaoscore\Clientes`).
- Full-bleed photography in a rounded inset frame (hero, tool headers); real photos carry the page.
- Headlines in one tone (no light/green second line). The only accent is the brand swoosh underline (`.mark`) in the hero.
- Raleway for headings only; Montserrat for labels, buttons and UI (brand book).
- Rectangular 6px buttons, no glow, no icons except WhatsApp. Text links are underlined (`.link-arrow`).
- No pills/chips, no floating badges over photos, no numbered section labels, no letter-spaced eyebrows, no outline numerals, no icon-in-a-box tiles, no glassmorphism.
- Structure with hairlines (`border-cbp-line`, `border-cbp-ink` for section tops) instead of shadowed cards. Shadows only on things that float (dropdown, tool panels, paper mock-ups).
- Brand graphic: the isotipo arrow (`Swoosh.astro`), used sparingly (green stats band).
- Flat backgrounds: white / `cbp-paper` / `cbp-night`; one `cbp-bright` band. No decorative radial blobs.

## Anti-Generic Guardrails
- **Colors:** Never use default Tailwind palette (indigo-500, blue-600, etc.). Pick a custom brand color and derive from it.
- **Shadows:** Never use flat `shadow-md`. Use layered, color-tinted shadows with low opacity.
- **Typography:** Never use the same font for headings and body. Pair a display/serif with a clean sans. Apply tight tracking (`-0.03em`) on large headings, generous line-height (`1.7`) on body.
- **Gradients:** Layer multiple radial gradients. Add grain/texture via SVG noise filter for depth.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states. No exceptions.
- **Images:** Add a gradient overlay (`bg-gradient-to-t from-black/60`) and a color treatment layer with `mix-blend-multiply`.
- **Spacing:** Use intentional, consistent spacing tokens — not random Tailwind steps.
- **Depth:** Surfaces should have a layering system (base → elevated → floating), not all sit at the same z-plane.

## Hard Rules
- Do not add sections, features, or content not in the reference
- Do not "improve" a reference design — match it
- Do not stop after one screenshot pass
- Do not use `transition-all`
- Do not use default Tailwind blue/indigo as primary color
