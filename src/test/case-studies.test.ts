import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { caseStudies, featuredCaseStudies, campaignCaseStudies, caseStudiesContent } from "@/data/caseStudies";

const app = fs.readFileSync("src/App.tsx", "utf8");
const industries = fs.readFileSync("src/data/industries.ts", "utf8");

describe("case studies page", () => {
  it("holds the two SEO stories and ten industry campaigns the owner supplied", () => {
    expect(featuredCaseStudies).toHaveLength(2);
    expect(campaignCaseStudies).toHaveLength(10);
  });

  it("keeps client names withheld", () => {
    expect(caseStudiesContent.note).toBe("Client names withheld for confidentiality.");
  });

  it("links every case study only to pages that exist", () => {
    for (const study of caseStudies) {
      expect(study.links.length).toBeGreaterThan(0);
      for (const item of study.links) {
        const slug = item.path.slice(1);
        expect(app.includes(`path="${item.path}"`) || industries.includes(`slug: "${slug}"`), item.path).toBe(true);
        expect(item.path.startsWith("/case-studies/")).toBe(false);
      }
    }
  });
});
