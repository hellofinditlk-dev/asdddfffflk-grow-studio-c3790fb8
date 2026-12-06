import type { BuildPackPage } from "../buildPackPages";

export interface AiServiceLink {
  title: string;
  path: string;
  bestFor: string;
  description: string;
  cta: string;
}

/** Goal-based routes keep this umbrella page distinct from the specialist AI services. */
export const aiGoalLinks: AiServiceLink[] = [
  {
    title: "I need more enquiries",
    path: "/meta-ads-agency-sri-lanka",
    bestFor: "Lead generation and online sales",
    description: "Use AI-assisted Meta campaigns with accurate tracking, useful creative and a clear follow-up process.",
    cta: "Explore AI-assisted ads",
  },
  {
    title: "I reply too slowly",
    path: "/ai-chatbot-whatsapp-automation-sri-lanka",
    bestFor: "Repeated WhatsApp and social messages",
    description: "Answer approved questions, collect lead details and hand important conversations to your team.",
    cta: "Explore WhatsApp automation",
  },
  {
    title: "Content takes too long",
    path: "/ai-video-production-sri-lanka",
    bestFor: "Videos, explainers and multilingual content",
    description: "Speed up scripting and production while people check your message, language and brand voice.",
    cta: "Explore AI video production",
  },
  {
    title: "AI tools do not mention us",
    path: "/ai-visibility-sri-lanka",
    bestFor: "Being accurately represented in AI answers",
    description: "Review how AI assistants describe your business and improve the sources and website information they can use.",
    cta: "Explore AI visibility",
  },
];

export const aiServiceLinks: AiServiceLink[] = [
  {
    title: "AI-assisted Meta Ads",
    path: "/meta-ads-agency-sri-lanka",
    bestFor: "More leads and sales from paid campaigns",
    description: "Campaign setup, conversion tracking, creative testing and AI-assisted bidding guided by actual business results.",
    cta: "See Meta Ads services",
  },
  {
    title: "AI-assisted Google Ads",
    path: "/google-ads-sri-lanka",
    bestFor: "Capturing active searches and improving campaign measurement",
    description: "Search campaign management, conversion tracking and suitable automated bidding features guided by lead quality.",
    cta: "See Google Ads services",
  },
  {
    title: "AI chatbots and WhatsApp automation",
    path: "/ai-chatbot-whatsapp-automation-sri-lanka",
    bestFor: "Fast replies and organised lead capture",
    description: "Approved answers, menus, lead questions and human handover for WhatsApp, Messenger, Instagram or your website.",
    cta: "Plan my chatbot",
  },
  {
    title: "AI visibility",
    path: "/ai-visibility-sri-lanka",
    bestFor: "Understanding how AI assistants present your brand",
    description: "An audit and ongoing work focused on accurate brand information, useful sources and AI-answer monitoring.",
    cta: "Check AI visibility options",
  },
  {
    title: "Answer Engine Optimisation (AEO)",
    path: "/aeo-services-sri-lanka",
    bestFor: "Making website answers easier to find and extract",
    description: "Clear question-led content, page structure and schema for search features and answer engines.",
    cta: "Explore AEO services",
  },
  {
    title: "Generative Engine Optimisation (GEO)",
    path: "/generative-engine-optimization-sri-lanka",
    bestFor: "Improving your presence in generative AI answers",
    description: "Entity clarity, factual service information, useful supporting content and authority signals for AI discovery.",
    cta: "Explore GEO services",
  },
  {
    title: "AI video production",
    path: "/ai-video-production-sri-lanka",
    bestFor: "Explainers, avatar videos and multilingual versions",
    description: "AI-assisted scripting, visuals, voice and editing with human review before anything is published.",
    cta: "Explore AI video",
  },
  {
    title: "AI-assisted content writing",
    path: "/content-writing-services-sri-lanka",
    bestFor: "Useful service pages, articles and campaign copy",
    description: "Research and drafting supported by AI, then edited for accuracy, originality, search intent and your brand voice.",
    cta: "Explore content writing",
  },
  {
    title: "ChatGPT Ads planning",
    path: "/chatgpt-ads-sri-lanka",
    bestFor: "Preparing for emerging advertising inside AI assistants",
    description: "Honest availability checks and campaign planning as formats roll out. Current pricing and availability are confirmed before launch.",
    cta: "Ask about ChatGPT Ads",
  },
];

