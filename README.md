# mihirpanchal.dev

Portfolio of Mihir Panchal: **React 19 · TypeScript · Vite**, custom isometric SVG illustrations, an animated canvas hero,
and a **Cloudflare Worker** that serves the site and delivers the contact form through Cloudflare Email Service.

## Quick start
```bash
npm install
PORTFOLIO_EMAIL=you@yourinbox.com npm run configure   # fills your address into wrangler.jsonc + .env.local (see docs/CLOUDFLARE_EMAIL.md)
npm run dev          # http://localhost:5173
npm test             # contact-endpoint unit tests
npm run typecheck    # site + worker
npm run build        # type-check + production build to dist/
npm run deploy       # build + wrangler deploy
```
Resume: replace `public/resume/Mihir_Panchal_Resume.pdf` whenever you update it.

## One site, three layouts (not one design shrunk)
`useViewport()` picks **phone / tablet / desktop** and components render genuinely different compositions:

| | Phone (< 720px) | Tablet (720–1099px) | Desktop (≥ 1100px) |
|---|---|---|---|
| Navigation | Bottom app dock + menu sheet | Menu sheet | Top bar, inline links |
| Journey | Single column, sticky year scrubber, collapsible detail | Rail left, art + story side by side | Centre rail, alternating, year type behind art + parallax |
| Projects | Scrollable tab row, one project at a time | Tab row, details in two columns | Tab row, diagram beside details |
| Skills | Category tabs, one panel at a time | Editorial rows | Editorial rows with sticky titles |

Also: `100svh`, safe-area insets (notch / home bar), 48px touch targets, 16px+ form inputs (no iOS zoom),
hover effects only for fine pointers, `prefers-reduced-motion` and dark-mode support.

## Where things live
```
src/
  data/        profile.ts · journey.ts · projects.ts · skills.ts · education.ts (study + work periods)   ← edit content here
               techLogos.generated.ts (official brand paths, generated)
  components/  layout · hero · about · journey · illustrations · projects · glyphs · toolbox · contact · ui
  hooks/       useViewport · useInView · useScrollSpy · useScrollEffects · useCountUp
  lib/         iso.ts (isometric drawing kit) · contactApi.ts
  styles/      tokens.css (colours, type scale, spacing) · base.css
worker/        index.ts · contact.ts · types.ts · contact.test.ts
scripts/       configure.mjs · generate-tech-logos.mjs · export-illustrations.ts
public/        illustrations/*.svg (standalone exports) · resume/ · favicon · og.png · robots/sitemap
docs/          CLOUDFLARE_EMAIL.md
```

## Design system in brief
- **Type**: Space Grotesk (display), Inter (body), IBM Plex Mono (metadata). Oversized hero, outlined year numerals, big metric figures.
- **Colour**: the supplied palette as CSS variables in `styles/tokens.css`; mostly light surfaces, plum for actions and key labels, violet for illustration detail.
- **Icons**: Lucide (via `react-icons/lu`) for UI only. Technology marks are official brand logos (Simple Icons, Font Awesome Brands, VS Code icons)
  extracted to plain SVG paths by `npm run generate:logos`. Tools without an official mark stay text-only; nothing is faked.
- **Illustrations**: `lib/iso.ts` is a small isometric kit (box, sphere, planes) so all five scenes share geometry, lighting and palette.
  Colours are CSS variables with fallbacks, so they follow the theme *and* work as standalone files. `npm run export:illustrations`
  rewrites `public/illustrations/*.svg`.
- **Motion**: staged hero entrance, animated lattice backdrop (paused off-screen, static for reduced motion), scroll-drawn timeline,
  assembling illustrations, count-up stats, logo marquee, flowing architecture diagrams. Everything respects reduced motion.

## Content notes
- Experience, education, skills and project facts come from your resume; every metric carries its qualifier (e.g. "in evaluation").
- 2025 is deliberately absent from the timeline: the resume has no dated 2025 milestone. Add one in `data/journey.ts` when there is one.
- PulseChat and Plant Disease Detection were carried over from the previous site; their GitHub links point to your profile until you set repo URLs in `data/projects.ts`.
- Optional fox brand mark: drop `fox.svg` into `src/assets/brand/`.
- Spelling of the employer is "AllState" as on the resume; adjust `data/journey.ts` and `profile.ts` if it should read "Allstate".

## What updates itself, and what does not

Updates on its own (computed from today's date in the visitor's browser):
- About: "Building software professionally" (summed from the work periods in `src/data/education.ts`) and the Canada clock (ticks every second).
- Journey: the study calendar's "this month" marker, the calendar's rows (a new year row appears each January), and the "since the first day" counter (days, hours, minutes, seconds).
- Footer: the copyright year.

Edit by hand when something real changes:
- Journey entries, projects, skills and education dates (`src/data/*`).
- The static wording in the About paragraphs and the "What's next?" block.
- A new job: add it to `workPeriods` (and `journey.ts`) and the About counter picks it up. When a job ends, set its `to: [year, month]`.

## Scrolling and motion

The page uses the browser's native smooth scrolling (`scroll-behavior: smooth` with `scroll-padding-top` for the sticky header). Motion is kept light: sections fade up once as they enter (`Reveal`), the timeline rail fills as you read, and the "?" in "What's next" draws itself. Everything is switched off for visitors who prefer reduced motion. See `docs/ARCHITECTURE.md` for how the scroll hooks work.

## Editing the journey

- Milestones live in `src/data/journey.ts`. Add relevant subjects to a milestone with `coursework: ['…']`.
- The calendar summary is generated from `degrees`, `workPeriods` and `calendarNotes` in `src/data/education.ts`.
