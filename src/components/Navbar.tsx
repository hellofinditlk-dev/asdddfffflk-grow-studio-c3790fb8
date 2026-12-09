import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { industries } from "@/data/industries";
import { trackCallClick } from "@/lib/trackCallClick";

const socialItems = [
  { label: "Social Media Marketing", path: "/social-media-management-sri-lanka" },
  { label: "Social Media Advertising", path: "/social-media-advertising-sri-lanka" },
  { label: "Social Media Campaigns", path: "/social-media-campaigns-sri-lanka" },
  { label: "Social Media Strategy", path: "/social-media-strategy-sri-lanka" },
  { label: "Content Creation", path: "/social-media-content-creation-sri-lanka" },
  { label: "Lead Generation", path: "/social-media-lead-generation-sri-lanka" },
  { label: "Social Media Audit", path: "/social-media-audit-sri-lanka" },
  { label: "Social Media Consultant", path: "/social-media-consultant-sri-lanka" },
  { label: "Packages & Pricing", path: "/social-media-marketing-packages-sri-lanka" },
  { label: "Facebook Ads", path: "/facebook-ads-sri-lanka" },
  { label: "Instagram Marketing", path: "/instagram-marketing-sri-lanka" },
  { label: "TikTok Marketing", path: "/tiktok-marketing-sri-lanka" },
  { label: "LinkedIn Marketing", path: "/linkedin-marketing-sri-lanka" },
  { label: "Product Photography", path: "/product-photography-sri-lanka" },
];

const navLinksBefore = [{ label: "Google Ads", path: "/google-ads-sri-lanka" }];
const navLinksAfter = [{ label: "Launches & Events", path: "/launch-campaigns-sri-lanka" }];

const aiItems: { label: string; path: string; group: string; main?: boolean }[] = [
  { label: "SEO Services — start here", path: "/seo-services-sri-lanka", group: "SEO", main: true },
  { label: "SEO & AEO Starting Packages", path: "/seo-services-sri-lanka#pricing", group: "SEO", main: true },
  { label: "SEO Company", path: "/seo-company-sri-lanka", group: "SEO" },
  { label: "SEO Consultant", path: "/seo-consultant-sri-lanka", group: "SEO" },
  { label: "SEO Audit", path: "/seo-audit-sri-lanka", group: "SEO" },
  { label: "Local SEO", path: "/local-seo-services-sri-lanka", group: "SEO" },
  { label: "AI Visibility — start here", path: "/ai-visibility-sri-lanka", group: "AI Search", main: true },
  { label: "AEO Services", path: "/aeo-services-sri-lanka", group: "AI Search" },
  { label: "Generative Engine Optimization", path: "/generative-engine-optimization-sri-lanka", group: "AI Search" },
  { label: "ChatGPT Ads", path: "/chatgpt-ads-sri-lanka", group: "AI Search" },
  { label: "AI Marketing Services — start here", path: "/ai-marketing-services-sri-lanka", group: "AI Marketing", main: true },
  { label: "AI Chatbot & WhatsApp Automation", path: "/ai-chatbot-whatsapp-automation-sri-lanka", group: "AI Marketing" },
  { label: "AI Video Production", path: "/ai-video-production-sri-lanka", group: "AI Marketing" },
];

