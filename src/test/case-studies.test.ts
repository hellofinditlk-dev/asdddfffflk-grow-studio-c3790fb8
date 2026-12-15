import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { caseStudyPages } from "@/data/caseStudyPages";
import { caseStudyBrands } from "@/data/caseStudyBrands";
import { caseStudies, featuredCaseStudies, campaignCaseStudies, caseStudiesContent } from "@/data/caseStudies";

const app = fs.readFileSync("src/App.tsx", "utf8");
const industries = fs.readFileSync("src/data/industries.ts", "utf8");

describe("case studies page", () => {
  it("holds the two SEO stories and eighteen industry campaigns the owner supplied", () => {
    expect(featuredCaseStudies).toHaveLength(2);
    expect(campaignCaseStudies).toHaveLength(18);
  });

  it("names only the two SEO clients the owner supplied", () => {
    expect(caseStudiesContent.note).toContain("Campaign client names withheld");
    expect(Object.values(caseStudyBrands).map(brand => brand.name)).toEqual(["Studyway.lk", "Findit.lk"]);
    expect(caseStudies.filter(study => study.brand).map(study => study.id)).toEqual(["featured-1", "featured-2"]);
  });

  it("gives each supplied case study its own page, linked from the main page", () => {
    expect(caseStudyPages).toHaveLength(20);
    const linked = caseStudies.map(study => study.pagePath).filter(Boolean);
    expect(linked.sort()).toEqual(caseStudyPages.map(page => `/case-studies/${page.slug}`).sort());
  });

  it("links individual pages only to pages that exist", () => {
    const slugs = caseStudyPages.map(page => page.slug);
    const paths = JSON.stringify(caseStudyPages).match(/"path":"[^"]+"/g)!.map(item => item.slice(8, -1));
    for (const path of new Set(paths)) {
      const ok = path.startsWith("/case-studies/") ? slugs.includes(path.split("/")[2]) : app.includes(`path="${path}"`);
      expect(ok, path).toBe(true);
    }
  });

  it("links every case study only to pages that exist", () => {
    for (const study of caseStudies) {
      expect(study.links.length).toBeGreaterThan(0);
      for (const item of study.links) {
        const slug = item.path.slice(1);
        expect(app.includes(`path="${item.path}"`) || industries.includes(`slug: "${slug}"`), item.path).toBe(true);
      }
    }
  });
});
