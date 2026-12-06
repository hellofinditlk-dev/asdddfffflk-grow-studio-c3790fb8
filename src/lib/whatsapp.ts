import { useLocation } from "react-router-dom";

const DEFAULT_WHATSAPP = "94701772626";

/** Exact-match overrides (industry pages with dedicated lines). */
const PAGE_WHATSAPP_NUMBERS: Record<string, string> = {
  "/event-management-sri-lanka": "94760317477",
  "/event-marketing-sri-lanka": "94760317477",
  "/event-planning-sri-lanka": "94760317477",
  "/launch-campaigns-sri-lanka": "94760317477",
  "/blog/event-venues-colombo-guide": "94760317477",
  "/blog/event-decoration-ideas-sri-lanka": "94760317477",
  "/blog/graduation-inauguration-ceremony-planning-sri-lanka": "94760317477",
  "/blog/annual-get-together-ideas-sri-lanka": "94760317477",
  "/blog/award-ceremony-planning-sri-lanka": "94760317477",
  "/blog/product-launch-event-ideas-sri-lanka": "94760317477",
  "/blog/event-planner-vs-event-management-company-sri-lanka": "94760317477",
  "/blog/event-budget-planning-sri-lanka": "94760317477",
  "/real-estate-digital-marketing-sri-lanka": "94771437707",
  "/lead-follow-up-services-sri-lanka": "94771437707",
  "/healthcare-digital-marketing-sri-lanka": "94771437707",
  "/finance-digital-marketing-sri-lanka": "94771437707",
  "/b2b-digital-marketing-sri-lanka": "94771437707",
  "/hotel-digital-marketing-sri-lanka": "94771976351",
  "/travel-agency-digital-marketing-sri-lanka": "94771976351",
};

/** Route prefixes that route WhatsApp chats to the social media line. */
const SOCIAL_MEDIA_PREFIXES = [
  "/social-media-",
  "/facebook-",
  "/instagram-",
  "/tiktok-",
  "/linkedin-",
  "/whatsapp-",
  "/influencer-",
  "/reel-",
  "/ugc-",
];

const SOCIAL_MEDIA_WHATSAPP = "94760317477";

export const getWhatsappNumber = (pathname: string): string => {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (PAGE_WHATSAPP_NUMBERS[clean]) return PAGE_WHATSAPP_NUMBERS[clean];
  if (SOCIAL_MEDIA_PREFIXES.some((p) => clean.startsWith(p))) {
    return SOCIAL_MEDIA_WHATSAPP;
  }
  // Legacy exact matches that also use the social media line
  if (
    clean === "/automotive-digital-marketing-sri-lanka" ||
    clean === "/education-marketing-agency-sri-lanka" ||
    clean === "/home-services-construction-digital-marketing-sri-lanka"
  ) {
    return SOCIAL_MEDIA_WHATSAPP;
  }
  return DEFAULT_WHATSAPP;
};

/** Formats a routing number for display, e.g. 94760317477 → "+94 76 031 7477". */
export const formatWhatsappDisplay = (number: string): string =>
  `+94 ${number.slice(2, 4)} ${number.slice(4, 7)} ${number.slice(7)}`;

/** Convenience hook for components. */
export const useWhatsappNumber = (): string => {
  const { pathname } = useLocation();
  return getWhatsappNumber(pathname);
};
