# Library redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild sasgrid.online in the approved "Library" design inside the existing Next.js app, keeping every URL and adding Building now pages.

**Architecture:** Server-rendered App Router pages read one typed content module (`src/data/items.ts`) and a GitHub module with a snapshot fallback. Interactive pieces (top bar, search, ask box, clock, demos, hoop, story, secrets) are small client components. Styles are CSS Modules ported from the approved preview, on shared tokens in `globals.css`.

**Tech Stack:** Next.js 16.0.7 App Router, React 19.2, TypeScript, CSS Modules, `next/font/local`, `qrcode` (already a dependency), Vitest for logic tests.

**Spec:** `docs/superpowers/specs/2026-12-16-library-redesign-design.md`

## Global Constraints

- Work only on branch `redesign/library`; never push or merge without Sas's approval.
- Keep these URLs returning 200: `/`, `/about`, `/projects`, `/projects/[slug]` (omniware-web, island-safaris, ceylon-spice-hub, basketball-scoreboard, medinvent-connect, rfid-tracker, taskgo, speech-text, velvet-bloom, sentinel-resq), `/tools`, `/tools/[slug]` (whatsapp-bot, auto-typer, qr-generator), `/tools/qr-generator`, `/research`, `/designs`, `/contact`; keep `/api/contact`, `robots`, `sitemap`, `next.config.ts` redirects unchanged.
- Add `/building` and `/building/[slug]` (argus, hush, lifehub, tracker, cashly, workout-tracker, java-practice).
- No remote font or icon CDNs; fonts self-hosted with `next/font/local`.
- Never: gradients, hover lift, uppercase eyebrows, accent full stops. Sentence case.
- Page tone is always the blue Day look; no time-of-day toning.
- Every animation and canvas loop stops under `prefers-reduced-motion: reduce`.
- Copy must not claim more than the live site and resume support. Dates follow the resume: Metacoders Jan 2025 to 2026; The Ceylon Spice Hub, Creative Designer and Web Developer, 2022 to 2026.
- WhatsApp sender's download button reads "Coming soon" and is not a link.
- Cashly links to source `https://github.com/SasankaRW/finance-tracking`; Argus to `https://github.com/SasankaRW/argus`.
- GitHub tile repos: argus, typer, Basketball_ScoreBoard, IslandSafaris.
- Live contributions use `process.env.GITHUB_TOKEN` (never committed); without it, use `src/data/github-snapshot.json`.
- Remove the made-up `aggregateRating` from tool JSON-LD; layout JSON-LD `sameAs` uses `https://linkedin.com/in/sasankaravindu` and `worksFor` DirectFN.
- Visual source of truth: `docs/design/library-preview/` (vendored in Task 1).

## Review Focus

- GitHub API down, rate-limited or no token: pages still build and render the snapshot, never an error. Test in Task 3.
- An unknown slug (`/projects/nope`, `/building/nope`): returns the 404 page, not a crash. Test in Task 9.
- Reduced motion on: no running animations or canvas loops, content fully visible. Test in Task 4.
- Phone width 390 px: no horizontal scrolling on any page. Check in Task 11.
- Odd text in search or the ask box (empty, `C#`, `<script>`): no crash, safe output, helpful fallback. Tests in Tasks 2 and 5.

---

### Task 1: Foundations (preview vendored, fonts, tokens, test runner)

**Files:**
- Create: `docs/design/library-preview/` (copy of the scratchpad `pub/` folder: `index.html`, `lib.js`, `gh.js`, `a.js`, `a3.js`, `a.css`, `a3.css` to `a8.css`, `qr.js`, `img/`, `fonts/`)
- Create: `src/fonts/` (`flex.woff2`, `mono.woff2`, `vt323.woff2`, `symbols.woff2`), `src/app/fonts.ts`
- Create: `vitest.config.ts`; Modify: `package.json` (add `vitest` dev dependency, script `"test": "vitest run"`)
- Modify: `src/app/globals.css` (replace retro styles with tokens from preview `a.css`/`a6.css`/`a7.css`: `--bg #0b0b0e`, `--s1 #141416`, `--s2 #141417`, `--s3 #1b1b1f`, `--s4 #232328`, `--ink #e2e2e9`, `--dim #c4c6d0`, `--mute #8e909c`, `--line rgba(255,255,255,.07)`, `--pri #244777`, `--onpri #d5e3ff`, `--acc #a8c8ff`, `--onacc #06305f`, `--ter #573e5c`, `--onter #f8d8fe`, `--sec #34405a`, `--onsec #d9e3f8`, `--ok #1f4d2e`, `--onok #b6f2c3`, `--gold #5a4214`, `--ongold #ffdea6`, `--peach #ffb68f`, `--e cubic-bezier(.05,.7,.1,1)`, plus the reduced-motion rule)
- Create: `src/lib/__tests__/smoke.test.ts`

