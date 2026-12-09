import type { Plugin } from "vite";
import signatureLogo from "../src/assets/cypher-digital-signature-logo.png.asset.json";

// This filename is already embedded in sent emails. Never derive it from a build hash.
export const signatureLogoPath = "/assets/logo-DJLYsmc6.png";
const sourceUrl = new URL(signatureLogo.url, "https://asdddfffflk-grow-studio.lovable.app").href;

export async function loadSignatureLogo(): Promise<Uint8Array> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  let response: Response;
  try {
    response = await fetch(sourceUrl, { signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
  if (!response.ok) throw new Error(`Signature logo download failed: ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  const pngHeader = [137, 80, 78, 71, 13, 10, 26, 10];
  if (!pngHeader.every((value, index) => bytes[index] === value)) {
    throw new Error("Signature logo source is not a PNG image");
  }
  return bytes;
}

export function signatureLogoCompatibility(): Plugin {
  return {
    name: "signature-logo-compatibility",
    async buildStart() {
      this.emitFile({
        type: "asset",
        fileName: signatureLogoPath.slice(1),
        source: await loadSignatureLogo(),
      });
    },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (request.url?.split("?")[0] !== signatureLogoPath) return next();
        try {
          const bytes = await loadSignatureLogo();
          response.statusCode = 200;
          response.setHeader("Content-Type", "image/png");
          response.setHeader("Cache-Control", "public, max-age=3600");
          response.end(Buffer.from(bytes));
        } catch (error) {
          next(error);
        }
      });
    },
  };
}