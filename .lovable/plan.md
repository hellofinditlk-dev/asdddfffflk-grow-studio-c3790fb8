# Next 5 service pages to make readable to Google

Google currently sees only about 350 words on each of these pages. Visitors see the full page. The nine pages already fixed (homepage, SEO, Social Media Management, Packages, Campaigns, Google Ads, Facebook Ads, Graphic Design, Video, Reel Creation, Web Design) are not on this list.

| # | Page | Google sees now | Why it matters |
|---|---|---|---|
| 1 | /linkedin-marketing-sri-lanka | 357 words | Already ranks around #5 for "linkedin sri lanka". About 11% of your Google visits (Semrush estimate) |
| 2 | /ecommerce-digital-marketing-sri-lanka | 350 words | Ranks around #6 for "marketing agency". About 6% of visits (Semrush estimate) |
| 3 | /instagram-marketing-sri-lanka | 356 words | Main social service, closely tied to your social media money pages |
| 4 | /tiktok-marketing-sri-lanka | 362 words | Main social service and fast-growing searches in Sri Lanka |
| 5 | /social-media-advertising-sri-lanka | 354 words | Paid social service page that backs up the Facebook Ads and Campaigns pages |

Next in line, if you want more later: AI Video Production (376), Logo Design (343), Influencer Marketing (360), Newspaper Advertising (355), TV Advertising (364), AI Visibility (358).

## Event pages: already done
- /event-management-sri-lanka: Google already sees about 2,638 words.
- /event-planning-sri-lanka: Google already sees about 2,262 words.
- Both already have their full text in the HTML, so they need no work in this step.

## What I'll do
- Use the same method as the nine pages already fixed: build each page's full text into its HTML, so Google reads everything on the first load.
- Visitors see no change. Text, URLs, titles, descriptions and prices stay the same.
- Measure the word count in "view source" before and after for each page, and test each page in a browser.

## Technical details
- Add the five page components to `src/ssr/moneyPages.tsx`, and add a `200!` rewrite pair (clean and slash URL) for each in `public/_redirects`.
- Extend the redirect test in `src/test/money-pages-prerender.test.ts`.
