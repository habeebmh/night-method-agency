# Night Method site-wide redesign

## Intent

Habeeb asked for the whole site to be redone with the `frontend-design` skill, not only the EPK. In his words it should look "beautiful, professional, eye-catching" and follow the skill's design patterns and principles. The readers are promoters, bookers and press (see `PRODUCT.md`). The job of every page is to get them to a booking inquiry.

## Goals

- One design language on every page: homepage `/`, EPK `/habeeb`, 404, header, footer, mobile menu.
- Photography leads. The first screen of each page is one wide photograph with the title on its quiet area.
- The EPK reads as a booker's fact sheet. "Book Habeeb" is reachable from every screen of it.
- Passes the `frontend-design` end check: reduced motion, keyboard, phone and desktop widths in a real browser.

## Non-goals

- The PDF press kit (`scripts/generate-habeeb-epk-pdf.mjs`, `functions/src/epkPdf.js`) keeps its layout.
- No change to Cloud Functions, the audience stats API, routes or URLs.
- No deploy. The work stays on branch `redesign/site-wide` until Habeeb merges it.

## Anti-goals

- Changing a fact. Every credit, stat, quote, link, email address and bio sentence stays word for word. Section headings may be reworded; claims may not be added.
- Template tells the taste skill lists: eyebrows, uppercase mono labels, card trios, badges, glow, 01/02 numbering, decorative rules, routine arrows on buttons, accent italics, serif faces, violet or neon as a design colour.

## Approaches considered

1. **Restyle in place.** Keep the current layout and swap colours and fonts. Cheapest, but the layout is the old kit's and the result would still read as the same site.
2. **Fresh draw with the taste skill, rebuilt in the existing React components (chosen).** The skill's `style.mjs` draw sets the opening, type and page sequence. Components and data files stay, their markup and CSS are rewritten. Chosen because Habeeb asked for a redo that follows the skill, and the site is small (two pages, about 1,200 lines of CSS).
3. **Rebuild as static HTML from the skill's starter.** Closest to the skill's own output, but it throws away the router, the live audience stats client and the PDF fallback logic.

## Direction (from the skill, with the principles applied)

Draw: `style.mjs site … --media photo --from portrait,manifest,feature,horizon,cinema --start --story` returned **horizon**, seed `2233540740`, position mid-right. Files are in `.taste-skill/start/horizon-mid-right/` and `.taste-skill/story/horizon/`.

- **Opening.** One full-bleed wide photograph. Title halfway down the right side, right-aligned, one short paragraph under it, one action under that. On phones the photo sits on top and the text block below it on the page colour.
- **Type.** Familjen Grotesk variable (the face the draw dealt), self-hosted through `@fontsource-variable/familjen-grotesk`. Titles weight 635, tracking -0.024em, line-height 0.99. Body 400.
- **Colour, taken from the photographs.** Built in OKLCH (design rule 3).
  - `--night: oklch(0.17 0.035 262)` page ground, from the jersey and the club shadows
  - `--night-raised: oklch(0.22 0.04 262)` raised surface (design rule 8: depth by lightness)
  - `--paper: oklch(0.95 0.01 262)` light ground, from the open sky in the live photo
  - `--ink: oklch(0.96 0.008 262)` text on night; `--ink-paper: oklch(0.2 0.035 262)` text on paper
  - `--muted: oklch(0.76 0.025 262)` on night; `--muted-paper: oklch(0.42 0.03 262)` on paper
  - `--signal: oklch(0.68 0.19 28)` the one accent, from the neon sign in the booth photo. Used only on the primary action of a view and on focus rings.
  - `--line: oklch(1 0 0 / 0.14)` on night; `oklch(0 0 0 / 0.14)` on paper (design rule 2)
