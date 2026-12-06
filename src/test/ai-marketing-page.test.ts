import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { aiGoalLinks, aiMarketingPage, aiServiceLinks } from "@/data/growth/aiMarketing";
import { growthPages } from "@/data/growthPages";
import { buildPackLinkedRoutes } from "@/data/buildPackPages";
import { growthHtml } from "../../scripts/growth-html";

const app = readFileSync("src/App.tsx", "utf8");
const template = `<html><head><title>x</title></head><body><div id="root"></div></body></html>`;
const page = growthPages.find(entry => entry.path === aiMarketingPage.path)!;
const words = [page.hero.title, page.hero.body, ...page.sections.flatMap(section => [section.title, section.body]), ...page.faqs.flatMap(faq => [faq.question, faq.answer])].join(" ").split(/\s+/).length;

describe("AI marketing customer journey", () => {
  it("keeps the commercial page at least 2,500 words", () => {
    expect(words).toBeGreaterThanOrEqual(2500);
  });

  it("routes every goal and specialist service to an existing public page", () => {
    for (const { path } of [...aiGoalLinks, ...aiServiceLinks]) {
      expect(buildPackLinkedRoutes, path).toContain(path);
      expect(app, path).toContain(`path="${path}"`);
    }
  });

  it("keeps every specialist destination in crawler-readable initial HTML", () => {
    const html = growthHtml(template, page.path);
    for (const { path } of aiServiceLinks) expect(html, path).toContain(`href="${path}"`);
    expect(html).toContain('https://wa.me/94701772626');
    expect(html).not.toContain("noindex");
  });

  it("uses the dedicated page only for the AI marketing route", () => {
    expect(app).toContain('<Route path="/ai-marketing-services-sri-lanka" element={<AiMarketingServicesSriLanka />} />');
    expect(app).toContain('<Route path="/ai-chatbot-whatsapp-automation-sri-lanka" element={<GrowthPage path="/ai-chatbot-whatsapp-automation-sri-lanka" />} />');
  });
});
