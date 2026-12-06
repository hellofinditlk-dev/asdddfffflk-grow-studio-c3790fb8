import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { HUB_GROUPS, HUB_PAGES } from "@/data/searchServicesHub";

const app = readFileSync("src/App.tsx", "utf8");
const sitemap = readFileSync("public/sitemap.xml", "utf8");

describe("SEO / AI search hub structure", () => {
  it("each group has exactly one main page, matching its mainPath", () => {
    for (const [id, g] of Object.entries(HUB_GROUPS)) {
      const mains = HUB_PAGES.filter((p) => p.group === id && p.kind === "main");
      expect(mains.map((m) => m.path)).toEqual([g.mainPath]);
    }
  });
  it("SEO Services is the SEO main page and AI Visibility the AI search main page", () => {
    expect(HUB_GROUPS.seo.mainPath).toBe("/seo-services-sri-lanka");
    expect(HUB_GROUPS["ai-search"].mainPath).toBe("/ai-visibility-sri-lanka");
  });
  it("every hub page is an existing route already in the sitemap", () => {
    for (const p of HUB_PAGES) {
      expect(app.includes(`path="${p.path}"`), p.path).toBe(true);
      expect(sitemap.includes(`https://cypherdigital.lk${p.path}<`), p.path).toBe(true);
    }
  });
});
