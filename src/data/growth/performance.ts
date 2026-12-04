import type { BuildPackPage } from "../buildPackPages";

export const performanceMarketingPage: BuildPackPage = {
  id: "growth-02",
  path: "/performance-marketing-sri-lanka",
  component: "PerformanceMarketingSriLanka",
  title: "Performance Marketing Sri Lanka | Results-Focused Ad Campaigns",
  description: "Performance marketing in Sri Lanka: Google, Meta and TikTok campaigns managed against cost per lead, cost per sale and return on ad spend, with clear tracking.",
  breadcrumb: "Performance Marketing",
  service: "performance marketing",
  hero: {
    title: "Performance Marketing in Sri Lanka: Pay Attention to Results, Not Reach",
    body: `**Campaigns planned, measured and improved around enquiries, sales and return on ad spend.**

Performance marketing means every campaign has a measurable business result attached to it: a lead, a booking, a WhatsApp enquiry or a sale. Cypher Digital runs performance marketing for Sri Lankan businesses across Google, Meta, TikTok and YouTube, with tracking set up first, budgets moved to what works, and a monthly report built around cost per result instead of likes and impressions.`,
  },
  cta: "Book a results review",
  sections: [
    {
      title: "What is performance marketing?",
      body: `Performance marketing is a way of running digital advertising where success is measured by specific actions customers take. Instead of asking "how many people saw our ad?", the question becomes "how many enquiries did we get, what did each one cost, and how many became paying customers?".

It has three parts:

- **Clear target actions.** For example, form leads, calls, WhatsApp chats, purchases or app installs.
- **Tracking.** Pixels, conversion tags, call tracking and CRM data that show which ad produced which result.
- **Continuous optimisation.** Budget is moved away from weak campaigns and into the ones with the best cost per result.

Brand awareness still matters, but in performance marketing it is planned as part of a funnel and judged by how it helps conversions later.`,
    },
    {
      title: "Channels we use",
      body: `**Google Search and Performance Max**
Reach people who are already searching for your product or service. Often the highest-intent leads. See our [Google Ads management](/google-ads-sri-lanka).

**Meta: Facebook, Instagram and WhatsApp**
Create demand and collect leads from people who match your customer profile. See our [Facebook ads service](/facebook-ads-sri-lanka).

**TikTok**
Lower-cost reach with younger audiences, useful for products and offers that work in short video. See [TikTok ads](/tiktok-ads-sri-lanka).

**YouTube**
Video ads that build consideration and can be retargeted later.

**Remarketing**
Ads that bring back website visitors and past enquirers. See [Google remarketing](/google-remarketing-sri-lanka).

We do not use every channel for every client. We choose the one or two most likely to give a good cost per result first, then expand.`,
    },
    {
      title: "Metrics that matter",
      body: `We agree your key numbers before launch, so everyone judges the campaign the same way:

- **Cost per lead (CPL):** ad spend divided by the number of enquiries.
- **Cost per acquisition (CPA):** ad spend divided by the number of paying customers.
- **Return on ad spend (ROAS):** revenue from ads divided by ad spend, for e-commerce and trackable sales.
- **Lead-to-customer rate:** the share of leads that become customers, which shows lead quality.
- **Customer lifetime value:** how much a customer is worth over time, which tells us how much you can afford to pay for one.

Clicks, reach and engagement are tracked too, but only as early signals. A campaign with cheap clicks and no enquiries is not performing.`,
    },
    {
      title: "Tracking comes first",
      body: `Most underperforming ad accounts we review in Sri Lanka have a tracking problem before they have an ad problem. Without accurate tracking, ad platforms optimise for the wrong people and you cannot tell which campaign is worth paying for.

Before scaling spend, we set up or fix:

- Google Analytics 4 events and key events.
- Google Ads conversion tracking, including calls and form submissions.
- Meta pixel and Conversions API.
- WhatsApp click and chat tracking.
- UTM tags on every link, so traffic sources are clear.
- A simple lead sheet or CRM connection to record which leads became customers.

This is also why landing pages matter. A fast, clear [landing page](/landing-page-design-sri-lanka) can lower your cost per lead without changing the ads at all.`,
    },
    {
      title: "Our performance marketing process",
      body: `1. **Results review.** We look at your past campaigns, tracking, website and sales process.
2. **Targets.** We agree realistic cost per lead or ROAS targets based on your margins.
3. **Plan.** Channels, budget split, offers, audiences and creative.
4. **Build.** Tracking, landing pages, campaigns and ads.
5. **Launch and learn.** The first weeks are for testing; we expect to cut some ads quickly.
6. **Optimise.** Weekly changes to bids, audiences, creative and budget.
7. **Report.** A monthly report with cost per result, lead quality and next steps.`,
    },
    {
      title: "Lead quality, not only lead volume",
      body: `Cheap leads are not always good leads. A form that asks for nothing can bring many enquiries from people who never answer the phone. We work with you on lead quality by:

- Adding qualifying questions to lead forms when volume is high but quality is low.
- Sending ad platforms feedback about which leads became customers.
- Testing WhatsApp ads against forms to see which brings better conversations.
- Making sure leads are contacted quickly. Our [lead follow-up service](/lead-follow-up-services-sri-lanka) can handle this for you.

If you need a steady flow of enquiries for a specific offer, our [lead generation campaigns](/lead-generation-campaigns-sri-lanka) package is built around that goal.`,
    },
    {
      title: "Who performance marketing suits",
      body: `Performance marketing works best when a business can handle more customers and can measure what happens after an enquiry. It suits:

- Education institutes and tuition classes during intakes.
- Real estate developers and agents.
- E-commerce stores with trackable online sales.
- Clinics, salons and service businesses that take bookings.
- Car dealers, finance and insurance providers, within platform rules.
- B2B companies looking for qualified meetings.

If your goal is mainly brand building, a mixed plan with awareness and performance campaigns is usually better. Our [digital marketing services](/digital-marketing-services-sri-lanka) cover both.`,
    },
    {
      title: "Budget and fees",
      body: `Your ad budget is paid directly to each platform from your own accounts. Our management fee is separate and depends on the number of channels, campaigns and creative needed. We do not promise a fixed number of leads, because results depend on your offer, market and sales follow-up, but we do commit to clear targets, honest reporting and steady improvement. Send your details for a quote.`,
    },
    {
      title: "Book a results review",
      body: `Tell us what you are spending now, where, and what results you are getting. We will review your accounts and tracking and reply with the three changes we would make first. You can use the review even if you choose not to work with us.`,
    },
  ],
  faqs: [
    { question: "What is performance marketing?", answer: "It is digital advertising where campaigns are planned and judged by measurable results such as leads, calls, WhatsApp enquiries or sales, rather than reach alone." },
    { question: "Is performance marketing the same as paid ads?", answer: "It uses paid ads, but adds clear targets, tracking and continuous optimisation around cost per result. Running ads without those is not really performance marketing." },
    { question: "Which channel is best for performance marketing in Sri Lanka?", answer: "It depends on your product. Google Search usually brings the highest-intent leads, while Meta and TikTok are often cheaper for creating demand. Many businesses use both." },
    { question: "Do you guarantee a number of leads?", answer: "No honest agency can guarantee results, because they depend on your offer, market and follow-up. We agree realistic targets and report clearly against them." },
    { question: "What is a good cost per lead?", answer: "It varies widely by industry and product price. We calculate a target from your margins and customer value, so you know what you can afford to pay." },
    { question: "Do I need a website?", answer: "Not always. Lead forms and WhatsApp ads can work without one, but a fast landing page usually improves both lead quality and tracking." },
    { question: "How soon will I see results?", answer: "Campaigns can bring enquiries in the first week. Costs usually become stable after three to six weeks of testing and optimisation." },
    { question: "Who owns the ad accounts and data?", answer: "You do. We work inside your own Google, Meta and TikTok accounts with partner access." },
  ],
  formTitle: "Book a results review",
  submit: "Request my results review",
  companyLabel: "Business name",
  fields: [
    { key: "channels", label: "Channels you use now", type: "multi", options: ["Google Ads", "Facebook / Instagram", "TikTok", "YouTube", "None yet"] },
    { key: "spend", label: "Current monthly ad spend (LKR)", type: "text" },
    { key: "goal", label: "Main result you want", type: "select", options: ["Leads", "Sales", "Bookings", "WhatsApp enquiries", "App installs"] },
  ],
  pendingLinks: [],
};
