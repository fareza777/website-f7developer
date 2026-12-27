# F7 Developer

The official F7 Developer studio website. A playable browser game library and studio portfolio with Android games, apps and release notes.

Live website: [f7developer.com](https://f7developer.com/). The `www` address redirects to the main domain.

## Run locally

Use Node.js 22.13 or later.

```sh
npm ci
npm run dev
```

Development uses the Next.js port printed in the terminal (normally 3000).

To preview the static production build:

```sh
npm run build
npm run preview
```

Open http://127.0.0.1:4177. Set `PORT` to change the preview port.

## Pages and content

- Home, Games, Products, Studio, Updates, and Contact
- Twenty-three playable browser games, twenty-two Google Play games and eleven Android app pages
- Seventeen web game launch guides, four Android release notes, website privacy, and a custom 404
- Search and category filters, direct category links, keyboard-friendly mobile navigation, and screenshot lightboxes

Browser games live in `src/lib/arcade.ts`. See [Adding a browser game](docs/WEB-GAMES.md) for the distribution format, artwork and release checks. The search dialog covers both browser and Android games. Favorites and recent plays stay in the browser.

Product data is in `src/lib/data.ts` and release notes are in `src/lib/updates.ts`. Official product artwork and screenshots are stored locally in `public/images/products`. Asset source keys are documented in `scripts/asset-sources.json`; run `node scripts/import-assets.mjs` to refresh the official images.

## Community likes

[Most liked](https://f7developer.com/games/#most-liked) ranks the browser games, shows the total and the time of the latest active like. Use Refresh to see new activity. A bookmark saves a favorite on this browser only. Votes are per browser profile, so a person using a different profile or clearing storage can vote again.

The static site loads a single snapshot from `GET /api/likes`. The first like creates a random browser identifier. `PUT /api/likes/<game>` and `DELETE /api/likes/<game>` require a same-origin request and the identifier in `X-F7-Voter`. The Worker checks the catalogue and rate limit and returns the new snapshot. D1 stores a hash of that identifier and maintains totals with SQL triggers. Game files and pages still use static asset delivery.

`npm run preview` uses a temporary in-memory SQLite database with the same migrations and API handler. Restart the preview to reset it. Use `npm run test:e2e -- tests/e2e/likes.spec.ts` to exercise independent browser profiles. The live database is `f7-arcade-likes`. Its initial migration is already applied. For future schema changes, test the new migration with `npx wrangler d1 migrations apply f7-arcade-likes --local` before applying it with `--remote`.

The home and studio background is original AI-generated promotional concept art. It is not presented as a screenshot from any game. Android cards and screenshot galleries use official Google Play assets. Browser game cards use F7 marketing covers.

The catalogue was checked against [F7 Developer on Google Play](https://play.google.com/store/apps/dev?id=7590575640597683388) on October 10, 2026.

## Contact

The form prepares a `mailto:` draft. It does not submit, store, or send visitor messages. Visitors review and send the draft in their own email app. Every draft, including press and collaboration, goes to the studio mailbox `fajar.mreza@f7developer.com`. Direct email links remain available if no email app is configured.

## Deployment

Cloudflare Workers Builds publishes the whole site from `main`. Start from the latest `origin/main`, include new privacy pages in `src/app/sitemap.ts`, and merge the changes into `main`. Use `npm run preview` locally. A manual Wrangler upload would replace the entire site, even for a single privacy page, so the project blocks local production deploys.

The production check verifies the published games, guides and privacy URLs in the static export before upload. Keep the route list in `scripts/release-policy.mjs` current when adding or intentionally retiring a release.

Set `NEXT_PUBLIC_SITE_URL=https://f7developer.com` before building. This is configured in Cloudflare Workers Builds and documented in `.env.example`. It keeps canonical URLs, social previews, robots, and the sitemap on the official domain. Redeploy after changing it because the metadata is generated at build time.

## Checks

```sh
npm test
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

Browser tests cover desktop and mobile, all main routes, catalogue search and filters, navigation between filtered and complete catalogues, official store URLs, the screenshot viewer, keyboard navigation, email drafts, missing images, overflow, and WCAG A/AA accessibility through axe. Product catalogues are also checked with JavaScript disabled. Screenshots are saved in the ignored `artifacts/` directory.

Set `PLAYWRIGHT_BASE_URL` to a deployment's public URL to run the same browser checks against the deployed website without starting a local preview server.
