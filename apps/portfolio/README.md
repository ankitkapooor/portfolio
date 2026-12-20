# Ankit Kapoor · Portfolio

[Production](https://ankitkapoor.me) · Next.js static export on Cloudflare Pages · Node 24

## Project directory

- [Market Entry War Room](https://ankitkapoor.me/work/market-entry-war-room)
- [The Exception Engine](https://ankitkapoor.me/work/exception-engine)
- [ValueLens](https://ankitkapoor.me/work/valuelens)
- [The Escalation Frontier](https://ankitkapoor.me/work/escalation-frontier)
- [OrthoCode AI](https://ankitkapoor.me/work/orthocode-ai)
- [tandem](https://ankitkapoor.me/work/tandem)
- [Narrative vs. Numbers](https://ankitkapoor.me/work/narrative-vs-numbers)
- [Catalog Underwriter](https://ankitkapoor.me/work/catalog-underwriter)
- [Bill Buster](https://ankitkapoor.me/work/bill-buster)
- [The Moat Test](https://ankitkapoor.me/work/the-moat-test)
- [Priced In](https://ankitkapoor.me/work/priced-in)
- [Disrupt This Business](https://ankitkapoor.me/work/disrupt-this-business)
- [FlyCast](https://ankitkapoor.me/work/flycast)
- [Ideology Inventory](https://ankitkapoor.me/work/ideology-inventory)
- [Wordle Solver](https://ankitkapoor.me/work/wordle-solver)

## Build and test

Run `npm ci`, `npm run validate:content`, `npm test`, `npm run lint`, `npm run build`, then `npm start`. The export goes to out/. The postbuild check covers public routes, the sitemap, media and the résumé.

For browser checks, copy scripts/preview-check.mjs into a temporary npm directory with playwright and axe-core installed. Run `npx playwright install chromium` and `node preview-check.mjs https://your-preview-host`. This saves screenshots at three widths, checks overflow, search, navigation, the evidence switch and serious axe violations.

## Editing

- content/work.ts owns the directory, links, screenshots, project paths and sitemap entries. content/projects.ts supplies the five extended research dossiers. Keep the slugs aligned.
- content/decisions.ts controls featured questions and audience ordering. components/lab.tsx contains explicitly synthetic examples.
- content/notes.ts holds short essays. components/home.tsx holds recruiting availability. Update both the public PDF and content/about.ts when experience changes.
- Cloudflare Pages uses apps/portfolio, npm run build, out. Preview on a branch before merging to main.

## Optional operations

The site works without either integration. For event counts, bind an Analytics Engine dataset as EVENTS to Pages Functions and set NEXT_PUBLIC_EVENTS=1 for the desired build. The endpoint accepts same-origin allowlisted events and strips query strings in the client. Treat public counts as approximate. case_study_read is a 30-second scroll proxy.

For link monitoring, copy monitor/wrangler.example.jsonc to monitor/wrangler.jsonc, bind a dedicated STATUS KV namespace and deploy the separate worker from monitor/. Set NEXT_PUBLIC_STATUS_URL to its HTTPS URL and rebuild. It retries failed HTTP checks once, logs failures and marks unavailable demos for up to one hour. HTTP reachability does not test in-app workflows. Configure alert delivery independently.
