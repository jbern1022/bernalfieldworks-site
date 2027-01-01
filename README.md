# bernalfieldworks.com

Company website for Bernal Field Works. Static Astro site, deployed to Cloudflare Pages.
Spec: Notion "Bernal Field Works website — accepted strategy and implementation specification (2026-12-12)".

## Run locally
```
npm install
npm run dev          # http://localhost:4321
npm run build        # outputs dist/
npm run check:links  # fails on any broken internal link (run after build)
```

## Where things live
- `src/data/site.ts`: mission, status line, contact email, `preview` flag
- `src/data/projects.ts`: project catalog (stage, verified date, limitations). `needsReview: true` hides a project when `preview` is false
- `src/data/services.ts`: the two consulting lanes
- `src/styles/global.css`: design tokens (Design spec v1), light/dark
- `public/_headers`: security headers for Cloudflare Pages

## Cloudflare Pages settings
- Framework preset: Astro · Build command: `npm run build && npm run check:links` · Output: `dist` · Node 22
- Private preview: protect the `*.pages.dev` preview with Cloudflare Access (noindex alone is not enough)

## Rollback
Cloudflare Pages → project → Deployments → pick the last good deployment → "Rollback to this deployment".
Git: `git revert <bad commit>` and push; never force-push main.

## Launch gates (do not skip)
1. `site.preview = false`, remove `X-Robots-Tag` from `public/_headers`, replace `public/robots.txt` with an allow-all + sitemap
2. `site.contactVerified = true` only after hello@ delivery is tested both ways
3. Confirm every project stage, link and the About bio; remove or confirm all `needsReview` projects
4. Verify Transparency funding disclosure and Privacy notice against real practices
5. DNS cutover per the Notion checklist (mail records DNS-only, SES verified) — separately approved
6. Status line changed to "Bernal Field Works LLC, a Florida limited liability company." once the LLC was effective on Sunbiz (Jan 1, 2027)

## License

Copyright © Joseph Bernal. All rights reserved. The site code, copy, logo and images are not licensed for reuse.
