// Single source for how SEO / AI-search pages relate: main page per group, subpages, and who each page is for.
export type HubGroupId = "seo" | "ai-search" | "ai-marketing";

export interface HubPage { path: string; label: string; forWho: string; group: HubGroupId; kind: "main" | "sub" | "guide" }

export const HUB_GROUPS: Record<HubGroupId, { title: string; mainPath: string }> = {
  seo: { title: "SEO (Google search)", mainPath: "/seo-services-sri-lanka" },
  "ai-search": { title: "AI Search (ChatGPT, Gemini, Google AI)", mainPath: "/ai-visibility-sri-lanka" },
  "ai-marketing": { title: "AI Marketing", mainPath: "/ai-marketing-services-sri-lanka" },
};

export const HUB_PAGES: HubPage[] = [
  { path: "/seo-services-sri-lanka", label: "SEO Services", forWho: "I want more customers from Google", group: "seo", kind: "main" },
  { path: "/seo-company-sri-lanka", label: "SEO Company", forWho: "I want an agency to handle SEO for me", group: "seo", kind: "sub" },
  { path: "/seo-consultant-sri-lanka", label: "SEO Consultant", forWho: "I want expert advice for my team", group: "seo", kind: "sub" },
  { path: "/seo-audit-sri-lanka", label: "SEO Audit", forWho: "I just want my website checked first", group: "seo", kind: "sub" },
  { path: "/local-seo-services-sri-lanka", label: "Local SEO", forWho: "I want to show up on Google Maps nearby", group: "seo", kind: "sub" },
  { path: "/blog/seo-packages-sri-lanka", label: "SEO packages guide", forWho: "Compare SEO package options", group: "seo", kind: "guide" },
  { path: "/blog/local-seo-strategies-sri-lankan-businesses", label: "Local SEO guide", forWho: "Learn local SEO basics", group: "seo", kind: "guide" },
  { path: "/blog/on-page-seo-guide-better-rankings", label: "On-page SEO guide", forWho: "Improve your own pages", group: "seo", kind: "guide" },
  { path: "/blog/technical-seo-checklist-better-website-performance", label: "Technical SEO checklist", forWho: "Fix website speed and errors", group: "seo", kind: "guide" },
  { path: "/blog/show-up-google-search-sri-lanka", label: "How to show up on Google", forWho: "Get found on Google", group: "seo", kind: "guide" },
  { path: "/blog/youtube-seo-sri-lanka", label: "YouTube SEO guide", forWho: "Rank your videos", group: "seo", kind: "guide" },
  { path: "/ai-visibility-sri-lanka", label: "AI Visibility", forWho: "I want ChatGPT and Google AI to recommend me", group: "ai-search", kind: "main" },
  { path: "/aeo-services-sri-lanka", label: "AEO Services", forWho: "I want my answers shown in Google AI and voice search", group: "ai-search", kind: "sub" },
  { path: "/generative-engine-optimization-sri-lanka", label: "GEO", forWho: "I want to be mentioned inside ChatGPT and Gemini answers", group: "ai-search", kind: "sub" },
  { path: "/chatgpt-ads-sri-lanka", label: "ChatGPT Ads", forWho: "I want to advertise inside ChatGPT", group: "ai-search", kind: "sub" },
  { path: "/blog/aeo-vs-seo-vs-geo-sri-lanka", label: "AEO vs SEO vs GEO", forWho: "Understand the difference first", group: "ai-search", kind: "guide" },
  { path: "/ai-marketing-services-sri-lanka", label: "AI Marketing Services", forWho: "I want AI to grow my marketing", group: "ai-marketing", kind: "main" },
  { path: "/ai-chatbot-whatsapp-automation-sri-lanka", label: "AI Chatbot & WhatsApp", forWho: "I want automatic replies to customers", group: "ai-marketing", kind: "sub" },
  { path: "/ai-video-production-sri-lanka", label: "AI Video Production", forWho: "I want AI-made videos and ads", group: "ai-marketing", kind: "sub" },
];

export const findHubPage = (pathname: string) =>
  HUB_PAGES.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/"));
