import type { Plugin } from "vite";
import { seoAeoPages } from "../src/data/seoAeoPages";
import { seoAeoHtml } from "./seo-aeo-html";

export function seoAeoPrerender(): Plugin {
  return {
    name: "seo-aeo-only-prerender",
    enforce: "post",
    transformIndexHtml: { order: "post", handler: (html, context) => seoAeoHtml(html, context.originalUrl ?? context.path) },
    generateBundle: { order: "post", handler(_options, bundle) {
      if (seoAeoPages.length > 7) throw new Error("SEO/AI search page limit exceeded");
      const index = bundle["index.html"];
      if (!index || index.type !== "asset" || typeof index.source !== "string") throw new Error("Missing compiled HTML for SEO/AI search pages");
      for (const page of seoAeoPages) this.emitFile({ type: "asset", fileName: `${page.path.slice(1)}/index.html`, source: seoAeoHtml(index.source, page.path) });
    } },
  };
}