**Interfaces:**
- Produces: `fonts.ts` exports `flex`, `mono`, `vt323`, `symbols` (`next/font/local` objects with `variable` names `--font-flex`, `--font-mono`, `--font-vt`, `--font-symbols`); global class `.ms` renders a Material Symbols ligature.

- [ ] **Step 1:** `npm install` then `npm install -D vitest`. Expected: installs without errors.
- [ ] **Step 2:** Write `smoke.test.ts`: `expect(1 + 1).toBe(2)`. Run `npm test`. Expected: 1 passed.
- [ ] **Step 3:** Copy the preview folder into `docs/design/library-preview/` and the four fonts into `src/fonts/`; regenerate `symbols.woff2` to include every icon name used by later tasks (preview set plus `menu`, `search`, `arrow_outward`, `check`, `chevron_right`, `security`, `menu_book`, `sports_esports`, `lock`, `play_arrow`, `schedule`, `auto_awesome`, `forum`).
- [ ] **Step 4:** Write `fonts.ts` and the token block in `globals.css`. Run `npm run build`. Expected: build succeeds (old pages may look unstyled; that is fine on this branch).
- [ ] **Step 5:** Commit: `git add -A docs/design src/fonts src/app/fonts.ts src/app/globals.css vitest.config.ts package.json package-lock.json src/lib/__tests__ && git commit -m "Add Library foundations: tokens, fonts, test runner, preview reference"`

### Task 2: Content module

**Files:**
- Create: `src/data/items.ts`, `src/data/path.ts`, `src/lib/search.ts`
- Modify: `src/data/projects.ts` (keep existing exports; `items.ts` maps them)
- Test: `src/data/__tests__/items.test.ts`, `src/lib/__tests__/search.test.ts`

**Interfaces:**
- Produces (`items.ts`):
  - `type Kind = 'Tool' | 'Building' | 'Research' | 'Website' | 'App' | 'Hardware' | 'Design'`
  - `type Section = 'tools' | 'building' | 'research' | 'projects' | 'designs'`
  - `interface Item { slug: string; name: string; kind: Kind; status: string; platform: string; summary: string; features: string[]; tech: string[]; image?: string; imagePos?: string; icon?: string; version?: string; action?: { label: string; href?: string; icon: string }; source?: string; faqs?: { q: string; a: string }[]; log?: string[]; year?: string; playable?: 'rover' | 'score' | 'pc' | 'rfid'; category?: 'Flyers' | 'Labels' | 'UI' }`
  - `items: Item[]`, `bySlug(slug: string): Item | undefined`, `ofKind(kind: Kind): Item[]`, `workItems(): Item[]` (Website, App, Hardware), `sectionOf(item: Item): Section`, `hrefOf(item: Item): string` (tools `/tools/<slug>`, building `/building/<slug>`, projects `/projects/<slug>`, research `/research#<slug>`, designs `/designs#<slug>`)
- Produces (`path.ts`): `jobs: { start: string; role: string; company: string; dates: string; points: string[] }[]`, `wins: { title: string; detail: string }[]`, `education: { title: string; detail: string }[]`
- Produces (`search.ts`): `search(q: string, list?: Item[]): Item[]` (name prefix first, then name contains, then summary/tech/platform contains; empty or blank query returns `[]`)

Copy comes from the preview `lib.js` (ITEMS, PATH, JOBS, WINS) with the corrections in Global Constraints.

