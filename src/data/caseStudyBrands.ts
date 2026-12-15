/** Owner-named clients for the two SEO case studies (owner 2026-12-15). Campaign clients stay unnamed. */
export interface CaseStudyBrand {
  name: string;
  url: string;
  standing: string;
  about: string;
}

export const caseStudyBrands: Record<string, CaseStudyBrand> = {
  "education-portal-seo-case-study-sri-lanka": {
    name: "Studyway.lk",
    url: "https://studyway.lk",
    standing: "Sri Lanka's number one education portal",
    about: "Studyway.lk is the education portal behind this case study. Students and parents use it to compare courses, degrees, diplomas, intakes, study-abroad options and tuition classes, and institutes use it to reach students who are already searching. Cypher Digital built and grew Studyway.lk through SEO.",
  },
  "offers-directory-brand-seo-case-study-sri-lanka": {
    name: "Findit.lk",
    url: "https://findit.lk",
    standing: "Sri Lanka's number one offers and business discovery platform",
    about: "Findit.lk is the offers and business discovery brand behind this case study. Shoppers use it for daily offers and promotions, a business directory, jobs, events, classifieds and verified home-service professionals, and Sri Lankan companies use it to promote their offers. Cypher Digital grew Findit.lk through SEO and brand building.",
  },
};

export const CAMPAIGN_NAMES_NOTE = "Campaign client names withheld for confidentiality.";
