# Repair the email signature logo safely

## What the checks show
- The screenshot shows a broken image beside “Cypher”, rather than a merely blurry logo.
- The live header logo loads correctly at `/assets/logo-CMxvFkPC.png` and measures 462 × 129 pixels.
- The logo optimisation changed the image from 924 × 258 to 462 × 129 pixels. Imported header image filenames can change when the image changes, so a signature using an earlier filename may stop loading.
- `https://cypherdigital.lk/logo.png` currently returns 404.
- The owner supplied the signature image URL: `https://cypherdigital.lk/assets/logo-DJLYsmc6.png`. A direct check confirms it returns 404 instead of an image.

## Proposed fix
1. Restore image delivery at the exact existing signature address, `https://cypherdigital.lk/assets/logo-DJLYsmc6.png`, using a dedicated logo asset and a narrowly scoped hosting rule or generated static compatibility file.
2. Keep the smaller website header logo unchanged so the website retains its speed improvement.
3. Check the restored address returns an actual PNG without requiring sign-in, and verify its proportions at signature size.
4. After the owner publishes, recheck the exact public address. Existing signatures that reference it should recover without a Gmail edit, including previously sent messages when their remote image is fetched again; Gmail caching can delay recovery, so immediate repair cannot be guaranteed.

## Boundaries
- No changes to existing page URLs, titles, descriptions, page content or header appearance.
- Restore only the supplied old image address; do not change the signature template, guess other old filenames or replace the current header logo.

## Technical details
- Preserve the supplied legacy path as an explicit compatibility endpoint backed by a dedicated asset pointer; prefer the original higher-resolution logo if its identity is confirmed against the current mark.
- Choose a hosting rule or generated static file after checking deployment support, and test the exact legacy path without changing existing page routing.
- Record the signature repair and post-publish verification in the roadmap during implementation; no website appearance, copy or metadata changes are needed.
- Verify the image response and content type after publishing; if Gmail continues showing a cached failure, provide refresh or reinsertion guidance rather than claiming automatic recovery is guaranteed.