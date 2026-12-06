import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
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
};

export function renderMoneyPage(path: string) {
  const Page = moneyPageRoutes[path];
  if (!Page) throw new Error(`Unknown money page ${path}`);
  return renderToString(
    <QueryClientProvider client={new QueryClient()}>
      <StaticRouter location={path}><Page /></StaticRouter>
    </QueryClientProvider>,
  );
}
