# Stack section → "request trace" terminal

Date: 2026-12-13 · Size: small change (one home-page section) · Status: approved in brainstorm

## Why

The current Stack section (001, "Tools I reach for") is wrong and slow.

- **Wrong:** its "last used" dates only see pushes to allowlisted GitHub repos. Day-job work is
  excluded on purpose, so tools used every day read "last used 2 months ago".
- **Slow:** a GSAP Flip re-rank of ~14 tiles on scroll, a scramble on every date, and per-project
  GitHub API calls at render.

The page already proves recency elsewhere (the marquee's LAST COMMIT, the heatmap). This section
has one job: **show that I build real things end to end, frontend to backend.**

## Goals / non-goals / anti-goals

- Goal: one glance says "this person builds every layer". Accurate, hand-curated, instant.
- Goal: fits the site's neubrutalist vibe, and goes full force in BRUTAL mode.
- Non-goal: any dates, counts, rankings, or GitHub fetching in this section.
- Anti-goal: anything that can go stale by itself, or that jank-scrolls on a mid-range phone.

## Approaches considered

1. **Request trace terminal (picked).** A terminal card: `$ trace --end-to-end` lists each layer
   with its tools, ends in a `✓ 200 OK` stamp; then `$ ls ~/toolbox` lists the tools a request
   never touches (Git, Postman, editors). It says "end to end" literally and suits the site's
   terminal language.
2. Layer map (labelled rows joined by an accent line): quieter, close to /specs, less character.
3. Horizontal pipeline (four stage cards with arrows): boldest, but it has to fold to vertical in the
   narrow middle column and on phones.

Fixing the old board (tuning dates, hiding stale ones) was rejected: it keeps both the lag and the
false recency.

## Design

### Content (hand-written in `lib/data.ts`, replaces `PINNED_STACK` and `LEARNING_NOW`)

`STACK_TRACE` (in this order):

| layer        | tools                                          |
|--------------|------------------------------------------------|
| client       | React, Next.js, TypeScript, Tailwind CSS, GSAP |
| api          | Node.js, Express, REST, Zod                    |
| auth         | JWT, Clerk, RBAC                               |
| data         | PostgreSQL, Prisma, MongoDB, Mongoose, Redis   |
| workers      | BullMQ, Playwright                             |
| ai           | Gemini API, Ollama, pgvector, Groq             |
| integrations | Razorpay, UPI/QR, Cloudinary                   |
| ship         | Docker, GitHub Actions, Vercel                 |

Result line: stamp `✓ 200 OK`, followed by the caption `every hop built by me`.

`TOOLBOX` (3×2 grid, in this order):

| dir    | tools                                        |
|--------|----------------------------------------------|
| lang   | JavaScript, TypeScript, Python               |
| editor | VS Code                                      |
| vcs    | Git, GitHub                                  |
| api    | Postman                                      |
| shell  | PowerShell, Git Bash                         |
| ai     | Claude Code, Codex, OpenCode, Antigravity    |

Sources: project tags and case studies, this site's own code and workflows, /specs, the resume
PDF, and the owner's own additions. "Groq" (not "Grok") follows the RAG chatbot case study. Keep
8 trace rows and 6 toolbox cells at most: a new tool replaces one, it doesn't add a row.

### Section frame (unchanged)

`<section className="section band alt" id="stack">`, eyebrow `001 Stack`, heading
**"One request, every layer"**. The `#stack` id is used by `lib/useActiveSection.ts` and the
command palette, so it stays.

### Look (approved mockup: `.superpowers/brainstorm/*/content/stack-trace-v5-brutal.html`)

- One terminal card, reusing the existing `.term-card` / `.term-head` chrome (three dots, path
  `~/jit — trace`, plus a small solid `200` badge at the right of the head).
- `$ trace --end-to-end` prompt line, then one row per layer: a two-column grid, with the
  **layer key as a solid filled label block** (`→ CLIENT`, uppercase mono, bold:
  `--accent-solid` background, `--accent-ink` text) and the **tools as boxed chips** to its right.
  Rows are separated by a dashed hairline.
- **Stamp:** `✓ 200 OK` in the display font, solid block, rotated about -2deg, with the caption in
  `--ink-faint` beside it.
- `$ ls ~/toolbox`, then a **ruled 3×2 grid**: each cell has the dir name (bold uppercase, `▸ `
  marker) over its tools in dim text.
- **Default mode:** the same structure with default tokens: thin borders, chips at radius ~6px, no
  hard shadows. The stamp is a green success block in default mode only (literal colours, like the
  `.tdot`s: bg `#1f6f43`, text `#eafff2`, border `#2f9e5f`); in BRUTAL it uses
  `--accent-solid`/`--accent-ink`.
- **BRUTAL mode:** full force through existing tokens only (no literal colours, no theme names):
  `--border-width` / `--bw-thin` black `--line` borders, `--radius` 0, chips and stamp with
  `--shadow-sm`, card with `--shadow`. `.term-card` and `.term-head` already pick up the brutal
  border, shadow and square black dots. Must look right in all four themes (shanks, zoro, luffy,
  news) × light/dark.
- **Narrow widths:** at ≤520px the row stacks (key above chips) and the toolbox grid becomes 2
  columns; check the ≥1024px three-pane middle column too, where the section is narrow.

### Motion

The server HTML is the finished terminal: readable at first paint, nothing hidden for crawlers or
no-JS. One small client component adds a **print-out**: only if the card starts below the fold
(`FOLD` from `lib/motion.ts`) and `prefers-reduced-motion` is not set, rows are hidden after mount
(opacity/transform only, space kept, so no layout shift) and revealed top to bottom once, when the
card scrolls into view (IntersectionObserver, ~60–80ms stagger). The stamp lands last with a short
scale "thunk". Then the observer disconnects. This is the same rule `Reveal.tsx` and `About.tsx`
follow. Use the `motion` library or plain CSS transitions (see `lib/motion.ts`: one motion
vocabulary), not GSAP. No per-character typing, no scramble.

### Accessibility

Semantic structure: the trace is a list of layers, each with its list of tools (for example a
`<dl>` with `<dt>` layer and `<dd><ul>` of tools); the toolbox is the same. The title-bar dots and
decorative `→` / `▸` / `$` glyphs are `aria-hidden`. Text contrast meets 4.5:1 in every
mode/theme.

### Removed

- `components/StackBoard.tsx`, `lib/stack.ts`, `lib/stack.test.ts`, `lib/githubActivity.ts`
  (only `Stack.tsx` imports it; verify first).
- `PINNED_STACK`, `LEARNING_NOW` and their comments in `lib/data.ts`.
- CSS: `.stack-board`, `.stack-tool*`, `.stack-filter-note*`, `.stack-learning*`, `.pulse-dot`
  (and its keyframes and reduced-motion rule), the brutal `/* ---- stack ---- */` overrides, and
  `.pulse-dot` in the brutal radius list. Verify each selector has no other user first.
- `Stack.tsx` stops being `async` and makes no fetches.

### Must stay

- `lib/githubTools.ts` (used by `app/api/rail-stats/route.ts` and `scripts/collect-activity.mjs`)
  and its test; don't prune it in this change.
- `lib/pushedAt.ts` (Work section) and `lib/githubHeaders.ts`.
- `Project.lastWorked` (used by `lib/feed.ts`).
- `.pill`, `.pill-row`, `.stack-group`, `.stack-label` (used by /specs).
- GSAP itself (`About.tsx` uses it).
- Update the comments that describe the old Stack: in `lib/githubHeaders.ts`, `.env.example`
  (the GitHub token note), and `lib/data.ts`.

## Left to the builder

Exact spacing and type sizes within the site's existing scale; component and class names; whether
the print-out uses `motion` or CSS transitions; how the `200` head badge and stamp sit at very
narrow widths, as long as nothing overflows.
