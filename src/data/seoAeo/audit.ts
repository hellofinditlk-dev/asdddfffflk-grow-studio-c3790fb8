import type { BuildPackPage } from "@/data/buildPackPages";

export const seoAuditPage: BuildPackPage = {
  id: "seo-05",
  path: "/seo-audit-sri-lanka",
  component: "SeoAuditSriLanka",
  title: "SEO Audit Sri Lanka | Technical, Content & AI Search Audit",
  description: "Get a complete SEO audit in Sri Lanka. Technical SEO, on-page, content, local SEO and AI search readiness checks, with a prioritised fix list and roadmap.",
  breadcrumb: "SEO Audit",
  service: "an SEO audit",
  hero: {
    title: "SEO Audit in Sri Lanka: Find What Is Holding Your Website Back",
    body: `**A complete technical, content, local and AI search audit, with every issue explained and ranked by priority.**

If your website gets few visitors from Google, the cause is usually a mix of hidden problems: pages that are not indexed, slow loading on mobile, missing content, weak titles or confusing site structure. Cypher Digital's SEO audit finds these problems, explains them in plain language and gives you a clear fix list your team or developer can follow.`,
  },
  cta: "Request an SEO audit",
  sections: [
    {
      title: "What is an SEO audit?",
      body: `An SEO audit is a detailed health check of your website's search performance. It reviews how search engines crawl and index your pages, how well your content matches what people search for, how your site performs on mobile and how visible you are locally and in AI answers.

The result is not just a list of errors from an automated tool. Automated tools are useful, but they often flag hundreds of minor issues and miss the ones that really matter. Our audit combines tool data with manual review by someone who understands the Sri Lankan market, then puts the findings in order of business impact.`,
    },
    {
      title: "What our SEO audit checks",
      body: `**Technical SEO**
Indexing and crawl errors, robots.txt, XML sitemaps, canonical tags, redirects, duplicate content, broken links, HTTPS, mobile usability and Core Web Vitals. Our [technical SEO checklist](/blog/technical-seo-checklist-better-website-performance) explains many of these.

**Site speed**
Load times on mobile networks, image sizes, scripts and hosting, which matter greatly in Sri Lanka where most users browse on phones.

**On-page SEO**
Titles, meta descriptions, headings, keyword targeting, thin pages, internal links and image alt text. See our [on-page SEO guide](/blog/on-page-seo-guide-better-rankings).

**Content and keywords**
Which searches you rank for, which important searches have no matching page and which pages compete with each other.

**Site structure**
Navigation, URL structure, internal linking and how authority flows to your key pages.

**Local SEO**
Google Business Profile, name, address and phone consistency, local pages and reviews.

**Structured data**
Existing schema, errors and missing opportunities such as LocalBusiness, Service, Product and FAQ.

**AI search readiness**
Whether AI crawlers can read your content, whether key pages give direct answers and how AI tools currently describe your business.

**Backlinks and authority**
A review of who links to you, risky links and realistic opportunities to earn more.

**Tracking**
Whether Google Search Console and Google Analytics are set up correctly so you can measure results.`,
    },
    {
      title: "What you receive",
      body: `- **Executive summary** in plain language for business owners.
- **Prioritised issue list** ranked by impact and effort.
- **Developer task list** with clear technical instructions.
- **Keyword gap list** showing searches you should target.
- **Content recommendations** for pages to improve, merge or create.
- **Local SEO checklist.**
- **AI visibility snapshot.**
- **90-day action roadmap.**
- **Walkthrough call** to explain findings and answer questions.`,
    },
    {
      title: "When you need an SEO audit",
      body: `- Your traffic from Google has dropped suddenly or slowly.
- You have a new website and want to check it before or after launch.
- You are planning a redesign or moving to a new platform.
- You have paid for SEO before and are not sure it worked.
- Competitors appear above you and you do not know why.
- Google Search Console shows errors you do not understand.
- You want to start SEO properly and need a baseline.
- You want to know whether your site is ready for AI search.`,
    },
    {
      title: "Our audit process",
      body: `1. **Brief.** You tell us about your business, goals and any concerns.
2. **Access.** You share read-only access to Google Search Console and Analytics if available.
3. **Crawl and data collection.** We crawl the site and collect performance, ranking and backlink data.
4. **Manual review.** We review key pages, templates, local listings and AI answers.
5. **Prioritisation.** Findings are ranked by business impact.
6. **Report and call.** You receive the report and a walkthrough session.
7. **Optional implementation.** We can carry out the fixes through our [SEO services](/seo-services-sri-lanka) or support your developer.`,
    },
    {
      title: "Common problems we find on Sri Lankan websites",
      body: `- **Pages Google cannot properly read**, especially on sites that rely entirely on JavaScript to show content.
- **Very slow mobile loading** because of large images and heavy themes.
- **One page trying to rank for everything**, instead of separate pages for each service.
- **Missing or duplicate page titles** that do not mention the service or city.
- **Old URLs that return errors** after a redesign without redirects.
- **Incomplete Google Business Profiles** with wrong categories or no photos.
- **No structured data**, so search engines and AI tools have to guess what the business offers.
- **No tracking**, so nobody knows which pages bring enquiries.

Most of these are fixable, and fixing them often brings faster improvements than writing new content.`,
    },
    {
      title: "After the audit",
      body: `You are free to use the audit however you like. Some clients hand it to their own developer. Others ask us to implement it through our [SEO company](/seo-company-sri-lanka) service, or keep us as an [SEO consultant](/seo-consultant-sri-lanka) to guide their team. If the audit shows AI visibility gaps, our [AEO services](/aeo-services-sri-lanka) pick up from there.

If your website needs a rebuild, our [web development](/web-development-sri-lanka) team can create a faster, search-friendly site.

[Button: Request an SEO audit]`,
    },
  ],
  faqs: [
    { question: "What is included in an SEO audit?", answer: "Our audit covers technical SEO, site speed, on-page SEO, content and keyword gaps, site structure, local SEO, structured data, AI search readiness, backlinks and tracking, with a prioritised fix list." },
    { question: "How long does an SEO audit take?", answer: "Most small and medium business websites take about one to two weeks, depending on size and access to data." },
    { question: "How much does an SEO audit cost in Sri Lanka?", answer: "The price depends on the number of pages and the depth required. Send your website and we will give you a quote." },
    { question: "Do I need to give you access to my website?", answer: "No admin access is needed. Read-only access to Google Search Console and Analytics improves the audit, but we can start without it." },
    { question: "Will you fix the issues too?", answer: "We can. You can implement the fixes yourself, use your developer or ask us to do them." },
    { question: "How often should I audit my website?", answer: "A full audit once a year is a good rule, plus a check before and after any redesign or platform change." },
    { question: "Can an audit explain why my traffic dropped?", answer: "Often, yes. We compare the timing of the drop with site changes, technical errors, Google updates and competitor movements to identify the most likely causes and what to do about them." },
    { question: "Do you audit Shopify, Wix and WordPress sites?", answer: "Yes. We audit websites on all common platforms as well as custom-built sites, and tailor our recommendations to what each platform allows." },
    { question: "Does the audit include AI search?", answer: "Yes. Every audit includes an AI search readiness check covering crawler access, answer-ready content, structured data and how AI tools currently describe your business." },
  ],
  formTitle: "Request an SEO audit",
  submit: "Request my SEO audit",
  companyLabel: "Business name",
  fields: [
    { key: "website", label: "Website address", type: "url" },
    { key: "platform", label: "Website platform", type: "select", options: ["WordPress", "Shopify", "Wix", "Custom built", "Other", "Not sure"] },
    { key: "concern", label: "Main concern", type: "select", options: ["Low traffic", "Traffic dropped", "New website", "Redesign planned", "AI search readiness", "Other"] },
  ],
  pendingLinks: [],
};