- [ ] **Step 1: Write failing tests** in `items.test.ts`:
  - every slug listed in Global Constraints for projects, tools and building exists in `items` with the matching section
  - `bySlug('whatsapp-bot')!.action` equals `{ label: 'Coming soon', icon: 'schedule' }` (no `href`)
  - `bySlug('cashly')!.source === 'https://github.com/SasankaRW/finance-tracking'`
  - `jobs.find(j => j.company === 'Metacoders')!.dates === 'Jan 2025 to 2026'`; Ceylon Spice Hub entry has role `'Creative Designer and Web Developer'` and dates `'2022 to 2026'`
  - no item text contains `'every day'` or `'quickest way'`
  - `ofKind('Design').length === 10`; `workItems().length === 10`

  In `search.test.ts`: `search('')` and `search('   ')` return `[]`; `search('python')` includes `auto-typer` and `argus`; `search('C#')` and `search('<script>')` return arrays without throwing; `search('tra')` lists `tracker` before items that only mention it in the summary.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL (modules missing).
- [ ] **Step 3:** Implement `items.ts`, `path.ts`, `search.ts` with the signatures above.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit: `git commit -m "Add typed content module, career data and search"` (with the files above).

### Task 3: GitHub data with snapshot fallback

**Files:**
- Create: `src/lib/github.ts`, `src/data/github-snapshot.json` (from preview `gh.js`: total 1155, last `2026-12-16`, weeks, plus repo and release entries)
- Test: `src/lib/__tests__/github.test.ts`

**Interfaces:**
- Produces:
  - `PICKED_REPOS = ['argus', 'typer', 'Basketball_ScoreBoard', 'IslandSafaris']`
  - `getContributions(): Promise<{ total: number; weeks: number[][]; asOf: string; live: boolean }>`: GraphQL `https://api.github.com/graphql` with `Authorization: bearer ${GITHUB_TOKEN}` only when the env var is set; otherwise, or on any error or non-200, returns the snapshot with `live: false`
  - `getRepos(names?: string[]): Promise<{ name: string; language: string; pushedAt: string; url: string }[]>`: REST `GET /repos/SasankaRW/<name>`, no token needed; per-repo fallback to the snapshot
  - `getReleases(): Promise<{ title: string; date: string; note?: string; href: string; item: string }[]>`: REST releases for `argus` and `typer`, newest first, plus the static entry `{ title: 'Adversarial attacks on machine learning', date: '2024', item: 'adversarial-attacks', href: '/research/Analysis_of_Adversarial_Attacks.pdf' }`
  - All fetches use `{ next: { revalidate: 21600 } }`.

- [ ] **Step 1: Write failing tests** with `vi.stubGlobal('fetch', ...)`:
  - no `GITHUB_TOKEN`: `getContributions()` does not call fetch and returns `{ total: 1155, live: false }`
  - token set and fetch rejects: returns the snapshot with `live: false`
  - token set and fetch returns a valid GraphQL body: returns that total with `live: true`
  - `getRepos()` with fetch returning 403 for `typer`: returns 4 repos, `typer` from the snapshot
  - `getReleases()` with fetch rejecting: still returns the paper entry and snapshot releases, sorted newest first
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement `github.ts`.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit: `git commit -m "Add GitHub data with token and snapshot fallback"`.

### Task 4: Shell, shared UI and motion

**Files:**
- Modify: `src/app/layout.tsx` (fonts, metadata kept, JSON-LD fixes, render `<TopBar/>`, `<main>`, `<Footer/>`; remove BootSequence, ScanlineOverlay, KonamiEasterEgg, theme switcher, sounds)
- Create: `src/components/shell/TopBar.tsx` (+ `.module.css`), `SearchDialog.tsx`, `MenuSheet.tsx`, `Footer.tsx`
- Create: `src/components/ui/Shape.tsx`, `src/lib/shape.ts`, `Chip.tsx`, `Card.tsx`, `SectionHeader.tsx`, `PageHeader.tsx` (breadcrumb + title + lede + extra), `Reveal.tsx`, `src/lib/useReducedMotion.ts`, `src/lib/useFrame.ts`
- Test: `src/lib/__tests__/shape.test.ts`, `src/lib/__tests__/motion.test.ts`

