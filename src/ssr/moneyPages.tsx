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
};

export function renderMoneyPage(path: string) {
  const Page = moneyPageRoutes[path];
  if (!Page) throw new Error(`Unknown money page ${path}`);
  return renderToString(
    <QueryClientProvider client={new QueryClient()}>
      <StaticRouter location={path}><Routes><Route path={Page === IndustryPage ? "/:slug" : path} element={<Page />} /></Routes></StaticRouter>
    </QueryClientProvider>,
  );
}
