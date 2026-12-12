/** Owner-supplied website package facts (2026-12-12). One source for the page, its schema and its tests. */
export const WEB_DESIGN_PACKAGES_PATH = "/web-design-packages-sri-lanka";
export const webDesignPackagesMeta = {
  title: "Website Design Packages in Sri Lanka from LKR 50,000 | Cypher Digital",
  description: "Affordable business website design packages in Sri Lanka from LKR 50,000. 5 to 12 page corporate websites, mobile-ready, SEO-ready, free hosting and .lk domain help. By Cypher Digital, Colombo.",
  h1: "Website Design Packages in Sri Lanka",
};

export const formatLkr = (amount: number) => `LKR ${amount.toLocaleString("en-US")}`;

export interface WebDesignPackage {
  id: string; name: string; amount: number; pages: string; bestFor: string; domain: string; popular?: boolean; features: string[];
}

export const webDesignPackages: WebDesignPackage[] = [
  {
    id: "starter", name: "Starter Website", amount: 50000, pages: "5 pages",
    bestFor: "New and small businesses that need a professional site, fast.",
    domain: "Domain not included · from LKR 6,000/year (depends on the domain)",
    features: [
      "5 pages: Home, About, Services, Gallery, Contact",
      "Modern, mobile-friendly design",
      "Contact form, WhatsApp button and Google Map",
      "Basic on-page SEO (titles and descriptions)",
      "Free hosting + SSL (https)",
      "Free Privacy Policy page",
      "1 round of changes · 14 days support",
      "Ready in about 7 working days",
    ],
  },
  {
    id: "business", name: "Business Website", amount: 75000, pages: "All 8 core pages", popular: true,
    bestFor: "The complete company website most businesses need.",
    domain: "Domain not included · from LKR 6,000/year (depends on the domain)",
    features: [
      "All 8 core pages (see the list below)",
      "Everything in Starter",
      "Blog / News section you can grow",
      "FAQ page with Google FAQ schema",
      "Google Analytics + Search Console setup",
      "Google Business Profile setup or clean-up",
      "2 rounds of changes · 1 month support",
      "Ready in about 10 working days",
    ],
  },
  {
    id: "corporate", name: "Corporate Website", amount: 100000, pages: "Up to 12 pages",
    bestFor: "Established companies that want more pages, copy and polish.",
    domain: "Domain INCLUDED for year 1 (up to LKR 6,000, depends on the domain)",
    features: [
      "8 core pages + 4 extra service or product pages",
      "Everything in Business",
      "Professional English copywriting for every page",
      "2 starter blog articles written for SEO",
      "AI-search ready schema for Google, ChatGPT & Gemini",
      "Speed and SEO check before launch",
      "3 rounds of changes · 3 months support",
      "Ready in about 14 working days",
    ],
  },
];

export const customWebsiteFeatures = [
  "Custom, unique design",
  "Admin panel / CMS to edit content",
  "Custom features and options",
  "Backend and database",
  "Bookings, logins or online payments",
  "Integrations with your systems",
];

export const corePages = [
  { name: "Home", text: "Who you are, what you offer, reviews and one clear call to action." },
  { name: "About Us", text: "Your story, team, experience and why customers can trust you." },
  { name: "Services", text: "An overview of everything you offer, each linking to more detail." },
  { name: "Service / Product detail", text: "A full page for your main service, the page that ranks on Google." },
  { name: "Portfolio / Projects", text: "Past work, case studies or a gallery that proves what you do." },
  { name: "Blog / News", text: "Updates and helpful articles that keep the site fresh and bring in searches." },
  { name: "FAQ", text: "Answers to common questions, marked up so Google and AI tools can quote you." },
  { name: "Contact", text: "Phone, WhatsApp, email, form, opening hours and a Google Map." },
];

export const hostingPoints = [
  "Free hosting included, no monthly bill",
  "Free SSL certificate, so visitors see the secure https padlock",
  "Fast loading in Sri Lanka and overseas",
  "Plenty for a typical business website",
  "Set up in your own account, so the site is always yours",
];

