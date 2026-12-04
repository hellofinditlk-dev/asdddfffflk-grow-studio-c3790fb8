import type { BuildPackPage } from "./buildPackPages";
import { metaAdsAgencyPage } from "./growth/metaAds";
import { performanceMarketingPage } from "./growth/performance";
import { ugcContentPage } from "./growth/ugc";
import { aiMarketingPage } from "./growth/aiMarketing";
import { aiChatbotPage } from "./growth/chatbot";
import { contentWritingPage } from "./growth/contentWriting";
import { videoEditingPage } from "./growth/videoEditing";
import { marketingPlanArticle } from "./growth/planArticle";
import { ugcVsInfluencerArticle } from "./growth/ugcArticle";
import { whatsappChatbotExamplesArticle } from "./growth/chatbotArticle";
import { growthExtraSections } from "./growth/extra";

const withExtras = (page: BuildPackPage): BuildPackPage => {
  const extra = growthExtraSections[page.id] ?? [];
  return { ...page, sections: [...page.sections.slice(0, -1), ...extra, ...page.sections.slice(-1)] };
};

/** Ten growth pages feeding money pages (owner-approved 2026-12-04); rendered with the build-pack layout. */
export const growthPages: BuildPackPage[] = [metaAdsAgencyPage, performanceMarketingPage, ugcContentPage, aiMarketingPage, aiChatbotPage, contentWritingPage, videoEditingPage, marketingPlanArticle, ugcVsInfluencerArticle, whatsappChatbotExamplesArticle].map(withExtras);
export const growthPaths = growthPages.map(page => page.path);
