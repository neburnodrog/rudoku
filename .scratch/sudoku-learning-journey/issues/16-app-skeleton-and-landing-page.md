# App skeleton and landing page

Status: resolved
Type: task
Blocked by: none

## Parent

[spec.md](../spec.md)

## What to build

The first deployable slice. A Next.js App Router app in TypeScript, configured for static output, with the landing page at `/` and the test harness that every later slice adds to.

The landing page shows the tagline, the three entry cards (Lessons, Free play, Daily), and the resume slot. Nothing is wired to state yet, so the resume slot renders empty and the cards link to routes that do not exist. The visual language comes from `prototypes/board-ui-prototype.html`: cool paper ground, white cells, graphite ink, deep teal accent, Instrument Sans with tabular numerals. Read the prototype before writing CSS.

The working name Rudoku lives in one config constant. It never appears in a slug, a URL, or a storage key.

Set up Vitest with Testing Library for jsdom component tests, and Playwright for browser tests, both runnable from package.json scripts.

## Acceptance criteria

- [x] `npm run build` produces a static export with no request-time server code
- [x] `/` renders the tagline, three entry cards, and a resume slot region
- [x] The product name comes from one exported constant, not from literals scattered in components
- [x] Instrument Sans loads with tabular numerals enabled
- [x] Focus outline is a 2px accent outline at 2px offset on every control, never suppressed
- [x] A Vitest component test asserts the landing page renders three entry cards
- [x] A Playwright test runs an automated accessibility check on `/` and passes
- [x] The repo deploys to Vercel as static output

## Blocked by

None. This can start immediately.

## Result

Done on 2026-09-12.

- Next.js 16.3.5 App Router, TypeScript, `output: "export"`. `pnpm build` writes a static `out/`.
- pnpm is the package manager. Scripts keep their plain names: `build`, `test`, `test:e2e`, `typecheck`, `lint`.
- Tailwind v4 holds the palette as `@theme` tokens in `src/app/globals.css`, taken from `prototypes/board-ui-prototype.html`.
- `APP_NAME`, `APP_TAGLINE`, and `APP_ORIGIN` live in `src/config/app.ts`.
- Instrument Sans loads through `next/font/google`; `font-variant-numeric: tabular-nums` is set on `html`.
- The focus outline is a single `:focus-visible` rule, so no control can suppress it.
- Vitest with Testing Library covers the landing page. Playwright with `@axe-core/playwright` runs the accessibility check against the exported site.

Deployed to production as the Vercel project `neburnodrogs-projects/rudoku`, live at https://rudoku.vercel.app. No custom domain is set: the spec's target host `sudoku.rubenkarlsson.com` waits on a domain nobody has bought.
