# AI Services menu in the header

## Recommendation
Yes, a dropdown is a good idea, but label it **"AI & SEO"** rather than "AEO". Most Sri Lankan business owners don't know the term AEO yet, so a plain label gets more clicks. AEO will still appear as an item inside the dropdown, and the menu becomes shorter because "AI Visibility" and "AI Video" move into it.

## New header
```text
Home | Social Media v | Google Ads | AI & SEO v | Launches & Events | Industries v | Our Work
```

"AI & SEO" dropdown, in this order:
1. AI Visibility (ChatGPT, Gemini, Google AI) - /ai-visibility-sri-lanka
2. AEO Services - /aeo-services-sri-lanka
3. Generative Engine Optimization - /generative-engine-optimization-sri-lanka
4. AI Marketing Services - /ai-marketing-services-sri-lanka
5. AI Chatbot & WhatsApp Automation - /ai-chatbot-whatsapp-automation-sri-lanka
6. ChatGPT Ads - /chatgpt-ads-sri-lanka
7. AI Video Production - /ai-video-production-sri-lanka
8. SEO Consultant - /seo-consultant-sri-lanka
9. SEO Audit - /seo-audit-sri-lanka
10. Local SEO - /local-seo-services-sri-lanka

The same dropdown appears in the mobile menu, opening and closing like the Social Media one.

## What stays unchanged
- All pages, URLs, content, titles and descriptions.
- Social Media, Google Ads, Launches & Events, Industries and Our Work menu items.
- Footer links.

## Technical details
- Only `src/components/Navbar.tsx` changes: add an `aiItems` list, remove AI Visibility and AI Video from `navLinks`, and add desktop/mobile dropdowns copying the existing Social Media dropdown pattern (click-outside close, keyboard-accessible button).
- Update the Navbar memory note to the new structure.
- Check desktop and mobile with a browser test: the dropdown opens, every link loads, and nothing overflows.
