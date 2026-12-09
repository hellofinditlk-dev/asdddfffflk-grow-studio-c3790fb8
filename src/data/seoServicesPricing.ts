// Owner-confirmed starting rate; package quantities remain quote-specific.
export const seoServicesStartingRate = {
  amount: 25000,
  currency: "LKR",
  billingPeriod: "month",
} as const;

export const seoAeoPackages = [
  {
    id: "consultation",
    name: "SEO & AEO consultation",
    amount: 50000,
    months: null,
    description: "Monthly consultation to discuss your SEO and AEO priorities. Agree the consultation scope in your quote.",
  },
  {
    id: "link-building",
    name: "Link building",
    amount: 50000,
    months: null,
    description: "A standalone monthly link-building service. Agree the work and deliverables in your quote.",
  },
  {
    id: "combined",
    name: "Consultation + link building",
    amount: 50000,
    months: 6,
    description: "Consultation and link building together in one six-month plan, with one monthly starting price for both.",
  },
] as const;

export const seoAeoSixMonthPlan = seoAeoPackages[2];
export const seoAeoSixMonthStartingTotal = seoAeoSixMonthPlan.amount * seoAeoSixMonthPlan.months;
export const formatSeoPackagePrice = (amount: number) => `LKR ${amount.toLocaleString("en-LK")}`;