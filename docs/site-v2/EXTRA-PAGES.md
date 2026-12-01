# Extra pages redesign (2026-12-01)

The 12 reading pages (FAQ, four comparisons, four guides, About, Press, Video guide) and the two legal pages
(Terms, Privacy), in MK and EN, looked unfinished: the body column hugged the left edge (`margin-inline: 0`
beat `.wrap`), half the screen was empty, there were no pictures, and every block was plain text. They
now get the home page's quality, inside the home page's direction.

## Direction: calm cinematic, never blended

Same house as the home page (`docs/site-v2/DESIGN.md`, `modern-frontend` cinematic-scroll): paper and
ink, Geologica display over Golos Text, the teacher app's brand blue `--deep`, sky ground
`--ground-top`/`--ground`, white `--panel`, `--tint`, one field of yellow at the end (the booking block).
Use only the tokens in `app/site-v2.css` `:root`. No new fonts, no new colours, no gradients except
the existing sky ground, no glassmorphism, no emoji. Calm: reading pages are read, not watched.

Variance per page family is in three places only: the hero treatment, the hero device, the signature
moment (the comparison scorecard).

| Family | Pages (PageKey) | Hero ground | Hero device (real capture, existing components) |
|---|---|---|---|
| compare | alternative, mentimeter, wayground, forms | sky (`--ground-top` to `--ground`) | Laptop + Phone overlapping, like the home hero |
| guide | tools, quiz, attendance, ai | paper | Laptop (attendance: Laptop + Phone) |
| faq | faq | paper | none: topic chips that jump to each section |
| about | about | paper | Laptop |
| press | press | paper | none |
| video | video | paper | none: the film is the hero's media |

## Non-negotiable: SEO, GEO, AIEO

- Every word stays server-rendered in the HTML. No text behind JavaScript, no accordions that hide
  answers, no `display:none` on content at any width (the contents rail may collapse into `<details>`).
- One `h1` per page. Section titles stay `h2` with the same ids; FAQ questions stay `h3`. Keep the
  heading order; decorative numbers are `aria-hidden` spans, never inside the heading text.
- Keep `JsonLd`, breadcrumbs (`.crumbs`, shared in `app/site-v2.css`), the updated `<time>`, the
  comparison `<table>` as a real table with `caption`, `scope` attributes, and the sources list.
- The short answer (`page.answer`) is a plain `<p>` right under the head: answer engines quote the
  first self-contained answer they find.
- Internal links: the new "Read next" cards add links; do not remove any existing link.
- Performance: only `transform` and `opacity` animate. No `filter`, `backdrop-filter`, `clip-path`
  animation, animated shadows, WebGL, Lenis or GSAP on reading pages. Static shadows are fine. The
  `h1` and lead never start at opacity 0 (they are the LCP). Images below the fold lazy-load; the
  hero device image may be `eager`. Respect `prefers-reduced-motion`.
- Accessibility: WCAG AA contrast, 44px targets, visible focus (`.v2 :focus-visible`), keyboard order
  matches visual order.

## Motion contract

- Reveal attribute: `data-rise`. `components/site-v2/article/ArticleMotion.tsx` (client) adds
  `rise-ready` to `<html>` and gives each `[data-rise]` the class `is-in` when it enters the viewport.
  CSS (in `app/site-v2-article.css`): `.rise-ready [data-rise]:not(.is-in)` is `opacity: 0;
  transform: translateY(16px)`, transition 600ms `var(--ease-out)`. Without JS everything is visible.
  Never use `data-reveal` here: that is the home page's GSAP hook.
- Reading progress: a 2px brand-blue bar under the nav, CSS scroll-driven (`animation-timeline:
  scroll(root)`) scaling `transform: scaleX()`, inside `@supports (animation-timeline: scroll())`.
- Contents rail scroll-spy: the active link's marker glides with `transform`.
- Signature moment: the comparison table's TeacherAid column rises into place when the table enters.

## Files and owners (no file has two owners)

| Owner | Files |
|---|---|
| Shell | `components/site-v2/ArticlePage.tsx`, `components/site-v2/article/ArticleHero.tsx`, `Toc.tsx`, `ReadNext.tsx`, `ArticleMotion.tsx`, `app/site-v2-article.css` |
| Blocks | `components/site-v2/article/Blocks.tsx` (+ a small pure helper and its vitest test if needed), `app/site-v2-blocks.css` |
| Legal | `components/site-v2/LegalPage.tsx`, `app/site-v2-legal.css` |
| Copy | `content/site-v2/pages.ts` page objects and `pageUpdated`, `content/site-v2/guides.ts` |
| Read-only for all | `app/site-v2.css`, `content/site-v2/types.ts`, `mk.ts`, `en.ts`, `Devices.tsx`, `Screens.tsx`, `Nav.tsx`, `Footer.tsx`, `lib/` |

Contracts already in the code: `ArticleDict.answer?`, `ArticleDict.facts?`, `Section.ordered?`,
`chrome[lang].article` (`contents`, `answer`, `facts`, `readNext`), `ArticleSection({ s, index, page })`
and `ArticleSources({ title, sources })` in `Blocks.tsx`, and the three CSS files imported in
`components/site-v2/Document.tsx`. The old reading-page CSS is in the session scratchpad as
`old-article.css`, for reference only.

## Checking your work

- Dev server: `http://localhost:3061` (already running; do not start another, do not run `pnpm build`).
- Screenshot: from the repo root, `node ../tools/shot.mjs <url> <out.png> [width] [height]` (full page).
  Check 1440 and 390 widths. Look at the PNGs.
- Types: `pnpm exec tsc --noEmit -p .` (only errors in your own files are yours). Lint:
  `pnpm exec eslint <your files>`.
- Never commit, never touch git. Report what you changed, what you checked, and anything left.
