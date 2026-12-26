# Rearrange the Social Media Management page for "social media marketing Sri Lanka"

## What I found (Search Console, 1 Oct to 24 Dec, and Semrush Sri Lanka)

- The page did improve after the last changes, then slipped:

```text
Search: "social media marketing sri lanka"   Page: /social-media-management-sri-lanka
October            around position 40-55
16 Nov - 13 Dec    around position 10-12   (top of page 2)
14 Dec - 24 Dec    around position 17-18   (lower on page 2)
```

- It has had no clicks for this search in that period, because it has never reached page 1.
- Since 16 November Google has shown 24 different pages of your site for this one search (the main page, the packages blog post, the small business page, the Colombo page, the 2025 guide and others). Google keeps switching between them, which holds the main page back.
- The page repeats the exact phrase "Social Media Marketing Sri Lanka" in an unnatural way: three times in the first paragraph and in six headings (for example "Why Social Media Marketing Sri Lanka is the Fastest Way..."). Google's December update is still settling, and this kind of repetition is what such updates push down.
- The pages on page 1 (Gavi, MetaXell, Ladder Global, E Lanka Solution, Lanka E Marketing) are service pages that read naturally and get to services, prices and proof quickly. On your page, packages and prices only appear near the bottom, after 14 sections.
- Semrush estimates about 90 searches a month for this phrase in Sri Lanka, with low difficulty. Related searches are bigger: "social media agency sri lanka" about 590 (you are near position 51) and "social media marketing companies in sri lanka" about 260 (you are near position 18-20).

Honest note: nobody can promise number one. This plan aims to get the page onto page 1 and keep it climbing; the last places usually also need backlinks and Google reviews.

## What stays the same

- The address, the title and the Google description.
- The main heading at the top (it already starts with "Social Media Marketing Sri Lanka").
- All prices (85,000 / 100,000 / 150,000 / 250,000), the 100+ clients figure, WhatsApp number 94760317477.
- All questions and answers, and every other page stays live. No redirects.
- No team, address or "number one" claims about Cypher Digital.

## Step 1 - New section order on the page

```text
Now                                   After
1  Top banner                         1  Top banner (intro reworded, see step 2)
2  Numbers strip                      2  Numbers strip
3  Why social media marketing         3  "On this page" jump links (new, small)
4  Management and growth in one plan  4  What social media marketing is + why it matters
5  What is social media marketing        (sections 3, 4, 5 joined, same text, no repeats)
6  Why choose us                      5  Services we offer
7  Platforms                          6  Packages and prices (moved up from near the bottom)
8  Services we offer                  7  What's included in the packages
9  What's included                    8  How we work (process)
10 Process                            9  Why choose us
11 Content strategy                   10 Results: links to your social media case studies (new)
12 Advertising strategy               11 Platforms
13 Industry strategies                12 Content strategy / Advertising strategy
14 Influencer                         13 Industry strategies / Influencer / Advanced
15 Advanced strategies                14 Trusted company section
16 Trusted company section            15 Questions and answers
17 Questions and answers              16 Every part of social media + city and related links
18 Every part of social media         17 Contact form
19 Packages and prices
20 City links, related, contact form
```

The new "Results" block only links to case studies you already supplied (for example salon, vehicle service, gym, wedding, travel), with the figures exactly as written there.

## Step 2 - Make the wording read naturally

- First paragraph: say "social media marketing in Sri Lanka" once instead of three times, keeping the same meaning.
- Six section headings: change the awkward exact phrase to natural wording, for example:
  - "Why Social Media Marketing Sri Lanka is the Fastest Way to Grow Your Business" becomes "Why Social Media Marketing Is the Fastest Way to Grow a Business in Sri Lanka"
  - "What is Social Media Marketing Sri Lanka?" becomes "What Is Social Media Marketing?"
  - "Best Social Media Marketing Sri Lanka Packages - Transparent Pricing..." becomes "Social Media Marketing Packages in Sri Lanka - Transparent Pricing, No Lock-in Contracts"
- Body text is otherwise kept; only repeated sentences that say the same thing twice are joined.

## Step 3 - Tell Google which page is the main one (no redirects)

On the other pages Google is showing for this search, add or move one natural sentence near the top that links to the main page with the words "social media marketing in Sri Lanka":

- /social-media-marketing-small-business-sri-lanka
- /social-media-marketing-colombo
- /social-media-campaigns-sri-lanka
- /blog/social-media-marketing-packages
- /blog/social-media-marketing-sri-lanka-guide-2025
- /blog/best-social-media-agencies-sri-lanka-small-businesses
- /blog/social-media-management-small-business-sri-lanka
- /blog/affordable-social-media-marketing-services-sri-lanka
- /blog/how-to-run-social-media-campaign-sri-lanka
- /blog/top-rated-social-media-management-companies-sri-lanka

Pages that already have such a link near the top are left alone. Their own titles, descriptions and topics do not change.

## Step 4 - Check

- Open the page on desktop and mobile: one main heading, new order, prices unchanged, buttons still open WhatsApp on 94760317477.
- Confirm the text Google reads contains the full page in the new order.
- Run the site checks.

## After publishing (your side)

1. Publish, then request indexing for the page in Search Console.
2. Get 3-5 backlinks pointing to this page with wording like "social media marketing in Sri Lanka" (your other sites buzzconnect.lk and advertisingsrilanka.lk are a good start; buzzconnect.lk currently holds the first result for this search).
3. Ask clients for Google reviews.
4. Send me a fresh 28-day Search Console export in 3-4 weeks to compare.

## Technical details

- `src/pages/SocialMediaManagement.tsx`: reorder `<section>` blocks, merge the three intro sections, add jump-link nav (anchors to existing ids), add case-study links block using `caseStudyPagePath` from `src/data/caseStudyPages.ts`; `SEOHead` props, H1 and schema untouched. Section ids (`#pricing`, `#faqs`, `#social-media-marketing-sri-lanka`) kept so existing links still work.
- Prerender (`src/ssr/moneyPages.tsx`) renders the same component, so initial HTML follows automatically; edge meta in `inject-meta.ts` untouched.
- Inbound links: exact-string edits in the listed page files, using `<Link>`; skip any that already link in the opening section.
- Update `roadmap.md`; run tests with `--maxWorkers=2`.
