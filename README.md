# Jeffrey & Marta’s wedding day companion

A mobile-first digital program for March 6, 2026. Guests can choose their name, read their note, follow the ceremony and find their reception table. The production build contains 22 directly addressable HTML pages, including all 15 table pages.

## Local development

Use Node.js 24 LTS and npm. The lockfile pins the toolchain.

```sh
npm ci
npm run dev
```

Run `npx astro check` for TypeScript and template diagnostics. Run `npm run build` to generate the site at the domain root. Astro writes the output to `dist/`.

## GitHub Pages

For a project site, set the base to the repository path during both build and preview.

```sh
BASE_PATH=/martaAndJeffrey npm run build
BASE_PATH=/martaAndJeffrey npm run preview
```

Open the printed local address with `/martaAndJeffrey/` appended. For deployment, upload the contents of `dist/` as the GitHub Pages artifact or copy them into the configured Pages publishing branch. Include the generated `.nojekyll` file and the entire `_astro/` directory. For a custom domain served at its root, omit `BASE_PATH`.

For the current `main /docs` setup, stamp the generated site with the same timestamp as the commit that publishes it.

```sh
pages_commit_time=$(date -u +%Y-%m-%dT%H:%M:%SZ)
COMMIT_TIME="$pages_commit_time" BASE_PATH=/martaAndJeffrey npm run build -- --outDir docs
git add -- docs
GIT_COMMITTER_DATE="$pages_commit_time" git commit --date="$pages_commit_time" -m "Update published site"
git push origin main
```

**Publication requires the couple’s approval.** The deployed HTML makes every guest name, seating assignment and welcome note publicly retrievable. This also applies to the source JSON in a public repository. Guest selection personalizes the interface and provides no access control.

## Content and architecture

| Source | Purpose |
| --- | --- |
| `src/data/guests.json` | Unmodified copy of the supplied Desktop file. Each original name key identifies a guest. |
| `src/lib/guests.ts` | Validates records at build time, preserves mixed case, prepares searchable names, sorts guests and groups tables numerically. An optional explicit `displayName` overrides formatting. |
| `src/data/wedding.json` | Names and wedding date. |
| `src/data/schedule.json` | Temporary event times and contextual links. |
| `src/data/ceremony.json` | Illustrative service order, hymn text, refrain and editable singing sequence. |
| `src/data/couple.json`, `src/assets/couple.jpg` | Replaceable introduction, thank-you, photograph and alternative text. Astro generates responsive WebP files. |

The shared layout uses ordinary links, a persistent desktop sidebar and a native modal dialog on mobile. A native disclosure provides mobile navigation with JavaScript disabled. The schedule, hymn, directory and table lists render at build time.

The session stores only the original guest key under `jeffrey-marta:wedding:guest:v1`. Each page validates it against a compact identity list. The welcome page alone receives the note text. Friend search links directly to tables. When storage is unavailable, a URL fragment carries the chosen key to the immediate welcome note. Explicit deep links stay accessible, and `/?change=1` opens name selection.

Cross-document View Transitions enhance normal navigation. A small render-blocking head module registers the lifecycle handlers before the first reveal. It is bundled as a standalone Vite entry and executes on the main thread. Seating routes slide according to their place in the flow, and returning to the seating chart restores the friend search. Browsers without these enhancements follow the same links. Reduced-motion preferences skip page transitions and shorten drawer animations.

All production assets are same-origin. After the first page loads, a service worker caches the generated pages, scripts, styles, and images, starting with Schedule and Seating. Pages can open offline once their files have been saved. If a download fails, the worker retries missing files on a later page load or when the browser reconnects. A new deployment replaces the offline cache after tabs using the previous version close.

Home and Welcome Note offer Add to Home Screen on supported devices and show when the current browser or installed app is ready offline. On iPhone, open the installed app while connected so it can populate its own cache.

## Content awaiting confirmation

Replace the temporary timeline, confirm the ceremony order, and supply the final portrait and couple introduction. The sample hymn uses Charles Wesley’s public-domain text as printed in Psalter Hymnal (Gray), number 267. The Enfield arrangement is the intended musical setting. Confirm the authorized words, sequence and repetitions before the ceremony. [Hymn text](https://hymnary.org/hymn/PsH/267) · [Hymnal rights notice](https://hymnary.org/media/fetch/96003) · [Placeholder photograph](https://www.pexels.com/photo/1024993/)

## Verification

The production build was tested under `/martaAndJeffrey/`. Automated checks resolved the generated internal links and assets, exercised guest selection, reload and returning visits, changed identity, matched personal notes and table assignments, and verified that friend searches preserve identity. Chrome checks covered stale and unavailable storage, the JavaScript-disabled mobile menu and hymn, Escape dismissal, reduced motion, narrow layouts at 320 CSS pixels and directional transitions on forward navigation and browser Back.

| Local production measurement | Result |
| --- | --- |
| Entire generated site, uncompressed, including all image variants | Under 640 KB |
| Application JavaScript, gzip, conservative upper bound per page | Under 3 KB |
| Stylesheets and inline CSS, gzip, conservative upper bound per page | Under 4 KB |
| Client framework runtime | 0 KB |

Size bounds include all shared external code plus the largest page’s inline code. HTML-embedded content is included in the whole-site size. Lighthouse measurements use a local Chrome mobile simulation and describe the welcome route.

The welcome route scored 100/100 for performance and 100/100 for accessibility, with cumulative layout shift of 0 in Lighthouse 13.7.0.
