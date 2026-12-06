import type { Plugin } from "vite";
import { createServer } from "vite";
import fs from "node:fs";
import path from "node:path";
import { moneyPageHtml } from "./money-pages-html";

const MAX_PAGES = 24;

export function moneyPagesPrerender(): Plugin {
  let outDir = "dist";
  let root = process.cwd();
  let isBuild = false;
  return {
    name: "money-pages-prerender",
    apply: "build",
    configResolved(config) { outDir = path.resolve(config.root, config.build.outDir); root = config.root; isBuild = !config.build.ssr; },
    async closeBundle() {
      if (!isBuild) return;
      const server = await createServer({
        root, configFile: false, logLevel: "error", appType: "custom",
        server: { middlewareMode: true, hmr: false },
        resolve: { alias: { "@": path.resolve(root, "src") } },
        esbuild: { jsx: "automatic" },
        ssr: { noExternal: [/^(?!react$|react-dom|react\/|react-router|@remix-run|@tanstack)/] },
      });
      try {
        const mod = await server.ssrLoadModule("/src/ssr/moneyPages.tsx");
        const routes = Object.keys(mod.moneyPageRoutes);
        if (routes.length > MAX_PAGES) throw new Error("Money page prerender limit exceeded");
        const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
        for (const route of routes) {
          const file = path.join(outDir, route === "/" ? "home" : route.slice(1), "index.html");
          fs.mkdirSync(path.dirname(file), { recursive: true });
          fs.writeFileSync(file, moneyPageHtml(template, mod.renderMoneyPage(route)));
        }
      } finally { await server.close(); }
    },
  };
}
