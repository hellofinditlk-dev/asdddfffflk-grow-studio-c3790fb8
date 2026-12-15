import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SEOServices from "@/pages/SEOServices";
import SocialMediaManagement from "@/pages/SocialMediaManagement";
import SocialMediaPackages from "@/pages/SocialMediaPackages";
import SocialMediaCampaigns from "@/pages/SocialMediaCampaigns";
import GoogleAds from "@/pages/GoogleAds";
import FacebookAds from "@/pages/FacebookAds";
import GraphicDesign from "@/pages/GraphicDesign";
import VideoProduction from "@/pages/VideoProduction";
import ReelCreation from "@/pages/ReelCreation";
import Index from "@/pages/Index";
import LinkedInAdvertising from "@/pages/LinkedInAdvertising";
import InstagramMarketing from "@/pages/InstagramMarketing";
import TikTokMarketing from "@/pages/TikTokMarketing";
import SocialMediaAdvertising from "@/pages/SocialMediaAdvertising";
import IndustryPage from "@/pages/IndustryPage";
import AIVideoProduction from "@/pages/AIVideoProduction";
import DesignSubService from "@/pages/DesignSubService";
import InfluencerMarketing from "@/pages/InfluencerMarketing";
import NewspaperAdvertising from "@/pages/NewspaperAdvertising";
import TvAdvertising from "@/pages/TvAdvertising";
import AIVisibility from "@/pages/AIVisibility";
import CallCenterOutsourcing from "@/pages/CallCenterOutsourcing";
import LeadFollowUpServices from "@/pages/LeadFollowUpServices";
import WeddingPlanning from "@/pages/WeddingPlanning";
import ProgrammaticAdvertising from "@/pages/ProgrammaticAdvertising";
import RadioAdvertising from "@/pages/RadioAdvertising";
import SocialMediaLeadGeneration from "@/pages/SocialMediaLeadGeneration";
import SocialMediaAudit from "@/pages/SocialMediaAudit";
import MediaBuyingAgencies from "@/pages/MediaBuyingAgencies";
import SocialMediaConsultant from "@/pages/SocialMediaConsultant";
import AdvertisingInSriLanka from "@/pages/AdvertisingInSriLanka";
import CorporateEventManagement from "@/pages/CorporateEventManagement";
import SocialMediaStrategy from "@/pages/SocialMediaStrategy";
import SocialMediaContentCreation from "@/pages/SocialMediaContentCreation";
import FacebookPhaseTwo from "@/pages/FacebookPhaseTwo";
import LeadGenerationCampaigns from "@/pages/LeadGenerationCampaigns";
import EventMarketing from "@/pages/EventMarketing";
import ProductLaunchEvents from "@/pages/ProductLaunchEvents";
import WebDesignPackages from "@/pages/WebDesignPackages";
import CaseStudies from "@/pages/CaseStudies";
import CaseStudyDetail from "@/pages/CaseStudyDetail";
import { caseStudyPages } from "@/data/caseStudyPages";

