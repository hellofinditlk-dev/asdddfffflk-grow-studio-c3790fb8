# Update the web design article's Google description to LKR 50,000

## What changes

Only the price inside the description of `https://cypherdigital.lk/blog/web-design-sri-lanka`:

- Now: "Professional web design in Sri Lanka. Business websites, e-commerce stores and landing pages **from LKR 75,000**. Mobile-first, SEO-ready and conversion-focused."
- After: "Professional web design in Sri Lanka. Business websites, e-commerce stores and landing pages **from LKR 50,000**. Mobile-first, SEO-ready and conversion-focused."

The same sentence is also used as the article's short summary on the blog list, so that is updated too and both stay identical.

## What stays the same

- The article's URL, title, headings and all other text.
- Every other page's title and description.

## Checks

- Confirm no "from LKR 75,000" wording remains for websites anywhere on the site.
- Run all site checks.

## Technical details

- `src/pages/BlogPost103.tsx`: `SEOHead` description.
- `src/data/blog-posts.ts`: matching `excerpt` for this post.
- `netlify/edge-functions/inject-meta.ts`: update the entry for this route if it carries the same description.
