import { Fragment, useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bot, BrainCircuit, Check, FileText, MessageCircle, Search, Sparkles, Target, Video, WandSparkles } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import BuildPackInquiryForm from "@/components/BuildPackInquiryForm";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { buildPackCanonical, buildPackLinkedRoutes, buildPackSchema, type BuildPackPage } from "@/data/buildPackPages";
import { aiGoalLinks, aiServiceLinks } from "@/data/growth/aiMarketing";
import { growthPages } from "@/data/growthPages";
import { buildPackSectionId } from "@/lib/buildPackMarkdown";

const GOAL_SECTION = "Start with your business goal";
const SERVICE_SECTION = "Choose the right AI service";
const CLOSING_SECTION = "Tell us what you want AI to improve";
const goalIcons = [Target, MessageCircle, Video, Search];
const serviceIcons = [Target, Target, MessageCircle, Search, FileText, Sparkles, Video, WandSparkles, Bot];

function Inline({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(/\[([^\]]+)\]\((\/[^)]+)\)|\*\*([^*]+)\*\*/g)) {
    const index = match.index ?? 0;
    if (index > cursor) nodes.push(text.slice(cursor, index));
    if (match[1] && match[2]) {
      nodes.push(buildPackLinkedRoutes.includes(match[2])
        ? <Link key={index} to={match[2]} className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">{match[1]}</Link>
        : <Fragment key={index}>{match[1]}</Fragment>);
    } else if (match[3]) nodes.push(<strong key={index} className="font-semibold text-foreground"><Inline text={match[3]} /></strong>);
    cursor = index + match[0].length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}