const industryItems = industries.map((i) => ({
  label: i.shortName,
  path: `/${i.slug}`,
}));

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [mobileSocialOpen, setMobileSocialOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [mobileAiOpen, setMobileAiOpen] = useState(false);
  const aiRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIndustriesOpen(false);
      }
      if (socialRef.current && !socialRef.current.contains(e.target as Node)) {
        setSocialOpen(false);
      }
      if (aiRef.current && !aiRef.current.contains(e.target as Node)) {
        setAiOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSocialOpen(false);
    setIndustriesOpen(false);
    setMobileSocialOpen(false);
    setMobileIndustriesOpen(false);
    setAiOpen(false);
    setMobileAiOpen(false);
  }, [location.pathname, location.hash]);

  const itemClass = (active: boolean) =>
    `text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
      active ? "text-primary bg-primary/5" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Cypher Digital" width={115} height={32} className="h-8 w-auto" />
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-1">
          {/* Social Media Dropdown */}
          <div className="relative" ref={socialRef}>
            <button
              onClick={() => setSocialOpen(!socialOpen)}
              className={`${itemClass(socialItems.some((i) => location.pathname === i.path))} flex items-center gap-1`}
            >
              Social Media
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${socialOpen ? "rotate-180" : ""}`} />
            </button>
            {socialOpen && (
              <div className="absolute top-full left-0 mt-1 w-60 bg-card border border-border rounded-xl shadow-lg py-2 z-50">
                {socialItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      location.pathname === item.path
                        ? "text-primary bg-primary/5"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navLinksBefore.map((link) => (
            <Link key={link.path} to={link.path} className={itemClass(location.pathname === link.path)}>
              {link.label}
            </Link>
          ))}

          {/* AI & SEO Dropdown */}
          <div className="relative" ref={aiRef}>
            <button
              onClick={() => setAiOpen(!aiOpen)}
              aria-expanded={aiOpen}
              className={`${itemClass(aiItems.some((i) => location.pathname === i.path))} flex items-center gap-1`}
            >
              AI &amp; SEO
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${aiOpen ? "rotate-180" : ""}`} />
            </button>
            {aiOpen && (
              <div className="absolute top-full left-0 mt-1 w-72 bg-card border border-border rounded-xl shadow-lg py-2 z-50">
                {aiItems.map((item, i) => (
                  <div key={item.path}>
                  {(i === 0 || aiItems[i - 1].group !== item.group) && (
                    <p className={`px-4 pt-2 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground ${i > 0 ? "mt-1 border-t border-border" : ""}`}>{item.group}</p>
                  )}
                  <Link
                    to={item.path}
                    className={`block py-2 text-sm transition-colors ${item.main ? "px-4 font-semibold" : "pl-7 pr-4"} ${
                      location.pathname === item.path
                        ? "text-primary bg-primary/5"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {item.label}
                  </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {navLinksAfter.map((link) => (
            <Link key={link.path} to={link.path} className={itemClass(location.pathname === link.path)}>
              {link.label}
            </Link>
          ))}

          {/* Industries Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIndustriesOpen(!industriesOpen)}
              className={`${itemClass(industryItems.some((i) => location.pathname === i.path))} flex items-center gap-1`}
            >
              Industries
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${industriesOpen ? "rotate-180" : ""}`} />
            </button>
            {industriesOpen && (
              <div className="absolute top-full right-0 mt-1 w-56 bg-card border border-border rounded-xl shadow-lg py-2 z-50">
                {industryItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      location.pathname === item.path
                        ? "text-primary bg-primary/5"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/our-work" className={itemClass(location.pathname === "/our-work")}>
            Our Work
          </Link>

          <a
            href="tel:+94701772626"
            onClick={() => trackCallClick()}
            className="ml-3 inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-primary/30 text-primary text-sm font-semibold hover:bg-primary/5 transition-colors"
            aria-label="Call us"
          >
            <Phone className="w-3.5 h-3.5" /> Call
          </a>
          <Button asChild size="sm" className="ml-2 bg-[hsl(25,95%,53%)] !text-white font-semibold hover:bg-[hsl(25,95%,45%)] rounded-lg h-9 px-4 border-none">
            <Link to="/contact">Get Started</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-background border-t border-border animate-fade-in max-h-[80vh] overflow-y-auto">
          <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {/* Mobile Social Media */}
            <button
              onClick={() => setMobileSocialOpen(!mobileSocialOpen)}
              className={`${itemClass(socialItems.some((i) => location.pathname === i.path))} flex items-center justify-between`}
            >
              Social Media
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${mobileSocialOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileSocialOpen && (
              <div className="pl-4 flex flex-col gap-0.5">
                {socialItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={`text-sm py-2 px-3 rounded-lg transition-colors ${
                      location.pathname === item.path
                        ? "text-primary bg-primary/5"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}

            {[...navLinksBefore].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={itemClass(location.pathname === link.path)}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile AI & SEO */}
            <button
              onClick={() => setMobileAiOpen(!mobileAiOpen)}
              aria-expanded={mobileAiOpen}
              className={`${itemClass(aiItems.some((i) => location.pathname === i.path))} flex items-center justify-between`}
            >
              AI &amp; SEO
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${mobileAiOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileAiOpen && (
              <div className="pl-4 flex flex-col gap-0.5">
                {aiItems.map((item, i) => (
                  <div key={item.path} className="flex flex-col">
                  {(i === 0 || aiItems[i - 1].group !== item.group) && (
                    <p className="px-3 pt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{item.group}</p>
                  )}
                  <Link
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={`text-sm py-2 rounded-lg transition-colors ${item.main ? "px-3 font-semibold" : "pl-6 pr-3"} ${
                      location.pathname === item.path
                        ? "text-primary bg-primary/5"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {item.label}
                  </Link>
                  </div>
                ))}
              </div>
            )}

            {navLinksAfter.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={itemClass(location.pathname === link.path)}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Industries */}
            <button
              onClick={() => setMobileIndustriesOpen(!mobileIndustriesOpen)}
              className={`${itemClass(industryItems.some((i) => location.pathname === i.path))} flex items-center justify-between`}
            >
              Industries
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${mobileIndustriesOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileIndustriesOpen && (
              <div className="pl-4 flex flex-col gap-0.5">
                {industryItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={`text-sm py-2 px-3 rounded-lg transition-colors ${
                      location.pathname === item.path
                        ? "text-primary bg-primary/5"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}

            <Link
              to="/our-work"
              onClick={() => setOpen(false)}
              className={itemClass(location.pathname === "/our-work")}
            >
              Our Work
            </Link>

            <a
              href="tel:+94701772626"
              onClick={() => { trackCallClick(); setOpen(false); }}
              className="mt-2 inline-flex items-center justify-center gap-2 h-10 rounded-lg border border-primary/30 text-primary text-sm font-semibold hover:bg-primary/5 transition-colors"
            >
              <Phone className="w-4 h-4" /> Call +94 70 177 2626
            </a>
            <Button asChild size="sm" className="bg-[hsl(25,95%,53%)] !text-white font-semibold mt-2 rounded-lg hover:bg-[hsl(25,95%,45%)] border-none">
              <Link to="/contact" onClick={() => setOpen(false)}>
                Get Started
              </Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
