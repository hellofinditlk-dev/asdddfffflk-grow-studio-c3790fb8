import type { Plugin } from "vite";
import { LAUNCH_CAMPAIGNS_PATH } from "../src/lib/launchCampaignsSeo";
import { launchCampaignsInitialHtml } from "./launch-campaigns-html";

export function launchCampaignsPrerender(): Plugin {
  return {
    name: "launch-campaigns-only-prerender",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler(html, context) {
        return launchCampaignsInitialHtml(html, context.originalUrl ?? context.path);
      },
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const index = bundle["index.html"];
        if (!index || index.type !== "asset" || typeof index.source !== "string") throw new Error("Missing compiled index.html for launch campaigns generation");
        this.emitFile({
          type: "asset",
          fileName: `${LAUNCH_CAMPAIGNS_PATH.slice(1)}/index.html`,
          source: launchCampaignsInitialHtml(index.source, LAUNCH_CAMPAIGNS_PATH),
        });
      },
    },
  };
}
