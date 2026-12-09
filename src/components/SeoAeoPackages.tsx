import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { seoAeoPackages, seoAeoSixMonthStartingTotal, formatSeoPackagePrice } from "@/data/seoServicesPricing";
import { useWhatsappNumber } from "@/lib/whatsapp";

const benefits = [
  "Be ready when customers ask AI.",
  "Make your expertise easier to discover.",
  "Prepare for Google and AI answers.",
  "Start with a clear monthly plan.",
  "Build your search foundations now.",
];

export default function SeoAeoPackages() {
  const { hash } = useLocation();
  const number = useWhatsappNumber();

  // Wait until the lazily loaded page and the global scroll-to-top effect have mounted.
  useEffect(() => {
    if (hash !== "#pricing") return;
    const frame = requestAnimationFrame(() => document.getElementById("pricing")?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className="mt-12 border-t border-border pt-10" aria-labelledby="seo-aeo-packages-title">
      <p className="flex items-center gap-2 text-sm font-semibold text-primary mb-3">
        <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" /> Google search + AI answers
      </p>
      <h3 id="seo-aeo-packages-title" className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">SEO &amp; AEO Packages</h3>
      <p className="text-muted-foreground leading-relaxed max-w-2xl mb-6">
        Customers can discover businesses through Google and AI answers. Start preparing clear, useful information for both, with a monthly plan matched to your needs.
      </p>
      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
        {benefits.map(benefit => (
          <li key={benefit} className="flex items-start gap-2 text-sm text-foreground">
            <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />{benefit}
          </li>
        ))}
      </ul>
      <div className="grid md:grid-cols-3 gap-4">
        {seoAeoPackages.map(option => (
          <article key={option.id} className={`flex flex-col min-w-0 rounded-lg border p-5 ${option.months ? "border-primary bg-primary/5" : "border-border bg-card"}`}>
            <p className="text-xs font-semibold uppercase text-primary mb-3">{option.months ? "Six-month plan" : "Monthly service"}</p>
            <h4 className="font-heading text-lg font-semibold text-foreground min-h-14 mb-4">{option.name}</h4>
            <p className="text-sm text-muted-foreground">Starting from</p>
            <p className="text-2xl font-bold text-foreground mt-1">{formatSeoPackagePrice(option.amount)}</p>
            <p className="text-sm text-muted-foreground mb-5">per month{option.months ? ` · ${option.months} months` : ""}</p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">{option.description}</p>
            {option.months && (
              <div className="border-t border-border pt-4 mb-5">
                <p className="text-sm font-semibold text-foreground">From {formatSeoPackagePrice(seoAeoSixMonthStartingTotal)} over six months</p>
                <p className="text-xs text-muted-foreground leading-relaxed mt-2">Both services included in that monthly price. No additional consultation fee.</p>
              </div>
            )}
            <Button asChild className="mt-auto bg-cta text-cta-foreground hover:bg-cta/90 border-none whitespace-normal h-auto min-h-11 py-3">
              <a
                href={`https://wa.me/${number}?text=${encodeURIComponent(`Hi, I'd like to discuss the ${option.name}${option.months ? ` (${option.months}-month plan)` : ""}, starting from ${formatSeoPackagePrice(option.amount)} per month. My website is: `)}`}
                target="_blank" rel="noopener noreferrer"
                data-cta-placement={`seo-aeo-package-${option.id}`}
                aria-label={`Discuss my SEO & AEO plan: ${option.name}`}
              >
                Discuss my plan <ArrowRight className="w-4 h-4 shrink-0 ml-2" aria-hidden="true" />
              </a>
            </Button>
          </article>
        ))}
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mt-6">
        These are additional options alongside SEO services from LKR 25,000/month. The six-month term applies to the combined plan; the existing flexible SEO options remain available. Broader AEO implementation and exact deliverables are agreed in your quote. Rankings and inclusion in AI answers cannot be guaranteed.
      </p>
    </div>
  );
}