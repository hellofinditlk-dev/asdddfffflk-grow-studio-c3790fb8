import { lazy, Suspense, useEffect } from "react";
import { RouteFallback } from "@/components/InitialHtmlFallback";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RelatedNewServices from "@/components/RelatedNewServices";
import SearchServicesNavigator from "@/components/SearchServicesNavigator";
import WhatsAppButton from "@/components/WhatsAppButton";
import { isCareerPage } from "@/lib/careerPages";
import FloatingCallButton from "@/components/FloatingCallButton";
import BlogCTAInjector from "@/components/BlogCTAInjector";
import ServiceStickyCTA from "@/components/ServiceStickyCTA";
import CtaClickTracker from "@/components/CtaClickTracker";
import { usePixelPageViews } from "@/lib/metaPixel";
import SocialOpportunityIncomingLinks from "@/components/SocialOpportunityIncomingLinks";

// Eager load homepage for fastest FCP
import Index from "./pages/Index";

const SocialOpportunityPage = lazy(() => import("./pages/SocialOpportunityPage"));

const NewSeoPage2 = lazy(() => import("./pages/NewSeoPage2"));
const NewSeoPage3 = lazy(() => import("./pages/NewSeoPage3"));
const NewSeoPage4 = lazy(() => import("./pages/NewSeoPage4"));
const NewSeoPage5 = lazy(() => import("./pages/NewSeoPage5"));
const NewSeoPage6 = lazy(() => import("./pages/NewSeoPage6"));
const NewSeoPage7 = lazy(() => import("./pages/NewSeoPage7"));
const NewSeoPage8 = lazy(() => import("./pages/NewSeoPage8"));
const NewSeoPage9 = lazy(() => import("./pages/NewSeoPage9"));
const NewSeoPage10 = lazy(() => import("./pages/NewSeoPage10"));
const NewSeoPage11 = lazy(() => import("./pages/NewSeoPage11"));
const BatchTwoArticle12 = lazy(() => import("./pages/BatchTwoArticle12"));
const BatchTwoArticle13 = lazy(() => import("./pages/BatchTwoArticle13"));
const BatchTwoArticle14 = lazy(() => import("./pages/BatchTwoArticle14"));
const BatchTwoArticle15 = lazy(() => import("./pages/BatchTwoArticle15"));
const BatchTwoArticle16 = lazy(() => import("./pages/BatchTwoArticle16"));
const BatchTwoArticle17 = lazy(() => import("./pages/BatchTwoArticle17"));
const BatchTwoArticle18 = lazy(() => import("./pages/BatchTwoArticle18"));
const BatchTwoArticle19 = lazy(() => import("./pages/BatchTwoArticle19"));
const BatchTwoArticle20 = lazy(() => import("./pages/BatchTwoArticle20"));
const BatchTwoArticle21 = lazy(() => import("./pages/BatchTwoArticle21"));
// Lazy load all other pages
const SocialMediaManagement = lazy(() => import("./pages/SocialMediaManagement"));
const FacebookAds = lazy(() => import("./pages/FacebookAds"));
const GoogleAds = lazy(() => import("./pages/GoogleAds"));
const GoogleAdsCost = lazy(() => import("./pages/GoogleAdsCost"));
const VideoProduction = lazy(() => import("./pages/VideoProduction"));
const AIVideoProduction = lazy(() => import("./pages/AIVideoProduction"));
const WhiteLabelDesign = lazy(() => import("./pages/WhiteLabelDesign"));
const SEOServices = lazy(() => import("./pages/SEOServices"));
const DigitalMarketingServicesSriLanka = lazy(() => import("./pages/DigitalMarketingServicesSriLanka"));
const AdvertisingAgencySriLanka = lazy(() => import("./pages/AdvertisingAgencySriLanka"));
const DigitalMarketingConsultantSriLanka = lazy(() => import("./pages/DigitalMarketingConsultantSriLanka"));
const PhotoshootSriLanka = lazy(() => import("./pages/PhotoshootSriLanka"));
const CorporatePhotographyColombo = lazy(() => import("./pages/CorporatePhotographyColombo"));
const WebDevelopmentSriLanka = lazy(() => import("./pages/WebDevelopmentSriLanka"));
const EcommerceWebsiteSriLanka = lazy(() => import("./pages/EcommerceWebsiteSriLanka"));
const OutdoorAdvertisingSriLanka = lazy(() => import("./pages/OutdoorAdvertisingSriLanka"));
const EmailMarketingSriLanka = lazy(() => import("./pages/EmailMarketingSriLanka"));
const GraphicDesign = lazy(() => import("./pages/GraphicDesign"));
const TikTokMarketing = lazy(() => import("./pages/TikTokMarketing"));
const InfluencerMarketing = lazy(() => import("./pages/InfluencerMarketing"));
const LinkedInAdvertising = lazy(() => import("./pages/LinkedInAdvertising"));
const InstagramMarketing = lazy(() => import("./pages/InstagramMarketing"));
const EventManagement = lazy(() => import("./pages/EventManagement"));
const EventPlanningSriLanka = lazy(() => import("./pages/EventPlanningSriLanka"));
const EventArticle = lazy(() => import("./pages/EventArticle"));
const CareerArticle = lazy(() => import("./pages/CareerArticle"));
const DigitalMarketingFaq = lazy(() => import("./pages/DigitalMarketingFaq"));
const CorporateEventManagement = lazy(() => import("./pages/CorporateEventManagement"));
const WeddingPlanning = lazy(() => import("./pages/WeddingPlanning"));
const EventMarketing = lazy(() => import("./pages/EventMarketing"));
const ProductLaunchEvents = lazy(() => import("./pages/ProductLaunchEvents"));
const Contact = lazy(() => import("./pages/Contact"));
const About = lazy(() => import("./pages/About"));
const Careers = lazy(() => import("./pages/Careers"));
const VacancyPage = lazy(() => import("./pages/VacancyPage"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost1 = lazy(() => import("./pages/BlogPost1"));
const BlogPost2 = lazy(() => import("./pages/BlogPost2"));
const BlogPost3 = lazy(() => import("./pages/BlogPost3"));
const BlogPost4 = lazy(() => import("./pages/BlogPost4"));
const BlogPost5 = lazy(() => import("./pages/BlogPost5"));
const BlogPost6 = lazy(() => import("./pages/BlogPost6"));
const BlogPost7 = lazy(() => import("./pages/BlogPost7"));
const BlogPost8 = lazy(() => import("./pages/BlogPost8"));
const BlogPost9 = lazy(() => import("./pages/BlogPost9"));
const BlogPost10 = lazy(() => import("./pages/BlogPost10"));
const BlogPost11 = lazy(() => import("./pages/BlogPost11"));
const BlogPost12 = lazy(() => import("./pages/BlogPost12"));
const BlogPost13 = lazy(() => import("./pages/BlogPost13"));
const BlogPost14 = lazy(() => import("./pages/BlogPost14"));
const BlogPost15 = lazy(() => import("./pages/BlogPost15"));
const BlogPost16 = lazy(() => import("./pages/BlogPost16"));
const BlogPost17 = lazy(() => import("./pages/BlogPost17"));
const BlogPost18 = lazy(() => import("./pages/BlogPost18"));
const BlogPost19 = lazy(() => import("./pages/BlogPost19"));
const BlogPost20 = lazy(() => import("./pages/BlogPost20"));
const BlogPost21 = lazy(() => import("./pages/BlogPost21"));
const BlogPost22 = lazy(() => import("./pages/BlogPost22"));
const BlogPost23 = lazy(() => import("./pages/BlogPost23"));
const BlogPost24 = lazy(() => import("./pages/BlogPost24"));
const BlogPost25 = lazy(() => import("./pages/BlogPost25"));
const BlogPost26 = lazy(() => import("./pages/BlogPost26"));
const BlogPost27 = lazy(() => import("./pages/BlogPost27"));
const BlogPost28 = lazy(() => import("./pages/BlogPost28"));
const BlogPost29 = lazy(() => import("./pages/BlogPost29"));
const BlogPost30 = lazy(() => import("./pages/BlogPost30"));
const BlogPost31 = lazy(() => import("./pages/BlogPost31"));
const BlogPost32 = lazy(() => import("./pages/BlogPost32"));
const BlogPost33 = lazy(() => import("./pages/BlogPost33"));
const BlogPost34 = lazy(() => import("./pages/BlogPost34"));
const BlogPost35 = lazy(() => import("./pages/BlogPost35"));
const BlogPost36 = lazy(() => import("./pages/BlogPost36"));
const BlogPost37 = lazy(() => import("./pages/BlogPost37"));
const BlogPost38 = lazy(() => import("./pages/BlogPost38"));
const BlogPost39 = lazy(() => import("./pages/BlogPost39"));
const BlogPost40 = lazy(() => import("./pages/BlogPost40"));
const BlogPost41 = lazy(() => import("./pages/BlogPost41"));
const BlogPost42 = lazy(() => import("./pages/BlogPost42"));
const BlogPost43 = lazy(() => import("./pages/BlogPost43"));
const BlogPost44 = lazy(() => import("./pages/BlogPost44"));
const BlogPost45 = lazy(() => import("./pages/BlogPost45"));
const BlogPost46 = lazy(() => import("./pages/BlogPost46"));
const BlogPost47 = lazy(() => import("./pages/BlogPost47"));
const BlogPost48 = lazy(() => import("./pages/BlogPost48"));
const BlogPost49 = lazy(() => import("./pages/BlogPost49"));
const BlogPost50 = lazy(() => import("./pages/BlogPost50"));
const BlogPost51 = lazy(() => import("./pages/BlogPost51"));
const BlogPost52 = lazy(() => import("./pages/BlogPost52"));
const BlogPost53 = lazy(() => import("./pages/BlogPost53"));
const BlogPost54 = lazy(() => import("./pages/BlogPost54"));
const BlogPost55 = lazy(() => import("./pages/BlogPost55"));
const BlogPost56 = lazy(() => import("./pages/BlogPost56"));
const BlogPost57 = lazy(() => import("./pages/BlogPost57"));
const BlogPost58 = lazy(() => import("./pages/BlogPost58"));
const BlogPost59 = lazy(() => import("./pages/BlogPost59"));
const BlogPost60 = lazy(() => import("./pages/BlogPost60"));
const BlogPost61 = lazy(() => import("./pages/BlogPost61"));
const BlogPost62 = lazy(() => import("./pages/BlogPost62"));
const BlogPost63 = lazy(() => import("./pages/BlogPost63"));
const BlogPost64 = lazy(() => import("./pages/BlogPost64"));
const BlogPost65 = lazy(() => import("./pages/BlogPost65"));
const BlogPost66 = lazy(() => import("./pages/BlogPost66"));
const BlogPost67 = lazy(() => import("./pages/BlogPost67"));
const BlogPost68 = lazy(() => import("./pages/BlogPost68"));
const BlogPost69 = lazy(() => import("./pages/BlogPost69"));
const BlogPost70 = lazy(() => import("./pages/BlogPost70"));
const BlogPost71 = lazy(() => import("./pages/BlogPost71"));
const BlogPost72 = lazy(() => import("./pages/BlogPost72"));
const BlogPost73 = lazy(() => import("./pages/BlogPost73"));
const BlogPost74 = lazy(() => import("./pages/BlogPost74"));
const BlogPost75 = lazy(() => import("./pages/BlogPost75"));
const BlogPost76 = lazy(() => import("./pages/BlogPost76"));
const BlogPost77 = lazy(() => import("./pages/BlogPost77"));
const BlogPost78 = lazy(() => import("./pages/BlogPost78"));
const BlogPost79 = lazy(() => import("./pages/BlogPost79"));
const BlogPost80 = lazy(() => import("./pages/BlogPost80"));
const BlogPost81 = lazy(() => import("./pages/BlogPost81"));
const BlogPost82 = lazy(() => import("./pages/BlogPost82"));
const BlogPost83 = lazy(() => import("./pages/BlogPost83"));
const BlogPost84 = lazy(() => import("./pages/BlogPost84"));
const BlogPost85 = lazy(() => import("./pages/BlogPost85"));
const BlogPost86 = lazy(() => import("./pages/BlogPost86"));
const BlogPost87 = lazy(() => import("./pages/BlogPost87"));
const BlogPost88 = lazy(() => import("./pages/BlogPost88"));
const BlogPost89 = lazy(() => import("./pages/BlogPost89"));
const BlogPost90 = lazy(() => import("./pages/BlogPost90"));
const BlogPost91 = lazy(() => import("./pages/BlogPost91"));
const BlogPost92 = lazy(() => import("./pages/BlogPost92"));
const BlogPost93 = lazy(() => import("./pages/BlogPost93"));
const BlogPost94 = lazy(() => import("./pages/BlogPost94"));
const BlogPost95 = lazy(() => import("./pages/BlogPost95"));
const BlogPost96 = lazy(() => import("./pages/BlogPost96"));
const BlogPost97 = lazy(() => import("./pages/BlogPost97"));
const BlogPost98 = lazy(() => import("./pages/BlogPost98"));
const BlogPost99 = lazy(() => import("./pages/BlogPost99"));
const BlogPost100 = lazy(() => import("./pages/BlogPost100"));
const BlogPost101 = lazy(() => import("./pages/BlogPost101"));
const BlogPost102 = lazy(() => import("./pages/BlogPost102"));
const BlogPost103 = lazy(() => import("./pages/BlogPost103"));
const BlogPost104 = lazy(() => import("./pages/BlogPost104"));
const BlogPost105 = lazy(() => import("./pages/BlogPost105"));
const BlogPost106 = lazy(() => import("./pages/BlogPost106"));
const BlogPost107 = lazy(() => import("./pages/BlogPost107"));
const BlogPost108 = lazy(() => import("./pages/BlogPost108"));
const BlogPost109 = lazy(() => import("./pages/BlogPost109"));
const BlogPost110 = lazy(() => import("./pages/BlogPost110"));
const BlogPost111 = lazy(() => import("./pages/BlogPost111"));
const BlogPost112 = lazy(() => import("./pages/BlogPost112"));
const BlogPost113 = lazy(() => import("./pages/BlogPost113"));
const BlogPost114 = lazy(() => import("./pages/BlogPost114"));
const BlogPost115 = lazy(() => import("./pages/BlogPost115"));
const BlogPost116 = lazy(() => import("./pages/BlogPost116"));
const BlogPost117 = lazy(() => import("./pages/BlogPost117"));
const BlogPost118 = lazy(() => import("./pages/BlogPost118"));
const BlogPost119 = lazy(() => import("./pages/BlogPost119"));
const BlogPost120 = lazy(() => import("./pages/BlogPost120"));
const BlogPost121 = lazy(() => import("./pages/BlogPost121"));
const BlogPost122 = lazy(() => import("./pages/BlogPost122"));
const BlogPost123 = lazy(() => import("./pages/BlogPost123"));
const BlogPost124 = lazy(() => import("./pages/BlogPost124"));
const BlogPost125 = lazy(() => import("./pages/BlogPost125"));
const BlogPost126 = lazy(() => import("./pages/BlogPost126"));
const BlogPost127 = lazy(() => import("./pages/BlogPost127"));
const BlogPost128 = lazy(() => import("./pages/BlogPost128"));
const BlogPost129 = lazy(() => import("./pages/BlogPost129"));
const BlogPost130 = lazy(() => import("./pages/BlogPost130"));
const BlogPost131 = lazy(() => import("./pages/BlogPost131"));
const BlogPost132 = lazy(() => import("./pages/BlogPost132"));
const BlogPost133 = lazy(() => import("./pages/BlogPost133"));
const BlogPost134 = lazy(() => import("./pages/BlogPost134"));
const BlogPost135 = lazy(() => import("./pages/BlogPost135"));
const BlogPost136 = lazy(() => import("./pages/BlogPost136"));
const BlogPost137 = lazy(() => import("./pages/BlogPost137"));
const BlogPost138 = lazy(() => import("./pages/BlogPost138"));
const BlogPost139 = lazy(() => import("./pages/BlogPost139"));
const BlogPost140 = lazy(() => import("./pages/BlogPost140"));
const BlogPost141 = lazy(() => import("./pages/BlogPost141"));
const BlogPost142 = lazy(() => import("./pages/BlogPost142"));
const BlogPost143 = lazy(() => import("./pages/BlogPost143"));
const BlogPost144 = lazy(() => import("./pages/BlogPost144"));
const BlogPost145 = lazy(() => import("./pages/BlogPost145"));
const BlogPost146 = lazy(() => import("./pages/BlogPost146"));
const BlogPost147 = lazy(() => import("./pages/BlogPost147"));
const BlogPost148 = lazy(() => import("./pages/BlogPost148"));
const BlogPost149 = lazy(() => import("./pages/BlogPost149"));
const BlogPost150 = lazy(() => import("./pages/BlogPost150"));
const BlogPost151 = lazy(() => import("./pages/BlogPost151"));
const BlogPost152 = lazy(() => import("./pages/BlogPost152"));
const BlogPost153 = lazy(() => import("./pages/BlogPost153"));
const BlogPost154 = lazy(() => import("./pages/BlogPost154"));
const BlogPost155 = lazy(() => import("./pages/BlogPost155"));
const BlogPost156 = lazy(() => import("./pages/BlogPost156"));
const BlogPost157 = lazy(() => import("./pages/BlogPost157"));
const BlogPost158 = lazy(() => import("./pages/BlogPost158"));
const BlogPost159 = lazy(() => import("./pages/BlogPost159"));
const BlogPost160 = lazy(() => import("./pages/BlogPost160"));
const BlogPost161 = lazy(() => import("./pages/BlogPost161"));
const BlogPost162 = lazy(() => import("./pages/BlogPost162"));
const BlogPost163 = lazy(() => import("./pages/BlogPost163"));
const BlogPost164 = lazy(() => import("./pages/BlogPost164"));
const BlogPost165 = lazy(() => import("./pages/BlogPost165"));
const BlogPost166 = lazy(() => import("./pages/BlogPost166"));
const BlogPost167 = lazy(() => import("./pages/BlogPost167"));
const BlogPost168 = lazy(() => import("./pages/BlogPost168"));
const AdvertisingInSriLanka = lazy(() => import("./pages/AdvertisingInSriLanka"));
const MediaBuyingAgencies = lazy(() => import("./pages/MediaBuyingAgencies"));
const TvAdvertising = lazy(() => import("./pages/TvAdvertising"));
const NewspaperAdvertising = lazy(() => import("./pages/NewspaperAdvertising"));
const RadioAdvertising = lazy(() => import("./pages/RadioAdvertising"));
const IndustryPage = lazy(() => import("./pages/IndustryPage"));
const DesignSubService = lazy(() => import("./pages/DesignSubService"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AIVisibility = lazy(() => import("./pages/AIVisibility"));
const BlogCreativeAgency = lazy(() => import("./pages/BlogCreativeAgency"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminLeads = lazy(() => import("./pages/AdminLeads"));
const AdminInquiries = lazy(() => import("./pages/AdminInquiries"));
const AdminCallClicks = lazy(() => import("./pages/AdminCallClicks"));
const AdminApplications = lazy(() => import("./pages/AdminApplications"));
const ProgrammaticAdvertising = lazy(() => import("./pages/ProgrammaticAdvertising"));
const OurWork = lazy(() => import("./pages/OurWork"));
const ReelCreation = lazy(() => import("./pages/ReelCreation"));
const ProductPhotographySriLanka = lazy(() => import("./pages/ProductPhotographySriLanka"));
const ChatgptAdsSriLanka = lazy(() => import("./pages/ChatgptAdsSriLanka"));
const SeoAeoPage = lazy(() => import("./pages/SeoAeoPage"));
const GrowthPage = lazy(() => import("./pages/GrowthPage"));
const AiMarketingServicesSriLanka = lazy(() => import("./pages/AiMarketingServicesSriLanka"));
const LaunchCampaignsSriLanka = lazy(() => import("./pages/LaunchCampaignsSriLanka"));
const SocialMediaAdvertising = lazy(() => import("./pages/SocialMediaAdvertising"));
const SocialMediaCampaigns = lazy(() => import("./pages/SocialMediaCampaigns"));
const SocialMediaPackages = lazy(() => import("./pages/SocialMediaPackages"));
const WebDesignPackages = lazy(() => import("./pages/WebDesignPackages"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const CaseStudyDetail = lazy(() => import("./pages/CaseStudyDetail"));
const SocialMediaStrategy = lazy(() => import("./pages/SocialMediaStrategy"));
const SocialMediaContentCreation = lazy(() => import("./pages/SocialMediaContentCreation"));
const SocialMediaLeadGeneration = lazy(() => import("./pages/SocialMediaLeadGeneration"));
const SocialMediaAudit = lazy(() => import("./pages/SocialMediaAudit"));
const SocialMediaConsultant = lazy(() => import("./pages/SocialMediaConsultant"));
const LeadFollowUpServices = lazy(() => import("./pages/LeadFollowUpServices"));
const LeadGenerationCampaigns = lazy(() => import("./pages/LeadGenerationCampaigns"));
const CallCenterOutsourcing = lazy(() => import("./pages/CallCenterOutsourcing"));
const FacebookPhaseTwo = lazy(() => import("./pages/FacebookPhaseTwo"));



const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const TrailingSlashRedirect = () => {
  const { pathname, search, hash } = useLocation();
  if (pathname !== "/" && pathname.endsWith("/")) {
    return <Navigate to={pathname.slice(0, -1) + search + hash} replace />;
  }
  return null;
};

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const SiteShell = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");

  return <main className={isAdmin ? undefined : "site-editorial"}>{children}</main>;
};

const AppContent = () => {
  const { pathname } = useLocation();
  usePixelPageViews(pathname);
  if (pathname.replace(/\/+$/, "") === "/white-label-design") {
    return <Suspense fallback={<PageLoader />}><WhiteLabelDesign /></Suspense>;
  }
  return <>
        <Toaster />
        <Sonner />
        <CtaClickTracker />
        <Navbar />
        <SiteShell>
          <Suspense fallback={<RouteFallback loader={<PageLoader />} />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/social-media-management-sri-lanka" element={<SocialMediaManagement />} />
              <Route path="/facebook-ads-sri-lanka" element={<FacebookAds />} />
              <Route path="/google-ads-sri-lanka" element={<GoogleAds />} />
              <Route path="/google-ads-specialist-sri-lanka" element={<NewSeoPage2 />} />
              <Route path="/google-ads-audit-sri-lanka" element={<NewSeoPage3 />} />
              <Route path="/youtube-ads-sri-lanka" element={<NewSeoPage4 />} />
              <Route path="/google-shopping-ads-sri-lanka" element={<NewSeoPage5 />} />
              <Route path="/google-remarketing-sri-lanka" element={<NewSeoPage6 />} />
              <Route path="/instagram-ads-sri-lanka" element={<NewSeoPage7 />} />
              <Route path="/tiktok-ads-sri-lanka" element={<NewSeoPage8 />} />
              <Route path="/whatsapp-marketing-sri-lanka" element={<NewSeoPage9 />} />
              <Route path="/blog/google-ads-vs-google-adsense-sri-lanka" element={<NewSeoPage10 />} />
              <Route path="/social-media-ads-support-sri-lanka" element={<SocialOpportunityPage />} />
              <Route path="/social-media-boosting-service-sri-lanka" element={<SocialOpportunityPage />} />
              <Route path="/social-media-marketing-colombo" element={<SocialOpportunityPage />} />
              <Route path="/social-media-marketing-small-business-sri-lanka" element={<SocialOpportunityPage />} />
              <Route path="/social-media-cost-calculator" element={<SocialOpportunityPage />} />
              <Route path="/web-design-sri-lanka" element={<NewSeoPage11 />} />
              <Route path="/web-design-packages-sri-lanka" element={<WebDesignPackages />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
              <Route path="/blog/newspaper-advertising-rates-sri-lanka" element={<BatchTwoArticle12 />} />
              <Route path="/blog/ads-support-sri-lanka" element={<BatchTwoArticle13 />} />
              <Route path="/blog/meta-ads-payment-sri-lanka" element={<BatchTwoArticle14 />} />
              <Route path="/blog/facebook-boost-price-sri-lanka" element={<BatchTwoArticle15 />} />
              <Route path="/blog/web-design-price-sri-lanka" element={<BatchTwoArticle16 />} />
              <Route path="/blog/student-lead-generation-sri-lanka" element={<BatchTwoArticle17 />} />
              <Route path="/blog/hire-social-media-manager-sri-lanka" element={<BatchTwoArticle18 />} />
              <Route path="/blog/youtube-seo-sri-lanka" element={<BatchTwoArticle19 />} />
              <Route path="/blog/sri-lanka-tv-channels-advertising-guide" element={<BatchTwoArticle20 />} />
              <Route path="/blog/social-media-statistics-sri-lanka-2026" element={<BatchTwoArticle21 />} />
              <Route path="/google-ads-cost-sri-lanka" element={<GoogleAdsCost />} />
              <Route path="/video-production-sri-lanka" element={<VideoProduction />} />
              <Route path="/ai-video-production-sri-lanka" element={<AIVideoProduction />} />
              <Route path="/seo-services-sri-lanka" element={<SEOServices />} />
              <Route path="/digital-marketing-services-sri-lanka" element={<DigitalMarketingServicesSriLanka />} />
              <Route path="/advertising-agency-sri-lanka" element={<AdvertisingAgencySriLanka />} />
              <Route path="/digital-marketing-consultant-sri-lanka" element={<DigitalMarketingConsultantSriLanka />} />
              <Route path="/photoshoot-sri-lanka" element={<PhotoshootSriLanka />} />
              <Route path="/corporate-photography-colombo" element={<CorporatePhotographyColombo />} />
              <Route path="/web-development-sri-lanka" element={<WebDevelopmentSriLanka />} />
              <Route path="/ecommerce-website-sri-lanka" element={<EcommerceWebsiteSriLanka />} />
              <Route path="/outdoor-advertising-sri-lanka" element={<OutdoorAdvertisingSriLanka />} />
              <Route path="/email-marketing-sri-lanka" element={<EmailMarketingSriLanka />} />
              <Route path="/graphic-design-sri-lanka" element={<GraphicDesign />} />
              <Route path="/tiktok-marketing-sri-lanka" element={<TikTokMarketing />} />
              <Route path="/influencer-marketing-sri-lanka" element={<InfluencerMarketing />} />
              <Route path="/linkedin-marketing-sri-lanka" element={<LinkedInAdvertising />} />
              <Route path="/instagram-marketing-sri-lanka" element={<InstagramMarketing />} />
              <Route path="/ai-visibility-sri-lanka" element={<AIVisibility />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/why-social-media-management-important-businesses-sri-lanka" element={<BlogPost1 />} />
              <Route path="/blog/how-consistent-social-media-posting-builds-brand-trust" element={<BlogPost2 />} />
              <Route path="/blog/facebook-instagram-management-guide-sri-lankan-brands" element={<BlogPost3 />} />
              <Route path="/blog/complete-guide-facebook-ads-businesses-sri-lanka" element={<BlogPost4 />} />
              <Route path="/blog/why-video-production-essential-business-growth-sri-lanka" element={<BlogPost5 />} />
              <Route path="/blog/importance-professional-graphic-design-modern-brands" element={<BlogPost6 />} />
              <Route path="/blog/how-google-ads-helps-businesses-high-intent-customers" element={<BlogPost7 />} />
              <Route path="/blog/why-seo-important-long-term-business-growth" element={<BlogPost8 />} />
              <Route path="/blog/types-business-videos-increase-engagement-sales" element={<BlogPost9 />} />
              <Route path="/blog/how-strong-visual-branding-improves-marketing-performance" element={<BlogPost10 />} />
              <Route path="/blog/google-search-ads-vs-display-ads-difference" element={<BlogPost11 />} />
              <Route path="/blog/local-seo-strategies-sri-lankan-businesses" element={<BlogPost12 />} />
              <Route path="/blog/how-facebook-campaigns-help-businesses-grow-sri-lanka" element={<BlogPost13 />} />
              <Route path="/blog/facebook-campaign-strategy-guide-sri-lankan-brands" element={<BlogPost14 />} />
              <Route path="/blog/how-ad-videos-increase-conversions-businesses" element={<BlogPost15 />} />
              <Route path="/blog/social-media-design-best-practices-better-engagement" element={<BlogPost16 />} />
              <Route path="/blog/google-ads-vs-facebook-ads-which-better-business" element={<BlogPost17 />} />
              <Route path="/blog/how-to-rank-on-google-sri-lanka-practical-guide" element={<BlogPost18 />} />
              <Route path="/blog/benefits-corporate-video-production-brands" element={<BlogPost19 />} />
              <Route path="/blog/flyer-design-tips-improve-marketing-results" element={<BlogPost20 />} />
              <Route path="/blog/ppc-advertising-explained-sri-lankan-businesses" element={<BlogPost21 />} />
              <Route path="/blog/technical-seo-checklist-better-website-performance" element={<BlogPost22 />} />
              <Route path="/blog/video-marketing-strategy-guide-sri-lankan-businesses" element={<BlogPost23 />} />
              <Route path="/blog/graphic-design-mistakes-damage-brand" element={<BlogPost24 />} />
              <Route path="/blog/google-ads-optimization-tips-improve-campaign-performance" element={<BlogPost25 />} />
              <Route path="/blog/on-page-seo-guide-better-rankings" element={<BlogPost26 />} />
              <Route path="/blog/why-industry-specific-digital-marketing-important-businesses-sri-lanka" element={<BlogPost27 />} />
              <Route path="/blog/why-tiktok-marketing-essential-sri-lankan-businesses" element={<BlogPost28 />} />
              <Route path="/blog/how-create-viral-tiktok-content-business" element={<BlogPost29 />} />
              <Route path="/blog/tiktok-ads-vs-facebook-ads-sri-lankan-businesses" element={<BlogPost30 />} />
              <Route path="/blog/tiktok-influencer-marketing-guide-sri-lankan-brands" element={<BlogPost31 />} />
              <Route path="/blog/tiktok-marketing-hotels-tourism-sri-lanka" element={<BlogPost32 />} />
              <Route path="/blog/ultimate-guide-advertising-sri-lanka" element={<BlogPost33 />} />
              <Route path="/blog/why-digital-advertising-replacing-traditional-sri-lanka" element={<BlogPost34 />} />
              <Route path="/blog/cost-effective-advertising-strategies-sri-lankan-businesses" element={<BlogPost35 />} />
              <Route path="/blog/digital-marketing-cost-sri-lanka-pricing-guide" element={<BlogPost36 />} />
              <Route path="/blog/best-digital-marketing-agency-sri-lanka" element={<BlogPost37 />} />
              <Route path="/blog/instagram-marketing-strategy-sri-lankan-businesses" element={<BlogPost38 />} />
              <Route path="/blog/whatsapp-marketing-sri-lankan-businesses" element={<BlogPost39 />} />
              <Route path="/blog/google-my-business-optimization-guide-sri-lanka" element={<BlogPost40 />} />
              <Route path="/blog/digital-marketing-small-businesses-sri-lanka-starter-guide" element={<BlogPost41 />} />
              <Route path="/blog/content-marketing-blog-strategy-sri-lanka" element={<BlogPost42 />} />
              <Route path="/blog/youtube-ads-sri-lanka-complete-guide" element={<BlogPost43 />} />
              <Route path="/blog/digital-marketing-restaurants-sri-lanka" element={<BlogPost44 />} />
              <Route path="/blog/digital-marketing-schools-tuition-classes-sri-lanka" element={<BlogPost45 />} />
              <Route path="/blog/real-estate-digital-marketing-sri-lanka-lead-generation" element={<BlogPost46 />} />
              <Route path="/blog/how-to-run-instagram-ads-sri-lanka" element={<BlogPost47 />} />
              <Route path="/blog/influencer-marketing-guide-sri-lankan-brands" element={<BlogPost48 />} />
              <Route path="/blog/how-to-build-brand-identity-sri-lankan-business" element={<BlogPost49 />} />
              <Route path="/blog/event-marketing-sri-lanka-promote-event-online" element={<BlogPost50 />} />
              <Route path="/blog/remarketing-retargeting-ads-sri-lanka" element={<BlogPost51 />} />
              <Route path="/blog/social-media-strategy-hotels-tourism-sri-lanka" element={<BlogPost52 />} />
              <Route path="/blog/digital-marketing-roi-measure-results-sri-lanka" element={<BlogPost53 />} />
              <Route path="/blog/sinhala-social-media-content-sri-lankan-brands" element={<BlogPost54 />} />
              <Route path="/blog/organic-social-media-vs-paid-ads-sri-lanka" element={<BlogPost55 />} />
              <Route path="/blog/ui-ux-design-best-practices-sri-lankan-websites" element={<BlogPost56 />} />
              <Route path="/blog/packaging-design-sri-lanka-increase-sales" element={<BlogPost57 />} />
              <Route path="/blog/motion-graphics-vs-video-production-sri-lanka" element={<BlogPost58 />} />
              <Route path="/blog/landing-page-design-tips-convert-sri-lanka" element={<BlogPost59 />} />
              <Route path="/blog/company-profile-design-sri-lanka" element={<BlogPost60 />} />
              <Route path="/blog/ecommerce-digital-marketing-sri-lanka" element={<BlogPost61 />} />
              <Route path="/blog/corporate-event-management-sri-lanka-choose-agency" element={<BlogPost62 />} />
              <Route path="/blog/social-media-management-cost-sri-lanka" element={<BlogPost63 />} />
              <Route path="/blog/social-media-campaign-ideas-sri-lanka" element={<BlogPost64 />} />
              <Route path="/blog/best-social-media-platform-sri-lanka-business" element={<BlogPost65 />} />
              <Route path="/blog/how-to-run-social-media-campaign-sri-lanka" element={<BlogPost66 />} />
              <Route path="/blog/social-media-management-small-business-sri-lanka" element={<BlogPost67 />} />
              <Route path="/blog/best-time-to-post-social-media-sri-lanka" element={<BlogPost68 />} />
              <Route path="/blog/colombo-restaurant-social-media-case-study" element={<BlogPost69 />} />
              <Route path="/blog/sinhala-vs-english-social-media-sri-lanka" element={<BlogPost70 />} />
              <Route path="/blog/tiktok-marketing-sri-lanka-2025" element={<BlogPost71 />} />
              <Route path="/blog/signs-you-need-social-media-agency-sri-lanka" element={<BlogPost72 />} />
              <Route path="/blog/best-digital-marketing-agencies-sri-lanka" element={<BlogPost73 />} />
              <Route path="/blog/how-to-choose-digital-marketing-agency-sri-lanka" element={<BlogPost74 />} />
              <Route path="/blog/digital-marketing-cost-sri-lanka-pricing" element={<BlogPost75 />} />
              <Route path="/blog/what-does-digital-agency-do-sri-lanka" element={<BlogPost76 />} />
              <Route path="/blog/digital-marketing-small-businesses-sri-lanka" element={<BlogPost77 />} />
              <Route path="/blog/traditional-vs-digital-advertising-sri-lanka" element={<BlogPost78 />} />
              <Route path="/blog/best-advertising-agencies-sri-lanka" element={<BlogPost79 />} />
              <Route path="/blog/advertising-cost-sri-lanka-2026" element={<BlogPost80 />} />
              <Route path="/blog/online-advertising-sri-lanka-platform-guide" element={<BlogPost81 />} />
              <Route path="/blog/advertising-mistakes-sri-lankan-businesses" element={<BlogPost82 />} />
              <Route path="/blog/social-media-marketing-packages-sri-lanka" element={<BlogPost83 />} />
              <Route path="/blog/social-media-marketing-agency-sri-lanka" element={<BlogPost84 />} />
              <Route path="/blog/social-media-marketing-sri-lanka-guide-2025" element={<BlogPost85 />} />
              <Route path="/blog/what-is-social-media-marketing" element={<BlogPost86 />} />
              <Route path="/blog/what-does-a-social-media-marketing-agency-do" element={<BlogPost87 />} />
              <Route path="/blog/best-social-media-agencies-sri-lanka-small-businesses" element={<BlogPost88 />} />
              <Route path="/blog/affordable-social-media-marketing-services-sri-lanka" element={<BlogPost89 />} />
              <Route path="/blog/top-rated-social-media-management-companies-sri-lanka" element={<BlogPost90 />} />
              <Route path="/blog/digital-marketing-agency-colombo" element={<BlogPost91 />} />
              <Route path="/blog/lead-generation-strategies-sri-lanka-2026" element={<BlogPost92 />} />
              <Route path="/blog/social-media-agency-colombo" element={<BlogPost93 />} />
              <Route path="/blog/email-marketing-sri-lanka-guide-2026" element={<BlogPost94 />} />
              <Route path="/blog/ai-tools-digital-marketing-sri-lanka-2026" element={<BlogPost95 />} />
              <Route path="/blog/freelancer-vs-digital-marketing-agency-sri-lanka" element={<BlogPost96 />} />
              <Route path="/blog/linkedin-marketing-sri-lanka-2026" element={<BlogPost97 />} />
              <Route path="/blog/digital-marketing-healthcare-sri-lanka" element={<BlogPost98 />} />
              <Route path="/blog/avurudu-marketing-ideas-sri-lanka" element={<BlogPost99 />} />
              <Route path="/blog/digital-marketing-results-case-studies-sri-lanka" element={<BlogPost100 />} />
              <Route path="/blog/seo-packages-sri-lanka" element={<BlogPost101 />} />
              <Route path="/blog/social-media-marketing-packages" element={<BlogPost102 />} />
              <Route path="/blog/web-design-sri-lanka" element={<BlogPost103 />} />
              <Route path="/blog/digital-marketing-colombo" element={<BlogPost104 />} />
              <Route path="/blog/ecommerce-development-sri-lanka" element={<BlogPost105 />} />
              <Route path="/blog/digital-marketing-kandy" element={<BlogPost106 />} />
              <Route path="/blog/instagram-marketing-sri-lanka" element={<BlogPost107 />} />
              <Route path="/blog/tv-advertising-companies-sri-lanka" element={<BlogPost108 />} />
              <Route path="/blog/tv-advertising-rates-sri-lanka" element={<BlogPost109 />} />
              <Route path="/blog/advertising-cost-sri-lanka-2026" element={<BlogPost110 />} />
              <Route path="/blog/tv-vs-digital-advertising-sri-lanka" element={<BlogPost111 />} />
              <Route path="/blog/complete-guide-running-ads-sri-lanka" element={<BlogPost112 />} />
              <Route path="/blog/linkedin-vs-tiktok-marketing-sri-lanka" element={<BlogPost113 />} />
              <Route path="/blog/b2b-leads-linkedin-sri-lanka" element={<BlogPost114 />} />
              <Route path="/blog/tiktok-ad-strategy-sri-lanka" element={<BlogPost115 />} />
              <Route path="/blog/google-ads-vs-facebook-ads-sri-lanka" element={<BlogPost116 />} />
              <Route path="/blog/how-to-set-up-google-ads-sri-lanka" element={<BlogPost117 />} />
              <Route path="/blog/social-media-marketing-trends-sri-lanka-2026" element={<BlogPost118 />} />
              <Route path="/blog/outsource-social-media-management-sri-lanka" element={<BlogPost119 />} />
              <Route path="/blog/social-media-packages-sri-lanka" element={<BlogPost120 />} />
              <Route path="/blog/case-study-instagram-growth-sri-lanka" element={<BlogPost121 />} />
              <Route path="/blog/how-to-choose-digital-agency-sri-lanka" element={<BlogPost122 />} />
              <Route path="/blog/what-is-media-buying-sri-lanka" element={<BlogPost123 />} />
              <Route path="/blog/questions-to-ask-digital-agency-sri-lanka" element={<BlogPost124 />} />
              <Route path="/blog/digital-marketing-salary-sri-lanka-2026" element={<BlogPost125 />} />
              <Route path="/blog/how-to-get-digital-marketing-job-sri-lanka" element={<BlogPost126 />} />
              <Route path="/blog/digital-marketing-skills-sri-lanka" element={<BlogPost127 />} />
              <Route path="/blog/digital-marketing-courses-sri-lanka" element={<BlogPost128 />} />
              <Route path="/blog/graphic-designer-jobs-sri-lanka-guide" element={<BlogPost129 />} />
              <Route path="/blog/video-editor-jobs-sri-lanka" element={<BlogPost130 />} />
              <Route path="/blog/marketing-internship-sri-lanka-guide" element={<BlogPost131 />} />
              <Route path="/blog/digital-marketing-portfolio-sri-lanka" element={<BlogPost132 />} />
              <Route path="/blog/meta-ads-jobs-sri-lanka" element={<BlogPost133 />} />
              <Route path="/blog/seo-jobs-sri-lanka" element={<BlogPost134 />} />
              <Route path="/blog/why-work-at-digital-marketing-agency-sri-lanka" element={<BlogPost135 />} />
              <Route path="/blog/tiktok-marketing-jobs-sri-lanka" element={<BlogPost136 />} />
              <Route path="/blog/google-ads-jobs-sri-lanka" element={<BlogPost137 />} />
              <Route path="/blog/manage-business-facebook-page-sri-lanka" element={<BlogPost138 />} />
              <Route path="/blog/get-more-customers-facebook-ads-sri-lanka" element={<BlogPost139 />} />
              <Route path="/blog/show-up-google-search-sri-lanka" element={<BlogPost140 />} />
              <Route path="/blog/rank-website-google-sri-lanka" element={<BlogPost141 />} />
              <Route path="/blog/what-video-to-promote-business-sri-lanka" element={<BlogPost142 />} />
              <Route path="/blog/should-business-be-on-tiktok-sri-lanka" element={<BlogPost143 />} />
              <Route path="/blog/make-business-look-professional-online-sri-lanka" element={<BlogPost144 />} />
              <Route path="/blog/get-business-on-chatgpt-sri-lanka" element={<BlogPost145 />} />
              <Route path="/blog/grow-business-instagram-sri-lanka" element={<BlogPost146 />} />
              <Route path="/blog/linkedin-b2b-clients-sri-lanka" element={<BlogPost147 />} />
              <Route path="/blog/how-much-does-video-production-cost-sri-lanka" element={<BlogPost148 />} />
              <Route path="/blog/best-ai-tools-video-production-2025" element={<BlogPost149 />} />
              <Route path="/blog/social-media-video-content-strategy-sri-lanka" element={<BlogPost150 />} />
              <Route path="/blog/video-ads-facebook-google-sri-lanka" element={<BlogPost151 />} />
              <Route path="/blog/ai-avatar-videos-businesses-sri-lanka" element={<BlogPost152 />} />
              <Route path="/blog/video-production-cost-sri-lanka" element={<BlogPost153 />} />
              <Route path="/blog/social-media-reels-sri-lanka" element={<BlogPost154 />} />
              <Route path="/blog/ai-avatar-videos-sri-lanka" element={<BlogPost155 />} />
              <Route path="/blog/what-is-programmatic-advertising-sri-lanka" element={<BlogPost156 />} />
              <Route path="/blog/why-strong-logo-foundation-brand" element={<BlogPost157 />} />
              <Route path="/blog/how-fashion-brands-grow-digital-marketing-sri-lanka" element={<BlogPost158 />} />
              <Route path="/blog/how-salons-spas-attract-clients-online-sri-lanka" element={<BlogPost159 />} />
              <Route path="/blog/digital-marketing-car-dealerships-sri-lanka" element={<BlogPost160 />} />
              <Route path="/blog/why-marketing-leads-are-not-converting" element={<BlogPost161 />} />
              <Route path="/blog/what-is-lead-follow-up" element={<BlogPost162 />} />
              <Route path="/blog/how-to-follow-up-facebook-leads" element={<BlogPost163 />} />
              <Route path="/blog/lead-generation-vs-lead-qualification-vs-lead-follow-up" element={<BlogPost164 />} />
              <Route path="/blog/how-to-qualify-leads" element={<BlogPost165 />} />
              <Route path="/blog/gen-z-marketing-agency-sri-lanka" element={<BlogPost166 />} />
              <Route path="/blog/graphic-designer-day-in-life-sri-lanka" element={<BlogPost167 />} />
              <Route path="/blog/graphic-design-portfolio-tips-sri-lanka" element={<BlogPost168 />} />
              <Route path="/blog/creative-agency-sri-lanka" element={<BlogCreativeAgency />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/careers/:slug" element={<VacancyPage />} />
              <Route path="/advertising-in-sri-lanka" element={<AdvertisingInSriLanka />} />
              <Route path="/media-buying-agencies-sri-lanka" element={<MediaBuyingAgencies />} />
              <Route path="/tv-advertising-sri-lanka" element={<TvAdvertising />} />
              <Route path="/newspaper-advertising-sri-lanka" element={<NewspaperAdvertising />} />
              <Route path="/radio-advertising-sri-lanka" element={<RadioAdvertising />} />
              <Route path="/programmatic-advertising-sri-lanka" element={<ProgrammaticAdvertising />} />
              <Route path="/our-work" element={<OurWork />} />
              <Route path="/reel-creation-sri-lanka" element={<ReelCreation />} />
              <Route path="/product-photography-sri-lanka" element={<ProductPhotographySriLanka />} />
              <Route path="/chatgpt-ads-sri-lanka" element={<ChatgptAdsSriLanka />} />
              <Route path="/seo-consultant-sri-lanka" element={<SeoAeoPage path="/seo-consultant-sri-lanka" />} />
              <Route path="/seo-company-sri-lanka" element={<SeoAeoPage path="/seo-company-sri-lanka" />} />
              <Route path="/aeo-services-sri-lanka" element={<SeoAeoPage path="/aeo-services-sri-lanka" />} />
              <Route path="/generative-engine-optimization-sri-lanka" element={<SeoAeoPage path="/generative-engine-optimization-sri-lanka" />} />
              <Route path="/seo-audit-sri-lanka" element={<SeoAeoPage path="/seo-audit-sri-lanka" />} />
              <Route path="/local-seo-services-sri-lanka" element={<SeoAeoPage path="/local-seo-services-sri-lanka" />} />
              <Route path="/blog/aeo-vs-seo-vs-geo-sri-lanka" element={<SeoAeoPage path="/blog/aeo-vs-seo-vs-geo-sri-lanka" />} />
              <Route path="/meta-ads-agency-sri-lanka" element={<GrowthPage path="/meta-ads-agency-sri-lanka" />} />
              <Route path="/performance-marketing-sri-lanka" element={<GrowthPage path="/performance-marketing-sri-lanka" />} />
              <Route path="/ugc-content-creation-sri-lanka" element={<GrowthPage path="/ugc-content-creation-sri-lanka" />} />
              <Route path="/ai-marketing-services-sri-lanka" element={<AiMarketingServicesSriLanka />} />
              <Route path="/ai-chatbot-whatsapp-automation-sri-lanka" element={<GrowthPage path="/ai-chatbot-whatsapp-automation-sri-lanka" />} />
              <Route path="/content-writing-services-sri-lanka" element={<GrowthPage path="/content-writing-services-sri-lanka" />} />
              <Route path="/video-editing-services-sri-lanka" element={<GrowthPage path="/video-editing-services-sri-lanka" />} />
              <Route path="/blog/digital-marketing-plan-template-sri-lanka" element={<GrowthPage path="/blog/digital-marketing-plan-template-sri-lanka" />} />
              <Route path="/blog/ugc-vs-influencer-marketing-sri-lanka" element={<GrowthPage path="/blog/ugc-vs-influencer-marketing-sri-lanka" />} />
              <Route path="/blog/whatsapp-chatbot-examples-sri-lanka" element={<GrowthPage path="/blog/whatsapp-chatbot-examples-sri-lanka" />} />
              <Route path="/launch-campaigns-sri-lanka" element={<LaunchCampaignsSriLanka />} />
              <Route path="/social-media-advertising-sri-lanka" element={<SocialMediaAdvertising />} />
              <Route path="/social-media-campaigns-sri-lanka" element={<SocialMediaCampaigns />} />
              <Route path="/social-media-marketing-packages-sri-lanka" element={<SocialMediaPackages />} />
              <Route path="/social-media-strategy-sri-lanka" element={<SocialMediaStrategy />} />
              <Route path="/social-media-content-creation-sri-lanka" element={<SocialMediaContentCreation />} />
              <Route path="/social-media-lead-generation-sri-lanka" element={<SocialMediaLeadGeneration />} />
              <Route path="/social-media-audit-sri-lanka" element={<SocialMediaAudit />} />
              <Route path="/social-media-consultant-sri-lanka" element={<SocialMediaConsultant />} />
              <Route path="/lead-generation-campaigns-sri-lanka" element={<LeadGenerationCampaigns />} />
              <Route path="/lead-follow-up-services-sri-lanka" element={<LeadFollowUpServices />} />
              <Route path="/call-center-outsourcing-sri-lanka" element={<CallCenterOutsourcing />} />
              <Route path="/facebook-ads-cost-sri-lanka" element={<FacebookPhaseTwo />} />

              <Route path="/facebook-retargeting-sri-lanka" element={<FacebookPhaseTwo />} />
              <Route path="/facebook-page-management-sri-lanka" element={<FacebookPhaseTwo />} />
              <Route path="/logo-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/brand-identity-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/company-profile-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/social-media-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/facebook-ad-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/instagram-post-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/banner-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/email-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/landing-page-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/ui-ux-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/website-ui-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/flyer-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/brochure-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/poster-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/packaging-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/motion-graphics-sri-lanka" element={<DesignSubService />} />
              <Route path="/video-ad-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/presentation-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/infographic-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/label-design-sri-lanka" element={<DesignSubService />} />
              <Route path="/event-management-sri-lanka" element={<EventManagement />} />
              <Route path="/event-planning-sri-lanka" element={<EventPlanningSriLanka />} />
              <Route path="/blog/digital-marketing-jobs-sri-lanka" element={<CareerArticle slug="digital-marketing-jobs-sri-lanka" />} />
              <Route path="/blog/event-venues-colombo-guide" element={<EventArticle slug="event-venues-colombo-guide" />} />
              <Route path="/blog/event-decoration-ideas-sri-lanka" element={<EventArticle slug="event-decoration-ideas-sri-lanka" />} />
              <Route path="/blog/graduation-inauguration-ceremony-planning-sri-lanka" element={<EventArticle slug="graduation-inauguration-ceremony-planning-sri-lanka" />} />
              <Route path="/blog/annual-get-together-ideas-sri-lanka" element={<EventArticle slug="annual-get-together-ideas-sri-lanka" />} />
              <Route path="/blog/award-ceremony-planning-sri-lanka" element={<EventArticle slug="award-ceremony-planning-sri-lanka" />} />
              <Route path="/blog/product-launch-event-ideas-sri-lanka" element={<EventArticle slug="product-launch-event-ideas-sri-lanka" />} />
              <Route path="/blog/event-planner-vs-event-management-company-sri-lanka" element={<EventArticle slug="event-planner-vs-event-management-company-sri-lanka" />} />
              <Route path="/blog/event-budget-planning-sri-lanka" element={<EventArticle slug="event-budget-planning-sri-lanka" />} />
              <Route path="/digital-marketing-faq-sri-lanka" element={<DigitalMarketingFaq />} />
              <Route path="/corporate-event-management-sri-lanka" element={<CorporateEventManagement />} />
              <Route path="/wedding-planning-sri-lanka" element={<WeddingPlanning />} />
              <Route path="/event-marketing-sri-lanka" element={<EventMarketing />} />
              <Route path="/product-launch-events-sri-lanka" element={<ProductLaunchEvents />} />
              
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/leads" element={<AdminLeads />} />
              <Route path="/admin/inquiries" element={<AdminInquiries />} />
              <Route path="/admin/call-clicks" element={<AdminCallClicks />} />
              <Route path="/admin/applications" element={<AdminApplications />} />
              <Route path="/admin" element={<Navigate to="/admin/inquiries" replace />} />

              <Route path="/:slug" element={<IndustryPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <ServiceStickyCTA />
        </SiteShell>
        <SearchServicesNavigator />
        <RelatedNewServices />
        <Footer />
        {/* Hidden on career pages: applicants use the application form instead of sending CVs by chat. */}
        {!isCareerPage(pathname) && <WhatsAppButton />}
        {!isCareerPage(pathname) && <FloatingCallButton />}
        <BlogCTAInjector />
        <SocialOpportunityIncomingLinks />
  </>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <BrowserRouter>
        <ScrollToTop />
        <TrailingSlashRedirect />
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