function Body({ text }: { text: string }) {
  return <div className="space-y-5 text-base leading-relaxed text-muted-foreground">{text.split(/\n\n+/).map((block, index) => {
    const button = block.match(/\[Button: ([^\]]+)\]/);
    if (button) return <div key={index} className="space-y-5"><p><Inline text={block.replace(button[0], "").trim()} /></p><Button asChild className="h-auto min-h-11 whitespace-normal border-none bg-cta px-5 text-cta-foreground hover:bg-cta/90"><a href="#quote-form">{button[1]}<ArrowRight aria-hidden="true" /></a></Button></div>;
    const lines = block.split("\n");
    if (lines.every(line => line.startsWith("- "))) return <ul key={index} className="space-y-4">{lines.map((line, i) => <li key={i} className="flex gap-3"><Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" /><span><Inline text={line.slice(2)} /></span></li>)}</ul>;
    if (lines.every(line => /^\d+\. /.test(line))) return <ol key={index} className="space-y-4">{lines.map((line, i) => <li key={i} className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{i + 1}</span><span><Inline text={line.replace(/^\d+\. /, "")} /></span></li>)}</ol>;
    const heading = block.match(/^\*\*([^*]+)\*\*\n([\s\S]+)$/);
    return heading
      ? <div key={index} className="rounded-xl border border-border bg-card p-5"><h3 className="mb-2 text-lg font-semibold text-foreground">{heading[1]}</h3><p><Inline text={heading[2]} /></p></div>
      : <p key={index}><Inline text={block} /></p>;
  })}</div>;
}

function AiMarketingHead({ page }: { page: BuildPackPage }) {
  useEffect(() => {
    const changes: { node: HTMLMetaElement; prior: string | null; created: boolean }[] = [];
    for (const [attr, key, value] of [["property", "og:url", buildPackCanonical(page)], ["property", "og:type", "website"], ["name", "twitter:card", "summary"]]) {
      let node = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      const created = !node;
      const prior = node?.getAttribute("content") ?? null;
      if (!node) { node = document.createElement("meta"); node.setAttribute(attr, key); document.head.appendChild(node); }
      changes.push({ node, prior, created });
      node.content = value;
    }
    const images = Array.from(document.querySelectorAll<HTMLMetaElement>('meta[property^="og:image"], meta[name="twitter:image"]'));
    images.forEach(node => node.remove());
    let schema = document.querySelector<HTMLScriptElement>("script[data-build-pack-schema]");
    if (!schema) { schema = document.createElement("script"); schema.type = "application/ld+json"; schema.dataset.buildPackSchema = ""; document.head.appendChild(schema); }
    schema.textContent = JSON.stringify(buildPackSchema(page));
    const schemaNode = schema;
    return () => {
      schemaNode.remove();
      images.forEach(node => document.head.appendChild(node));
      changes.forEach(({ node, prior, created }) => { if (created) node.remove(); else if (prior !== null) node.content = prior; else node.removeAttribute("content"); });
    };
  }, [page]);
  return null;
}

function GoalCards() {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{aiGoalLinks.map((goal, index) => {
    const Icon = goalIcons[index];
    return <Link key={goal.path} to={goal.path} className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-card-hover">
      <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon aria-hidden="true" className="h-5 w-5" /></span>
      <h3 className="mb-2 text-lg font-bold text-card-foreground">{goal.title}</h3>
      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{goal.description}</p>
      <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary">{goal.cta}<ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
    </Link>;
  })}</div>;
}

function ServiceCards() {
  return <div className="grid gap-5 md:grid-cols-2">{aiServiceLinks.map((service, index) => {
    const Icon = serviceIcons[index];
    return <article key={service.path} className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
      <div className="mb-4 flex items-start gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary"><Icon aria-hidden="true" className="h-5 w-5" /></span><div><p className="mb-1 text-xs font-semibold uppercase tracking-wide text-primary">Best for</p><p className="text-sm leading-snug text-muted-foreground">{service.bestFor}</p></div></div>
      <h3 className="mb-3 text-xl font-bold text-card-foreground">{service.title}</h3>
      <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
      <Button asChild variant="outline" className="mt-auto w-fit"><Link to={service.path}>{service.cta}<ArrowRight aria-hidden="true" /></Link></Button>
    </article>;
  })}</div>;
}

export default function AiMarketingServicesSriLanka() {
  const page = growthPages.find(entry => entry.path === "/ai-marketing-services-sri-lanka");
  if (!page) return null;
  const hero = page.hero.body.split(/\n\n+/);
  const whatsappHref = `https://wa.me/94701772626?text=${encodeURIComponent("Hi, I'd like an AI marketing starter plan for my business. My main goal is: ")}`;

  return <main className="ai-marketing-page tracking-normal">
    <SEOHead title={page.title} description={page.description} canonical={buildPackCanonical(page)} />
    <AiMarketingHead page={page} />
    <PageBreadcrumb items={[{ label: "Services", href: "/#services" }, { label: page.breadcrumb }]} />

    <section className="section-dark relative overflow-hidden py-12 md:py-20">
      <div aria-hidden="true" className="absolute inset-0 opacity-20 [background-image:radial-gradient(hsl(var(--primary)/.55)_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="container relative mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[1.5fr_.7fr]">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-semibold"><BrainCircuit aria-hidden="true" className="h-4 w-4" />Practical AI. Human reviewed.</div>
          <h1 className="mb-6 max-w-4xl font-heading text-3xl font-extrabold leading-tight tracking-normal md:text-5xl">{page.hero.title}</h1>
          <p className="mb-4 max-w-3xl text-lg font-semibold leading-relaxed md:text-xl">{hero[0]?.replace(/^\*\*|\*\*$/g, "")}</p>
          {hero.slice(1).map((paragraph, index) => <p key={index} className="mb-7 max-w-3xl text-sm leading-relaxed opacity-80 md:text-base"><Inline text={paragraph} /></p>)}
          <div className="flex flex-col gap-3 max-sm:mr-14 sm:flex-row">
            <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal border-none bg-cta px-5 font-semibold text-cta-foreground hover:bg-cta/90"><a href="#quote-form">{page.cta}<ArrowRight aria-hidden="true" /></a></Button>
            <Button asChild size="lg" className="h-auto min-h-12 border-none bg-primary font-semibold text-primary-foreground hover:bg-primary/90"><a href={whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Discuss my goal on WhatsApp</a></Button>
          </div>
        </div>
        <aside className="rounded-2xl border border-primary/30 bg-background/5 p-6 backdrop-blur-sm" aria-label="What to expect">
          <p className="mb-5 text-sm font-semibold uppercase tracking-wide opacity-70">A sensible way to start</p>
          <ol className="space-y-5">{["Share one business bottleneck", "Choose one focused AI project", "Agree scope and tool costs", "Measure it against your baseline"].map((item, index) => <li key={item} className="flex items-center gap-3 text-sm"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">{index + 1}</span>{item}</li>)}</ol>
        </aside>
      </div>
    </section>

    {page.sections.map((section, index) => {
      const id = buildPackSectionId(section.title);
      if (section.title === GOAL_SECTION) return <section key={section.title} id={id} className="scroll-mt-24 bg-background py-12 md:py-16"><div className="container mx-auto max-w-6xl px-6"><div className="mb-8 max-w-2xl"><p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">Start here</p><h2 className="mb-3 text-3xl font-bold tracking-normal">{section.title}</h2><p className="text-muted-foreground">Choose the problem you want to solve first. You do not need to know which AI tool you need.</p></div><GoalCards /><div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-xl bg-secondary p-5 sm:flex-row sm:items-center"><p className="text-sm text-secondary-foreground">Not sure? Tell us what is slowing your marketing down.</p><Button asChild className="border-none bg-cta text-cta-foreground hover:bg-cta/90"><a href="#quote-form">Help me choose<ArrowRight aria-hidden="true" /></a></Button></div></div></section>;
      if (section.title === SERVICE_SECTION) return <section key={section.title} id={id} className="scroll-mt-24 border-y border-border bg-secondary py-12 md:py-16"><div className="container mx-auto max-w-6xl px-6"><div className="mb-8 max-w-3xl"><p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">AI service navigator</p><h2 className="mb-3 text-3xl font-bold tracking-normal">{section.title}</h2><p className="text-muted-foreground">AI marketing is the umbrella. Go directly to the specialist service that matches your goal.</p></div><ServiceCards /></div></section>;
      if (section.title === CLOSING_SECTION) return null;
      return <section key={section.title} id={id} className={`scroll-mt-24 border-b border-border py-10 md:py-14 ${index % 2 === 0 ? "bg-background" : "bg-secondary"}`}><div className="container mx-auto grid max-w-5xl gap-6 px-6 md:grid-cols-[1fr_1.5fr] md:gap-12"><h2 className="self-start font-heading text-2xl font-bold leading-snug tracking-normal text-foreground">{section.title}</h2><Body text={section.body} /></div></section>;
    })}

    <section className="bg-background py-12 md:py-16"><div className="container mx-auto grid max-w-5xl gap-6 px-6 md:grid-cols-[1fr_1.5fr] md:gap-12"><h2 className="self-start font-heading text-2xl font-bold tracking-normal">Frequently asked questions</h2><Accordion type="single" collapsible>{page.faqs.map((faq, index) => <AccordionItem key={faq.question} value={`faq-${index}`}><AccordionTrigger className="text-left text-base leading-relaxed">{faq.question}</AccordionTrigger><AccordionContent><Body text={faq.answer} /></AccordionContent></AccordionItem>)}</Accordion></div></section>

    <section id="quote-form" className="scroll-mt-24 border-t border-border bg-secondary py-12 md:py-16"><div className="container mx-auto grid max-w-5xl gap-8 px-6 md:grid-cols-[1fr_1.5fr] md:gap-12"><div><p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">Your next step</p><h2 className="mb-5 font-heading text-3xl font-bold leading-tight tracking-normal">{page.formTitle}</h2><Body text={page.sections.find(section => section.title === CLOSING_SECTION)?.body ?? ""} /><ul className="mt-6 space-y-3 text-sm text-muted-foreground">{["One focused goal is enough to begin", "Specialist services are recommended only when relevant", "Scope and third-party costs are discussed before work begins"].map(item => <li key={item} className="flex gap-3"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{item}</li>)}</ul></div><div className="rounded-2xl border border-border bg-card p-5 shadow-card md:p-7"><BuildPackInquiryForm key={page.path} page={page} /></div></div></section>
  </main>;
}
