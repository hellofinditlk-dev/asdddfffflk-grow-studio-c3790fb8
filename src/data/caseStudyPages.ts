import content from "./caseStudyPagesContent.json";
import { CASE_STUDIES_PATH } from "./caseStudies";
import { caseStudyBrands } from "./caseStudyBrands";

const BASE = "https://cypherdigital.lk";

export const caseStudyPages = content.pages;
export type CaseStudyPage = (typeof caseStudyPages)[number];
export type CaseStudyBlock = CaseStudyPage["blocks"][number];

export const caseStudyPagePath = (slug: string) => `${CASE_STUDIES_PATH}/${slug}`;
export const findCaseStudyPage = (slug?: string) => caseStudyPages.find(page => page.slug === slug);

export function caseStudyPageSchemas(page: CaseStudyPage) {
  const url = `${BASE}${caseStudyPagePath(page.slug)}`;
  const org = { "@type": "Organization", name: "Cypher Digital", url: `${BASE}/` };
  const brand = caseStudyBrands[page.slug];
  const faqs = page.blocks.flatMap(block => (block.type === "faq" ? (block.items as { q: string; a: string }[]) : []));
  return [
    {
      "@context": "https://schema.org", "@type": "Article", "@id": `${url}#article`, headline: page.h1, description: page.description,
      about: page.tag, url, mainEntityOfPage: url, author: org, publisher: org, inLanguage: "en-LK",
      ...(brand ? { mentions: { "@type": "Organization", name: brand.name, url: brand.url } } : {}),
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: "Case studies", item: `${BASE}${CASE_STUDIES_PATH}` },
        { "@type": "ListItem", position: 3, name: page.h1, item: url },
      ],
    },
    ...(faqs.length ? [{
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: faqs.map(faq => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
    }] : []),
  ];
}
