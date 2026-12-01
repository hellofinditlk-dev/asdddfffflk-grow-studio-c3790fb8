import { Fragment, useEffect } from "react";
import { Link } from "react-router-dom";
import { Bot, CheckCircle2, MessageCircle, MessagesSquare, Search, Sparkles } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import ChatgptAdsInquiryForm from "@/components/ChatgptAdsInquiryForm";
import { Button } from "@/components/ui/button";
import {
  CHATGPT_ADS_CANONICAL, CHATGPT_ADS_DESCRIPTION, CHATGPT_ADS_TITLE,
  chatgptAdsComparison, chatgptAdsCopy, chatgptAdsFaqs, chatgptAdsIndustries, chatgptAdsPackages, chatgptAdsSchema, chatgptAdsSteps,
} from "@/data/chatgptAds";
import { useWhatsappNumber } from "@/lib/whatsapp";

function LinkedText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return <>{parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <Link key={i} to={m[2]} className="text-primary font-semibold hover:underline">{m[1]}</Link> : <Fragment key={i}>{part}</Fragment>;
  })}</>;
}

function ChatgptAdsHead() {
  useEffect(() => {
    let schema = document.querySelector("script[data-chatgpt-ads-schema]") as HTMLScriptElement | null;
    if (!schema) {
      schema = document.createElement("script");
      schema.type = "application/ld+json";
      schema.setAttribute("data-chatgpt-ads-schema", "");
      document.head.appendChild(schema);
    }
    schema.text = JSON.stringify(chatgptAdsSchema());
    return () => { schema?.remove(); };
  }, []);
  return <SEOHead title={CHATGPT_ADS_TITLE} description={CHATGPT_ADS_DESCRIPTION} canonical={CHATGPT_ADS_CANONICAL} />;
}

const section = "py-14 md:py-20";
const container = "container mx-auto px-4 max-w-6xl";
const narrow = "container mx-auto px-4 max-w-3xl";
const h2 = "font-heading text-2xl md:text-3xl font-extrabold mb-6";
const Paras = ({ items }: { items: string[] }) => <div className="space-y-4 text-muted-foreground leading-relaxed">{items.map((p) => <p key={p}><LinkedText text={p} /></p>)}</div>;