export const aiMarketingPage: BuildPackPage = {
  id: "growth-04",
  path: "/ai-marketing-services-sri-lanka",
  component: "AiMarketingServicesSriLanka",
  title: "AI Marketing Sri Lanka | AI Ads, Chatbots & Content",
  description: "Use AI marketing in Sri Lanka for better ads, faster content, WhatsApp replies and AI search visibility. Tell us your goal and get a practical plan.",
  breadcrumb: "AI Marketing Services",
  service: "AI marketing services",
  hero: {
    title: "AI Marketing Services in Sri Lanka for Practical Business Growth",
    body: `**Get more enquiries, answer customers faster and reduce repetitive marketing work—with people checking every important step.**

You do not need every new AI tool. You need the right starting point for your business. Cypher Digital helps Sri Lankan businesses use AI inside advertising, content, customer conversations and reporting, while keeping your offers accurate, your brand voice natural and your customer information protected.`,
  },
  cta: "Get my AI marketing starter plan",
  sections: [
    {
      title: "Start with your business goal",
      body: `Choose the problem you want to solve first. We will recommend a practical next step rather than selling you a collection of tools.

- **More enquiries and sales:** start with [AI-assisted Meta ads](/meta-ads-agency-sri-lanka) or [Google Ads](/google-ads-sri-lanka), supported by accurate conversion tracking.
- **Slow replies on WhatsApp:** explore [AI chatbots and WhatsApp automation](/ai-chatbot-whatsapp-automation-sri-lanka).
- **Slow content production:** explore [AI video production](/ai-video-production-sri-lanka) or [content writing services](/content-writing-services-sri-lanka).
- **Weak visibility in AI answers:** start with an [AI visibility review](/ai-visibility-sri-lanka).

Not sure which fits? Send us one sentence about your biggest marketing bottleneck. [Button: Help me choose on WhatsApp]`,
    },
    {
      title: "Choose the right AI service",
      body: `AI marketing is the umbrella. Each specialist service below solves a different problem, so you can go directly to the option that matches your goal.

- **[AI-assisted Meta Ads](/meta-ads-agency-sri-lanka):** lead generation and online sales, with campaign tracking and creative testing.
- **[AI-assisted Google Ads](/google-ads-sri-lanka):** capturing active searches with accurate conversion measurement.
- **[AI chatbots and WhatsApp automation](/ai-chatbot-whatsapp-automation-sri-lanka):** instant approved replies, lead capture and human handover.
- **[AI visibility](/ai-visibility-sri-lanka):** understanding and improving how AI assistants describe your business.
- **[AEO services](/aeo-services-sri-lanka):** clear answers, content structure and schema for answer engines.
- **[Generative engine optimisation](/generative-engine-optimization-sri-lanka):** brand, entity and content signals for generative AI discovery.
- **[AI video production](/ai-video-production-sri-lanka):** explainers, presenter-style videos and multilingual versions.
- **[AI-assisted content writing](/content-writing-services-sri-lanka):** human-edited service pages, articles and campaign copy.
- **[ChatGPT Ads](/chatgpt-ads-sri-lanka):** planning for emerging AI-assistant advertising, subject to availability.`,
    },
    {
      title: "What are AI marketing services?",
      body: `AI marketing means using artificial intelligence tools to plan, create, run or measure marketing. It is not one product and it should not be a promise of automatic sales. In practice it covers several areas:

- **AI-assisted advertising:** Google and Meta campaign features that use machine learning to find likely buyers and set bids.
- **AI-assisted content:** faster research, drafts, image ideas and video edits, reviewed and finished by people.
- **AI customer conversations:** chatbots and automated replies on WhatsApp, Messenger and websites.
- **AI-assisted analytics:** spotting patterns in campaign and sales data faster, with a person checking what they mean.
- **AI search visibility:** improving the factual information available when ChatGPT, Gemini and Google's AI answers discuss your business.

Our job is to choose which of these will actually help your business, set them up properly and measure whether they are worth keeping.`,
    },
    {
      title: "What can you try first?",
      body: `A sensible first project is narrow enough to measure and useful enough to matter. Here are three starting points:

**The lead-generation starter**
Best when you already receive some enquiries but want a more consistent flow. We review your offer, landing page, tracking and follow-up before choosing suitable AI-assisted campaign features. The measure is not just clicks; it is the cost and quality of enquiries your team receives.

**The WhatsApp response starter**
Best when customers repeatedly ask about prices, availability, locations, delivery or bookings. We organise your approved answers and design a simple automation that collects the details your sales team needs. Complex or sensitive conversations still go to a person.

**The content workflow starter**
Best when your team struggles to publish consistently. We map one repeatable workflow—for example turning one approved product brief into a service-page draft, social captions and video concepts. Your team checks facts and tone before publication.

You can begin with one, measure it against your current process and expand only if it helps. [Button: Discuss my first AI project]`,
    },
    {
      title: "Our AI marketing services",
      body: `**AI-assisted ad campaigns**
We set up suitable Google and Meta campaign features with the right conversion data, so platform automation optimises towards useful actions rather than empty traffic. See [Google Ads](/google-ads-sri-lanka) and [Facebook ads](/facebook-ads-sri-lanka).

**AI-assisted content production**
Faster post, caption and article production, with people editing for accuracy, search intent, brand voice and natural Sinhala, Tamil or English. For website copy, see our [content writing service](/content-writing-services-sri-lanka).

**AI video and avatars**
Product explainers, multilingual voice-overs and presenter-style videos. See our [AI video production service](/ai-video-production-sri-lanka).

**AI chatbots and WhatsApp automation**
Replies to common questions and lead capture around the clock, with clear handover rules. See [AI chatbot and WhatsApp automation](/ai-chatbot-whatsapp-automation-sri-lanka).

**AI search visibility**
Work to help AI systems find and describe accurate information about your business. See [AI visibility](/ai-visibility-sri-lanka), [AEO services](/aeo-services-sri-lanka) and [generative engine optimisation](/generative-engine-optimization-sri-lanka).

**Advertising inside AI assistants**
Planning for new ad formats in AI chat tools as they become available. See [ChatGPT Ads](/chatgpt-ads-sri-lanka).

**AI-assisted reporting**
Clearer monthly reports that highlight what changed, why it may have changed and what to do next. A person reviews the interpretation and recommendations.`,
    },
    {
      title: "A customer journey built around your sale",
      body: `AI is most useful when it supports the whole path from first discovery to a closed sale. We map that path before recommending tools.

**Discovery:** a customer sees an ad, finds a search result or asks an AI assistant for options. Your message needs to be clear and your service information consistent.

**Consideration:** the customer visits your website or social profile, compares options and looks for prices, proof, availability and answers. Useful pages and accurate content do more here than generic AI-generated volume.

**Enquiry:** the customer calls or messages you. Click-to-WhatsApp campaigns, forms and chat automation should make this step simple, not force people through a long bot menu.

**Follow-up:** your team needs the customer's details, interest and conversation history. Automation can organise that information, but a person handles advice, objections, complaints and negotiation.

**Sale and learning:** you tell us which enquiries became customers. That information helps us judge campaigns by lead quality and improve the next month rather than celebrating impressions alone.

This is why we may recommend fixing your landing page, offer or response process before adding more AI. The right sequence saves budget and gives you a cleaner baseline.`,
    },
    {
      title: "Where AI helps most, and where it does not",
      body: `**AI can help with:**
- Producing more ad variations to test.
- Finding patterns in large amounts of data.
- Answering repeated customer questions from approved information.
- Translating and adapting first drafts quickly.
- Speeding up research and content outlines.

**AI still needs people for:**
- Strategy, positioning and offers.
- Understanding Sri Lankan culture, humour and festivals such as Avurudu, Vesak and Christmas.
- Checking facts, prices and claims.
- Making sure content does not sound generic or robotic.
- Handling complaints and sensitive customer conversations.

We use AI to speed up suitable work, and people to make sure the work is right.`,
    },
    {
      title: "How AI is changing marketing in Sri Lanka",
      body: `Three changes matter most for local businesses:

1. **Ad platforms are automating more targeting and bidding.** Good creative, clear offers and accurate conversion data are increasingly important.
2. **Customers expect quick replies.** Sri Lankan buyers often message on WhatsApp before they buy. Automation can help outside working hours when it gives useful answers and a clear human next step.
3. **Search is moving into AI answers.** People can ask ChatGPT, Gemini and Google's AI features for recommendations. Clear, factual and consistent business information gives those systems better material to work with.

An AI marketing plan considers all three without assuming every business needs every service.`,
    },
    {
      title: "Our process",
      body: `1. **Tell us the bottleneck.** More leads, slow replies, slow content, weak reporting or poor AI visibility.
2. **AI readiness review.** We look at your current marketing, tracking, content process and customer communication.
3. **Opportunity list.** You receive two or three suitable AI uses, what they require and which one to try first.
4. **Scope and costs.** We agree the work, tool subscriptions, platform charges and ongoing support before setup.
5. **Setup and human review.** We configure the campaigns, workflows or chatbot and agree what must be checked before launch.
6. **Launch and compare.** We measure against a baseline such as cost per qualified lead, response time or production hours.
7. **Keep, improve or stop.** We continue what helps, change what needs work and stop tools that do not earn their place.`,
    },
    {
      title: "What you receive before launch",
      body: `Before anything goes live, you should know exactly what is being set up and how success will be judged. Depending on your chosen project, we prepare:

- **A scope:** the campaign, workflow, content outputs or chatbot conversations included in the first stage.
- **Access and ownership details:** which accounts are needed, who owns them and which third-party providers are involved.
- **An approval list:** the prices, claims, answers, creative or messages that your team needs to approve.
- **A measurement plan:** the baseline and the main result to watch, such as qualified enquiries, response time or hours saved.
- **A handover point:** when automation must stop and a person should take over.
- **A cost breakdown:** our scope and any separate software, messaging or advertising charges.

This gives you a chance to correct the plan before customers see it. It also gives both teams the same basis for the first review, instead of judging a new AI tool by vague impressions.`,
    },
    {
      title: "Privacy, accuracy and brand safety",
      body: `We are careful with AI tools:

- Customer data is only used with appropriate permission and platform settings.
- No confidential business information is pasted into public tools without your approval.
- Every factual claim, price and offer is checked by a person.
- Chatbots hand over to a human for complaints, payments and complex questions.
- We do not produce fake reviews, fake testimonials or misleading AI images.

These rules protect your reputation and your customers.`,
    },
    {
      title: "Who our AI marketing services suit",
      body: `- SMEs that want more output without hiring a bigger team.
- Businesses with many repeated customer questions on WhatsApp or Messenger.
- E-commerce stores that need product content and ad variations.
- Education, real estate and service businesses that rely on fast lead follow-up.
- Brands that want clearer, more accurate representation in AI assistant answers.

If you are starting from zero, we may recommend building your basic digital presence first with our [digital marketing services](/digital-marketing-services-sri-lanka), then adding AI where it helps. If your main need is conventional search traffic rather than AI-assisted campaign management, our [SEO services](/seo-services-sri-lanka) are the more direct starting point.`,
    },
    {
      title: "Pricing and tool costs",
      body: `AI marketing work is priced by scope: ad management, content volume, chatbot setup, integrations and ongoing support. Some tools also have their own subscription, message or platform charges, which we explain before you commit.

Prices are provided on request after we understand your goal. Your proposal should separate our work from third-party costs so you can see what you are paying for. You can start with one focused project rather than committing to every service on this page.`,
    },
    {
      title: "Tell us what you want AI to improve",
      body: `Send your business type and one current problem—for example, “We miss WhatsApp enquiries after 6pm” or “We need more course enquiries for our next intake.” We will use that to suggest the most relevant service, the information needed for a quote and a sensible first step.`,
    },
  ],
  faqs: [
    { question: "What is AI marketing?", answer: "AI marketing is the use of artificial intelligence tools to plan, create, run and measure marketing, such as AI-assisted ads, human-reviewed content, chatbots and analytics." },
    { question: "How do I use AI for marketing in my business?", answer: "Start with one measurable problem: lead generation, response time, content production or reporting. Choose a small project, record your current baseline and compare the result after launch. Our team can help you select and set up that first project." },
    { question: "Will AI replace my marketing team?", answer: "No. AI can speed up repeated tasks, but strategy, local understanding, fact-checking and customer care still need people." },
    { question: "Is AI-written content bad for SEO?", answer: "Google focuses on whether content is helpful and reliable rather than simply how a draft was produced. AI-assisted drafts still need original value, accurate information and human editing. Generic unedited content is unlikely to serve your customers well." },
    { question: "Can AI marketing work in Sinhala and Tamil?", answer: "Yes, with care. AI tools can help with drafts and translation, but fluent reviewers should check the final language, meaning and tone." },
    { question: "What is the difference between AI marketing and AI visibility?", answer: "AI marketing uses AI tools to support your marketing work. AI visibility concerns how AI assistants describe and reference your business. AEO and GEO are specialist parts of that visibility work." },
    { question: "Do I need expensive software?", answer: "Not always. Some AI features are built into advertising and business tools you may already use. Any additional subscription, messaging or platform costs should be explained before you start." },
    { question: "Is my customer data safe?", answer: "We use customer data only with appropriate permission and settings, and avoid putting confidential information into public AI tools. The exact setup and access controls are agreed for your project." },
    { question: "Where should a small business start with AI?", answer: "Start with the bottleneck that costs you the most opportunities. That may be an AI-assisted lead campaign, a simple WhatsApp response flow or a faster content process—not necessarily a chatbot or a new subscription." },
    { question: "Can you guarantee more sales with AI?", answer: "No responsible provider can guarantee sales. We can define a measurable starting point, set up the work carefully and report what changes. Your offer, market, budget, website and follow-up also affect results." },
  ],
  formTitle: "Get your AI marketing starter plan",
  submit: "Get my plan on WhatsApp",
  companyLabel: "Business name",
  fields: [
    { key: "interest", label: "What would you like AI to improve?", type: "multi", options: ["Leads and sales", "WhatsApp replies", "Content and video", "AI search visibility", "Reporting", "Not sure yet"] },
    { key: "industry", label: "Industry", type: "text" },
    { key: "bottleneck", label: "Your biggest marketing bottleneck", type: "text" },
  ],
  pendingLinks: [],
};
