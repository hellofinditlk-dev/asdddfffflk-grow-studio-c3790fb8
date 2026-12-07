import { describe, it, expect } from "vitest";
import { startInitialSchemaDedupe } from "@/lib/dedupeInitialSchema";

const add = (type: string) => {
  const s = document.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": type });
  document.head.appendChild(s);
};
const count = () => document.head.querySelectorAll('script[type="application/ld+json"]').length;

describe("initial schema dedupe", () => {
  it("removes the server FAQPage copy when the page adds its own, keeping other types", async () => {
    document.head.innerHTML = "";
    add("FAQPage"); add("ProfessionalService");
    const stop = startInitialSchemaDedupe(document);
    add("FAQPage");
    await new Promise((r) => setTimeout(r, 0));
    expect(count()).toBe(2);
    stop();
  });
});
