# sasgrid.online redesign: the Library

Date: 2026-12-16 · Branch: `redesign/library` · Preview as of version `1797438622-9254`: https://claude.ai/artifact/TbfJ3MwqMGWgaEdYTByzM8

## Intent

Sas wants sasgrid.online to be a place to **publish work**, not only a portfolio. People should be able to use the tools, follow what Sas is building, read the research and see the projects. The current site already treats Tools, Research and Designs as libraries with their own pages; the redesign keeps that and replaces the retro terminal look with the approved "Library" design: Material 3 Expressive, colourful tonal tiles, a top menu, and lively but calm motion.

The page leads with Sas (name, role, live status), then tools, then everything else.

## Goals

- Rebuild every page in the Library design, matching the approved preview.
- Keep publishing first-class: Tools, Building now, Research, Projects and Designs each have a list page and item pages.
- Keep all playful extras Sas chose: playable projects, tool demos, Ask me anything, live clock and page tone, hoop game, hidden secrets, My story, releases timeline, GitHub activity.
- Make it feel alive: moving shape cluster that follows the cursor, rotating "latest" line, count-ups, cards that rise in sequence, scroll progress in the top bar.
- Keep every existing URL, the sitemap, robots, redirects, metadata and the contact form API working.

## Non-goals

- No CMS or written posts (devlog) in this round. The design leaves room for a "Posts" library later.
- No change to `/api/contact` behaviour or its email providers.
- No new hosting setup; the site stays on its current Vercel project.

## Anti-goals (a failure even if it works)

- Broken links or lost search ranking: any existing URL that 404s.
- Remote font or icon CDNs, gradients, hover lift, uppercase eyebrows (house style "never" list).
- Showing private details: no screenshots of personal data from Life Hub, Tracker or Cashly, no client names, no DirectFN specifics beyond "Java-based systems".
- Motion that ignores "reduce motion": every animation must switch off.
- Making things up: no invented dates, versions, ratings or numbers.

## Approaches considered

1. **Rebuild the pages inside the current Next.js project (chosen by Sas).** Replace the components and page clients route by route on a branch. Keeps routing, SEO, sitemap, the contact API and Vercel setup. Moderate work; lowest risk.
2. New Next.js project from scratch, then copy content across. Cleaner start, but higher risk of losing working pieces (contact form, redirects, metadata) and more work.
3. Home page first, other pages later. Fastest visible change, but the site would mix two designs for a while.

## Decisions made with Sas

- Approach 1, on branch `redesign/library`, in small steps. Nothing goes live until Sas approves the finished branch.
- All in-progress projects are public, described at feature level only (Argus, Hush, Life Hub, Tracker, Cashly, Workout Tracker, Java practice). Only Argus links to source (the only public repo of those).
- Keep all extras listed under Goals.
- Top menu on desktop and phone (Sas found the rail and pill dock "app-like"). This is a deliberate exception to the house-style navigation for this project.
- Colourful tonal tiles (the last preview), not the neutral "clean" pass.

## The site as visitors meet it

- **Top bar** (sticky, blurs on scroll, thin progress line): SG logo and name, links to Tools, Building now, Research, Projects, Designs, About; Search button (opens a centred search pop-up, `/` shortcut); Say hello. On phones: logo, search, menu sheet.
- **Home**: intro tile (rotating "latest" line, name, role, Say hello / Resume / GitHub, Ask me anything with suggestion chips) beside a purple profile card (live Colombo time and status, four facts, links, page-tone buttons); a colour-coded strip (Now, Studied, Researching + counts); My path timeline and wins; hoop game and GitHub activity; My story (pinned horizontal chapters); "Tools I work with"; then numbered sections: 01 Tools (live QR + two tools with demos), 02 Building now (Argus card with orbit diagram + others + Follow along), 03 Projects (playable spotlight + grid), 04 Releases, 05 Research, 06 Designs, contact card, footer.
- **List pages** (`/tools`, `/building`, `/research`, `/projects`, `/designs`): breadcrumb, big title, intro, stats or filters, content as in the preview (Projects has a "Try live" filter; Designs opens a lightbox).
- **Item pages** (`/tools/[slug]`, `/projects/[slug]`, `/building/[slug]`): breadcrumb, title, media (screenshot or the live demo for rover, scoreboard, PC builder, RFID), "What it does", questions, side card with actions, status, platform, version, tech, then "More in …".
- **About**: bio, facts card, experience timeline, education, wins, Off the court with the hoop.
- **Contact** (`/contact`): restyled form posting to the existing `/api/contact`; failures shown inline (replaces `alert()`).

