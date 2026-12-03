export interface PortfolioVideo {
  id: string;
  title: string;
  category: string;
  watchUrl: string;
}

/**
 * Owner-supplied Cypher Digital YouTube videos shared by public portfolio sections.
 * Keep highlights separate from the older work-samples dataset so existing samples
 * remain intact when these videos are added or replaced.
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
