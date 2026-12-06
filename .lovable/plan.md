# Grow your money pages: gaps and internal links (Semrush, Sri Lanka)

## What Semrush says people search for (monthly, Sri Lanka)

| Service | Best keyword | Searches/mo | Your main page |
|---|---|---|---|
| Web design | web design sri lanka | ~3,600 (hard) | /web-design-sri-lanka |
| Web design | web design company sri lanka | ~480 | /web-design-sri-lanka |
| Web development | web development company in sri lanka | ~390 | /web-development-sri-lanka |
| Web development | web development sri lanka | ~320 | /web-development-sri-lanka |
| SEO | seo sri lanka / seo services / seo company | ~720 each | /seo-services-sri-lanka (+ company page) |
| AEO | aeo | ~170 | /aeo-services-sri-lanka |
| Graphic design | logo design sri lanka | ~590 | /logo-design-sri-lanka |
| Graphic design | graphic design / graphic designer sri lanka | ~110 each | /graphic-design-sri-lanka |
| Social media | social media marketing sri lanka | ~110 | /social-media-management-sri-lanka |
| Digital marketing | digital marketing agency / company sri lanka | ~260 each | Homepage |
| Video | video editing / production sri lanka | ~20 each | /video-editing-services-sri-lanka, /video-production... |

**Main finding:** you already have a page for almost every service, so the problem isn't missing pages. Google can't tell which page is the main one. For example, Semrush shows your **blog** "web design sri lanka" article at #33, not your web design service page, so the two pages compete. Web design is your biggest opportunity: about 4,500 searches a month across its keywords.

## Gaps (new things worth adding)
1. **Web design company / web development company sections**: add a "Why choose us as a web design company in Sri Lanka" section to the existing web design and web development pages. No new pages, so they don't compete with each other.
2. **Website portfolio**: a "Websites we built" block on the web design and web development pages, using real sites only. You'll need to send me the links.
3. **Logo design**: the strongest graphic design keyword (~590/mo). Add a "logo packages / what you get" section to the logo design page.
4. **"Digital marketing company in Sri Lanka"**: this wording is missing from the homepage. Add it naturally to one homepage paragraph, without changing the title or description.
5. **No new video pages**: Sri Lanka search demand is very low, so strengthen the existing ones instead.

## Internal linking plan
Use the same "main page and subpages" setup we just built for SEO, but for all your services:

```text
Homepage (digital marketing agency / company Sri Lanka)
 |- Web Design (main)  <- web design guide, web design price guide, landing page, UI/UX, ecommerce website
 |- Web Development (main) <- ecommerce development guide, technical SEO checklist
 |- Graphic Design (main) <- logo, brand identity, flyer, packaging, social post design + design blogs
 |- Social Media Marketing (main) <- campaigns, ads, strategy, content, Facebook/Instagram/TikTok + social blogs
 |- Video (main: Video Production) <- video editing, AI video, motion graphics + video blogs
 |- SEO / AI Search (done)
```

1. **"Which service do I need?" box** on every page in those groups, like the SEO one, with the main page marked "start here".
2. **Every related blog article links once to its main page** with the exact keyword (for example, the web design guide → "web design company in Sri Lanka" → /web-design-sri-lanka).
3. **Every subpage links up to its main page** ("Part of our Graphic Design services").
4. **Main pages link back to the homepage** with "digital marketing agency Sri Lanka".
5. **Fix the web design competition**: the two web design blog articles link to the service page and present themselves as guides, so the service page becomes the main web design page.

## What stays the same
URLs, page titles, meta descriptions, prices and existing text. Only added boxes, sections and links.

## Technical details
- Extend `src/data/searchServicesHub.ts` with groups: web-design, web-dev, graphic-design, social, video; the navigator component already handles any group.
- Blog anchor links are added per article in their page files or Markdown, one link per article, using existing words where possible.
- Tests: one main page per group, all paths are existing routes in the sitemap, each listed blog links to its main page.
