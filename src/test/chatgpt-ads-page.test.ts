import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { chatgptAdsHtml } from "../../scripts/chatgpt-ads-html";
import { chatgptAdsFaqs, chatgptAdsPackages } from "@/data/chatgptAds";

const template = '<html><head><title>x</title></head><body><div id="root"></div></body></html>';

describe("ChatGPT ads page", () => {
  it("initial HTML has one H1, all FAQs and canonical", () => {
    const html = chatgptAdsHtml(template, "/chatgpt-ads-sri-lanka");
    expect(html.match(/<h1>/g)).toHaveLength(1);
    expect(html.match(/<details/g)).toHaveLength(chatgptAdsFaqs.length);
    expect(html).toContain('<link rel="canonical" href="https://cypherdigital.lk/chatgpt-ads-sri-lanka">');
  });
  it("leaves other routes untouched", () => {
    expect(chatgptAdsHtml(template, "/")).toBe(template);
  });
  it("shows no invented prices", () => {
    expect(chatgptAdsPackages.every((p) => p.price === "Price on request")).toBe(true);
  });
  it("is served with a 200 rewrite", () => {
    expect(readFileSync("public/_redirects", "utf8")).toContain("/chatgpt-ads-sri-lanka /chatgpt-ads-sri-lanka/index.html 200!");
  });
});
