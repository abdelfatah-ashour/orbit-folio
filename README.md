# Orbit Folio

Orbit Folio is a concept portfolio for **Orbit**, a fictional design studio for identities, products and places. Orbit, its team, its clients and all nineteen projects are invented. Any resemblance to real organisations is coincidental. There are no photographs: every project cover is generated in the browser from the project's colour and discipline.

## Run

Requires Node 20.18.1 or newer.

```sh
npm ci
npm run dev      # local development
npm run build    # production build
npm run start    # serve the static export in out/
```

## What's on the page

- **Project orbit.** All nineteen projects sit on an elliptical orbit. Previous and next buttons, or a click on any visible tile, turn the orbit to that project along the shortest path (GSAP). The orbit tilts with the pointer and resets when the pointer leaves. A live region announces the featured project, its client, role, year and its position out of 19.
- **Project sheet.** A native modal `<dialog>` with a labelled title, a generated cover, the brief, a "Next project" control and a close button. Escape or a backdrop click closes it, and focus returns to whatever opened it.
- **Index of work.** Discipline filters (`aria-pressed`) with per-filter counts, grid and list layouts, and an empty state for disciplines with nothing published yet (Sound).
- **How we work.** A single-open accordion of studio capabilities, with the first item open by default.
- **Lab.** Five covers on a canvas that cycle through three arrangements (scatter, stack, line). Each card opens the project sheet.
- **Contact.** Copies `hello@orbit.example` to the clipboard and reports success or failure in a status message. The address uses a reserved example domain.
- Lenis smooth scrolling and the orbit intro are both skipped under `prefers-reduced-motion`. The page also has a skip link, visible focus rings and a mobile menu.

## Structure

```
app/
  layout.tsx            fonts (Archivo + Martian Mono via next/font), metadata
  page.tsx              renders <Studio />
  icon.svg              favicon
  globals.css           base, primitives and section styles
  styles/tokens.css     all design tokens (Tailwind @theme static)
  data/projects.ts      fictional projects, disciplines, capabilities, studio info
  lib/generative.ts     seeded random, colour mixing, monograms
  lib/motion.ts         reduced-motion helpers, Lenis hook, scroll lock
  components/
    Studio.tsx          client shell: featured project, dialog, focus return
    SiteHeader.tsx      brand, status, primary nav, mobile menu
    OrbitBrowser.tsx    hero orbit browser
    ProjectCover.tsx    generative SVG cover per discipline
    ProjectDialog.tsx   modal project sheet
    WorkIndex.tsx       filters, grid/list, empty state
    PracticeSection.tsx capability accordion
    LabCanvas.tsx       rearrangeable canvas
    ContactSection.tsx  copy-to-clipboard contact
    SiteFooter.tsx
```

## Design tokens

`app/styles/tokens.css` holds every token: graphite surfaces with one lime accent, the type scale, spacing, radii, borders, shadows, motion durations and easings, the focus ring, and hover, press, selected, disabled, loading, empty, success and error states. All text colours meet WCAG AA on every surface. The measured ratios are noted next to each colour.

## Verify

```sh
npm run typecheck
npm run build
npx playwright test
```

Playwright runs installed Google Chrome against the production server on port 3104. At 1440×1000 and 390×844 it walks the full flow: skip link, orbit navigation and tilt, the project sheet and focus return, filters, the empty state, grid and list views, the accordion, lab arrangements, the mobile menu, and clipboard success and failure. It also checks that the page has no horizontal overflow, no console or page errors, no external links and no raster images. A separate test confirms the reduced-motion path. The run writes `public/preview.png` and `docs/mobile-preview.png`.

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`, which builds a static export (`output: 'export'`) and publishes `out/` to GitHub Pages at https://abdelfatah-ashour.github.io/orbit-folio/. The workflow passes the Pages sub-path in as `PAGES_BASE_PATH`; local builds leave it empty and run from the root.
