import { useEffect, useRef } from "react";
import SEOHead from "@/components/SEOHead";
import { launchCampaignsHtml } from "@/data/launchCampaignsHtml";
import "@/styles/launch-campaigns.css";
import { launchCampaignsSchema } from "@/lib/launchCampaignsSeo";

const TITLE = "Launch & Awareness Campaigns + Event Management Sri Lanka | Cypher Digital";
const DESCRIPTION =
  "Product launches, showroom openings, open days, graduations and big announcements. Cypher Digital creates huge reach in days, with campaign-only and campaign + event packages across Sri Lanka.";

const LaunchCampaignsSriLanka = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let schema = document.querySelector("script[data-launch-campaigns-schema]") as HTMLScriptElement | null;
    if (!schema) {
      schema = document.createElement("script");
      schema.type = "application/ld+json";
      schema.setAttribute("data-launch-campaigns-schema", "");
      document.head.appendChild(schema);
    }
    schema.text = JSON.stringify(launchCampaignsSchema());
    return () => { schema?.remove(); };
  }, []);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const words = ["product launch.", "showroom opening.", "open day.", "graduation.", "big sale.", "new branch.", "grand opening."];
    const el = root.querySelector<HTMLElement>("#rot");
    let i = 0;
    let timer: number | undefined;
    const timeouts: number[] = [];
    if (el && !reduce) {
      timer = window.setInterval(() => {
        el.classList.add("out");
        timeouts.push(window.setTimeout(() => { i = (i + 1) % words.length; el.textContent = words[i]; el.classList.remove("out"); }, 350));
      }, 2400);
    }
    let io: IntersectionObserver | undefined;
    if (!reduce && "IntersectionObserver" in window) {
      const items = root.querySelectorAll<HTMLElement>(".oc,.opt,.pk,.st,details,.where,.final,.center,.pk-label");
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io?.unobserve(e.target); } });
      }, { threshold: 0.12 });
      items.forEach((n, k) => { n.classList.add("reveal"); n.style.transitionDelay = (k % 4) * 70 + "ms"; io!.observe(n); });
    }
    return () => { if (timer) clearInterval(timer); timeouts.forEach(clearTimeout); io?.disconnect(); };
  }, []);

  return (
    <>
      <SEOHead title={TITLE} description={DESCRIPTION} canonical="https://cypherdigital.lk/launch-campaigns-sri-lanka" />
      <div className="launch-page">
        <main ref={ref} dangerouslySetInnerHTML={{ __html: launchCampaignsHtml }} />
      </div>
    </>
  );
};

export default LaunchCampaignsSriLanka;
