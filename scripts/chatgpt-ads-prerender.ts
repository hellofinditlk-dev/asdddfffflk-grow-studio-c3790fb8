import type { Plugin } from "vite";
import { CHATGPT_ADS_PATH } from "../src/data/chatgptAds";
import { chatgptAdsHtml } from "./chatgpt-ads-html";

export function chatgptAdsPrerender(): Plugin {
  return {
    name: "chatgpt-ads-only-prerender",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler(html, context) {
        return chatgptAdsHtml(html, context.originalUrl ?? context.path);
      },
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const index = bundle["index.html"];
        if (!index || index.type !== "asset" || typeof index.source !== "string") throw new Error("Missing compiled index.html for ChatGPT ads generation");
        this.emitFile({
          type: "asset",
          fileName: `${CHATGPT_ADS_PATH.slice(1)}/index.html`,
          source: chatgptAdsHtml(index.source, CHATGPT_ADS_PATH),
        });
      },
    },
  };
}
