import content from "./caseStudiesContent.json";
import { caseStudyBrands } from "./caseStudyBrands";

export const CASE_STUDIES_PATH = "/case-studies";
const BASE = "https://cypherdigital.lk";

export const caseStudiesMeta = {
  title: "Digital Marketing Case Studies in Sri Lanka | Cypher Digital",
  description: "Digital marketing case studies from Sri Lanka: two SEO growth stories and 18 campaign case studies across hotels, restaurants, retail, education, real estate, healthcare and more. SEO clients Studyway.lk and Findit.lk; campaign client names withheld.",
  h1: content.h1,
};

export interface CaseLink { label: string; path: string }

/** One money page per keyword: each case links to its industry page and one service page. */
const industryLabels: Record<string, string> = {
  "/education-marketing-agency-sri-lanka": "education marketing in Sri Lanka",
  "/hotel-digital-marketing-sri-lanka": "hotel digital marketing in Sri Lanka",
  "/restaurant-digital-marketing-sri-lanka": "restaurant digital marketing in Sri Lanka",
  "/fashion-brand-digital-marketing-sri-lanka": "fashion brand digital marketing in Sri Lanka",
  "/real-estate-digital-marketing-sri-lanka": "real estate digital marketing in Sri Lanka",
  "/healthcare-digital-marketing-sri-lanka": "healthcare digital marketing in Sri Lanka",
  "/automotive-digital-marketing-sri-lanka": "automotive digital marketing in Sri Lanka",
  "/b2b-digital-marketing-sri-lanka": "B2B digital marketing in Sri Lanka",
  "/beauty-salon-digital-marketing-sri-lanka": "beauty salon digital marketing in Sri Lanka",
  "/ecommerce-digital-marketing-sri-lanka": "e-commerce digital marketing in Sri Lanka",
  "/finance-digital-marketing-sri-lanka": "finance digital marketing in Sri Lanka",
  "/travel-agency-digital-marketing-sri-lanka": "travel agency digital marketing in Sri Lanka",
  "/home-services-construction-digital-marketing-sri-lanka": "construction digital marketing in Sri Lanka",
};

const seo: CaseLink = { label: "SEO services in Sri Lanka", path: "/seo-services-sri-lanka" };
const googleAds: CaseLink = { label: "Google Ads in Sri Lanka", path: "/google-ads-sri-lanka" };
const facebookAds: CaseLink = { label: "Facebook ads in Sri Lanka", path: "/facebook-ads-sri-lanka" };
const email: CaseLink = { label: "email marketing in Sri Lanka", path: "/email-marketing-sri-lanka" };
const management: CaseLink = { label: "social media management in Sri Lanka", path: "/social-media-management-sri-lanka" };

const serviceLinks: Record<string, CaseLink> = {
  "featured-1": seo,
  "featured-2": seo,
  "case-1": facebookAds,
  "case-2": management,
  "case-3": { label: "social media campaigns in Sri Lanka", path: "/social-media-campaigns-sri-lanka" },
  "case-4": googleAds,
  "case-5": { label: "social media advertising in Sri Lanka", path: "/social-media-advertising-sri-lanka" },
  "case-6": seo,
  "case-7": googleAds,
  "case-8": { label: "LinkedIn marketing in Sri Lanka", path: "/linkedin-marketing-sri-lanka" },
  "case-9": { label: "Instagram marketing in Sri Lanka", path: "/instagram-marketing-sri-lanka" },
  "case-10": facebookAds,
  "case-11": { label: "lead generation campaigns in Sri Lanka", path: "/lead-generation-campaigns-sri-lanka" },
  "case-12": email,
  "case-13": management,
  "case-14": { label: "social media advertising in Sri Lanka", path: "/social-media-advertising-sri-lanka" },
  "case-15": seo,
  "case-16": { label: "Instagram marketing in Sri Lanka", path: "/instagram-marketing-sri-lanka" },
  "case-17": email,
  "case-18": googleAds,
};

/** Hub study id → its own full page; studies without an owner-supplied page have none. */
export const caseStudyPageSlugs: Record<string, string | undefined> = {
  "featured-1": "education-portal-seo-case-study-sri-lanka",
  "featured-2": "offers-directory-brand-seo-case-study-sri-lanka",
  "case-1": "hotel-social-media-campaign-sri-lanka",
  "case-2": "restaurant-social-media-campaign-sri-lanka",
  "case-3": "fashion-brand-social-media-campaign-sri-lanka",
  "case-4": "education-institute-social-media-campaign-sri-lanka",
  "case-5": "real-estate-social-media-campaign-sri-lanka",
  "case-6": "clinic-social-media-campaign-sri-lanka",
  "case-7": "vehicle-service-social-media-campaign-sri-lanka",
  "case-9": "salon-social-media-campaign-sri-lanka",
  "case-8": "manufacturer-b2b-digital-campaign-sri-lanka",
  "case-10": "ecommerce-social-media-campaign-sri-lanka",
  "case-11": "insurance-lead-generation-campaign-sri-lanka",
  "case-12": "travel-agency-social-media-email-campaign-sri-lanka",
  "case-13": "gym-fitness-social-media-campaign-sri-lanka",
  "case-14": "electronics-retail-social-email-campaign-sri-lanka",
  "case-15": "construction-hardware-digital-campaign-sri-lanka",
  "case-16": "wedding-events-social-media-campaign-sri-lanka",
  "case-17": "nonprofit-awareness-email-campaign-sri-lanka",
  "case-18": "logistics-courier-b2b-campaign-sri-lanka",
};

export const channelLinks: Record<string, CaseLink | undefined> = {
  "Meta ads (Facebook & Instagram)": facebookAds,
  "Google Ads": googleAds,
  "SEO & Google Business Profile": seo,
  "Social media management": management,
  "Email marketing": email,
};

export const caseStudies = content.cases.map(study => ({
  ...study,
  brand: caseStudyPageSlugs[study.id] ? caseStudyBrands[caseStudyPageSlugs[study.id]!] : undefined,
  pagePath: caseStudyPageSlugs[study.id] ? `${CASE_STUDIES_PATH}/${caseStudyPageSlugs[study.id]}` : undefined,
  links: [
    serviceLinks[study.id],
    ...(study.industryPath ? [{ label: industryLabels[study.industryPath], path: study.industryPath }] : []),
  ] as CaseLink[],
}));

export const featuredCaseStudies = caseStudies.filter(study => study.featured);
export const campaignCaseStudies = caseStudies.filter(study => !study.featured);
export const caseStudiesContent = content;

export const caseStudiesSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${BASE}${CASE_STUDIES_PATH}#page`,
    url: `${BASE}${CASE_STUDIES_PATH}`,
    name: caseStudiesMeta.title,
    about: "Facebook ads, Google Ads, findit.lk banner ads, SEO and social media campaigns for Sri Lankan businesses",
    publisher: { "@type": "Organization", name: "Cypher Digital", url: `${BASE}/` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: caseStudies.map((study, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: caseStudyPageSlugs[study.id] ? `${BASE}${CASE_STUDIES_PATH}/${caseStudyPageSlugs[study.id]}` : `${BASE}${CASE_STUDIES_PATH}#${study.id}`,
        name: study.title,
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map(faq => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: `${BASE}${CASE_STUDIES_PATH}` },
    ],
  },
];
