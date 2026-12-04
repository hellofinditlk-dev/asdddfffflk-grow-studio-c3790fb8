import type { BuildPackPage } from "../buildPackPages";

export const videoEditingPage: BuildPackPage = {
  id: "growth-07",
  path: "/video-editing-services-sri-lanka",
  component: "VideoEditingServicesSriLanka",
  title: "Video Editing Services Sri Lanka | Reels, Ads & YouTube Editing",
  description: "Video editing services in Sri Lanka: send your footage and get edited Reels, TikToks, ads, YouTube videos and event highlights with captions, music and colour.",
  breadcrumb: "Video Editing Services",
  service: "video editing services",
  hero: {
    title: "Video Editing Services in Sri Lanka: Send Your Footage, Get Ready-to-Post Videos",
    body: `**Professional editing for footage you already have, from phone clips to full shoots.**

Many businesses already film plenty of video: products, events, staff, customers and behind-the-scenes moments. What they lack is time to turn those clips into videos people actually watch. Cypher Digital's video editing services take your raw footage and deliver short-form Reels and TikToks, ads, YouTube videos and event highlights, with hooks, captions, music, colour correction and the right sizes for every platform.`,
  },
  cta: "Send your footage",
  sections: [
    {
      title: "Editing only, or full production",
      body: `This service is for businesses that already have footage, or can film on a phone, and need editing done well.

- If you need us to plan and film for you, see our [video production service](/video-production-sri-lanka).
- If you want a regular monthly supply of short-form videos including ideas and filming, see [Reel creation](/reel-creation-sri-lanka).
- If you have no footage at all, [AI video production](/ai-video-production-sri-lanka) or [motion graphics](/motion-graphics-sri-lanka) can create video from scratch.

Many clients mix these: we film the big shoots, and they send everyday phone clips for us to edit in between.`,
    },
    {
      title: "What we edit",
      body: `**Reels, TikToks and Shorts**
Vertical 9:16 videos with a strong opening, on-screen text, captions and trending-style pacing.

**Video ads**
Short ad versions for Meta, TikTok and YouTube, with several hooks and lengths for testing.

**YouTube videos**
Longer edits with intros, chapters, b-roll, graphics and end screens.

**Event highlights**
Launches, conferences, weddings and corporate events cut into a highlight film plus short social clips.

**Podcasts and interviews**
Multi-camera edits and short clips for social media.

**Product videos**
Clean product showcases for websites, catalogues and online stores.

**Corporate and training videos**
Clear, branded edits for internal and client communication.

**Testimonials**
Real customer interviews edited into short, honest stories.`,
    },
    {
      title: "What is included in an edit",
      body: `- Selecting the best takes and cutting out dead space.
- A strong first few seconds to stop the scroll.
- Captions and subtitles in English, Sinhala or Tamil.
- On-screen text, titles and lower thirds in your brand style.
- Licensed or royalty-free music and sound effects.
- Colour correction and basic grading.
- Audio clean-up and levelling.
- Logo, end card and call to action.
- Exports in 9:16, 1:1, 4:5 and 16:9 as needed.`,
    },
    {
      title: "How it works",
      body: `1. **Brief.** Tell us the goal of the video, where it will be posted and any style references.
2. **Upload.** Share your footage through Google Drive, WeTransfer or a similar link.
3. **First edit.** We deliver a first version for review.
4. **Feedback.** You request changes in one consolidated list.
5. **Final delivery.** Final files in all requested sizes, ready to post.

For ongoing work, we set up a shared folder so your team can drop new clips each week.`,
    },
    {
      title: "Tips for filming footage we can edit well",
      body: `You do not need expensive equipment. A recent smartphone is enough for most social content. To get the best results:

- **Film vertically** for Reels and TikTok, horizontally for YouTube.
- **Use good light.** Face a window or film outdoors in shade.
- **Get clean sound.** A small clip-on microphone makes a big difference for speaking videos.
- **Hold steady.** Lean on something or use a cheap tripod.
- **Film more than you need.** Several takes and extra close-ups give us options.
- **Capture b-roll.** Hands, products, the shop front, customers (with permission).`,
    },
    {
      title: "Editing for results, not just looks",
      body: `A beautiful video that nobody watches does not help your business. We edit with platform behaviour in mind:

- The hook appears in the first seconds.
- Important text sits inside the safe areas so platform buttons do not cover it.
- Videos work with sound off, using captions.
- There is one clear call to action, such as "Message us on WhatsApp".
- Ad versions are made in several lengths so you can test what works.

If you want us to run the edited videos as ads, our [social media advertising team](/social-media-advertising-sri-lanka) can launch and manage them.`,
    },
    {
      title: "Turnaround",
      body: `Turnaround depends on the length of footage, the number of videos and how complex the edit is. Short social edits are usually much faster than long YouTube or event films. We confirm the delivery date in your quote, and offer priority turnaround when your deadline is tight.`,
    },
    {
      title: "Pricing",
      body: `Pricing depends on video length, footage volume, graphics, languages and number of revisions. You can order single videos or a monthly editing package for regular content. Send your details for a quote.`,
    },
    {
      title: "Send your footage",
      body: `Tell us what videos you need and roughly how much footage you have. We will suggest the best format for each platform and send a quote.`,
    },
  ],
  faqs: [
    { question: "Can you edit videos filmed on a phone?", answer: "Yes. Most social media content is filmed on phones. Good light and clean sound matter more than the camera." },
    { question: "Do you add Sinhala or Tamil subtitles?", answer: "Yes. We add captions in English, Sinhala or Tamil, and can deliver versions in more than one language." },
    { question: "How do I send you my footage?", answer: "Through Google Drive, WeTransfer, Dropbox or a similar file-sharing link." },
    { question: "What music do you use?", answer: "Licensed or royalty-free music suited to each platform, so your videos are not muted or blocked." },
    { question: "How many revisions are included?", answer: "Each edit includes a round of revisions. We confirm the exact number in your quote." },
    { question: "Can you edit videos for ads?", answer: "Yes. We create ad versions with different hooks and lengths for Meta, TikTok and YouTube." },
    { question: "Can you edit an event video?", answer: "Yes. We edit event highlight films and short clips for social media from your footage or from our own shoot." },
    { question: "Do I get the final files?", answer: "Yes. You receive final exports in all requested sizes, ready to post or share." },
  ],
  formTitle: "Send your footage details",
  submit: "Get my editing quote",
  companyLabel: "Business name",
  fields: [
    { key: "types", label: "Video types", type: "multi", options: ["Reels / TikTok", "Video ads", "YouTube", "Event highlights", "Product videos", "Interviews / podcasts"] },
    { key: "count", label: "Number of videos", type: "number" },
    { key: "footage", label: "Footage link (optional)", type: "url" },
  ],
  pendingLinks: [],
};
