# SEO and AI Search: clear main pages and subpages

## The problem today
You have 18 SEO / AI-search pages, but customers see them as one flat list. Several look alike (SEO Services, SEO Company, SEO Consultant), so visitors — and Google — can't tell which page is the "main" one. This splits rankings and confuses buyers.

## The structure (no URL changes)

```text
SEO (main page: /seo-services-sri-lanka)
  - SEO Company          /seo-company-sri-lanka      (agency buyers)
  - SEO Consultant       /seo-consultant-sri-lanka   (one expert / advice)
  - SEO Audit            /seo-audit-sri-lanka        (check my site first)
  - Local SEO            /local-seo-services-sri-lanka (Google Maps / near me)
  - Guides: SEO packages, local SEO, on-page, technical SEO, show up on Google, YouTube SEO

AI Search (main page: /ai-visibility-sri-lanka)
  - AEO Services         /aeo-services-sri-lanka     (answers in Google AI / voice)
  - GEO                  /generative-engine-optimization-sri-lanka (ChatGPT, Gemini)
  - ChatGPT Ads          /chatgpt-ads-sri-lanka
  - Guide: AEO vs SEO vs GEO

Other AI services (main page: /ai-marketing-services-sri-lanka)
  - AI Chatbot & WhatsApp, AI Video Production
```

## What changes for customers

1. **Grouped header menu** — "AI & SEO" dropdown split into three labelled groups: SEO, AI Search, AI Marketing. The main page sits on top of each group in bold ("SEO Services — start here").
2. **"Which service do I need?" box** — one shared box added near the top of all 11 service pages: short questions ("I want more Google visitors", "I want to show up in ChatGPT", "I just want a check-up") each pointing to the right page. The current page is highlighted.
3. **Parent link on every subpage** — a small line under the heading, e.g. "Part of our SEO Services", linking to the main page. Breadcrumbs show Home > SEO Services > SEO Audit (visual + schema only, URLs unchanged).
4. **Main pages list their subpages** — SEO Services and AI Visibility get a "Our SEO services" / "Our AI search services" card section linking every subpage with one line on who it's for.
5. **Guides point to the main page** — each SEO/AEO blog article gets one "Need help? See our SEO Services" box linking to its main page.

## How this helps rank #1
- Google sees one clear main page per topic, with subpages linking up to it — this reduces cannibalisation between SEO Services / Company / Consultant.
- Each subpage keeps a distinct job: Company = agency buyers, Consultant = expert advice, Audit = check-up, Local = Maps.
- Clear "start here" paths raise inquiries because visitors don't bounce between similar pages.
- No ranking can be guaranteed; after publishing, track results in Search Console over 4–8 weeks.

## What stays the same
All URLs, page text, titles, meta descriptions, prices and designs. Only additive boxes, the parent line, breadcrumbs and the menu grouping change. Because this touches existing pages, this plan is your explicit approval to add those boxes.

## Next steps after this (suggestions)
- Expand SEO Services (main page) toward 3,000+ words with a "how we work" and pricing-guide section.
- Add a few real results / case studies when you have them (none will be invented).
- Get your Google Business listing reviews growing for Local SEO.

## Technical details
- New `src/data/searchServicesHub.ts` (groups, parent, intent line per page) as single source.
- New `SearchServicesNavigator` and `ParentServiceLink` components, mounted per page via route-level wrappers/optional slots, not by editing shared templates.
- Navbar dropdown reads groups from the same dataset; desktop + mobile.
- BreadcrumbList JSON-LD updated to include the parent hub; prerendered HTML for these routes gets the same links.
- Tests: every page in the dataset has exactly one parent, links resolve to existing routes, no URL changes vs sitemap.