**Interfaces:**
- Produces: `shapePath(kind: 0|1|2|3|4|5|6, rotation?: number): string` (96-point polar path in a 100×100 box: 0 circle, 1 scallop 12, 2 clover 4, 3 flower 8, 4 soft square, 5 cookie 6, 6 three-lobe), `morphPath(from: number, to: number, t: number, rotation?: number): string`; `<Shape kind color className spin?>`; `useReducedMotion(): boolean`; `useFrame(cb: (t: number, dt: number) => void, active: boolean)` (no requestAnimationFrame when `active` is false or reduced motion is on); `<Reveal>` adds `in` when 8% visible (immediately under reduced motion); `<SectionHeader no title lede seeAll? shape color>`; `<PageHeader crumbs title lede>`; `<Chip status>` maps status to tone classes (`go`, `dl`, `wip`, `use`).
- TopBar: links Tools `/tools`, Building now `/building`, Research `/research`, Projects `/projects`, Designs `/designs`, About `/about`; search button opens `SearchDialog` (`/` opens, `Esc` closes, results link via `hrefOf`); scroll progress line; on phones a menu sheet.

- [ ] **Step 1: Write failing tests:** `shapePath(1)` starts with `M`, ends with `Z`, has 96 points; `morphPath(1, 2, 0) === shapePath(1)` and `morphPath(1, 2, 1) === shapePath(2)`; with `matchMedia` stubbed to reduce motion, `useFrame` never calls `requestAnimationFrame` (use `@testing-library/react` `renderHook`; add it as a dev dependency).
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement the shell and shared UI, porting styles from the preview (`a6.css` top bar, search and menu; `a7.css`/`a8.css` colours and motion).
- [ ] **Step 4:** Run `npm test` and `npm run build`. Expected: PASS; build succeeds; `/` renders the top bar.
- [ ] **Step 5:** Commit: `git commit -m "Add Library shell, top bar, search and shared UI"`.

### Task 5: Home, top section

**Files:**
- Create: `src/components/home/IntroTile.tsx` (live line, name with hover stretch, role, buttons, ask box), `ProfileCard.tsx` (avatar shape, live Colombo clock with blinking colon and status text, facts, links), `FactStrip.tsx`, `PathTile.tsx`, `WinsTile.tsx`, `ShapeCluster.tsx` (five shapes, cursor parallax), `home.module.css`
- Create: `src/lib/ask.ts`, `src/lib/colombo.ts`
- Modify: `src/app/page.tsx`, `src/app/client-home.tsx` (replace with the new home composition)
- Test: `src/lib/__tests__/ask.test.ts`, `src/lib/__tests__/colombo.test.ts`

**Interfaces:**
- Produces: `answer(q: string): { text: string; actions: { label: string; href: string; external?: boolean }[] }` (rules from preview `FX.ask` with corrected copy); `colomboNow(date: Date): { h: number; m: string; ampm: 'am' | 'pm'; status: string }` with status rules from the preview (`hm < 6.5 || hm >= 23.5` asleep; weekends; `< 9` morning coffee; `< 18` at work; else evening).
- Live line items: Argus latest release (from `getReleases()`), Researching DeepLens, Building Hush for Android, Auto typer 0.1.0 for Windows, the contribution total from `getContributions()`.

- [ ] **Step 1: Write failing tests:** `answer('Do you know Java?').text` contains `'Java-based systems at DirectFN'` and an action to `/projects/velvet-bloom`; `answer('how do I hire you').actions[0].href === 'https://linkedin.com/in/sasankaravindu'`; `answer('')` and `answer('<script>')` return the fallback text starting `I’m not sure`; no answer text contains `'every day'` or `'quickest'`. `colomboNow(new Date('2026-12-16T04:00:00Z'))` gives `{ h: 9, m: '30', ampm: 'am' }` and status `'At work, probably writing Java'`; `2026-12-19T06:00:00Z` (Saturday 11:30) gives `'Weekend. Maybe at the basketball court'`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement the libs and components to match the preview's top section (blue intro tile, purple profile card, colour-coded strip, slate path, gold wins).
- [ ] **Step 4:** Run `npm test` and `npm run build`. Expected: PASS; `/` shows the top section.
- [ ] **Step 5:** Commit: `git commit -m "Build the home top section with ask box and live clock"`.

### Task 6: Home extras (hoop, GitHub tile, story, secrets)

