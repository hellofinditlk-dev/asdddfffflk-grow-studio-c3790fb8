import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { growthPages } from "@/data/growthPages";
import { buildPackLinkedRoutes } from "@/data/buildPackPages";
import { growthHtml } from "../../scripts/growth-html";

const words = (p: (typeof growthPages)[number]) => [p.hero.title, p.hero.body, ...p.sections.flatMap(s => [s.title, s.body]), ...p.faqs.flatMap(f => [f.question, f.answer])].join(" ").split(/\s+/).length;
const template = `<html><head><title>x</title></head><body><div id="root"></div></body></html>`;
const app = readFileSync("src/App.tsx", "utf8");

describe("growth pages", () => {
  it("has the ten approved routes", () => {
    expect(growthPages.map(p => p.path)).toEqual(["/meta-ads-agency-sri-lanka", "/performance-marketing-sri-lanka", "/ugc-content-creation-sri-lanka", "/ai-marketing-services-sri-lanka", "/ai-chatbot-whatsapp-automation-sri-lanka", "/content-writing-services-sri-lanka", "/video-editing-services-sri-lanka", "/blog/digital-marketing-plan-template-sri-lanka", "/blog/ugc-vs-influencer-marketing-sri-lanka", "/blog/whatsapp-chatbot-examples-sri-lanka"]);
  });
  it("each page has at least 1,500 words and unique titles", () => {
    for (const p of growthPages) expect(words(p), p.path).toBeGreaterThanOrEqual(1500);
    expect(new Set(growthPages.map(p => p.title)).size).toBe(10);
  });
  it("new routes do not reuse any existing route", () => {
    for (const p of growthPages) expect(app.split(`Route path="${p.path}"`).length - 1, p.path).toBe(1);
  });
  it("every internal link points to an existing, linkable route", () => {
    for (const p of growthPages) {
      const text = [p.hero.body, ...p.sections.map(s => s.body), ...p.faqs.map(f => f.answer)].join("\n");
      const links = [...text.matchAll(/\]\((\/[^)]+)\)/g)].map(m => m[1]);
      expect(links.length, p.path).toBeGreaterThanOrEqual(4);
      for (const l of links) { expect(buildPackLinkedRoutes, `${p.path} -> ${l}`).toContain(l); expect(app, l).toContain(`path="${l}"`); }
    }
  });
  it("initial HTML has one H1 and canonical, and other routes are untouched", () => {
    for (const p of growthPages) {
      const html = growthHtml(template, p.path);
      expect(html.match(/<h1>/g)?.length).toBe(1);
      expect(html).toContain(`<link rel="canonical" href="https://cypherdigital.lk${p.path}">`);
    }
    expect(growthHtml(template, "/facebook-ads-sri-lanka")).toBe(template);
  });
  it("redirects and sitemap include every page", () => {
    const redirects = readFileSync("public/_redirects", "utf8");
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    for (const p of growthPages) {
      expect(redirects).toContain(`${p.path} ${p.path}/index.html 200!`);
      expect(sitemap).toContain(`https://cypherdigital.lk${p.path}</loc>`);
    }
  });
});
