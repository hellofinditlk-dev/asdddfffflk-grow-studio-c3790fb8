import type { Plugin } from "vite";
import { careerArticles } from "../src/data/careerArticles";
import { careerArticlesHtml } from "./career-articles-html";

export function careerArticlesPrerender(): Plugin {
  return {
    name: "career-articles-only-prerender",
    enforce: "post",
    transformIndexHtml: { order: "post", handler(html, context) {
      return careerArticlesHtml(html, context.originalUrl ?? context.path);
    } },
    generateBundle: { order: "post", handler(_options, bundle) {
      const index = bundle["index.html"];
      if (!index || index.type !== "asset" || typeof index.source !== "string") throw new Error("Missing compiled index.html for career article generation");
      for (const a of careerArticles) this.emitFile({ type: "asset", fileName: `blog/${a.slug}/index.html`, source: careerArticlesHtml(index.source, `/blog/${a.slug}`) });
    } },
  };
}
