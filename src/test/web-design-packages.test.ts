import { describe, expect, it } from "vitest";
import { webDesignPackages, webDesignAddOns, webDesignPackagesSchemas, webDesignPackageFaqs } from "@/data/webDesignPackages";

const price = (id: string) => webDesignPackages.find(p => p.id === id)?.amount;
const addOn = (id: string) => webDesignAddOns.find(a => a.id === id)?.amount;

describe("website design packages", () => {
  it("Starter is LKR 50,000 for 5 pages", () => { expect(price("starter")).toBe(50000); expect(webDesignPackages[0].pages).toBe("5 pages"); });
  it("Business is LKR 75,000", () => expect(price("business")).toBe(75000));
  it("Corporate is LKR 100,000 for up to 12 pages", () => { expect(price("corporate")).toBe(100000); expect(webDesignPackages[2].pages).toBe("Up to 12 pages"); });
  it("keeps the owner's add-on prices", () => {
    expect(addOn("extra-page")).toBe(4000);
    expect(addOn("language")).toBe(15000);
    expect(addOn("copywriting")).toBe(2500);
    expect(addOn("logo")).toBe(10000);
    expect(addOn("update")).toBe(2500);
    expect(addOn("care-plan")).toBe(15000);
  });
  it("publishes the same three prices in search markup", () => {
    const service = webDesignPackagesSchemas[0] as { offers: { price: number }[] };
    expect(service.offers.map(o => o.price)).toEqual([50000, 75000, 100000]);
  });
  it("states payment as 50% to start and 50% before go-live", () => {
    expect(webDesignPackageFaqs.find(f => f.q === "How do I pay?")?.a).toContain("50% to start and the remaining 50% before the website goes live");
  });
});
