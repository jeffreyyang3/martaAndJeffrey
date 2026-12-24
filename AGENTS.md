# Project guidance

## Sidebar commit time and GitHub Pages

- Always show the latest site commit time in the shared sidebar on every published page, including the mobile navigation drawer. Keep the existing `Last commit` label, Pacific time display, and ISO timestamp in the `<time>` element.
- Before publishing, build into `docs/` at the root of `jeffreyandmarta.fun` with `COMMIT_TIME` set to the publishing commit's committer timestamp. Use the same timestamp for the build and commit as shown in the README.
- If the publishing tool assigns the commit time automatically, commit the source changes first. Rebuild with that commit's actual committer timestamp, then commit only the generated output. The sidebar should show the source commit time for this two-commit workflow.
- Verify the timestamp on every generated page and regenerate the offline manifest whenever the generated HTML changes. Push to `main` and confirm that the GitHub Pages deployment succeeds.

## Web performance

- Treat fast mobile loads, stable layout, and responsive guest interactions as feature requirements. Preserve Astro’s static HTML, ordinary links, system fonts, and small page scripts. Keep guest search and seating lookup lightweight and avoid adding runtime frameworks or third-party requests without a clear benefit.
- Keep page payloads small. Use responsive, optimized images with intrinsic dimensions and check which asset variant mobile browsers actually download. Review new JavaScript, CSS, and HTML-embedded data for transfer size and main-thread work.
- Use `npm run build` and serve the generated `dist/` for performance checks. For changes that can affect performance, run Lighthouse in mobile mode on the affected routes. For shared layout or navigation changes, sample the home page, welcome note, About, schedule, ceremony, seating search, table directory, and a table detail page. Compare under the same conditions and investigate any meaningful regression in load time, layout shift, blocking time, or transfer size.
- Check any changed interactions on mobile, especially guest search, seating lookup, and drawer or page animations. Verify reduced-motion behavior when changing animations. Use real-user Core Web Vitals when deployment data is available, including Interaction to Next Paint (INP). Lighthouse navigation runs measure lab loading and Total Blocking Time (TBT).

### Mobile performance baseline

Lighthouse 13.7.0, December 6, 2026. One local production run per page type, using simulated mobile conditions and a server that did not compress transfers. Use these results as a comparison point for future runs.

| Metric | Baseline across eight routes |
| --- | --- |
| Lighthouse performance | 100/100 on every route |
| Largest Contentful Paint (LCP) | 1.1–1.4 s, with About slowest |
| Cumulative Layout Shift (CLS) | 0 on every route |
| Total Blocking Time (TBT) | 0 ms on every route |
| Transfer size | 32–82 KiB per page |