export default function ChatgptAdsSriLanka() {
  const number = useWhatsappNumber();
  const waHref = `https://wa.me/${number}?text=${encodeURIComponent("Hi Cypher Digital, I'd like to know about ChatGPT ads for my business.")}`;
  const c = chatgptAdsCopy;

  return (
    <div className="bg-background">
      <ChatgptAdsHead />
      <PageBreadcrumb items={[{ label: "Services" }, { label: "ChatGPT Ads" }]} />

      <section className="section-dark overflow-hidden">
        <div className={`${container} grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center py-14 md:py-20`}>
          <div>
            <h1 className="font-heading text-3xl md:text-5xl font-extrabold leading-tight mb-5">{c.h1}</h1>
            <p className="text-lg md:text-xl font-semibold leading-relaxed mb-5">{c.heroLead}</p>
            <div className="space-y-4 text-sm md:text-base leading-relaxed opacity-80">{c.heroParagraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Button asChild size="lg" className="bg-cta text-cta-foreground hover:bg-cta/90 border-none font-semibold"><a href="#chatgpt-ads-quote">Get a ChatGPT ads quote</a></Button>
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 border-none font-semibold">
                <a href={waHref} target="_blank" rel="noopener noreferrer" data-cta-placement="ChatGPT ads hero"><MessageCircle className="w-4 h-4" /> WhatsApp us</a>
              </Button>
            </div>
          </div>
          <div className="hidden lg:grid grid-cols-2 gap-4 min-h-[320px]" aria-hidden="true">
            {[Bot, MessagesSquare, Search, Sparkles].map((Icon, i) => (
              <div key={i} className="rounded-3xl border border-background/15 bg-background/5 flex items-center justify-center"><Icon className="w-16 h-16 text-background/70" strokeWidth={1.25} /></div>
            ))}
          </div>
        </div>
      </section>

      <section className={section}><div className={narrow}><h2 className={h2}>{c.whatTitle}</h2><Paras items={c.what} /></div></section>

      <section className={`${section} bg-secondary/50 border-y border-border`}><div className={narrow}><h2 className={h2}>{c.whyTitle}</h2><Paras items={c.why} /></div></section>

      <section className={section}><div className={narrow}><h2 className={h2}>{c.availabilityTitle}</h2><Paras items={c.availability} /></div></section>

      <section className={`${section} bg-secondary/50 border-y border-border`}>
        <div className={container}>
          <h2 className={h2}>{c.compareTitle}</h2>
          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[760px] text-sm">
              <thead className="bg-secondary/70"><tr><th className="text-left p-4 font-heading"></th><th className="text-left p-4 font-heading">ChatGPT Ads</th><th className="text-left p-4 font-heading">Google Ads</th><th className="text-left p-4 font-heading">Meta Ads</th></tr></thead>
              <tbody>{chatgptAdsComparison.map((r) => (
                <tr key={r.label} className="border-t border-border align-top"><th className="text-left p-4 font-semibold">{r.label}</th><td className="p-4 text-muted-foreground">{r.chatgpt}</td><td className="p-4 text-muted-foreground">{r.google}</td><td className="p-4 text-muted-foreground">{r.meta}</td></tr>
              ))}</tbody>
            </table>
          </div>
          <p className="mt-6 text-muted-foreground leading-relaxed"><LinkedText text={c.compareOutro} /></p>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <h2 className={h2}>{c.serviceTitle}</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{chatgptAdsSteps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="font-heading text-sm font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-heading text-lg font-bold mt-3 mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
            </li>
          ))}</ol>
        </div>
      </section>

      <section className={`${section} section-dark`}><div className={narrow}><h2 className={h2}>{c.organicTitle}</h2><div className="space-y-4 leading-relaxed opacity-90">{c.organic.map((p) => <p key={p}><LinkedText text={p} /></p>)}</div></div></section>

      <section className={section}>
        <div className={narrow}>
          <h2 className={h2}>{c.industriesTitle}</h2>
          <ul className="space-y-3">{chatgptAdsIndustries.map((t) => (
            <li key={t} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm leading-relaxed"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /><span><LinkedText text={t} /></span></li>
          ))}</ul>
        </div>
      </section>

      <section className={`${section} bg-secondary/50 border-y border-border`}>
        <div className={container}>
          <h2 className={h2}>{c.packagesTitle}</h2>
          <div className="grid md:grid-cols-3 gap-4">{chatgptAdsPackages.map((p) => (
            <article key={p.name} className="rounded-2xl border border-border bg-card p-6 flex flex-col">
              <h3 className="font-heading text-lg font-bold mb-1">{p.name}</h3>
              <p className="text-xs font-semibold text-primary mb-3">{p.bestFor}</p>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{p.includes}</p>
              <p className="font-heading font-bold mt-4">{p.price}</p>
            </article>
          ))}</div>
          <p className="mt-6 text-muted-foreground leading-relaxed">{c.packagesNote}</p>
        </div>
      </section>

      <section className={section} id="frequently-asked-questions">
        <div className={narrow}>
          <h2 className={h2}>Frequently asked questions</h2>
          <div className="space-y-3">{chatgptAdsFaqs.map((f) => (
            <details key={f.question} className="group rounded-xl border border-border bg-card p-5">
              <summary className="cursor-pointer list-none font-semibold flex justify-between gap-4">{f.question}<span className="text-primary group-open:rotate-45 transition-transform">+</span></summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.answer}</p>
            </details>
          ))}</div>
        </div>
      </section>

      <section id="chatgpt-ads-quote" className={`${section} bg-secondary/50 border-t border-border scroll-mt-24`}>
        <div className={`${container} grid lg:grid-cols-[0.75fr_1.25fr] gap-10 items-start`}>
          <div><h2 className={h2}>{c.formTitle}</h2><p className="text-muted-foreground leading-relaxed">{c.formIntro}</p></div>
          <div className="rounded-2xl border border-border bg-card p-5 md:p-7"><ChatgptAdsInquiryForm /></div>
        </div>
      </section>
    </div>
  );
}
