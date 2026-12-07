# Social Media Management page: crawl check

## Result: mostly good
Checked the live page at https://cypherdigital.lk/social-media-management-sri-lanka as Google and as ChatGPT's bot.

| Check | Result |
|---|---|
| Page opens | Yes, loads fast (0.4 s) with no redirects |
| Text Google can read | About 5,400 words |
| Text AI bots can read | About 5,900 words |
| Main heading | One, correct |
| Canonical (main address tag) | Points to itself, correct |
| Allowed to be indexed | Yes ("index, follow") |
| robots.txt | Google and AI bots allowed |
| Sitemap | Page is listed |
| Links on the page | About 110, fine |

## One thing to improve
AI bots (ChatGPT, Claude, Perplexity) get the page's search markup **twice**: 2 FAQ blocks, 2 breadcrumb blocks, 2 business blocks and 2 service blocks. Google gets one of each, which is correct. Duplicate FAQ markup can confuse readers that use it, so it's worth fixing.

## Smaller issue
The address with a slash at the end (`.../social-media-management-sri-lanka/`) also opens the page. The canonical tag already tells Google which address is the main one, so nothing needs to change here. We left this on purpose to avoid redirect loops.

## Fix (if you approve)
- Remove the duplicate markup copy from the version AI bots receive, so they see one of each block like Google does.
- Don't change the visible text, URL, title or description.
- Check the same issue on the other main pages and fix it there too if it shows up.
- Recheck live as GPTBot and Googlebot after you publish.

## Technical details
The page HTML used for AI-bot snapshots keeps the JSON-LD scripts it was built with, and React adds its own copies after it loads. The fix removes the copies built in (or skips React's) when the same @type is already there, in the shared InitialHtmlFallback / prerender flow.
