import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { getWhatsappNumber } from "@/lib/whatsapp";

const redirects = readFileSync("public/_redirects", "utf8");
const pageHtml = readFileSync("src/data/launchCampaignsHtml.ts", "utf8");
const edgeSeo = readFileSync("netlify/edge-functions/inject-meta.ts", "utf8");
const sitemap = readFileSync("public/sitemap.xml", "utf8");

describe("launch campaigns search availability", () => {
  it("serves the live route successfully instead of the unknown-route 404", () => {
    expect(redirects).toContain("/launch-campaigns-sri-lanka                       /index.html   200");
  });

  it("provides the supplied title and description to search crawlers", () => {
    expect(edgeSeo).toContain('"/launch-campaigns-sri-lanka": {');
    expect(edgeSeo).toContain("Launch & Awareness Campaigns + Event Management Sri Lanka | Cypher Digital");
    expect(edgeSeo).toContain("Product launches, showroom openings, open days, graduations and big announcements.");
  });

  it("keeps the page in the sitemap", () => {
    expect(sitemap).toContain("<loc>https://cypherdigital.lk/launch-campaigns-sri-lanka</loc>");
  });

  it("sends every WhatsApp button on the page to 076 031 7477", () => {
    const numbers = [...pageHtml.matchAll(/wa\.me\/(\d+)/g)].map((m) => m[1]);
    expect(numbers.length).toBeGreaterThan(0);
    expect(numbers.every((n) => n === "94760317477")).toBe(true);
    expect(pageHtml).not.toContain("wa.me/94701772626");
  });

  it("routes the page's floating contact buttons to 076 031 7477", () => {
    expect(getWhatsappNumber("/launch-campaigns-sri-lanka")).toBe("94760317477");
  });
});
