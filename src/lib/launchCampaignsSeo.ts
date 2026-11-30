import { launchCampaignsHtml } from "../data/launchCampaignsHtml";

export const LAUNCH_CAMPAIGNS_PATH = "/launch-campaigns-sri-lanka";
export const LAUNCH_CAMPAIGNS_CANONICAL = `https://cypherdigital.lk${LAUNCH_CAMPAIGNS_PATH}`;
export const LAUNCH_CAMPAIGNS_TITLE = "Launch & Awareness Campaigns + Event Management Sri Lanka | Cypher Digital";
export const LAUNCH_CAMPAIGNS_DESCRIPTION =
  "Product launches, showroom openings, open days, graduations and big announcements. Cypher Digital creates huge reach in days, with campaign-only and campaign + event packages across Sri Lanka.";

const strip = (html: string) =>
  html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();

/** FAQs read straight from the supplied page markup so copy stays identical. */
export const launchCampaignsFaqs = (): { question: string; answer: string }[] =>
  [...launchCampaignsHtml.matchAll(/<details><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map((m) => ({
    question: strip(m[1]),
    answer: strip(m[2]),
  }));

export const launchCampaignsSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${LAUNCH_CAMPAIGNS_CANONICAL}#webpage`,
      url: LAUNCH_CAMPAIGNS_CANONICAL,
      name: LAUNCH_CAMPAIGNS_TITLE,
      description: LAUNCH_CAMPAIGNS_DESCRIPTION,
      inLanguage: "en-LK",
      isPartOf: { "@type": "WebSite", name: "Cypher Digital", url: "https://cypherdigital.lk" },
    },
    {
      "@type": "Service",
      name: "Launch & Awareness Campaigns and Event Management",
      serviceType: "Launch campaigns, awareness campaigns and event management",
      description: LAUNCH_CAMPAIGNS_DESCRIPTION,
      url: LAUNCH_CAMPAIGNS_CANONICAL,
      areaServed: { "@type": "Country", name: "Sri Lanka" },
      provider: { "@type": "Organization", name: "Cypher Digital", url: "https://cypherdigital.lk", telephone: "+94760317477" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://cypherdigital.lk/" },
        { "@type": "ListItem", position: 2, name: "Launches & Events", item: LAUNCH_CAMPAIGNS_CANONICAL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: launchCampaignsFaqs().map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
});
