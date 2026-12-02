import type { BuildPackPage } from "@/data/buildPackPages";
import { seoConsultantPage } from "./seoAeo/consultant";
import { seoCompanyPage } from "./seoAeo/company";
import { aeoServicesPage } from "./seoAeo/aeo";
import { geoPage } from "./seoAeo/geo";
import { seoAuditPage } from "./seoAeo/audit";
import { localSeoPage } from "./seoAeo/local";
import { aeoSeoGeoGuidePage } from "./seoAeo/guide";
import { seoAeoExtraSections } from "./seoAeo/extra";

const withExtras = (page: BuildPackPage): BuildPackPage => {
  const extra = seoAeoExtraSections[page.id] ?? [];
  return { ...page, sections: [...page.sections.slice(0, -1), ...extra, ...page.sections.slice(-1)] };
};

/** SEO and AI search page set (owner-approved 2026-12-02); rendered with the build-pack layout. */
export const seoAeoPages: BuildPackPage[] = [seoConsultantPage, seoCompanyPage, aeoServicesPage, geoPage, seoAuditPage, localSeoPage, aeoSeoGeoGuidePage].map(withExtras);
export const seoAeoPaths = seoAeoPages.map(page => page.path);
