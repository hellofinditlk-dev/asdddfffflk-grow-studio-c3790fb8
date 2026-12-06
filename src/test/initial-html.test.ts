import { describe, it, expect } from "vitest";
import { isAutomatedRenderer } from "@/lib/initialHtml";
describe("automated renderer detection", () => {
  it("treats headless prerender browsers as automated", () => {
    expect(isAutomatedRenderer({ userAgent: "Mozilla/5.0 HeadlessChrome/120" })).toBe(true);
    expect(isAutomatedRenderer({ userAgent: "Mozilla/5.0 Chrome/120", webdriver: true })).toBe(true);
  });
  it("keeps the normal spinner for real visitors", () => {
    expect(isAutomatedRenderer({ userAgent: "Mozilla/5.0 (iPhone) Safari/604.1", webdriver: false })).toBe(false);
  });
});
