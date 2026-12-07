# Add AI-style FAQs to 10 pages

## What you'll get
New questions people actually type into ChatGPT, Gemini and Google ("Should I hire an agency or a freelancer?", "What's in an SEO package?") added to the bottom of the FAQ section on 10 pages. URLs, titles, Google descriptions, existing text, prices and layouts stay the same.

Pages (54 new Q&As from your file):
1. Homepage — 6
2. SEO Services — 6
3. Web Design — 5
4. Advertising Agency — 6
5. Google Ads — 5
6. SEO Packages blog post — 6
7. Social Media Packages — 5
8. Social Media Management — 5
9. Logo Design — 5
10. Web Development — 5

## Steps
1. **Semrush check first.** Look up the question-style searches for each page's main keyword in Sri Lanka. Reword a question only where the searched wording is clearly better, keeping the answer unchanged. Report anything Semrush suggests that is missing.
2. **No duplicates.** Compare each new question with the FAQs already on that page and on the other 9 pages. Skip any that repeat an existing question; list skipped ones.
3. **Fact check against the site.** Every price and promise in the answers is checked against what the site already says (for example SEO from LKR 25,000, social packages LKR 85,000–250,000, month-to-month). An answer with a figure the site doesn't already show (e.g. SEO Standard LKR 50,000 / Premium LKR 90,000, freelancer price ranges, cost-per-click ranges) is held back and listed for your yes/no, not published.
4. **Add the Q&As** to each page's existing FAQ list in the same style. Answers stay in the page text even when collapsed.
5. **One FAQ schema per page** with old + new questions merged, so AI tools and Google read them.
6. **Existing questions with no answers** (homepage, SEO Services, Advertising Agency, Google Ads, Logo Design, Web Development): fix only if the answer exists in the code but is hidden; otherwise list them for you.
7. **Check**: full page text in "view source" includes the new answers, one H1, one FAQ schema per page, open several pages in the browser, run site checks.

## Held-back file (5 Q&As)
Hotel websites with booking engines, owning your Google Ads account, Sinhala/Tamil posts at no extra cost, logo copyright, custom booking systems/portals. **Not added** unless you confirm each one is true.

## Technical notes
- FAQ data lives per page component; prerendered pages (money-pages SSR, build-pack, SEO page generators) regenerate automatically, so new answers appear in initial HTML.
- Merge into existing FAQPage JSON-LD; never add a second block.
