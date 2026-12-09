# Repair the email signature logo safely

## What the checks show
- The screenshot shows a broken image beside “Cypher”, rather than a merely blurry logo.
- The live header logo loads correctly at `/assets/logo-CMxvFkPC.png` and measures 462 × 129 pixels.
- The logo optimisation changed the image from 924 × 258 to 462 × 129 pixels. Imported header image filenames can change when the image changes, so a signature using an earlier filename may stop loading.
- `https://cypherdigital.lk/logo.png` currently returns 404.
- The exact image URL saved in the signature has not been supplied, so the specific broken address remains unconfirmed.

## Proposed fix
1. Create a dedicated, permanent public logo address for email signatures, separate from the changing header image filename, using the existing logo and the project asset workflow.
2. Keep the smaller website header logo unchanged so the website retains its speed improvement.
3. Check the permanent address returns an actual image without requiring sign-in, and verify its proportions at signature size.
4. Provide the full clickable image address and instructions to replace only the broken Cypher Digital image in Gmail’s signature settings. Previously sent emails will not be repaired by updating the signature.

## Boundaries
- No changes to existing page URLs, titles, descriptions, page content or header appearance.
- Do not invent the old signature image address or restore guessed filenames. If the original link is supplied, check it and assess whether it can also be restored safely.

## Technical details
- Use a dedicated signature asset pointer and a stable public image endpoint compatible with the existing hosting setup, rather than linking signatures to Vite’s hashed header assets.
- Verify the image response and content type after publishing; the Gmail signature update remains an owner action.