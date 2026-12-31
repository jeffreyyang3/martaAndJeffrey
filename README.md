# Jeffrey & Marta’s wedding day companion

A mobile-first digital program for March 6, 2027. Guests can choose their name, read their note, follow the ceremony and find their reception table. The production build contains 24 directly addressable HTML pages, including all 15 table pages.

## Local development

Use Node.js 24 LTS and npm. The lockfile pins the toolchain.

```sh
npm ci
npm run dev
```

Run `npx astro check` for TypeScript and template diagnostics. Run `npm run build` to generate the site at the domain root. Astro writes the output to `dist/`.

## Photo and video uploads

Open `/photo/` after selecting a guest. Each upload uses the normalized guest name and a random UUID. The shared RSVP password unlocks signed forms locally. The browser remembers the forms until expiry or **Forget access**. Only the forms grant upload access. The selected name is self-reported.

For a fresh seven-day window, run `npm run build:photos` in a shell with `WEDDING_PASSWORD` set. This calls `~/code/wedding-upload-generator`, which uses the dedicated signing key in macOS Keychain. The command updates `public/upload-policy.enc.json` and builds locally. Check the printed Pacific expiration time. Use the publishing steps below and include the encrypted file in the commit. Renew shortly before the wedding. Ordinary builds preserve the policy and never require the generator. Use port 4321 on localhost or 127.0.0.1 for local uploads.

The private bucket accepts signed POSTs under `wedding-uploads/` up to 250 MB each. S3 checks declared types, not file contents. Local tests use the same folder. UUIDs prevent accidental collisions in practice, but a known key can be overwritten and versioning is off. Anyone can try password guesses offline. Anyone holding an unlocked form can reuse it until expiry, even after a rebuild. There is no aggregate quota. Disable the signer key to revoke outstanding forms. Never commit keys, passwords or unlocked forms.

## GitHub Pages

GitHub Pages serves the site at https://jeffreyandmarta.fun/ from the root of the domain. Astro copies `public/CNAME` and `public/.nojekyll` into the output on each build. Run `npm run preview` after a local build to check the site at the printed address.

For the current `main /docs` setup, stamp the generated site with the same timestamp as the commit that publishes it.

```sh
pages_commit_time=$(date -u +%Y-%m-%dT%H:%M:%SZ)
COMMIT_TIME="$pages_commit_time" npm run build -- --outDir docs
git add -- docs public/upload-policy.enc.json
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

The shared layout uses ordinary links, a persistent desktop sidebar and a native modal dialog on mobile. The schedule, hymn, directory and table lists render at build time.

The session stores only the original guest key under `jeffrey-marta:wedding:guest:v1`. Each page validates it against a compact identity list. The welcome page alone receives the note text. Friend search links directly to tables. Name selection requires JavaScript and local storage. Guests opening a deep link first choose a name and then return to the requested page. A selection from the homepage opens the personal note. Returning guests open the schedule from the homepage. Use `/?change=1` to switch guests. This client-side check guides navigation and does not restrict access to the static files.

Cross-document View Transitions enhance normal navigation. A small render-blocking head module registers the lifecycle handlers before the first reveal. It is bundled as a standalone Vite entry and executes on the main thread. Seating routes slide according to their place in the flow, and returning to the seating chart restores the friend search. Browsers without these enhancements follow the same links. Reduced-motion preferences skip page transitions and shorten drawer animations.

All production assets are same-origin. After the first page loads, a service worker caches the generated pages, scripts, styles, and images, starting with Schedule and Seating. Pages can open offline once their files have been saved. If a download fails, the worker retries missing files on a later page load or when the browser reconnects. A new deployment replaces the offline cache after tabs using the previous version close.

The sidebar shows when the current browser is ready offline.

## Content awaiting confirmation

Replace the temporary timeline, confirm the ceremony order, and supply the final portrait and couple introduction. The sample hymn uses Charles Wesley’s public-domain text as printed in Psalter Hymnal (Gray), number 267. The Enfield arrangement is the intended musical setting. Confirm the authorized words, sequence and repetitions before the ceremony. [Hymn text](https://hymnary.org/hymn/PsH/267) · [Hymnal rights notice](https://hymnary.org/media/fetch/96003) · [Placeholder photograph](https://www.pexels.com/photo/1024993/)

## Verification

The original project-site build was tested under `/martaAndJeffrey/`. Automated checks resolved the generated internal links and assets, exercised guest selection, reload and returning visits, changed identity, matched personal notes and table assignments, and verified that friend searches preserve identity. Chrome checks covered stale and unavailable storage, the JavaScript-disabled mobile menu and hymn, Escape dismissal, reduced motion, narrow layouts at 320 CSS pixels and directional transitions on forward navigation and browser Back.

| Local production measurement | Result |
| --- | --- |
| Entire generated site, uncompressed, including all image variants | Under 640 KB |
| Application JavaScript, gzip, conservative upper bound per page | Under 3 KB |
| Stylesheets and inline CSS, gzip, conservative upper bound per page | Under 4 KB |
| Client framework runtime | 0 KB |

Size bounds include all shared external code plus the largest page’s inline code. HTML-embedded content is included in the whole-site size. Lighthouse measurements use a local Chrome mobile simulation and describe the welcome route.

The welcome route scored 100/100 for performance and 100/100 for accessibility, with cumulative layout shift of 0 in Lighthouse 13.7.0.
