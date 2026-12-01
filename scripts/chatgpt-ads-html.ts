import {
  CHATGPT_ADS_CANONICAL, CHATGPT_ADS_DESCRIPTION, CHATGPT_ADS_PATH, CHATGPT_ADS_TITLE,
  chatgptAdsComparison, chatgptAdsCopy as c, chatgptAdsFaqs, chatgptAdsIndustries, chatgptAdsPackages, chatgptAdsSchema, chatgptAdsSteps,
} from "../src/data/chatgptAds";
import { escapeHtml } from "../src/lib/newSeoMarkdown";

const linked = (t: string) => escapeHtml(t).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
const p = (t: string) => `<p>${linked(t)}</p>`;

/** Full initial HTML only for the ChatGPT ads route. */
export function chatgptAdsHtml(template: string, pathname: string): string {
  const path = pathname.split("?")[0].replace(/\/index\.html$/, "").replace(/\/$/, "");
  if (path !== CHATGPT_ADS_PATH) return template;
  const title = escapeHtml(CHATGPT_ADS_TITLE);
  const description = escapeHtml(CHATGPT_ADS_DESCRIPTION);
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${CHATGPT_ADS_CANONICAL}">`,
    `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${CHATGPT_ADS_CANONICAL}">`,
    `<meta property="og:type" content="website">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json" data-chatgpt-ads-schema>${JSON.stringify(chatgptAdsSchema()).replace(/</g, "\\u003c")}</script>`,
  ].join("\n");
  const body = `<main data-chatgpt-ads-initial>
<nav aria-label="Breadcrumb"><a href="/">Home</a> / Services / ChatGPT Ads</nav>
<section><h1>${escapeHtml(c.h1)}</h1><p><strong>${escapeHtml(c.heroLead)}</strong></p>${c.heroParagraphs.map(p).join("")}<a href="#chatgpt-ads-quote">Get a ChatGPT ads quote</a> <a href="https://wa.me/94701772626">WhatsApp us</a></section>
<section><h2>${escapeHtml(c.whatTitle)}</h2>${c.what.map(p).join("")}</section>
<section><h2>${escapeHtml(c.whyTitle)}</h2>${c.why.map(p).join("")}</section>
<section><h2>${escapeHtml(c.availabilityTitle)}</h2>${c.availability.map(p).join("")}</section>
<section><h2>${escapeHtml(c.compareTitle)}</h2><table><thead><tr><th></th><th>ChatGPT Ads</th><th>Google Ads</th><th>Meta Ads</th></tr></thead><tbody>${chatgptAdsComparison.map((r) => `<tr><th>${escapeHtml(r.label)}</th><td>${escapeHtml(r.chatgpt)}</td><td>${escapeHtml(r.google)}</td><td>${escapeHtml(r.meta)}</td></tr>`).join("")}</tbody></table>${p(c.compareOutro)}</section>
<section><h2>${escapeHtml(c.serviceTitle)}</h2><ol>${chatgptAdsSteps.map((s) => `<li><h3>${escapeHtml(s.title)}</h3>${p(s.text)}</li>`).join("")}</ol></section>
<section><h2>${escapeHtml(c.organicTitle)}</h2>${c.organic.map(p).join("")}</section>
<section><h2>${escapeHtml(c.industriesTitle)}</h2><ul>${chatgptAdsIndustries.map((t) => `<li>${linked(t)}</li>`).join("")}</ul></section>
<section><h2>${escapeHtml(c.packagesTitle)}</h2>${chatgptAdsPackages.map((k) => `<article><h3>${escapeHtml(k.name)}</h3><p>${escapeHtml(k.bestFor)}</p><p>${escapeHtml(k.includes)}</p><p>${escapeHtml(k.price)}</p></article>`).join("")}${p(c.packagesNote)}</section>
<section id="frequently-asked-questions"><h2>Frequently asked questions</h2>${chatgptAdsFaqs.map((f) => `<details open><summary>${escapeHtml(f.question)}</summary>${p(f.answer)}</details>`).join("")}</section>
<section id="chatgpt-ads-quote"><h2>${escapeHtml(c.formTitle)}</h2>${p(c.formIntro)}<a href="https://wa.me/94701772626">Chat on WhatsApp</a></section>
</main>`;
  return template.replace(/<title>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta\b[^>]*(?:name|property)=["'](?:description|keywords|robots|og:title|og:description|og:url|og:type|og:image(?::[^"']+)?|twitter:title|twitter:description|twitter:card|twitter:image)["'][^>]*>/gi, "")
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "")
    .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, "")
    .replace("</head>", `${head}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
    .replace(/<noscript>\s*<p><strong>Cypher Digital[\s\S]*?<\/noscript>/, "");
}
