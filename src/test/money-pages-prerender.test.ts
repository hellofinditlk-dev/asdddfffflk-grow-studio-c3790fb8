import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { moneyPageHtml } from "../../scripts/money-pages-html";

const routes = ["/case-studies/insurance-lead-generation-campaign-sri-lanka", "/case-studies/travel-agency-social-media-email-campaign-sri-lanka", "/case-studies/gym-fitness-social-media-campaign-sri-lanka", "/case-studies/electronics-retail-social-email-campaign-sri-lanka", "/case-studies/construction-hardware-digital-campaign-sri-lanka", "/case-studies/wedding-events-social-media-campaign-sri-lanka", "/case-studies/nonprofit-awareness-email-campaign-sri-lanka", "/case-studies/logistics-courier-b2b-campaign-sri-lanka", "/case-studies/vehicle-service-social-media-campaign-sri-lanka", "/case-studies/salon-social-media-campaign-sri-lanka", "/case-studies/clinic-social-media-campaign-sri-lanka", "/case-studies/ecommerce-social-media-campaign-sri-lanka", "/case-studies/education-institute-social-media-campaign-sri-lanka", "/case-studies/education-portal-seo-case-study-sri-lanka", "/case-studies/fashion-brand-social-media-campaign-sri-lanka", "/case-studies/hotel-social-media-campaign-sri-lanka", "/case-studies/manufacturer-b2b-digital-campaign-sri-lanka", "/case-studies/offers-directory-brand-seo-case-study-sri-lanka", "/case-studies/real-estate-social-media-campaign-sri-lanka", "/case-studies/restaurant-social-media-campaign-sri-lanka", "/case-studies", "/web-design-packages-sri-lanka", "/seo-services-sri-lanka", "/social-media-management-sri-lanka", "/social-media-marketing-packages-sri-lanka", "/social-media-campaigns-sri-lanka", "/google-ads-sri-lanka", "/facebook-ads-sri-lanka", "/graphic-design-sri-lanka", "/video-production-sri-lanka", "/reel-creation-sri-lanka", "/linkedin-marketing-sri-lanka", "/ecommerce-digital-marketing-sri-lanka", "/instagram-marketing-sri-lanka", "/tiktok-marketing-sri-lanka", "/social-media-advertising-sri-lanka", "/ai-video-production-sri-lanka", "/logo-design-sri-lanka", "/influencer-marketing-sri-lanka", "/newspaper-advertising-sri-lanka", "/tv-advertising-sri-lanka", "/ai-visibility-sri-lanka", "/advertising-in-sri-lanka", "/corporate-event-management-sri-lanka", "/social-media-strategy-sri-lanka", "/social-media-content-creation-sri-lanka", "/facebook-page-management-sri-lanka", "/lead-generation-campaigns-sri-lanka", "/event-marketing-sri-lanka", "/product-launch-events-sri-lanka", "/social-media-consultant-sri-lanka", "/social-media-audit-sri-lanka", "/social-media-lead-generation-sri-lanka", "/social-media-design-sri-lanka", "/facebook-ads-cost-sri-lanka", "/facebook-retargeting-sri-lanka", "/media-buying-agencies-sri-lanka", "/radio-advertising-sri-lanka", "/programmatic-advertising-sri-lanka", "/brand-identity-design-sri-lanka", "/banner-design-sri-lanka", "/brochure-design-sri-lanka", "/flyer-design-sri-lanka", "/poster-design-sri-lanka", "/packaging-design-sri-lanka", "/label-design-sri-lanka", "/company-profile-design-sri-lanka", "/presentation-design-sri-lanka", "/infographic-design-sri-lanka", "/instagram-post-design-sri-lanka", "/facebook-ad-design-sri-lanka", "/video-ad-design-sri-lanka", "/email-design-sri-lanka", "/landing-page-design-sri-lanka", "/ui-ux-design-sri-lanka", "/website-ui-design-sri-lanka", "/motion-graphics-sri-lanka", "/wedding-planning-sri-lanka", "/call-center-outsourcing-sri-lanka", "/lead-follow-up-services-sri-lanka"];
const redirects = fs.readFileSync("public/_redirects", "utf8");

describe("money page prerender", () => {
  it("puts page text inside the root and drops the generic noscript", () => {
    const out = moneyPageHtml('<head></head><body><div id="root"></div><noscript><p><strong>Cypher Digital</strong></p></noscript></body>', "<h1>SEO</h1>");
    expect(out).toContain('<div id="root" data-money-page-initial><h1>SEO</h1></div>');
    expect(out).not.toContain("<noscript>");
  });
  it("serves the generated homepage at the root and keeps clean web design URLs", () => {
    expect(redirects).toMatch(/^\/\s+\/home\/index\.html\s+200!$/m);
    expect(redirects).toContain("/web-design-sri-lanka /web-design-sri-lanka/index.html 200!");
  });
  it.each(routes)("serves generated HTML for %s with and without a trailing slash", route => {
    expect(redirects).toContain(`${route} ${route}/index.html 200!`);
    expect(redirects).toContain(`${route}/ ${route}/index.html 200!`);
  });
});
