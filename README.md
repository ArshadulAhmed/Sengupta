# Dr. Soumik Sengupta — Professional portfolio (private review draft)

A responsive, statically exported Next.js/TypeScript portfolio for a psychiatrist, medical educator and researcher. Built using public professional information; this is **not an approved official website**. Do not publish or represent it as authorised before Dr. Sengupta reviews and approves it.

## Development

Requirements: Node.js 20.9+ (use a supported LTS release), npm.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
```

Open http://localhost:3000. Static HTML/CSS/JS is generated in `out/` for a generic static host or Vercel. For a local production preview, run `python -m http.server 8080 --directory out` or another static file server.

## Project structure

- `app/` — page, responsive design, metadata, robots and sitemap
- `components/` — navigation and interactive publication discovery
- `data/` — public professional facts, publications, launch config
- `public/` — locally hosted, generated Assam-inspired landscape (illustrative, not a doctor or verified place photograph), monogram favicon
- `docs/CONTENT-REVIEW.md` — evidence and approval checklist

## SEO and publication controls

The default build uses noindex/nofollow. No production canonical URL or sitemap entries are generated until `SITE_PUBLIC=true` and `SITE_URL=https://<approved-domain>` are configured. No domain is assumed.

Do not rely on search engine directives to protect private content. If hosted before approval, enable password/access protection and keep the private repository private. No analytics, tracking pixels, patient forms, data storage, or fabricated patient reviews are included.

After approval: set the final domain and publication flag in the build environment; verify canonical, robots meta and sitemap; configure HTTPS, preferred domain redirects, Search Console and any approved institution/clinic details. Ensure the actual hosting platform exposes the exported files, then check search indexing and Core Web Vitals. No search ranking is promised.

## Branch policy

The initial repository commit is a minimal README. This implementation belongs to `development-chatgpt` and should be reviewed before merging or deploying.
