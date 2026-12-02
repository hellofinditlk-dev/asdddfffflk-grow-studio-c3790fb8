import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { seoAeoPages } from "@/data/seoAeoPages";
import { seoAeoHtml } from "../../scripts/seo-aeo-html";

const words = (p: (typeof seoAeoPages)[number]) => [p.hero.title, p.hero.body, ...p.sections.flatMap(s => [s.title, s.body]), ...p.faqs.flatMap(f => [f.question, f.answer])].join(" ").split(/\s+/).length;
const template = `<html><head><title>x</title></head><body><div id="root"></div></body></html>`;

describe("SEO and AI search pages", () => {
  it("has the seven approved routes", () => {
    expect(seoAeoPages.map(p => p.path)).toEqual(["/seo-consultant-sri-lanka", "/seo-company-sri-lanka", "/aeo-services-sri-lanka", "/generative-engine-optimization-sri-lanka", "/seo-audit-sri-lanka", "/local-seo-services-sri-lanka", "/blog/aeo-vs-seo-vs-geo-sri-lanka"]);
  });
  it("each page has at least 1,500 words of body copy and unique titles", () => {
    for (const p of seoAeoPages) expect(words(p)).toBeGreaterThanOrEqual(1500);
    expect(new Set(seoAeoPages.map(p => p.title)).size).toBe(7);
  });
  it("initial HTML has one H1 and the canonical", () => {
    for (const p of seoAeoPages) {
      const html = seoAeoHtml(template, p.path);
      expect(html.match(/<h1>/g)?.length).toBe(1);
      expect(html).toContain(`<link rel="canonical" href="https://cypherdigital.lk${p.path}">`);
    }
    expect(seoAeoHtml(template, "/seo-services-sri-lanka")).toBe(template);
  });
  it("redirects and sitemap include every page", () => {
    const redirects = readFileSync("public/_redirects", "utf8");
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    for (const p of seoAeoPages) {
      expect(redirects).toContain(`${p.path} ${p.path}/index.html 200!`);
      expect(sitemap).toContain(`https://cypherdigital.lk${p.path}</loc>`);
    }
  });
});
