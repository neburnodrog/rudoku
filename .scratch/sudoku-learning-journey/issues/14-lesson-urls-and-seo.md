# Lesson URLs and SEO

Type: grilling
Status: resolved (2026-09-11)
Assignee: neburnodrog
Blocked by: 10

## Question

The [Curriculum plan](07-curriculum-plan.md) locked 21 lessons in three chapters plus an epilogue page. Decide the URL structure and SEO stance for them, on top of the route structure [Client architecture](10-client-architecture.md) decides:

- URL scheme: flat slugs like /lessons/x-wing, or chaptered like /lessons/patterns/x-wing?
- Slug source: technique names are the natural slugs; decide casing and the combined-quads and epilogue slugs.
- What each lesson page needs for SEO: title and description pattern, structured data if any, and whether lesson pages render statically.
- Whether chapter index pages exist as their own routes.

## Answer

Decided with the user on 2026-09-11. Rendering is fixed by [Client architecture](10-client-architecture.md): lesson pages build statically from MDX; game routes are static client shells.

### URL scheme

- Lessons are flat: `/lessons/<slug>`. The chapter never appears in the URL. Technique names are unique, so the chapter adds no identity, and moving a lesson between chapters never breaks a link.
- One index at `/lessons` lists all 21 lessons grouped by chapter, with anchors `#singles`, `#subsets`, `#patterns`. Chapters get no routes of their own; they stay navigation labels.
- Practice puzzles: `/lessons/<slug>/practice/<n>`, n from 1 to 5. Deep-linkable and resumable per puzzle. The candidate notation lesson and the epilogue have no practice routes.
- Free play: `/play/easy`, `/play/medium`, `/play/hard`, `/play/expert`. `/play` redirects to the last played difficulty, or easy when there is none.
- Daily: `/daily` only, today's puzzle. No dated URLs and no archive.

### Slugs

Lowercase kebab-case of the technique name. Digits stay digits. Exceptions:

| Lesson | Slug |
|---|---|
| Naked and hidden quads | `quads` |
| 2-String Kite | `2-string-kite` |
| Simple Colouring | `simple-colouring` |
| Unique Rectangle type 1 | `unique-rectangle` |
| BUG+1 | `bug-plus-one` |
| Beyond this app (epilogue) | `beyond` |

All other slugs follow the rule directly: `naked-single`, `hidden-single`, `candidate-notation`, `pointing-pairs`, `claiming`, `naked-pair`, `naked-triple`, `hidden-pair`, `hidden-triple`, `x-wing`, `swordfish`, `skyscraper`, `empty-rectangle`, `xy-wing`, `xyz-wing`, `w-wing`.

### SEO per lesson page

- Title: `<Technique> sudoku technique | <app name>`. Index: `Sudoku lessons | <app name>`. Epilogue: `Beyond this app | <app name>`. The app name is a placeholder until that fog clears.
- Meta description from MDX frontmatter. Canonical URL. Open Graph title and description.
- JSON-LD: `LearningResource` (name, description, educationalLevel, teaches) plus `BreadcrumbList` Home > Lessons > <Technique>.
- `sitemap.xml` and `robots.txt` generated at build.
- Every lesson page carries previous and next links in curriculum order, crossing chapters, with the epilogue last.

### Indexing

- Indexed: `/lessons`, every lesson page, the epilogue, the four `/play/<difficulty>` pages, `/daily`.
- Noindex with canonical pointing at the parent lesson: every `/lessons/<slug>/practice/<n>` page.
