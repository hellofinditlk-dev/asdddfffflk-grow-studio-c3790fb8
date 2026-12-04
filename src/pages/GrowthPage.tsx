import BuildPackPageLayout from "@/components/BuildPackPageLayout";
import { growthPages } from "@/data/growthPages";

export default function GrowthPage({ path }: { path: string }) {
  const page = growthPages.find(entry => entry.path === path);
  if (!page) return null;
  return <BuildPackPageLayout page={page} />;
}
