# Draft verification

- Next.js production static export: PASS (all routes prerendered).
- TypeScript: PASS (build type checking).
- Static checks: PASS — one H1, title, description, noindex/nofollow, structured data, section anchors, image, booking phone link, no canonical or sitemap entries in private mode.
- Headless Chromium: PASS at 1440, 390 and 320 CSS pixel viewport widths. No horizontal overflow or page errors; local hero image loaded.
- Publications: initial 3 cards, expansion to 14, category filter, text search, no-results state and reset all passed.
- Mobile navigation: toggle, link navigation and close passed at 390 and 320 CSS pixels.
- Desktop and mobile screenshots visually inspected locally; no public deployment or live Lighthouse/Core Web Vitals audit performed.

The browser smoke tests were run against the exported site using a temporary standalone Chromium. The reproducible static verification script is included in scripts/check-static.mjs. Content authorisation and genuine portrait remain outstanding (see CONTENT-REVIEW.md).
