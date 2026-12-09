import type { BuildPackPage } from "../buildPackPages";
import { seoAeoPackages, seoAeoSixMonthPlan, seoAeoSixMonthStartingTotal, formatSeoPackagePrice } from "../seoServicesPricing";

export const aeoServicesPage: BuildPackPage = {
  id: "seo-03",
  path: "/aeo-services-sri-lanka",
  component: "AeoServicesSriLanka",
  title: "AEO Services Sri Lanka | Answer Engine Optimization Agency",
  description: "Answer engine optimization (AEO) in Sri Lanka. Help Google AI Overviews, ChatGPT, Gemini and Perplexity find, trust and recommend your business.",
  breadcrumb: "AEO Services",
  service: "answer engine optimization (AEO)",
  hero: {
    title: "AEO Services in Sri Lanka: Get Your Business Into AI Answers",
    body: `**Answer engine optimization helps your business appear when customers ask Google, ChatGPT, Gemini or Perplexity a question.**

More people in Sri Lanka now ask AI tools questions like "best digital marketing agency in Colombo" or "which school offers IELTS classes in Kandy". These tools give one short answer instead of ten blue links. Cypher Digital's AEO services prepare your website and online presence so AI answer engines can find accurate information about you, understand what you offer and include you in their answers.`,
  },
  cta: "Get an AEO review",
  sections: [
    {
      title: "What is AEO (answer engine optimization)?",
      body: `AEO, or answer engine optimization, is the practice of shaping your website content and online information so that answer engines can use it in their replies. An answer engine is any search tool that answers a question directly. That includes Google's AI Overviews and featured snippets, voice assistants, ChatGPT search, Gemini, Microsoft Copilot and Perplexity.

Traditional SEO aims to rank a page in a list of results. AEO aims to be the source an answer is built from, or the business that is named in the answer. The two overlap heavily: AI tools still rely on websites that are well structured, trustworthy and easy to crawl. AEO adds a sharper focus on direct answers, clear facts and consistent information about your brand.

If you want the difference explained in full, read our guide [AEO vs SEO vs GEO](/blog/aeo-vs-seo-vs-geo-sri-lanka).`,
    },
    {
      title: "Why AEO matters for Sri Lankan businesses now",
      body: `- **Fewer clicks go to ordinary results.** When an AI summary answers a question at the top of Google, many people never scroll down. Being in that summary matters.
- **AI tools make recommendations.** Customers ask "who is the best" or "where can I find". If your business is not described anywhere the AI trusts, it cannot recommend you.
- **Early movers have an advantage.** Few Sri Lankan businesses are working on AEO yet, so clear, well-organised information can stand out.
- **Voice and mobile search are growing.** Spoken questions are longer and conversational, and AEO content is written to answer them.
- **Wrong information spreads.** If AI tools describe your opening hours, prices or services incorrectly, customers are misled. AEO helps correct the sources.`,
    },
    {
      title: "Our AEO services",
      body: `**AI visibility check**
We ask leading AI tools the questions your customers ask and record whether your business appears, how it is described and which competitors are named instead.

**Question research**
We collect the real questions people ask about your services, using search data, Google's "People also ask" boxes, customer enquiries and your sales team.

**Answer-first content**
We rewrite key pages and add FAQ sections so each important question has a short, direct answer followed by useful detail, the format answer engines prefer.

**Structured data (schema)**
We add Organization, LocalBusiness, Service, FAQ and other schema so search engines can read your facts reliably.

**Entity and brand consistency**
Your business name, address, phone, services and descriptions are made consistent across your website, Google Business Profile, social profiles and directories.

**Crawlability for AI**
We check that AI crawlers are not blocked, that important content loads without relying only on scripts and that your site has a clear llms.txt guide where useful.

**Trust signals**
Clear authorship, about and contact pages, real photos and genuine reviews, which help both Google and AI tools decide whether to trust you.

**Monitoring**
Regular re-checks of AI answers so you can see how your visibility changes over time.`,
    },
    {
      title: "How AEO works: our process",
      body: `1. **Baseline test.** We run a set of customer questions through AI tools and Google to see where you stand today.
2. **Audit.** We review your website content, schema, technical setup and online listings.
3. **Question map.** We match each important question to the page that should answer it.
4. **Content updates.** We write or rewrite answer-first sections, FAQs and service descriptions.
5. **Technical setup.** Schema, crawl access and page structure are improved.
6. **Off-site consistency.** Listings and profiles are updated so every source tells the same story.
7. **Re-test and report.** We repeat the baseline questions and show you what has changed.`,
    },
    {
      title: "Who needs AEO services",
      body: `AEO is useful for any business whose customers ask questions before buying. It is especially valuable for:

- **Professional services** like law firms, accountants and consultants, where people ask "who should I hire".
- **Healthcare and clinics**, where people ask about treatments, costs and locations.
- **Education providers**, where students and parents compare courses and institutes.
- **Tourism and hotels**, where travellers ask AI tools to plan trips.
- **Real estate**, where buyers ask about areas, prices and developers.
- **B2B companies**, where decision makers research suppliers through AI assistants.
- **E-commerce brands**, where shoppers ask for product recommendations.`,
    },
    {
      title: "AEO best practices we follow",
      body: `- **Answer first.** Put the direct answer in the first one or two sentences, then explain.
- **One question, one clear section.** Use headings that match how people ask.
- **Use facts, not hype.** AI tools prefer specific, verifiable information over marketing claims.
- **Keep information current.** Out-of-date prices or details reduce trust.
- **Be consistent everywhere.** The same business details on every platform.
- **Show expertise.** Explain how things work and why, the way an experienced professional would.
- **Never fake signals.** No invented reviews, fake statistics or hidden text. These can damage trust with both Google and customers.`,
    },
    {
      title: "AEO, SEO and AI visibility together",
      body: `AEO works best on a healthy website. If your pages are not indexed or load slowly, AI tools are less likely to use them. That is why our AEO work connects with our [SEO services](/seo-services-sri-lanka) and broader [AI visibility](/ai-visibility-sri-lanka) service.

For businesses that want to go beyond answers and influence how AI tools describe and compare brands, we also offer [generative engine optimization (GEO)](/generative-engine-optimization-sri-lanka). And if you want to be ready for paid placements inside ChatGPT, see our [ChatGPT Ads](/chatgpt-ads-sri-lanka) page.

We cannot control what any AI tool says, and we will not claim that we can. What we can do is make sure the best, clearest and most accurate information about your business is available for them to use.

[Button: Get an AEO review]`,
    },
    {
      title: "SEO & AEO starting packages",
      body: `Prepare for Google and AI answers with a monthly plan matched to your needs.

- **SEO & AEO consultation:** from ${formatSeoPackagePrice(seoAeoPackages[0].amount)}/month. This is a monthly consultation service, not a one-time fee.
- **Link building:** from ${formatSeoPackagePrice(seoAeoPackages[1].amount)}/month as a standalone service.
- **Consultation + link building:** from ${formatSeoPackagePrice(seoAeoSixMonthPlan.amount)}/month for ${seoAeoSixMonthPlan.months} months, starting from ${formatSeoPackagePrice(seoAeoSixMonthStartingTotal)} over six months. Both services share that monthly price, with no additional consultation fee.

These options sit alongside our existing SEO services from LKR 25,000/month. Broader AEO implementation is quoted according to the pages and questions that need work; it is not automatically included in these starting prices. Agree the deliverables in your quote. Rankings and inclusion in AI answers cannot be guaranteed.

[Compare SEO & AEO starting packages](/seo-services-sri-lanka#pricing).`,
    },
  ],
  faqs: [
    { question: "What is AEO in digital marketing?", answer: "AEO (answer engine optimization) is the work of making your content easy for AI answer engines such as Google AI Overviews, ChatGPT and Perplexity to find, understand and use in their answers." },
    { question: "Is AEO different from SEO?", answer: "Yes, but they overlap. SEO focuses on ranking pages in search results. AEO focuses on being used or named in direct answers. Good SEO is the foundation for AEO." },
    { question: "Can you guarantee my business will appear in ChatGPT?", answer: "No. No one controls AI answers. We improve the information AI tools rely on and measure how often you appear over time." },
    { question: "How long does AEO take to work?", answer: "Google-based answers can change within weeks of pages being re-crawled. AI assistants update their sources at different speeds, so changes may take one to several months." },
    { question: "Do I need AEO if I already do SEO?", answer: "If your SEO is strong, AEO adds answer-first content, schema and brand consistency on top. It is usually a natural next step rather than a separate project." },
    { question: "Which AI tools do you check?", answer: "We usually test Google AI Overviews, ChatGPT, Gemini, Microsoft Copilot and Perplexity, and adjust the list to the tools your customers use." },
    { question: "How much do AEO services cost?", answer: "It depends on how many pages and questions need work. We share a clear scope and quote after the initial AI visibility check." },
  ],
  formTitle: "Get an AEO review",
  submit: "Request my AEO review",
  companyLabel: "Business name",
  fields: [
    { key: "website", label: "Website address", type: "url" },
    { key: "question", label: "A question your customers ask AI tools", type: "text" },
  ],
  pendingLinks: [],
};
