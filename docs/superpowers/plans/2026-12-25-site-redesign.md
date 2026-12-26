# Night Method Site-Wide Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the look and layout of every page of nightmethodagency.com to the direction in the spec, without changing any fact or URL.

**Architecture:** Existing React components and data files stay. Global tokens move to `src/index.css`; each page keeps one CSS module. The old taste 2.5 kit is removed and replaced by plain CSS plus one small scroll transition script.

**Tech Stack:** React 19, Vite 8, TypeScript, CSS modules, `@fontsource-variable/familjen-grotesk`.

**Spec:** `docs/superpowers/specs/2026-12-25-site-redesign-design.md`

## Global Constraints

- Every fact, credit, stat, quote, link, email and bio sentence stays word for word. Only headings named in the spec change.
- Colours are the spec's OKLCH tokens, exact values. `--signal` only on a view's primary action and focus rings.
- Type: Familjen Grotesk variable; titles weight 635, tracking -0.024em, line-height 0.99; body 400.
- Never: eyebrows, uppercase mono labels, card trios, badges, glow, 01/02 numbering, decorative rules, arrow icons on buttons, italics for accent, serif, violet or neon design colours.
- Motion: only `transform`, `opacity`, `clip-path`. Under `prefers-reduced-motion: reduce` everything rests at its end state. Content is visible without script.
- Text contrast at least 4.5:1. Touch targets at least 44 by 44 CSS px. Full-height sections use `min-height: 100vh; min-height: 100dvh`.
- No narrative comments in code. No new libraries besides the font package. Do not run `npm run build` or `npm run deploy` (they regenerate the PDF and ship). Do not start a dev server.
- Check with: `npm run lint`, `npx tsc -b`, `npx vite build`. All three must exit 0.
- Do not touch `functions/`, `scripts/`, `public/*.pdf`, `src/services/`, `src/audienceStats.*`, `src/data/habeeb.ts`.

## Review Focus

- A long word or a 320px-wide phone: no sideways scroll, no text under the fixed header.
- Audience stats API slow or failing: the EPK audience section keeps its loading and error text and its layout does not jump.
- Keyboard only: skip link first, visible focus ring on every link and button, mobile menu opens, closes on Escape and returns focus.
- Reduced motion on: opening and the reframe photo are fully visible and still.
- JavaScript transition script fails to load: the reframe photo shows complete and static.

---

### Task 1: Foundation (tokens, font, header, footer, button, kit removal)

**Files:**
- Modify: `package.json`, `package-lock.json` (add `@fontsource-variable/familjen-grotesk`)
- Modify: `src/main.tsx` (import the font CSS), `src/index.css`, `index.html`, `src/App.tsx`
- Modify: `src/components/layout/Layout.module.css`, `SiteHeader.tsx`, `EpkHeader.tsx`, `Footer.tsx`, `MobileMenu.tsx`
- Modify: `src/components/shared/BrandButton.tsx`, `BrandButton.module.css`
- Delete: `public/assets/taste/`, `public/assets/fonts/onest-*.woff2`

**Interfaces:**
- Produces, in `src/index.css` `:root`: `--night`, `--night-raised`, `--paper`, `--ink`, `--ink-paper`, `--muted`, `--muted-paper`, `--signal`, `--line`, `--line-paper`, `--gut`, `--nav`, `--ease: cubic-bezier(0.16, 1, 0.3, 1)`, `--font: 'Familjen Grotesk Variable', system-ui, sans-serif`.
- Produces global classes: `.wrap` (kept), `.on-paper` (sets `background: var(--paper)`, `color: var(--ink-paper)` and remaps `--muted` and `--line` to the paper values for descendants), `.title-xl`, `.title-l`, `.title-m` (the three title sizes), `.lede` (large paragraph), `.skip-link` (kept).
- Produces `BrandButton` props: existing anchor props plus `variant?: 'primary' | 'secondary'` (default `'primary'`). Markup and behaviour follow `.ts-button` in `.taste-skill/start/horizon-mid-right/opening.css`, scoped to the module.
- Keeps until Task 3: the old `--p-*`, `--bg`, `--action*`, `--accent`, `--font-display`, `--font-text`, `--r-btn`, `--btn-h` variables as aliases pointing at the new tokens, so the untouched EPK page still renders.

