import { describe, expect, it } from "vitest";
import { isCareerPage } from "@/lib/careerPages";

describe("career pages hide the floating WhatsApp and Call buttons", () => {
  it.each([
    "/careers",
    "/careers/",
    "/careers/graphic-designer-jobs-sri-lanka",
    "/careers/video-editor-jobs-sri-lanka",
    "/careers/telesales-executive-jobs-sri-lanka",
    "/blog/digital-marketing-jobs-sri-lanka",
  ])("hides it on %s", (path) => {
    expect(isCareerPage(path)).toBe(true);
  });

  it.each([
    "/",
    "/event-management-sri-lanka",
    "/blog/event-budget-planning-sri-lanka",
    "/digital-marketing-faq-sri-lanka",
    "/launch-campaigns-sri-lanka",
    "/admin/inquiries",
  ])("keeps it on %s", (path) => {
    expect(isCareerPage(path)).toBe(false);
  });
});
