# App name and landing page

Type: grilling
Status: resolved (2026-09-11)
Assignee: neburnodrog
Blocked by: none

## Question

Every lesson title from [Lesson URLs and SEO](14-lesson-urls-and-seo.md) carries `<app name>` as a placeholder, and the `/lessons` index, `/play/<difficulty>` and `/daily` pages need a home to link from. Decide:

- The app name and the domain it implies.
- What the landing page at `/` shows: the three entry points (lessons, free play, daily), a first-visit nudge toward Naked single, or a straight redirect to `/lessons`.
- Onboarding copy: whether a first visit gets any text beyond the landing page, and its voice (plain, second person, no cheer, per the curriculum plan).

## Answer

Resolved 2026-09-11 by grilling.

### Name and domain

- Working name: **Rudoku** (Ruben + sudoku). Provisional. It collides with an existing sudoku app, "Rudoku by Cerebral Gardens" at rudoku.com (registered through 2027-02). The collision is accepted for now because no domain is bought and the name lives in one site config constant. Slugs, stored progress keys, and URLs never contain the name, so a rename before launch touches copy and titles only.
- Domain: `sudoku.rubenkarlsson.com`. No purchase. Fallback if a standalone domain is wanted later: Sudoku Sense, whose .com, .app and .dev were all free on 2026-09-11 (RDAP). rudoku.app, .dev, .io, .de and .net were also free that day.
- Lesson title pattern from [Lesson URLs and SEO](14-lesson-urls-and-seo.md) becomes "<Technique> · Rudoku".

### Landing page at `/`

- A landing page, not a redirect. One tagline and three cards, no further prose. The `/lessons` index explains the chapters.
- Tagline: "Learn the techniques behind sudoku."
- Cards in order: Lessons, Free play, Daily. One line of copy each.
  - Lessons links to `/lessons`.
  - Free play links to `/play/easy` on a first visit and to the last chosen difficulty after.
  - Daily links to `/daily`, shows today's date, and a solved mark once today's puzzle is done.
- A fourth slot holds the resume link, derived from stored state, in this priority: daily snapshot, then free-play snapshot, then the next undone lesson in curriculum order. First visit with no state: it points at Naked single. All lessons done and no snapshot: the slot is empty.

### Onboarding copy

- None beyond the landing page. The labeled controls from [Board UI prototype](04-board-ui-prototype.md) carry the first interaction. Any copy that does exist is plain, second person, no cheer, per [Curriculum plan](07-curriculum-plan.md).
