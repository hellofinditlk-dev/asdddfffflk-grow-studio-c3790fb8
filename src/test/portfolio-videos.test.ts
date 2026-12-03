import { describe, expect, it } from "vitest";
import { portfolioVideos } from "@/data/portfolio-videos";

const suppliedVideos = [
  ["oJ8YLiLb8Zw", "John Keells Group transportation sector shoot"],
  ["DQ-R-gy97nY", "Social media content creation in action"],
  ["xCtKXH2HJR8", "Behind the lens of a fashion collection shoot"],
] as const;

describe("owner-supplied portfolio videos", () => {
  it.each(suppliedVideos)("includes YouTube video %s with its descriptive title", (id, title) => {
    expect(portfolioVideos).toContainEqual({
      id,
      title,
      category: expect.stringContaining("Behind the scenes"),
      watchUrl: `https://youtu.be/${id}`,
    });
  });

  it("contains only the three supplied videos without duplicates", () => {
    expect(portfolioVideos).toHaveLength(3);
    expect(new Set(portfolioVideos.map((video) => video.id)).size).toBe(3);
  });
});
