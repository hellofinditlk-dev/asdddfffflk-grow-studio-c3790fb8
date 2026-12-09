import { afterEach, describe, expect, it, vi } from "vitest";
import { loadSignatureLogo, signatureLogoCompatibility, signatureLogoPath } from "../../scripts/signature-logo";

afterEach(() => vi.unstubAllGlobals());

describe("signature logo compatibility", () => {
  it("keeps the exact image path already used in signatures", async () => {
    expect(signatureLogoPath).toBe("/assets/logo-DJLYsmc6.png");
    const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 1]);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(png)));
    const emitFile = vi.fn();
    const hook = signatureLogoCompatibility().buildStart;
    if (typeof hook !== "function") throw new Error("Missing build hook");
    await hook.call({ emitFile } as never, {} as never);
    expect(emitFile).toHaveBeenCalledWith({ type: "asset", fileName: "assets/logo-DJLYsmc6.png", source: png });
  });

  it("rejects HTML so the signature cannot silently receive a fallback page", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("<!doctype html>")));
    await expect(loadSignatureLogo()).rejects.toThrow("not a PNG");
  });

  it("fails visibly when the source image is unavailable", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 404 })));
    await expect(loadSignatureLogo()).rejects.toThrow("404");
  });
});