import { careerArticles } from "../src/data/careerArticles";
import { eventArticleSchema } from "../src/data/eventArticles";
import { escapeHtml } from "../src/lib/newSeoMarkdown";

const linked = (t: string) => escapeHtml(t).replace(/\[([^\]]+)\]\((\/(?!\/)[^)\s]*)\)/g, '<a href="$2">$1</a>');
const p = (t: string) => `<p>${linked(t)}</p>`;
const ul = (items: string[]) => `<ul>${items.map(i => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`;

/** Initial HTML only for career article paths; other paths return the template unchanged. */
export function careerArticlesHtml(template: string, pathname: string): string {
  const path = pathname.split("?")[0].replace(/\/index\.html$/, "").replace(/\/$/, "");
  const a = careerArticles.find(x => `/blog/${x.slug}` === path);
  if (!a) return template;
  const url = `https://cypherdigital.lk/blog/${a.slug}`;
  const t = escapeHtml(a.title), d = escapeHtml(a.description);
  const tags = [`<title>${t}</title>`, `<meta name="description" content="${d}">`, `<link rel="canonical" href="${url}">`,
    `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">`, `<meta property="og:title" content="${t}">`,
    `<meta property="og:description" content="${d}">`, `<meta property="og:url" content="${url}">`, `<meta property="og:type" content="article">`,
    `<meta name="twitter:title" content="${t}">`, `<meta name="twitter:description" content="${d}">`, `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json" data-career-article-schema>${JSON.stringify(eventArticleSchema({ ...a, photoIndexes: [] })).replace(/</g, "\\u003c")}</script>`].join("\n");
  const body = `<main data-career-article-initial><article>
<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog">Blog</a> / ${escapeHtml(a.h1)}</nav>
<h1>${escapeHtml(a.h1)}</h1>${p(a.intro)}
${a.sections.map(s => `<section id="${s.id}"><h2>${escapeHtml(s.title)}</h2>${s.paragraphs.map(p).join("")}${s.list ? ul(s.list) : ""}</section>`).join("\n")}
<section id="faq"><h2>Frequently Asked Questions</h2>${a.faqs.map(f => `<details open><summary>${escapeHtml(f.q)}</summary>${p(f.a)}</details>`).join("")}</section>
<aside><p>Browse open roles on our <a href="/careers">careers page</a> or <a href="https://wa.me/94701772626">WhatsApp +94 70 177 2626</a>.</p></aside>
</article></main>`;
  return template.replace(/<title>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta\b[^>]*(?:name|property)=["'](?:description|keywords|robots|og:title|og:description|og:url|og:type|og:image(?::[^"']+)?|twitter:title|twitter:description|twitter:card|twitter:image)["'][^>]*>/gi, "")
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "")
    .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, "")
    .replace("</head>", `${tags}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
    .replace(/<noscript>\s*<p><strong>Cypher Digital[\s\S]*?<\/noscript>/, "");
}
