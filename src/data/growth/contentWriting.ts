import type { BuildPackPage } from "../buildPackPages";

export const contentWritingPage: BuildPackPage = {
  id: "growth-06",
  path: "/content-writing-services-sri-lanka",
  component: "ContentWritingServicesSriLanka",
  title: "Content Writing Services Sri Lanka | Website, Blog & Ad Copy",
  description: "Content writing services in Sri Lanka: website copy, SEO blog articles, social captions and ad copy in English, Sinhala and Tamil, written to rank and convert.",
  breadcrumb: "Content Writing Services",
  service: "content writing services",
  hero: {
    title: "Content Writing Services in Sri Lanka: Words That Rank, Answer and Sell",
    body: `**Website pages, blog articles, social captions and ad copy written for real Sri Lankan customers, search engines and AI assistants.**

Good content does three jobs: it helps people find you on Google and in AI answers, it answers their questions clearly, and it moves them to contact you. Cypher Digital's content writing services cover every stage, in English, Sinhala and Tamil, with research, editing and a clear call to action in every piece.`,
  },
  cta: "Get a content quote",
  sections: [
    {
      title: "What we write",
      body: `**Website copy**
Home, about, service and product pages that explain what you do, who it is for and why customers should choose you.

**SEO blog articles**
Researched, useful articles targeting the questions your customers search for. These support our [SEO services](/seo-services-sri-lanka) and build long-term traffic.

**Landing page copy**
Focused pages for ad campaigns, with one offer and one action.

**Social media captions**
Monthly captions and post copy that match your brand voice, often delivered with our [social media management](/social-media-management-sri-lanka).

**Ad copy**
Headlines, descriptions and scripts for Google, Meta and TikTok ads, with variations for testing.

**Email and WhatsApp messages**
Newsletters, offers and follow-up sequences.

**Company profiles and brochures**
Clear, professional copy for print and PDF.

**FAQ content**
Direct question-and-answer sections that help both visitors and AI assistants. See our [AEO services](/aeo-services-sri-lanka).`,
    },
    {
      title: "Content that works for Google and AI answers",
      body: `Search has changed. People still click Google results, but many now read AI Overviews or ask ChatGPT and Gemini directly. Content that performs in both places has a few things in common:

- **It answers the question early.** A clear answer in the first lines, then details.
- **It is specific.** Real locations, real processes and facts you can support.
- **It is well structured.** Headings, lists and tables that are easy to read and easy for machines to understand.
- **It shows experience.** Details only a real business would know, not generic filler.
- **It is accurate and current.** Prices, rules and dates are checked before publishing.

We write every piece with these principles. For bigger SEO programmes, our [SEO company services](/seo-company-sri-lanka) combine writing with technical work and link building.`,
    },
    {
      title: "Writing in English, Sinhala and Tamil",
      body: `Sri Lankan audiences switch between languages. A university-educated Colombo audience may prefer English, while many customers outside Colombo respond better to Sinhala or Tamil, and social media often uses a natural mix.

We write each language natively rather than translating word for word, so tone, humour and local terms feel right. Website pages can be produced in several languages with the correct technical setup so each version can rank on its own.`,
    },
    {
      title: "Our writing process",
      body: `1. **Brief.** Your business, audience, goals, tone and any facts or claims we must include.
2. **Research.** Search demand, customer questions, competitor pages and your own materials.
3. **Outline.** Headings and key points for your approval on longer pieces.
4. **Writing.** A complete draft with a clear call to action.
5. **Editing.** A second writer checks clarity, accuracy, grammar and tone.
6. **Your review.** You approve or request changes.
7. **Publishing support.** We can format and upload content, add internal links and metadata.`,
    },
    {
      title: "Our quality rules",
      body: `- **No copied content.** Every piece is original.
- **No invented facts.** If we do not have a figure or claim, we ask you or leave it out.
- **No keyword stuffing.** Keywords are used naturally, where a reader would expect them.
- **Human-edited.** We may use AI tools for research and drafting support, but every piece is written, checked and finished by people.
- **One clear purpose per page.** So pages do not compete with each other in search results.`,
    },
    {
      title: "How content brings sales",
      body: `Content is not just for traffic. Each article or page should lead somewhere:

- Service pages end with an enquiry form or WhatsApp button.
- Blog articles link to the relevant service and offer a next step.
- Social captions point to offers, messages or bookings.
- Ad copy matches the landing page so people do not feel misled.

That is how a content programme turns readers into enquiries over time. If you need a full marketing plan around your content, talk to our [digital marketing consultant](/digital-marketing-consultant-sri-lanka).`,
    },
    {
      title: "Industries we write for",
      body: `Education, real estate, healthcare, hospitality and tourism, retail and fashion, e-commerce, automotive, finance, technology, professional services and manufacturing. For technical or regulated industries, we work from your approved information and ask your experts to review final copy.`,
    },
    {
      title: "Content packages and pricing",
      body: `You can order single pieces or a monthly content package. Pricing depends on length, research depth, languages and whether we handle publishing. A typical monthly package for an SME might combine a set of blog articles, social captions and one or two landing pages. Send your needs for a quote.`,
    },
    {
      title: "Get a content quote",
      body: `Tell us what you need written, your languages and your deadline. We will reply with a suggested plan, timeline and price.`,
    },
  ],
  faqs: [
    { question: "What do content writing services include?", answer: "Website copy, blog articles, landing pages, social captions, ad copy, emails and company profiles, researched, written and edited for your audience." },
    { question: "Do you write in Sinhala and Tamil?", answer: "Yes. We write natively in English, Sinhala and Tamil, rather than translating word for word." },
    { question: "Will the content be SEO-friendly?", answer: "Yes. We research search demand, structure content clearly and use keywords naturally, while writing for people first." },
    { question: "Do you use AI to write content?", answer: "We may use AI tools for research and drafting support, but every piece is written, fact-checked and edited by people." },
    { question: "How long should a blog article be?", answer: "Long enough to answer the question fully. Many useful articles are 1,000 to 2,000 words, but some topics need less." },
    { question: "Can you upload content to my website?", answer: "Yes. We can format, upload and add internal links and metadata on most website platforms." },
    { question: "How many revisions do I get?", answer: "We include a round of revisions on every piece and confirm the details in your quote." },
    { question: "Who owns the content?", answer: "Once paid for, the content is yours to use on your website, social media and marketing materials." },
  ],
  formTitle: "Get a content quote",
  submit: "Get my content quote",
  companyLabel: "Business name",
  fields: [
    { key: "types", label: "What do you need?", type: "multi", options: ["Website pages", "Blog articles", "Social captions", "Ad copy", "Emails / WhatsApp", "Company profile"] },
    { key: "languages", label: "Languages", type: "multi", options: ["English", "Sinhala", "Tamil"] },
    { key: "website", label: "Website link", type: "url" },
  ],
  pendingLinks: [],
};
