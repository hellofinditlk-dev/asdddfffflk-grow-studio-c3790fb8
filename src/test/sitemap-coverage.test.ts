import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const sitemap = new DOMParser().parseFromString(readFileSync("public/sitemap.xml", "utf8"), "application/xml");
const entries = Array.from(sitemap.getElementsByTagName("url"));
const locations = entries.map(entry => entry.getElementsByTagName("loc")[0]?.textContent);
const app = readFileSync("src/App.tsx", "utf8");
const publicRoutes = [...new Set(Array.from(app.matchAll(/<Route path="([^"*:]+)"/g), match => match[1]))]
  .filter(path => !path.startsWith("/admin"));

describe("Public sitemap coverage", () => {
  it("is valid sitemap XML", () => {
    expect(sitemap.getElementsByTagName("parsererror")).toHaveLength(0);
    expect(sitemap.documentElement.namespaceURI).toBe("http://www.sitemaps.org/schemas/sitemap/0.9");
  });

  it.each(publicRoutes)("includes the public route %s", path => {
    expect(locations).toContain(`https://cypherdigital.lk${path}`);
  });

  for (const [source, prefix] of [["src/data/industries.ts", "/"], ["src/data/vacancies.ts", "/careers/"]]) {
    const slugs = Array.from(readFileSync(source, "utf8").matchAll(/\bslug:\s*"([^"]+)"/g), match => match[1]);
    it.each(slugs)(`includes ${prefix}%s from its page dataset`, slug => {
      expect(locations).toContain(`https://cypherdigital.lk${prefix}${slug}`);
    });
  }

  it("excludes the direct-only partner page", () => {
    expect(locations).not.toContain("https://cypherdigital.lk/white-label-design");
  });

  it("excludes private admin routes", () => {
    expect(locations.filter(location => location?.startsWith("https://cypherdigital.lk/admin"))).toEqual([]);
  });

  it.each([
    "/blog/seo-packages-sri-lanka",
    "/blog/social-media-marketing-packages",
    "/blog/web-design-sri-lanka",
    "/blog/digital-marketing-colombo",
    "/blog/ecommerce-development-sri-lanka",
    "/blog/digital-marketing-kandy",
    "/blog/instagram-marketing-sri-lanka",
  ])("does not invent a lastmod for %s", path => {
    const matching = entries.filter(entry => entry.getElementsByTagName("loc")[0]?.textContent === `https://cypherdigital.lk${path}`);
    expect(matching).toHaveLength(1);
    expect(matching[0]?.getElementsByTagName("lastmod")).toHaveLength(0);
  });
});