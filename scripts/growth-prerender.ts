import type { Plugin } from "vite";
import { growthPages } from "../src/data/growthPages";
import { growthHtml } from "./growth-html";

export function growthPrerender(): Plugin {
  return {
    name: "growth-only-prerender",
    enforce: "post",
    transformIndexHtml: { order: "post", handler: (html, context) => growthHtml(html, context.originalUrl ?? context.path) },
    generateBundle: { order: "post", handler(_options, bundle) {
      if (growthPages.length > 10) throw new Error("Growth page limit exceeded");
      const index = bundle["index.html"];
      if (!index || index.type !== "asset" || typeof index.source !== "string") throw new Error("Missing compiled HTML for growth pages");
      for (const page of growthPages) this.emitFile({ type: "asset", fileName: `${page.path.slice(1)}/index.html`, source: growthHtml(index.source, page.path) });
    } },
  };
}
