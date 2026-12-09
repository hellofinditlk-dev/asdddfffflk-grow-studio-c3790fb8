import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const navbar = readFileSync("src/components/Navbar.tsx", "utf8");
const app = readFileSync("src/App.tsx", "utf8");

const aiItemsBlock = navbar.slice(
  navbar.indexOf("const aiItems"),
  navbar.indexOf("];", navbar.indexOf("const aiItems")),
);

describe("AI & SEO header dropdown", () => {
  it("lists SEO Services with the correct path", () => {
    expect(
      /label:\s*"SEO Services[^"]*",\s*path:\s*"\/seo-services-sri-lanka"/.test(aiItemsBlock),
    ).toBe(true);
  });

  it("keeps SEO Services out of the dropdown twice", () => {
    // The separate package deep link is intentionally allowed; the main destination stays unique.
    const matches = aiItemsBlock.match(/path:\s*"\/seo-services-sri-lanka"/g) ?? [];
    expect(matches.length).toBe(1);
  });

  it("SEO Services is a real route so the dropdown link resolves", () => {
    expect(app.includes(`path="/seo-services-sri-lanka"`)).toBe(true);
  });
});
