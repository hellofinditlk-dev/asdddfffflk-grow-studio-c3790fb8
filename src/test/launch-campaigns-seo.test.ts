import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const redirects = readFileSync("public/_redirects", "utf8");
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
});
