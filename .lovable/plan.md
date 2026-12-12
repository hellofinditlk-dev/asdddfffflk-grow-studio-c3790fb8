# Add the Website Design Packages page

## Keyword research (Semrush, Sri Lanka market)

| Keyword | Estimated searches / month | Difficulty | Page that should own it |
|---|---|---|---|
| web design sri lanka | 3,600 | Moderate (39) | Existing Web Design page (unchanged) |
| web development sri lanka | 320 | Low (10) | Existing Web Development page (unchanged) |
| web design price in sri lanka | 170 | Low | Existing price guide article (unchanged) |
| website design price in sri lanka | 170 | Low | New packages page (secondary) |
| website design sri lanka | 110 | Low | Existing Web Design page |
| web design packages sri lanka | 30 | Low | **New packages page (main keyword)** |
| website design packages | 30 | Low | New packages page |
| low cost web design sri lanka / website price in sri lanka | 20 each | Low | New packages page (supporting) |

These are Semrush estimates, not exact counts. The package keywords are small but buyer-ready, and no existing page targets them, so the new page will not compete with your current pages.

## What I will build

1. **New page** at `https://cypherdigital.lk/web-design-packages-sri-lanka`, using your uploaded file's exact wording, title and description:
   - Starter LKR 50,000 (5 pages, about 7 working days)
   - Business LKR 75,000 (8 core pages, about 10 working days)
   - Corporate LKR 100,000 (up to 12 pages, domain included year 1, about 14 working days)
   - Custom website: price on discussion
   - The 8 core pages, domain and hosting, how it works, add-ons, 9 FAQs, payment terms (50% / 50%)
2. **Site look, not a separate design:** the page uses your normal site menu, footer, colours and orange/WhatsApp buttons, so it feels part of Cypher Digital. Buttons open WhatsApp on +94 70 177 2626 with the package name already typed, and are recorded in your admin panel like other contact buttons.
3. **Readable by Google and AI tools:** full text, prices and FAQ details are in the page source from first load, like your other money pages.
4. **Added to the sitemap** so Google can find it.

## Interlinking map (which page links where, with which keyword)

Rule: each keyword always points to one page only, so Google knows which page to rank.

| Keyword used as the link text | Always points to |
|---|---|
| web design packages in Sri Lanka / website design packages | New packages page |
| web design in Sri Lanka / website design Sri Lanka | Web Design page |
| web development in Sri Lanka | Web Development page |
| e-commerce website in Sri Lanka | E-commerce Website page |
| web design price in Sri Lanka | Price guide article |
| logo design in Sri Lanka | Logo Design page |
| SEO services in Sri Lanka | SEO Services page |

**Links going into the new packages page** (one natural sentence each):

| From this page | Link text |
|---|---|
| Web Design page | web design packages in Sri Lanka |
| Web Development page | website design packages |
| E-commerce Website page | website design packages |
| Website UI Design page | web design packages in Sri Lanka |
| Price guide article (`/blog/web-design-price-sri-lanka`) | web design packages in Sri Lanka |
| Web design article (`/blog/web-design-sri-lanka`) | website design packages |
| 3 to 4 related blog posts that already talk about websites | varied: website packages, web design packages |
| Footer (every page) | Website Packages |

**Links going out of the new packages page:**

| Where on the new page | Link text | Goes to |
|---|---|---|
| Opening paragraph | web design in Sri Lanka | Web Design page |
| Custom Website box | web development in Sri Lanka | Web Development page |
| Custom Website box (online payments) | e-commerce website in Sri Lanka | E-commerce Website page |
| Add-ons (logo) | logo design in Sri Lanka | Logo Design page |
| SEO-ready line | SEO services in Sri Lanka | SEO Services page |
| FAQ on cost | web design price in Sri Lanka | Price guide article |

How it works for ranking: the big keyword pages (Web Design, Web Development) keep their own keywords and pass visitors ready to buy to the packages page; the packages page links back up to them. Link wording is varied slightly so it reads naturally and is not repeated word-for-word everywhere.

Nothing else on those pages changes: same URLs, titles, Google descriptions, headings and layout.

## Three things to confirm by approving

1. **Old price on one blog post.** `/blog/web-design-sri-lanka` currently says a basic business website starts at LKR 75,000 (then 150,000 and 250,000+). Your new packages start at LKR 50,000. I will update only the starting figure there to "from LKR 50,000" and link to the new packages, so the site shows one consistent fact. If you prefer that post left untouched, say so.
2. **Logo design LKR 10,000 add-on.** You earlier asked for no logo prices on the Logo Design page. I will show this price only on the new packages page as an add-on, not on the Logo Design page.
3. **Wording I will leave out or soften.** No website portfolio, client counts for websites, team or street address will be added. The description's "Colombo" stays as a city mention only.

## Checks before I finish

- Page opens on desktop and mobile, one main heading, buttons open the right WhatsApp message.
- Page source contains all prices and FAQs.
- Tests for the three package prices (50,000 / 75,000 / 100,000) and the add-on prices.
- All existing site checks still pass.

## Technical details

- Dedicated modules: `src/data/webDesignPackages.ts` (prices, features, add-ons, FAQs), `src/pages/WebDesignPackages.tsx`, lazy route in `src/App.tsx`.
- Schema: Service with three Offers, FAQPage, BreadcrumbList, built from the dataset and shared with the prerender; `SEOHead` for title, description, self-canonical.
- Prerender: register the route in `src/ssr/moneyPages.tsx` (raise `MAX_PAGES` to 65), add the `200!` rewrite pair in `public/_redirects`, add meta in `netlify/edge-functions/inject-meta.ts`, add to `public/sitemap.xml` without lastmod.
- WhatsApp via existing tracked contact helpers (default number; not a social-media prefix).
- Inbound links added as scoped sentences in page wrappers or data slots per existing rules; `buildPackLinkedRoutes` extended where needed.
- Tests: `src/test/web-design-packages.test.ts`, plus updates to sitemap coverage and money-page prerender tests. AGENTS.md rule and memory entry for the confirmed prices.