**Files:**
- Create: `src/components/extras/HoopGame.tsx`, `GitHubTile.tsx`, `Story.tsx` (+ `storyScenes.ts`: campfire, code, pulse, scan, cup, orbit), `Secrets.tsx` (+ `Toast.tsx`), `extras.module.css`
- Create: `src/lib/secrets.ts`
- Test: `src/lib/__tests__/secrets.test.ts`

**Interfaces:**
- Produces: `createSecrets(onFind: (label: string, count: number, badge: boolean) => void): { key(k: string): void; avatarTap(now: number): void; hoopScore(streak: number): void; found(): string[] }`. Secrets: typing `amber` toggles amber mode, Konami (`ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a`) drops shapes, 5 avatar taps within 2500 ms, hoop streak 3. Badge "Explorer" at 3 found. Each secret counts once.
- `GitHubTile` takes `{ contributions, repos }` from Task 3, shows the last 26 weeks.

- [ ] **Step 1: Write failing tests:** typing `a,m,b,e,r` reports `'Amber terminal mode'` with count 1; the Konami sequence reports count 2; repeating `amber` does not add a count; taps at 0, 500, 1000, 1500, 2000 report a find, taps 1 s apart do not; the third find sets `badge: true`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement the lib and components, porting the preview's `FX.hoop`, `FX.scene`, `FX.storyHTML`, `FX.confetti`, `FX.gh`; all canvas loops go through `useFrame` with `active` tied to visibility.
- [ ] **Step 4:** Run `npm test` and `npm run build`. Expected: PASS.
- [ ] **Step 5:** Commit: `git commit -m "Add hoop game, GitHub tile, story and hidden secrets"`.

### Task 7: Home sections (tools, building, projects, releases, research, designs, contact)

**Files:**
- Create: `src/components/tools/QrQuick.tsx`, `ToolCard.tsx`, `DemoDialog.tsx` (Auto typer and WhatsApp sender demos)
- Create: `src/components/building/ArgusCard.tsx` (+ `Orbit.tsx`), `MiniCard.tsx`
- Create: `src/components/play/Rover.tsx`, `Rfid.tsx`, `Scoreboard.tsx`, `PcBuilder.tsx`, `Spotlight.tsx`
- Create: `src/components/sections/Releases.tsx`, `ResearchCards.tsx`, `DesignGrid.tsx` (+ `Lightbox.tsx`), `ContactCard.tsx`, `StackRow.tsx`
- Create: `src/lib/cleanText.ts`; Test: `src/lib/__tests__/cleanText.test.ts`

**Interfaces:**
- Produces: `cleanText(raw: string): string` (Auto typer demo: collapse whitespace, fix commas, `teh`→`the`, sentence case, end with a full stop); `<Spotlight items={Item[]}>` renders the demo for `item.playable`; `<DesignGrid items>` opens `<Lightbox>` with previous and next.
- Consumes: Tasks 2 to 6.

- [ ] **Step 1: Write failing test:** `cleanText('  HELLO   there,,\n\tplease   send teh\n FILE   today  ') === 'Hello there, please send the file today.'`; `cleanText('') === ''`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement, porting preview `FX.rover`, `FX.rfid`, `FX.pcHTML`, `FX.scoreHTML`, `FX.demo`, `FX.rel`; WhatsApp card shows a disabled "Coming soon" button.
- [ ] **Step 4:** Run `npm test` and `npm run build`. Expected: PASS; the home page has all sections in preview order.
- [ ] **Step 5:** Commit: `git commit -m "Add home sections with demos, releases and design lightbox"`.

### Task 8: List pages

**Files:**
- Modify: `src/app/tools/page.tsx` + client, `src/app/research/page.tsx` + client, `src/app/projects/page.tsx` + client, `src/app/designs/page.tsx` + client
- Create: `src/app/building/page.tsx`

**Interfaces:**
- Consumes: `PageHeader`, `items`, cards and sections from Tasks 4 to 7. Projects filters: All, Websites, Apps, Hardware, Try live (`?filter=` query, default All). Designs filters: All, Flyers, Labels, UI. Building shows status counts and Argus card first.

- [ ] **Step 1:** Build each page to match the preview's list pages; keep each page's `metadata` export.
- [ ] **Step 2:** Run `npm run build`. Expected: build lists `/building` and the four existing list routes as static.
- [ ] **Step 3:** Commit: `git commit -m "Rebuild list pages and add Building now"`.

