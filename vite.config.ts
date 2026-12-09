import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { newPagePrerender } from "./scripts/new-page-prerender";
import { telesalesPrerender } from "./scripts/telesales-prerender";
import { digitalMarketingFaqPrerender } from "./scripts/digital-marketing-faq-prerender";
import { eventManagementPrerender } from "./scripts/event-management-prerender";
import { eventPlanningPrerender } from "./scripts/event-planning-prerender";
import { eventArticlesPrerender } from "./scripts/event-articles-prerender";
import { careerArticlesPrerender } from "./scripts/career-articles-prerender";
import { productPhotographyPrerender } from "./scripts/product-photography-prerender";
import { chatgptAdsPrerender } from "./scripts/chatgpt-ads-prerender";
import { seoAeoPrerender } from "./scripts/seo-aeo-prerender";
import { growthPrerender } from "./scripts/growth-prerender";
import { digitalMarketingServicesPrerender } from "./scripts/digital-marketing-services-prerender";
import { buildPackPrerender } from "./scripts/build-pack-prerender";
import { launchCampaignsPrerender } from "./scripts/launch-campaigns-prerender";
import { moneyPagesPrerender } from "./scripts/money-pages-prerender";
import { signatureLogoCompatibility } from "./scripts/signature-logo";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), signatureLogoCompatibility(), newPagePrerender(), telesalesPrerender(), digitalMarketingFaqPrerender(), eventManagementPrerender(), eventPlanningPrerender(), eventArticlesPrerender(), careerArticlesPrerender(), productPhotographyPrerender(), digitalMarketingServicesPrerender(), buildPackPrerender(), launchCampaignsPrerender(), chatgptAdsPrerender(), seoAeoPrerender(), growthPrerender(), moneyPagesPrerender()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