## Routes

Keep: `/`, `/about`, `/projects`, `/projects/[slug]`, `/tools`, `/tools/[slug]`, `/tools/qr-generator`, `/research`, `/designs`, `/contact`, `/api/contact`, `robots`, `sitemap`.
Add: `/building` and `/building/[slug]` (added to the sitemap).
`/tools/qr-generator` keeps working as the full QR tool, keeping its current features (logo embedding, colours, high-resolution PNG export); the home tile is a quick version.

## Data

- Keep `src/data/projects.ts` (projects + tools, existing slugs) as the source for Projects and Tools; add the short visitor copy from the preview as fields (`summary`, `status`, `platform`, `version`, `features`).
- New `src/data/building.ts` (the seven in-progress projects), `src/data/designs.ts` (moved out of the designs page), `src/data/path.ts` (jobs, wins, education; replaces the parts of `experiences.ts`/`socials.tsx` the new pages use).
- Repos and releases: fetched at build time and revalidated (for example every 6 hours) from the public GitHub REST API (no token needed), public repos only, from a list of repos Sas picks (not "any recently pushed repo"). Releases come from public repo releases (Argus, typer); the 2024 paper is a static entry.
- Contribution count and calendar: the GitHub GraphQL API needs a token (no anonymous access, and REST has no calendar). Use a read-only fine-grained token stored only as a Vercel environment variable (never committed), with a committed snapshot as the fallback. If Sas prefers no token, use the snapshot only and refresh it by hand. Every place that shows the count (GitHub tile, "latest" line, numbers) reads from this one source; nothing is hard-coded.

## Copy

- All visitor copy gets a wording pass against the live site and the resume before it is ported. Nothing may claim more than they support (for example not "I write Java every day" or "the quickest way is LinkedIn"). Ask me anything answers follow the same rule.

## Build notes

- Fonts and icons self-hosted with `next/font/local`: Roboto Flex, Roboto Mono, VT323 (amber mode only), and a subset Material Symbols Rounded font (only the icons used).
- Styling: design tokens as CSS variables in `globals.css`; component styles in CSS Modules ported from the preview CSS. Tailwind can stay installed but is not needed; `animejs` is removed with the old components.
- Server components for pages and data; small client components only for interactive pieces (top bar, search, ask box, clock, QR, demos, hoop, story, secrets).
- Remove: BootSequence, ScanlineOverlay, RetroWindow/Button/Modal, InteractiveTerminal, DesktopIcon, FolderIcon, theme switcher and sounds. The Konami code moves into the new secrets module.
- Reduced motion: one hook/class that turns off every animation and canvas loop.

## Fixes to fold in

- Tool JSON-LD has a made-up `aggregateRating` (4.8 from 24): remove it.
- Layout JSON-LD `sameAs` uses the wrong LinkedIn (`sasanka-wakkumbura`) and `worksFor: Freelance`: change to `sasankaravindu` and DirectFN.
- WhatsApp sender "Download" points at a private repo's releases: needs a public download location, or the button shows "Coming soon" (Sas to decide).
- Contact page `alert()` → inline error message.

## Checks before handing over

`npm run build` and `npm run lint` pass; every old URL returns 200; sitemap lists all pages; phone and desktop screenshots of every page; reduced-motion check; no console errors; Lighthouse accessibility pass on home and one item page.

## Left to the builder

Component boundaries, file names, exact CSS Module split, revalidate interval, and how the snapshot fallback is stored, as long as the above holds.

## Answered by Sas (2026-12-16)

- Live contributions: yes, use a read-only GitHub token stored as a Vercel environment variable (`GITHUB_TOKEN`), with the committed snapshot as fallback. Sas creates the token and adds it in Vercel; the site works without it.
- The public `finance-tracking` repo is Cashly: Cashly links to its source.
- GitHub tile shows only repos Sas picks. For now: argus, typer, Basketball_ScoreBoard, IslandSafaris.
- Page tone: always the blue Day look. The time-of-day toning and its buttons are dropped.
- Dates follow the resume: Metacoders Jan 2025 to 2026; The Ceylon Spice Hub, Creative Designer and Web Developer, 2022 to 2026.
- WhatsApp sender: the download button says "Coming soon" until there is a public download.

## Still open with Sas (not blocking)

- A photo for the profile card (initials until then).
- Written updates (devlog) as a later library.
- Name letters stretching on hover: kept for now.
