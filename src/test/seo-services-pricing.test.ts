import { describe, expect, it } from "vitest";
import { seoServicesStartingRate, seoAeoPackages, seoAeoSixMonthPlan, seoAeoSixMonthStartingTotal } from "@/data/seoServicesPricing";

describe("owner-confirmed SEO starting rate", () => {
  it("starts at LKR 25,000 per month", () => {
    expect(seoServicesStartingRate).toEqual({
      amount: 25000,
      currency: "LKR",
      billingPeriod: "month",
    });
  });
  it("charges consultation from LKR 50,000 monthly, not a one-time fee", () => {
    expect(seoAeoPackages.find(option => option.id === "consultation")).toMatchObject({ amount: 50000, months: null });
  });
  it("starts standalone monthly link building at LKR 50,000", () => {
    expect(seoAeoPackages.find(option => option.id === "link-building")).toMatchObject({ amount: 50000, months: null });
  });
  it("combines consultation and link building at LKR 50,000 per month for six months", () => {
    expect(seoAeoSixMonthPlan).toMatchObject({ id: "combined", amount: 50000, months: 6 });
    expect(seoAeoSixMonthStartingTotal).toBe(300000);
  });
});