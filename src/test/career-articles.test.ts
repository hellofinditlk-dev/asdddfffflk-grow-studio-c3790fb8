import { describe, it, expect } from "vitest";
import { careerArticles } from "@/data/careerArticles";
import { careerArticlesHtml } from "../../scripts/career-articles-html";

const tpl = '<html><head><title>x</title></head><body><div id="root"></div></body></html>';
const a = careerArticles[0];

describe("digital marketing jobs article", () => {
  it("has at least 2,000 words", () => {
    const text = [a.intro, ...a.sections.flatMap(s => [...s.paragraphs, ...(s.list ?? [])]), ...a.faqs.flatMap(f => [f.q, f.a])].join(" ");
    expect(text.split(/\s+/).length).toBeGreaterThanOrEqual(2000);
  });
  it("renders one H1 and FAQ schema in initial HTML", () => {
    const html = careerArticlesHtml(tpl, "/blog/digital-marketing-jobs-sri-lanka");
    expect(html.match(/<h1>/g)?.length).toBe(1);
    expect(html).toContain('"FAQPage"');
    expect(html).toContain('href="/careers"');
  });
  it("leaves other paths unchanged", () => {
    expect(careerArticlesHtml(tpl, "/blog/other")).toBe(tpl);
  });
});
