# Architecture

## Layout

```
src/
  components/   one folder per section (hero, about, journey, projects, skills, contact, layout, ui)
                each component has a matching .css file next to it
  data/         all site content (profile, journey, education, projects, skills) - edit text here
  hooks/        useViewport, useScrollSpy, useScrollEffects, useInView, useNow
  lib/          small pure helpers (time maths, cx class joiner)
  styles/       tokens.css (colours, type, spacing) and base.css (reset, reveal, shared patterns)
  types/        shared TypeScript types
worker/         Cloudflare Worker that receives the contact form and sends the email
scripts/        configure.mjs - writes your email address into environment variables
```

## Naming conventions

- Components: `PascalCase.tsx`; hooks: `useCamelCase.ts`.
- CSS classes follow BEM: `block__element--modifier` (e.g. `milestone__coursework`, `journey-calendar__legend`).
- Design values come from CSS custom properties in `tokens.css`; avoid hard-coded colours.
- Magic numbers in hooks are named constants at the top of the file.

## Scrolling

Native scrolling only. Two small hooks add polish without taking over the scroll:

- `useScrollEffects` - toggles the header's scrolled/hidden state and scales the progress bar (`transform`, no layout work).
- `useScrollSpy` - an IntersectionObserver that highlights the current nav item.
- `useTimelineProgress` - fills the timeline rail and lights each node the moment the fill reaches it. Node positions are measured once (and on resize), so a scroll tick is arithmetic plus a single `transform` write; nothing is read from the layout while scrolling.

Rules that keep the page smooth: no pinned (`position: sticky`) artwork beside long text, so nothing drifts while you read; no CSS custom properties written on large containers; no animated `background-clip: text`; no layout reads inside scroll handlers. The only sticky element is the phone year scrubber.

## Projects

`Projects.tsx` is a tab explorer (WAI-ARIA tabs, arrow keys / Home / End). Every `ProjectPanel` stays mounted in the same grid cell, so the section keeps the height of the tallest project and nothing jumps when you switch; inactive panels are `inert`.

## What updates itself

Computed from the current date: the "building professionally" counter, the calendar's "this month" marker and new year rows, the since-day-one counter, and the footer year.

Hand-edited: everything under `src/data/`, the About paragraphs, and the "What's next" copy.
