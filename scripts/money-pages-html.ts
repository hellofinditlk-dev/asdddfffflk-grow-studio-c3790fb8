/** Inserts rendered money-page markup into the root; head and other routes stay untouched. */
export function moneyPageHtml(template: string, body: string) {
  if (!template.includes('<div id="root"></div>')) throw new Error("Missing empty root for money page prerender");
  return template
    .replace('<div id="root"></div>', `<div id="root" data-money-page-initial>${body}</div>`)
    .replace(/<noscript>\s*<p><strong>Cypher Digital[\s\S]*?<\/noscript>/, "");
}
