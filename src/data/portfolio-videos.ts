export interface PortfolioVideo {
  id: string;
  title: string;
  category: string;
  watchUrl: string;
}

/**
 * Owner-supplied Cypher Digital YouTube videos for selected public portfolio sections.
 * Keep this separate from the shared work-samples dataset so unrelated service pages
 * do not change when these highlights are added or replaced.
 */
export const portfolioVideos: PortfolioVideo[] = [
  {
    id: "oJ8YLiLb8Zw",
    title: "John Keells Group transportation sector shoot",
    category: "Corporate campaign · Behind the scenes",
    watchUrl: "https://youtu.be/oJ8YLiLb8Zw",
  },
  {
    id: "DQ-R-gy97nY",
    title: "Social media content creation in action",
    category: "Content production · Behind the scenes",
    watchUrl: "https://youtu.be/DQ-R-gy97nY",
  },
  {
    id: "xCtKXH2HJR8",
    title: "Behind the lens of a fashion collection shoot",
    category: "Fashion campaign · Behind the scenes",
    watchUrl: "https://youtu.be/xCtKXH2HJR8",
  },
];
