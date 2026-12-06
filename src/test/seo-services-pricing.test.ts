import { describe, expect, it } from "vitest";
import { seoServicesStartingRate } from "@/data/seoServicesPricing";

describe("owner-confirmed SEO starting rate", () => {
  it("starts at LKR 25,000 per month", () => {
    expect(seoServicesStartingRate).toEqual({
      amount: 25000,
      currency: "LKR",
      billingPeriod: "month",
    });
  });
});