/** Build-time only: renders existing money pages unchanged so their text is in the initial HTML. */
export const moneyPageRoutes: Record<string, React.ComponentType> = {
  "/": Index,
  "/seo-services-sri-lanka": SEOServices,
  "/social-media-management-sri-lanka": SocialMediaManagement,
  "/social-media-marketing-packages-sri-lanka": SocialMediaPackages,
  "/social-media-campaigns-sri-lanka": SocialMediaCampaigns,
  "/google-ads-sri-lanka": GoogleAds,
  "/facebook-ads-sri-lanka": FacebookAds,
  "/graphic-design-sri-lanka": GraphicDesign,
  "/video-production-sri-lanka": VideoProduction,
  "/reel-creation-sri-lanka": ReelCreation,
  "/linkedin-marketing-sri-lanka": LinkedInAdvertising,
  "/ecommerce-digital-marketing-sri-lanka": IndustryPage,
  "/instagram-marketing-sri-lanka": InstagramMarketing,
  "/tiktok-marketing-sri-lanka": TikTokMarketing,
  "/social-media-advertising-sri-lanka": SocialMediaAdvertising,
  "/ai-video-production-sri-lanka": AIVideoProduction,
  "/logo-design-sri-lanka": DesignSubService,
  "/influencer-marketing-sri-lanka": InfluencerMarketing,
  "/newspaper-advertising-sri-lanka": NewspaperAdvertising,
  "/tv-advertising-sri-lanka": TvAdvertising,
  "/ai-visibility-sri-lanka": AIVisibility,
  "/advertising-in-sri-lanka": AdvertisingInSriLanka,
  "/corporate-event-management-sri-lanka": CorporateEventManagement,
  "/social-media-strategy-sri-lanka": SocialMediaStrategy,
  "/social-media-content-creation-sri-lanka": SocialMediaContentCreation,
  "/facebook-page-management-sri-lanka": FacebookPhaseTwo,
  "/lead-generation-campaigns-sri-lanka": LeadGenerationCampaigns,
  "/event-marketing-sri-lanka": EventMarketing,
  "/product-launch-events-sri-lanka": ProductLaunchEvents,
  "/social-media-consultant-sri-lanka": SocialMediaConsultant,
  "/social-media-audit-sri-lanka": SocialMediaAudit,
  "/social-media-lead-generation-sri-lanka": SocialMediaLeadGeneration,
  "/social-media-design-sri-lanka": DesignSubService,
  "/facebook-ads-cost-sri-lanka": FacebookPhaseTwo,
  "/facebook-retargeting-sri-lanka": FacebookPhaseTwo,
  "/media-buying-agencies-sri-lanka": MediaBuyingAgencies,
  "/radio-advertising-sri-lanka": RadioAdvertising,
  "/programmatic-advertising-sri-lanka": ProgrammaticAdvertising,
  "/brand-identity-design-sri-lanka": DesignSubService,
  "/banner-design-sri-lanka": DesignSubService,
  "/brochure-design-sri-lanka": DesignSubService,
  "/flyer-design-sri-lanka": DesignSubService,
  "/poster-design-sri-lanka": DesignSubService,
  "/packaging-design-sri-lanka": DesignSubService,
  "/label-design-sri-lanka": DesignSubService,
  "/company-profile-design-sri-lanka": DesignSubService,
  "/presentation-design-sri-lanka": DesignSubService,
  "/infographic-design-sri-lanka": DesignSubService,
  "/instagram-post-design-sri-lanka": DesignSubService,
  "/facebook-ad-design-sri-lanka": DesignSubService,
  "/video-ad-design-sri-lanka": DesignSubService,
  "/email-design-sri-lanka": DesignSubService,
  "/landing-page-design-sri-lanka": DesignSubService,
  "/ui-ux-design-sri-lanka": DesignSubService,
  "/website-ui-design-sri-lanka": DesignSubService,
  "/motion-graphics-sri-lanka": DesignSubService,
  "/wedding-planning-sri-lanka": WeddingPlanning,
  "/call-center-outsourcing-sri-lanka": CallCenterOutsourcing,
  "/lead-follow-up-services-sri-lanka": LeadFollowUpServices,
  "/web-design-packages-sri-lanka": WebDesignPackages,
  "/case-studies": CaseStudies,
  ...Object.fromEntries(caseStudyPages.map(page => [`/case-studies/${page.slug}`, CaseStudyDetail])),
};

export function renderMoneyPage(path: string) {
  const Page = moneyPageRoutes[path];
  if (!Page) throw new Error(`Unknown money page ${path}`);
  return renderToString(
    <QueryClientProvider client={new QueryClient()}>
      <StaticRouter location={path}><Routes><Route path={Page === IndustryPage ? "/:slug" : Page === CaseStudyDetail ? "/case-studies/:slug" : path} element={<Page />} /></Routes></StaticRouter>
    </QueryClientProvider>,
  );
}
