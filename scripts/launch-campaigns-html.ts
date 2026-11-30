import { launchCampaignsHtml } from "../src/data/launchCampaignsHtml";
import {
  LAUNCH_CAMPAIGNS_CANONICAL, LAUNCH_CAMPAIGNS_DESCRIPTION, LAUNCH_CAMPAIGNS_PATH, LAUNCH_CAMPAIGNS_TITLE, launchCampaignsSchema,
} from "../src/lib/launchCampaignsSeo";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Full initial HTML only for the launch campaigns route. */
export function launchCampaignsInitialHtml(template: string, pathname: string): string {
  const path = pathname.split("?")[0].replace(/\/index\.html$/, "").replace(/\/$/, "");
  if (path !== LAUNCH_CAMPAIGNS_PATH) return template;
  const title = esc(LAUNCH_CAMPAIGNS_TITLE);
  const description = esc(LAUNCH_CAMPAIGNS_DESCRIPTION);
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${LAUNCH_CAMPAIGNS_CANONICAL}">`,
    `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${LAUNCH_CAMPAIGNS_CANONICAL}">`,
    `<meta property="og:type" content="website">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json" data-launch-campaigns-schema>${JSON.stringify(launchCampaignsSchema()).replace(/</g, "\\u003c")}</script>`,
  ].join("\n");
  const body = `<main data-launch-campaigns-initial><nav aria-label="Breadcrumb"><a href="/">Home</a> / Launches &amp; Events</nav>${launchCampaignsHtml}</main>`;
  return template.replace(/<title>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta\b[^>]*(?:name|property)=["'](?:description|keywords|robots|og:title|og:description|og:url|og:type|og:image(?::[^"']+)?|twitter:title|twitter:description|twitter:card|twitter:image)["'][^>]*>/gi, "")
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "")
    .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, "")
    .replace("</head>", `${head}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
    .replace(/<noscript>\s*<p><strong>Cypher Digital[\s\S]*?<\/noscript>/, "");
}