export const processSteps = [
  { name: "Free consultation", text: "Tell us about your business on WhatsApp or a call. We recommend a package and confirm the price." },
  { name: "Content and domain", text: "You send your logo, photos and details. We register your domain in your name." },
  { name: "Design and review", text: "We design and build your site, then share a preview link for your changes." },
  { name: "Launch", text: "We connect your domain, switch on https, submit the site to Google and hand over access." },
];

export const webDesignAddOns = [
  { id: "extra-page", name: "Extra page", amount: 4000, suffix: "" },
  { id: "language", name: "Sinhala or Tamil version", amount: 15000, suffix: "" },
  { id: "copywriting", name: "Copywriting, per page (Starter / Business)", amount: 2500, suffix: "" },
  { id: "logo", name: "Logo design", amount: 10000, suffix: "" },
  { id: "update", name: "Small update after support ends", amount: 2500, suffix: "" },
  { id: "care-plan", name: "Yearly care plan (updates + checks)", amount: 15000, suffix: "/yr" },
];

export const webDesignPackageFaqs = [
  { q: "How much does a business website cost in Sri Lanka?", a: "At Cypher Digital, a business website costs LKR 50,000 for a 5-page Starter site, LKR 75,000 for an 8-page Business site and LKR 100,000 for a Corporate site of up to 12 pages. These are one-time design and build fees. Free hosting is included, so there is no monthly hosting bill." },
  { q: "Is the domain name included in the price?", a: "The domain is included for the first year in the Corporate package. In the Starter and Business packages the domain is not included: we register it in your name, from LKR 6,000 a year depending on the domain you choose. You pay the renewal yourself each year." },
  { q: "Is the website hosting really free?", a: "Yes. Free hosting with a free SSL certificate (https) is included in every package, so there is no monthly hosting bill. It is plenty for a typical business website. Depending on your website traffic, a paid hosting plan may be needed later, and we will let you know in advance." },
  { q: "What pages does a basic business website need?", a: "Most business websites need 8 core pages: Home, About Us, Services, a Service or Product detail page, Portfolio or Projects, Blog or News, FAQ and Contact. A Privacy Policy page is also recommended. Our Business package covers all 8, and we add the Privacy Policy free with every package." },
  { q: "How long does it take to build a website?", a: "A Starter website takes about 7 working days, a Business website about 10 working days and a Corporate website about 14 working days, counted from the day we receive your logo, text and photos." },
  { q: "Who owns the website and the domain?", a: "You do. The domain is registered in your business name and the website is set up in a hosting account in your name, so you keep full ownership even if you stop working with us." },
  { q: "Can I update the website myself later?", a: "The Starter, Business and Corporate packages are corporate websites without a backend or admin panel, so content changes are done by our team. Small text and photo changes are included during your free support period. After that, we make updates for you at LKR 2,500 per small change, or you can choose a yearly care plan at LKR 15,000 a year. If you want to edit the site yourself, ask about a Custom Website with an admin panel." },
  { q: "Do you build custom websites with a backend?", a: "Yes. If you need a custom design, special features, an admin panel, bookings, logins, online payments or a backend, we build a Custom Website. The price is discussed and quoted based on your design, features and backend requirements." },
  { q: "How do I pay?", a: "We take 50% to start and the remaining 50% before the website goes live. Payment can be made by bank transfer." },
];

const url = `https://cypherdigital.lk${WEB_DESIGN_PACKAGES_PATH}`;
export const webDesignPackagesSchemas = [
  {
    "@context": "https://schema.org", "@type": "Service", name: "Website Design Packages in Sri Lanka", serviceType: "Website design", url,
    description: webDesignPackagesMeta.description,
    provider: { "@type": "Organization", name: "Cypher Digital", url: "https://cypherdigital.lk", telephone: "+94701772626" },
    areaServed: { "@type": "Country", name: "Sri Lanka" },
    offers: webDesignPackages.map(p => ({ "@type": "Offer", name: p.name, price: p.amount, priceCurrency: "LKR", description: `${p.pages}. ${p.bestFor}`, url })),
  },
  {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: webDesignPackageFaqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://cypherdigital.lk/" },
      { "@type": "ListItem", position: 2, name: "Web Design", item: "https://cypherdigital.lk/web-design-sri-lanka" },
      { "@type": "ListItem", position: 3, name: "Website Packages", item: url },
    ],
  },
];