- **Button.** The draw's `.ts-button`: square-ish (radius .16em), solid fill with an offset outline that shifts on hover and presses on click. Primary uses `--signal` fill with `--night` label. Secondary uses the current text colour as outline only.
- **Rhythm.** Night ground for most sections, paper ground for two sections midway on each page, so the scale and tone change once (the skill's "change scale midway").
- **Motion budget.** The opening enters once on load (opacity and a 12px rise, 500ms, `cubic-bezier(0.16, 1, 0.3, 1)`). Photos that are links zoom 1.03 inside their frame on hover. Buttons step and press. One authored moment per page: the draw's `reframe` scroll transition on one photograph. Nothing else moves on scroll. Under `prefers-reduced-motion: reduce` everything is at its end state.
- **Where a principle overrides the draw.** The draw puts the menu inside the opening, bottom right. Jakob's law (principle 19) wins: the brand stays top left and the links top right in a fixed header, as on the current site.

## Homepage sections (eight)

Copy comes from `src/data/home.ts` and the current components unless marked new.

1. **Opening.** `stage.webp`. h1 "Artist management." The existing hero paragraph. Action "Email Night Method" (mailto).
2. **Artists.** h2 "Artists at Night Method." Two equal views of Habeeb side by side (`habeeb-headphones-retouched.webp`, `booth.webp`), name, "Electronic artist and DJ. Dallas, Texas.", genres line, link "See artist profile" to `/habeeb`. Both photos link to `/habeeb`.
3. **Press kit.** One deliverable shown whole: `habeeb-live-retouched.webp` with the `reframe` transition, h2 "Habeeb's press kit." (new heading), actions "Open the press kit" (to `/habeeb`) and "Download press kit" (PDF).
4. **Development** (paper). h2 "A small room for serious momentum." The existing development paragraph, `duo.webp`.
5. **Services** (paper). h2 "The work behind the artist." The four services as rows: label left, text right. No icons.
6. **Private work.** h2 "Select artists. Limited disclosure." Existing paragraph and the three items as a plain list.
7. **What to send.** h2 "Send the music. Tell us what's next." The four things to include (links, timeline, city, what needs managing) as a list.
8. **Contact.** "We read everything, reply when there is a fit, and keep details off the public site." The email address in text and the action "Email Night Method".

Nav anchors `#services`, `#roster`, `#contact` keep working.

## EPK sections (eight)

Copy from `src/data/habeeb.ts` and the current `src/components/habeeb/*`.

1. **Opening.** `habeeb-live-retouched.webp`, title "Habeeb" set on the open sky in `--ink-paper`, the role and genre lines, action "Book Habeeb".
2. **Snapshot.** The fact list (city, role, genres, Breakaway Dallas 2026) at reading size.
3. **Bio.** The one-paragraph bio beside `habeeb-portrait-retouched.webp`.
4. **Sound** (paper). The three sound descriptors and the listen and follow links.
5. **Audience** (paper). The four live stats. The loading, error and stale states of `AudienceStats.tsx` stay.
6. **Press.** The six quotes with source names and the English translations.
7. **Photos.** Portrait and live photographs in a grid, with the existing "Media Photos" link.
8. **Booking.** The existing booking copy, "Email Night Method", "Contact the agency", "Download press kit".

The EPK header keeps "Night Method" top left and adds a "Book Habeeb" button beside the PDF button, so the booking action is on screen at every scroll position.

## Constraints

- React 19, Vite 8, TypeScript strict, CSS modules, existing ESLint config. No new libraries except the font package.
- The old 2.5 kit under `public/assets/taste` and its hooks in `index.html` and `src/App.tsx` are removed. The kit's source is not installed on this machine, so it cannot be maintained.
- No frontend test runner exists in this repo and this work does not add one. Verification is `npm run lint`, `npx tsc -b`, `npx vite build`, the skill's `look.mjs`, and a browser check at 390 and 1440 wide. (`npm run build` is not used for checks because it regenerates the PDF.)
- Contrast 4.5:1 for all text. Targets 44 by 44 on touch.

## Left to the builder

Exact spacing, grid proportions, crops and `object-position` per photo, and how the photo grid on the EPK is arranged.

## Homepage revision (2026-12-25)

The homepage now has four sections, in this order:

1. Opening. "Artist management and bookings." with one button, "Email Night Method".
2. Bookings. What to send for a club night or festival. Type only, no photo.
3. Labels and press. Two rows: releases and press.
4. Contact. The email address for bookings, press and label inquiries.

The reason: readers are labels and bookers, and the owner wants no artist named or shown on the homepage.