- [ ] **Step 1:** `npm install @fontsource-variable/familjen-grotesk`; import `@fontsource-variable/familjen-grotesk` in `src/main.tsx` above `./index.css`.
- [ ] **Step 2:** Rewrite `src/index.css` with the tokens and classes above. Keep the reset, `:focus-visible` (2px `--signal`, offset 4px), `.skip-link`, the print rules and the reduced-motion rule. Remove the `data-moment` and `data-scroll-photo` rules.
- [ ] **Step 3:** `index.html`: remove the `m-enter` script, the `motion.css` link, the Onest preload and the `data-type data-radius data-buttons data-motion` attributes and the `page-type` and `site-kind` metas; set `theme-color` to `#0b1220`.
- [ ] **Step 4:** `src/App.tsx`: delete the first `useEffect` (the motion and moments loader). Keep the title and meta effect unchanged.
- [ ] **Step 5:** Header: brand "Night Method" as text only, top left (drop the `RadioTower` mark); links top right; fixed, `--night` at 0.82 alpha is not allowed (no glass) so use solid `--night` with a `--line` bottom border. Mobile menu keeps its `<details>` behaviour; replace the `+`/`−` pseudo-content with the words "Menu"/"Close" in the summary.
- [ ] **Step 6:** Footer: one row, agency name left, domain right, on `--night-raised`.
- [ ] **Step 7:** Rewrite `BrandButton` per the interface. Primary: `--signal` fill, `--night` label. Secondary: transparent fill, 1.5px `currentColor` outline. Hover shifts the fill -1px,-1px; active +1px,+1px, 90ms. Minimum height 48px.
- [ ] **Step 8:** Delete `public/assets/taste` and the Onest files; `grep -rn "taste/\|onest\|data-moment\|data-scroll-photo\|data-enter" src index.html` must print only lines inside `src/components/home` and `src/components/habeeb` (those are rewritten in Tasks 2 and 3).
- [ ] **Step 9:** Run `npm run lint && npx tsc -b && npx vite build`. Expected: all exit 0.
- [ ] **Step 10:** Commit: `git add -A && git commit -m "Redesign foundation: tokens, type, header, footer, button"`.

### Task 2: Homepage

**Files:**
- Modify: `src/pages/HomePage.tsx`, `src/data/home.ts`
- Modify: `src/components/home/HomeHero.tsx`, `RosterSection.tsx`, `ImageSegment.tsx`, `ServicesSection.tsx`, `ContactSection.tsx`, `HomeSections.module.css` (full rewrite)
- Create: `src/components/home/PressKitSection.tsx`, `PrivateWorkSection.tsx`, `BriefSection.tsx`
- Create: `src/components/shared/ReframePhoto.tsx`, `ReframePhoto.module.css`

**Interfaces:**
- Consumes: Task 1 tokens, global classes and `BrandButton` (`variant`).
- Produces: `ReframePhoto({ src, srcSet, sizes, width, height, alt }: ReframePhotoProps)`. A tall wrapper (180vh on desktop, plain image under 760px and under reduced motion) with a sticky 100dvh frame; the image starts at `scale(2.25)` and ends at `scale(1)` as the wrapper scrolls through, eased `t*t*(3-2t)` (the mechanism in `.taste-skill/story/horizon/transition.js`). Implemented with a scroll listener throttled by `requestAnimationFrame` in a `useEffect`; without script or under reduced motion the image is at `scale(1)`. Task 3 reuses it.
- Section order and content: spec "Homepage sections (eight)". Section ids: `#roster` on section 2, `#services` on section 5, `#contact` on section 8.