### Task 9: Item pages

**Files:**
- Modify: `src/app/projects/[slug]/page.tsx` + client, `src/app/tools/[slug]/page.tsx` + client, `src/app/tools/qr-generator/page.tsx` + client (full tool keeps logo embedding, colours and high-resolution PNG export)
- Create: `src/app/building/[slug]/page.tsx`, `src/components/item/ItemPage.tsx`
- Create: `scripts/check-routes.mjs`

**Interfaces:**
- `ItemPage({ item, related }: { item: Item; related: Item[] })`: breadcrumb, media (screenshot, or the play demo when `item.playable`), What it does, Questions, side card (actions, status, runs on, version, type, tech), More in section.
- Each dynamic route exports `generateStaticParams` from `items`, `dynamicParams = false`, and `generateMetadata`; unknown slug calls `notFound()`. Tool JSON-LD has no `aggregateRating`.
- `check-routes.mjs` starts `next start` on port 3100, requests every URL in Global Constraints plus `/projects/nope` and `/building/nope`, prints each status, exits 1 unless all listed URLs are 200 and the two bad ones are 404, then stops the server it started.

- [ ] **Step 1:** Write `check-routes.mjs`. Run `npm run build && node scripts/check-routes.mjs`. Expected: FAIL on `/building/*` (routes missing).
- [ ] **Step 2:** Implement the item pages.
- [ ] **Step 3:** Run `npm run build && node scripts/check-routes.mjs`. Expected: every URL 200, both bad slugs 404, server stopped.
- [ ] **Step 4:** Commit: `git commit -m "Rebuild item pages with live demos and add route check"`.

### Task 10: About, contact, sitemap and cleanup

**Files:**
- Modify: `src/app/about/page.tsx` + client (bio, facts, experience timeline from `jobs`, education, wins, Off the court with `HoopGame`), `src/app/contact/page.tsx` + client (inline error instead of `alert()`, posts to `/api/contact` unchanged), `src/app/sitemap.ts` (add `/building` and building slugs)
- Delete: `src/components/BootSequence.*`, `ScanlineOverlay.tsx`, `RetroWindow.tsx`, `RetroButton.tsx`, `RetroModal.tsx`, `InteractiveTerminal.tsx`, `DesktopIcon.tsx`, `FolderIcon.tsx`, `TerminalText.tsx`, `KonamiEasterEgg.tsx`, `ProjectCard.tsx`, `ProjectDetailView.tsx`, `src/app/home.module.css`, and any other file no longer imported
- Modify: `package.json` (remove `animejs`, `@types/animejs`)

- [ ] **Step 1:** Build About and Contact; on contact failure render the message `Something went wrong sending your message. Please try again, or message me on LinkedIn.` inline with `role="alert"`.
- [ ] **Step 2:** Delete the old components and `animejs`; run `npm run lint` and `npm run build`. Expected: no errors, no imports of deleted files.
- [ ] **Step 3:** Run `node scripts/check-routes.mjs` and fetch `/sitemap.xml`. Expected: routes pass; sitemap contains `/building/argus`.
- [ ] **Step 4:** Commit: `git commit -m "Rebuild About and Contact, update sitemap, remove the retro theme"`.

### Task 11: Final checks

**Files:**
- Create: `scripts/screens.mjs` (headless Chrome on port 9377, like the preview tests: screenshots of every page at 1440×900 and 390×844, a reduced-motion pass, records console errors and `document.documentElement.scrollWidth`; stops the browser and server it started)

- [ ] **Step 1:** Run `npm test`, `npm run lint`, `npm run build`. Expected: all pass.
- [ ] **Step 2:** Run `node scripts/check-routes.mjs`. Expected: pass.
- [ ] **Step 3:** Run `node scripts/screens.mjs`. Expected: no console errors; every phone page has `scrollWidth` 390; with reduced motion, no element has a running animation (`document.getAnimations().length === 0`); compare screenshots with `docs/design/library-preview` and fix differences.
- [ ] **Step 4:** Commit: `git commit -m "Add screenshot checks and fix final differences"`. Stop every server and browser started. Report to Sas with screenshots; do not push or merge.
