# SEO metadata, JSON-LD, and sitemap

Status: ready-for-agent
Type: task
Blocked by: 29, 31

## Parent

[spec.md](../spec.md)

## What to build

The metadata that makes a lesson findable by technique name and readable as a shared link.

Title pattern is "<Technique> · Rudoku". The index is "Sudoku lessons · Rudoku" and the epilogue "Beyond this app · Rudoku". The meta description comes from MDX frontmatter.

Every lesson page carries a canonical URL, Open Graph title and description, LearningResource and BreadcrumbList JSON-LD, and previous and next links in curriculum order with the epilogue last.

`sitemap.xml` and `robots.txt` generate at build.

- Indexed: the lessons index, every lesson, the epilogue, the four play pages, and the daily.
- Noindex with a canonical pointing at the parent lesson: every practice puzzle page.

The product name comes from the config constant, so a rename touches copy and titles only.

## Acceptance criteria

- [ ] Lesson titles follow "<Technique> · Rudoku" and read their description from MDX frontmatter
- [ ] Every lesson page carries a canonical URL and Open Graph title and description
- [ ] Every lesson page carries LearningResource and BreadcrumbList JSON-LD that validates
- [ ] Previous and next links appear in curriculum order with the epilogue last
- [ ] `sitemap.xml` generates at build and lists the index, 21 lessons, the epilogue, four play pages, and the daily
- [ ] `sitemap.xml` lists no practice puzzle page
- [ ] Every practice puzzle page carries noindex and a canonical pointing at its parent lesson
- [ ] `robots.txt` generates at build
- [ ] Titles read the product name from the config constant

## Blocked by

- [29](29-lesson-infrastructure-and-first-lesson.md)
- [31](31-epilogue-page.md)
