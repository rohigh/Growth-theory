# Growth Theory launch audit — 8 December 2026

Production: https://growththeory.co.in
Repository: https://github.com/rohigh/Growth-theory
Prompt: [WEBSITE-LAUNCH-PROMPT.md](WEBSITE-LAUNCH-PROMPT.md)

This audit applies the reusable prompt to Growth Theory. The RVP checklist is an example, not evidence about this site. No RVP Google identifiers, accounts or business information were copied.

The owner confirmed dhanush@growththeory.co.in and +91 95661 92026, reported Search Console already configured, and requested email/phone contact only for now. This is a static mirror of published Framer output, not an editable Framer project or CMS integration. English is the only existing language.

| # | Check | Result and evidence |
|---|---|---|
| 1 | Initial HTML | Main content and section anchors exist in static HTML. Hydrated preview has one H1 and no captured console errors. Dedicated JavaScript-disabled visual test remains unverified; animation reveal styles may affect that experience. |
| 2 | robots.txt | Added public crawl rules, admin/API exclusions and canonical sitemap reference. These rules are not access control. |
| 3 | sitemap.xml | Added home and privacy canonical URLs only. No CMS, drafts or translated routes exist. |
| 4 | Titles | Build checks verify unique titles for home, privacy and 404. |
| 5 | Descriptions | Replaced template description in initial HTML and client metadata; unique privacy/error descriptions. |
| 6 | H1 | Exactly one H1 per generated page. Changed decorative hero brand text to a paragraph in HTML and React module; rendered preview confirms one H1. Existing H2/H3 hierarchy retained. |
| 7 | Canonicals | Home uses https://growththeory.co.in/; privacy uses /privacy. Client metadata no longer points at the original Framer domain. Error page is noindex. |
| 8 | Social cards | Absolute branded 1200×630 JPEG, OG/Twitter metadata and image descriptions. Original photos retained separately. |
| 9 | 404 | Added branded 404.html and removed homepage fallback rewrite. Unknown paths must return HTTP 404; local server implements equivalent handling. |
| 10 | Redirects | Configured permanent /index.html → / redirect; clean URLs and no trailing slash for interior pages. Configured and verified a Vercel project-domain www → apex 308 redirect. Original section fragment IDs retained. |
| 11 | Alt text | Added missing empty alt on decorative video thumbnails; existing project/team descriptions and decorative alternatives retained. Generic “Project Image” / “Team Image” still need a content-specific accessibility pass. Not marked fully complete. |
| 12 | Images | Converted 18 large JPG photographs to WebP. Originals, source URL manifest and optimized-assets.json retained. Existing responsive srcsets/dimensions retained. No new licensing rights inferred. |
| 13 | Loading | Existing Framer responsive image-loading behavior retained; video preview thumbnails now lazy. Comprehensive below-fold/LCP performance verification remains open. |
| 14 | Organization | JSON-LD uses only confirmed name, domain, email and phone. No invented address, ratings or business claims. Build parses schema JSON. |
| 15 | Breadcrumbs | Privacy has visible Home / Privacy policy navigation and matching BreadcrumbList. Homepage sections are not separate pages. |
| 16 | Links | Template enquiry CTAs now point to direct contact. Email and telephone targets fixed. Privacy linked sitewide. Existing generic social homepages and sample case-study content require owner review; do not infer real profile URLs or client outcomes. |
| 17 | Analytics | No supplied GTM/GA4 ID; no Google tracking installed. No production environment variables found. Analytics is pending only if requested. |
| 18 | Search Console | Owner reports existing setup. Verification/DNS untouched. Account ownership, new sitemap submission/acceptance and indexing have not been independently verified. Submit https://growththeory.co.in/sitemap.xml in the existing property. |
| 19 | Privacy | Added linked English privacy page describing Vercel, direct email/phone, external services and absence of Google analytics. Does not invent fixed retention periods or claim legal certification. Owner should confirm actual email retention practices. |
| 20 | Enquiries | Email/phone only by explicit owner decision. Template form hidden and original Framer submission endpoint removed. No form delivery, receipt, attachment or backend success is claimed. |

## Validation

- `npm run build`: prepares launch output, checks all 325 original manifest assets and module dependencies, section IDs, generated-page titles/H1s/descriptions/canonicals/social URLs/schema/assets, corrected contact links, robots and sitemap. A separate scan of 76 homepage links found no missing internal fragment targets.
- Preview browser: desktop layout preserved, 390px mobile view has no horizontal overflow, one hydrated H1, template forms not visible, enquiry CTA scrolls to direct contact. No captured console errors at inspection time.
- Existing animated headings render. Production hero showreel playback was verified (readyState 4, playing, currentTime advancing). An early preview logged a failed external Framer editor-bar import; that unused editor loader was removed before production. Full animation regression remains broader than this smoke test.
- Production HTTP verification is recorded below after deployment. A successful build alone is not evidence that every launch item is complete.

Production HTTP checks: homepage, privacy, robots, sitemap and social image returned 200; sitemap parsed as XML; unknown URL returned branded noindex 404; /index.html?audit=1 redirected permanently preserving the query; /privacy/ redirected to /privacy. The first check found www returning 200 rather than redirecting, so an explicit host rule and Vercel project-domain redirect were added. The final www response is 308 to the apex, preserving ?audit=1. See [production-checks.json](production-checks.json) for final observed responses.

## Maintenance

Run `npm run build` before publishing. `scripts/prepare-launch.mjs` reapplies metadata/contact/page changes and optimized image mappings; it is safe to rerun. Keep `asset-manifest.json` and original assets as source records. Remirroring Framer overwrites compiled files: rerun the build and inspect the site after every mirror update. This mirror does not automatically ingest future Framer/CMS edits.

Update sitemap entries and launch tests when adding public pages. Keep Google verification records. If analytics or form delivery is later connected, update the privacy page and verify the integration before claiming it works. Never send enquiry text or personal contact information to analytics.

Review sample testimonials, case-study modal text, prices and generic social links before treating the content as final business claims. These were preserved from the requested clone and are not validated by this audit.
