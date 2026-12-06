# Full text for Google on the remaining money pages

26 pages already show their full text in "view source". About 40 service pages still show only the short ~350-word version. This plan adds the same fix to the most important ones, in three batches.

## Batch 1 - highest value (8 pages)
- /advertising-in-sri-lanka (main advertising hub page)
- /corporate-event-management-sri-lanka (Google already shows it around position 19 for "event management sri lanka")
- /social-media-strategy-sri-lanka
- /social-media-content-creation-sri-lanka
- /facebook-page-management-sri-lanka
- /lead-generation-campaigns-sri-lanka
- /event-marketing-sri-lanka
- /product-launch-events-sri-lanka

## Batch 2 - social and ads sub-services (9 pages)
- /social-media-consultant-sri-lanka, /social-media-audit-sri-lanka, /social-media-lead-generation-sri-lanka, /social-media-design-sri-lanka
- /facebook-ads-cost-sri-lanka, /facebook-retargeting-sri-lanka
- /media-buying-agencies-sri-lanka, /radio-advertising-sri-lanka, /programmatic-advertising-sri-lanka

## Batch 3 - design and other services (about 20 pages)
- Design pages: brand identity, banner, brochure, flyer, poster, packaging, label, company profile, presentation, infographic, Instagram post, Facebook ad, video ad, email, landing page, UI/UX, website UI design, motion graphics
- Other: wedding planning, call centre outsourcing, lead follow-up
- Our Work, About and Contact are not money pages; left out unless you want them.

## What stays the same
Visitors see the same pages. URLs, titles, descriptions, prices and page text do not change. No new content is added in this step.

## Checks
- Word count in "view source" before and after for every page.
- One main heading per page; open each in a browser to confirm no errors.
- All site checks pass. Nothing goes live until you publish.

## Technical details
- Add each route to the map in `src/ssr/moneyPages.tsx` (parameterised templates such as the design sub-service and event pages use a `/:slug` route wrapper, as done for IndustryPage).
- Add `200!` rewrite pairs (clean and trailing-slash) in `public/_redirects`; raise MAX_PAGES accordingly.
- Fix any duplicate noscript H1 found, as done on Influencer Marketing.
- Extend `src/test/money-pages-prerender.test.ts` with the new routes.
