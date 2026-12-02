import BuildPackPageLayout from "@/components/BuildPackPageLayout";
import { seoAeoPages } from "@/data/seoAeoPages";

export default function SeoAeoPage({ path }: { path: string }) {
  const page = seoAeoPages.find(entry => entry.path === path);
  if (!page) return null;
  return <BuildPackPageLayout page={page} />;
}
