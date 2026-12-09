# Next step: help Google rank the right page (no page removed or redirected)

## What I found

From your one-day Search Console file and Semrush (Sri Lanka, estimates):

- Job pages bring most Google visits (47 of 74 clicks). Service pages and the homepage brought 17.
- **SEO is the clearest problem.** Google shows three side pages far more often than the main one:

| Page | Times shown | Position |
|---|---|---|
| SEO Company | 98 | 54 |
| SEO Consultant | 87 | 61 |
| Local SEO | 51 | 49 |
| **SEO Services (main page)** | 19 | 31 |

- I checked those three side pages. Each one links to the main SEO page, but only far down the page (Company and Local SEO near the end). Google gives more weight to links near the top.
- Web design: the blog post (position 23) is ahead of the service page (62). It already links to the service page near the top, so this one needs backlinks more than edits.
- Digital marketing agency: the Colombo agency blog post links to the homepage only at the very end.
- Close to page 1 (positions 11 to 16): Reels, Video Production, AI Video, Graphic Design, Facebook Ads.
- Already good: Advertising Agency (3.5), AEO (4.6), AI Marketing (2.8), Newspaper (6.2), LinkedIn (7), Influencer (6).

## What I will do (in this order)

1. **SEO: make the main page the clear main page.**
   - Add one natural sentence near the top of SEO Company, SEO Consultant and Local SEO that links to the main page with the words "SEO services in Sri Lanka".
   - Each side page keeps its own topic (company, advice, Google Maps), so they stop competing for the same search.
   - All four pages stay live.

2. **Digital marketing agency: move the homepage link up.**
   - In the Colombo agency blog post, add an early sentence linking to the homepage with "digital marketing agency in Sri Lanka".

3. **Push the five "close" pages onto page 1.**
   - Add 3 to 5 keyword links to each of Reels, Video Production, AI Video, Graphic Design and Facebook Ads from related blog posts that do not link to them yet.

4. **Check.** Count the links before and after, confirm they appear in the text Google reads, and run the site checks.

## What stays the same

- No page removed, no redirects, no canonical changes.
- No URL, title or Google description changes.
- No existing wording removed; only short link sentences added.
- No case studies, team, address or invented results.

## Your side (bigger effect than site edits)

- Publish after the changes, then request indexing for the main SEO page, homepage and Web Design page.
- Backlinks to the five target pages I gave you earlier. Positions 30 to 60 rarely move from site edits alone.
- Google reviews and directory listings.
- Export "Last 28 days" from Search Console in 2 to 4 weeks so I can compare. One day of data is too thin to judge.

## Technical details

- SEO side pages: `src/data/seoAeo/company.ts`, `consultant.ts`, `local.ts` (Markdown bodies; the main-page link currently sits at lines 109, 15 and 94).
- Blog: `src/pages/BlogPost91.tsx` (homepage link only at line 76).
- Step 3: pick posts by counting existing `<Link to="...">` anchors per target, as done in the earlier linking rounds.
- Record this task in `roadmap.md` when building starts.
