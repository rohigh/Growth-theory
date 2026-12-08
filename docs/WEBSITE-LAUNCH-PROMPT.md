Use this prompt at the end of a website project. Replace the bracketed values.

Audit and finish this website for launch. Implement and verify all 20 items below in the existing project while preserving its design, content, CMS editing workflow and supported languages.

Site: [production URL]
Repository/workspace: [location]
Hosting: [provider]
Languages: [languages]
Business name, contact information and address: [verified details]
Google Tag Manager container: [GTM-… or none]
Google Analytics measurement ID: [G-… or none]
Google account for Search Console: [account]
Form recipient and delivery provider: [email/provider; use a free service if requested]

Start by inspecting the actual code, deployed responses and existing account integrations. Make a checklist showing existing, missing and account-dependent items. Complete independent work while waiting for essential missing information. Do not invent business facts, credentials, tracking IDs, legal claims or successful account verification.

1. Server rendering: serve meaningful page content, navigation and metadata in the initial HTML using SSR or a suitable static generation strategy. Check with JavaScript disabled. Preserve hydration and interactions, and keep CMS posts fresh.
2. robots.txt: allow intended public pages, exclude admin/private routes, and reference the production sitemap. Never treat robots.txt as access control.
3. sitemap.xml: include only canonical, public, successful pages; include localized variants and current CMS articles. Exclude drafts, future posts, errors, admin routes and query variants. Keep it updated.
4. Unique descriptive title tags for every page and language, including product and article details.
5. Accurate, distinct meta descriptions for every indexable page and language.
6. Exactly one meaningful H1 per page, with a sensible H2/H3 hierarchy.
7. Absolute production canonical tags with consistent hostname, protocol and slash handling; add language alternates where appropriate. Avoid canonicalizing every page to the homepage.
8. Open Graph and Twitter metadata, with accessible absolute social images, useful image descriptions and sensible fallbacks.
9. A branded custom 404 for unknown URLs, products and articles; return an actual HTTP 404 and noindex it. Avoid soft 404s and generic homepage fallbacks.
10. Permanent redirects for real aliases and moved paths, preserving useful queries; avoid chains and loops. Preserve old shared links. Browser fragments cannot be redirected by the server, so explain any necessary client migration accurately.
11. Descriptive alt text for meaningful images and empty alt text for decorative images; preserve logo accessibility and image dimensions.
12. Optimize photo assets using WebP/AVIF where appropriate, responsive sizing and compression. Keep formats suited to logos and sharing compatibility. Preserve image licensing/source records.
13. Lazy-load below-the-fold images; keep above-the-fold/LCP imagery eager and appropriately prioritized. Avoid layout shift.
14. Valid Organization structured data based only on confirmed details, and appropriate article/product markup without fabricated ratings or claims.
15. Visible navigable breadcrumbs on interior pages and matching BreadcrumbList structured data.
16. Crawlable internal links, working navigation, language switching, article contents anchors and related-content links. Check for broken assets and orphan pages.
17. Install the supplied GTM/GA4 setup correctly, initialize the data layer before loading the container, and verify the measurement ID. Check for existing tags first to avoid duplicate page views. Track only appropriate non-sensitive events; never send form names, email, phones or message text to Analytics. Exclude admin areas.
18. Add and verify the intended Search Console property under the specified account and submit the live sitemap. Preserve verification tags/files. Report verification, sitemap acceptance and indexing as separate statuses; do not promise indexing or rankings.
19. Add an accessible, linked privacy policy in every supported language that accurately describes the real form provider, analytics, hosting, CMS, uploads, contact choices and retention facts. Flag jurisdiction-specific legal review where required instead of claiming legal certification.
20. Make contact forms deliver real enquiries through the chosen backend/provider. Include validation, consent, spam protection, limits, accessible labels/errors, review, loading, truthful success, recoverable failure, and attachment handling. Test delivery responsibly with clearly marked test data, verify provider responses, and report any one-time email activation needed. Never call a prepared mailto/WhatsApp draft a received enquiry.

Before completion, run the production build and meaningful automated checks over all public routes. Verify initial HTML, metadata uniqueness, schema JSON, status codes, redirects, sitemap, robots, internal links, assets and form validation/failure behavior. Test desktop/mobile layouts, language switching, CMS articles and existing animations in a browser. Check tracking installation without duplicating events. Do not expose secrets, alter unrelated projects, bypass browser warnings/CAPTCHAs, purchase services, or claim unperformed tests.

Deploy to the existing authorized host when publishing is authorized, inspect the actual deployment and production responses, then deliver: the live URL, a 20-item status checklist with evidence, validation results, remaining account/activation actions, and maintenance instructions. Mark a step complete only when its intended result is verified. Save this reusable prompt and the final launch checklist in the repository.