- [ ] **Step 1:** `src/data/home.ts`: remove the `lucide-react` imports and the `icon` field from `services`; remove `eyebrow` and the unused first and third `imagePanels`; add `export const briefItems = ['Links', 'Timeline', 'City', 'What needs managing']`. `rosterTags` stays.
- [ ] **Step 2:** `HomeHero`: the `ts-horizon` grid from `.taste-skill/start/horizon-mid-right/opening.css` (columns `2fr 1fr 3fr`, title in the right column, vertically centred; phone layout per its `max-width: 760px` block) without the in-hero menu. Photo `stage.webp` full bleed, `fetchPriority="high"`, a gradient scrim `linear-gradient(90deg in oklch, transparent 35%, var(--night) 100%)` at 0.7 opacity under the text so the paragraph passes 4.5:1. h1 keeps `id="main-content" tabIndex={-1}`. Button label "Email Night Method". Entrance: text block fades and rises 12px once, 500ms, `--ease`.
- [ ] **Step 3:** Sections 2 to 8 per the spec. Sections 4 and 5 carry `.on-paper`. Section 3 uses `ReframePhoto`. Section 3 is `<section id="press-kit" data-signature data-own>` (the taste gate reads these two attributes). Photos that link zoom to 1.03 inside an `overflow: hidden` frame on hover, 300ms.
- [ ] **Step 3b:** In `src/index.css` add `.on-paper :focus-visible { outline-color: var(--ink-paper); }`. The `--signal` ring is 2.71:1 on `--paper`, under the 3:1 a focus indicator needs, so on paper the ring is ink. This is a recorded departure from the spec's signal-ring rule.
- [ ] **Step 4:** Every section fits between 320px and 1920px wide with no horizontal scroll; under 760px all multi-column layouts stack, text first (except the opening, photo first).
- [ ] **Step 5:** Run `npm run lint && npx tsc -b && npx vite build`. Expected: all exit 0. `grep -rn "data-moment\|data-scroll-photo\|ArrowUpRight" src/components/home src/pages/HomePage.tsx` prints nothing.
- [ ] **Step 6:** Commit: `git add -A && git commit -m "Redesign homepage"`.

**Checkpoint after Task 2:** the main session shows the homepage to Habeeb in the browser at 1440 and 390 wide and waits for his word before Task 3.

### Task 3: EPK page

**Files:**
- Modify: `src/pages/HabeebEpkPage.tsx`, `src/components/layout/EpkHeader.tsx`
- Modify: `src/components/habeeb/*.tsx`, `HabeebSections.module.css` (full rewrite)
- Create: `src/components/habeeb/PhotosSection.tsx`
- Modify: `src/index.css` (remove the alias variables kept in Task 1)

**Interfaces:**
- Consumes: Task 1 tokens and `BrandButton`; Task 2 `ReframePhoto`.
- Section order and content: spec "EPK sections (eight)". `AudienceStats.tsx` keeps its data flow, states and text; only class names and markup around them change.

- [ ] **Step 1:** Opening on `habeeb-live-retouched.webp`: title "Habeeb" in `--ink-paper` on the sky, upper right; role and genre lines; "Book Habeeb" primary button. No scrim over the sky; check 4.5:1 for the small lines and move them onto the page colour below the photo if they fail.
- [ ] **Step 2:** Sections 2 to 8 per the spec. Sections 4 and 5 carry `.on-paper`. Section 7 uses `ReframePhoto` for its lead photo, then a grid of the remaining photographs with no repeated photo on the page.
- [ ] **Step 3:** `EpkHeader`: "Night Method" left; right side "Book Habeeb" (primary, links to the booking section id) and the existing PDF button (secondary) with its fallback logic unchanged.
- [ ] **Step 3b:** `src/components/shared/ApiSpinner.module.css`: replace the lime colours with `currentColor`.
- [ ] **Step 4:** Remove the alias variables from `src/index.css`; `grep -rn "var(--p-\|--font-display\|--font-text\|--r-btn\|--btn-h" src` prints nothing.
- [ ] **Step 5:** Run `npm run lint && npx tsc -b && npx vite build`. Expected: all exit 0.
- [ ] **Step 6:** Commit: `git add -A && git commit -m "Redesign Habeeb EPK page"`.

### Task 4: 404 page, cleanup and polish

**Files:**
- Modify: `src/pages/NotFoundPage.tsx`, `src/components/layout/Layout.module.css`
- Delete: unused images and CSS found by the check below; `src/assets/hero.png`, `react.svg`, `vite.svg` if unreferenced

- [ ] **Step 1:** 404 on `--night`: the existing three lines of copy, title at `.title-xl`, one primary button, same header and footer as the homepage.
- [ ] **Step 2:** For each file in `public/images` (not `public/images/pdf`), `grep -rn "<filename>" src index.html functions scripts`; delete files with no hit.
- [ ] **Step 2b:** Delete `scripts/check-motion-lifecycle.cjs` and `scripts/scroll-reveal-probe.js` (they test the removed kit loader; neither is in `package.json`). This is the one exception to the do-not-touch rule for `scripts/`.
- [ ] **Step 3:** Run `impeccable polish` on both pages and apply its findings that do not conflict with the spec.
- [ ] **Step 4:** Run `npm run lint && npx tsc -b && npx vite build`. Expected: all exit 0.
- [ ] **Step 5:** Commit: `git add -A && git commit -m "Redesign 404 page and remove unused assets"`.
