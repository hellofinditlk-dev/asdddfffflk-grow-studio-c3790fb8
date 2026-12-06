# Review of the 5 suggestions: what I can do vs what is pending

## What I checked on the live site today
- /seo-services-sri-lanka: the raw HTML (what "view source" shows) has only about 377 words. The full page has over 2,500. Google does run JavaScript and usually sees the rest, but this is the biggest real gap.
- /seo-services-sri-lanka/ (with a slash at the end) returns a normal page instead of a 301 redirect. Only a browser script cleans it up.
- There are 4 social media package and price posts that compete with /social-media-marketing-packages-sri-lanka:
  /blog/social-media-marketing-packages-sri-lanka, /blog/social-media-packages-sri-lanka, /blog/social-media-marketing-packages, /blog/social-media-management-cost-sri-lanka

## 1. Make text readable to Google: I CAN DO (most important)
- Generate full page text in the HTML for the main money pages (SEO Services, Social Media Management, Packages, Google Ads, Web Design, Graphic Design, Video, Reel Creation, homepage service sections). Other new pages already use this method.
- Visitors see the same page. URLs, titles and descriptions stay the same.
- Check every page with "view source" word counts before and after.

## 2. Duplicate posts: NO REDIRECTS (your choice)
- Keep all 4 package and price posts live. Their URLs and text stay as they are.
- Near the top of each post, add a short line with a link to /social-media-marketing-packages-sri-lanka. The link text is the keyword "social media marketing packages Sri Lanka". Add a second link in the conclusion.
- Rework each post's focus so it stops competing with the main page. Example: the cost post covers "what affects the cost" and the packages posts cover "how to choose a package". The full price list stays on the main page only.
- Optional: point the posts' canonical tag at the main page. This tells Google which page to rank without removing anything. It is softer than a redirect. I'll only do it if you say yes.
- What to expect: this works but is slower and less certain than a redirect. If the posts still outrank the main page in 4-6 weeks, we can look at it again.
- Slash URLs (/page/ -> /page) still get a server 301. This doesn't remove any page.

## 3. Best answer per money page: PARTLY
- Can do: real LKR starting prices you confirmed (SEO LKR 25,000/month, reel creation LKR 18,000, reels LKR 30,000, social packages LKR 85,000-250,000), "how we work" steps and FAQs on pages that don't have them yet.
- Can't do: case studies with results and client logos. You said no case studies. Logos need your clients' permission and the logo files.

## 4. Trust signals: PARTLY
- Can do: FAQ schema. It is already on about 78 pages. I'll add it wherever an FAQ is missing it and make facts the same everywhere (100+ clients, prices, no #1 claims).
- Not doing: team names and photos (you skipped this).
- Pending for you: Google reviews. They need your Google Business Profile and customers to leave them. I can't make them up.

## 5. Internal links (5-10 blog links per money page): I CAN DO
- For each money page, add links from 5-10 related blog posts that already exist, using the keyword as the link text, in a natural sentence. Page layout and Google descriptions stay the same.

## Suggested order
1. Fix 1 (text in HTML) plus the slash 301 redirects
2. Fix 2 (links from duplicate posts, no redirects)
3. Fix 5 (internal links)
4. Fixes 3 and 4 (prices, FAQs, schema)
5. Republish, then request indexing in Search Console

## Pending items that need you
- Google reviews and Business Profile
- Directory listings (Yellow Pages, LankaBizz, Clutch, Bing Places)
- Client logos, only if you want them and have permission
- Publishing after each step

## Note on the ranking drop
After a Google update, pages that duplicate each other and pages with little text in their HTML usually take the hit. Fixes 1 and 2 go after both problems. Nobody can promise the rankings will come back.

## Technical details
- Extend the existing route-only prerender generator (the allowlist approach) to the money pages listed above. The React app replaces the initial article when it loads.
- Add `301!` rules to the Netlify `_redirects` file only for `/:path/` -> `/:path`. Keep the existing 200 rewrites for generated HTML. Add tests to cover the sitemap and redirects.
