import { Link, useParams } from "react-router-dom";
import { CheckCircle, MessageCircle } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import NotFound from "@/pages/NotFound";
import OurWorkSection from "@/components/OurWorkSection";
import { Button } from "@/components/ui/button";
import { useWhatsappNumber } from "@/lib/whatsapp";
import { CASE_STUDIES_PATH, caseStudiesContent } from "@/data/caseStudies";
import { caseStudyBrands } from "@/data/caseStudyBrands";
import { caseStudyPagePath, caseStudyPageSchemas, findCaseStudyPage } from "@/data/caseStudyPages";

const link = "text-primary font-semibold hover:underline";
const body = "text-muted-foreground leading-relaxed";

type Inline = { text: string; path?: string; bold?: boolean };
type Block = {
  type: string; text?: string; content?: Inline[]; ordered?: boolean; check?: boolean;
  items?: unknown[]; cols?: { label: string; title: string; text: string; items: string[]; link: { text: string; path: string }; campaign: boolean }[];
};

function Rich({ content }: { content: Inline[] }) {
  return (
    <>
      {content.map((part, index) =>
        part.path ? <Link key={index} to={part.path} className={link}>{part.text}</Link>
          : part.bold ? <strong key={index} className="text-foreground">{part.text}</strong>
          : <span key={index}>{part.text}</span>,
      )}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "h2": return <h2 className="font-heading text-2xl font-bold text-foreground mt-10 mb-3">{block.text}</h2>;
    case "p": return <p className={`${body} mb-3`}><Rich content={block.content ?? []} /></p>;
    case "takeaway": return <p className="mt-8 rounded-lg bg-primary/5 border border-primary/20 p-5 text-foreground"><strong>Takeaway:</strong> {block.text}</p>;
    case "kpis": return (
      <ul className="flex flex-wrap gap-2">
        {(block.items as string[]).map(item => <li key={item} className="rounded-md border border-border text-sm text-foreground px-3 py-1.5">{item}</li>)}
      </ul>
    );
    case "list": {
      const items = block.items as Inline[][];
      if (block.check) return (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-2 text-foreground"><CheckCircle className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" /><span><Rich content={item} /></span></li>
          ))}
        </ul>
      );
      const Tag = block.ordered ? "ol" : "ul";
      return <Tag className={`${body} space-y-2 pl-5 ${block.ordered ? "list-decimal" : "list-disc"}`}>{items.map((item, index) => <li key={index}><Rich content={item} /></li>)}</Tag>;
    }
    case "vs": return (
      <div className="grid md:grid-cols-2 gap-5 mt-4">
        {(block.cols ?? []).map(col => (
          <div key={col.title} className={`min-w-0 rounded-lg border p-5 ${col.campaign ? "border-primary/40 bg-primary/5" : "border-border bg-card"}`}>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">{col.label}</p>
            <h3 className="font-heading text-lg font-bold text-foreground mb-2">{col.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">{col.text}</p>
            <ul className="text-sm text-foreground list-disc pl-5 space-y-1.5 mb-3">{col.items.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="text-sm"><Link to={col.link.path} className={link}>{col.link.text}</Link> →</p>
          </div>
        ))}
      </div>
    );
    case "faq": return (
      <dl className="divide-y divide-border border-y border-border">
        {(block.items as { q: string; a: string }[]).map(faq => (
          <div key={faq.q} className="py-4"><dt className="font-heading font-bold text-foreground mb-1.5">{faq.q}</dt><dd className={`${body} text-sm`}>{faq.a}</dd></div>
        ))}
      </dl>
    );
    case "links": return (
      <ul className="flex flex-wrap gap-2">
        {(block.items as { text: string; path: string }[]).map(item => (
          <li key={item.path}><Link to={item.path} className="inline-block rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary hover:border-primary transition-colors">{item.text}</Link></li>
        ))}
      </ul>
    );
    case "related": return (
      <>
        <div className="grid sm:grid-cols-3 gap-4">
          {(block.items as { tag: string; text: string; path: string }[]).map(item => (
            <Link key={item.path} to={item.path} className="rounded-lg border border-border bg-card p-4 hover:border-primary transition-colors">
              <span className="block text-xs font-semibold uppercase text-primary mb-1">{item.tag}</span>
              <span className="block text-sm font-semibold text-foreground">{item.text}</span>
            </Link>
          ))}
        </div>
        <p className="mt-4"><Link to={CASE_STUDIES_PATH} className={link}>See all digital marketing case studies from Sri Lanka</Link> →</p>
      </>
    );
    default: return null;
  }
}

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const number = useWhatsappNumber();
  const page = findCaseStudyPage(slug);
  if (!page) return <NotFound />;
  const brand = caseStudyBrands[page.slug];
  const whatsapp = `https://wa.me/${number}?text=${encodeURIComponent(page.waText)}`;

  return (
    <div>
      <SEOHead title={page.title} description={page.description} canonical={`https://cypherdigital.lk${caseStudyPagePath(page.slug)}`} />
      {caseStudyPageSchemas(page).map(schema => (
        <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <PageBreadcrumb items={[{ label: "Case studies", href: CASE_STUDIES_PATH }, { label: page.tag }]} />

      <header className="bg-foreground text-background py-14 lg:py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <span className="inline-block rounded-full bg-primary/20 text-xs font-semibold px-3 py-1 mb-4">{page.tag}</span>
          <h1 className="font-heading text-3xl md:text-4xl font-extrabold mb-4 leading-tight">{page.h1}</h1>
          <p className="text-lg opacity-70 leading-relaxed mb-3">{page.lede}</p>
          {brand ? (
            <p className="text-sm">
              <span className="opacity-60">Client: </span>
              <a href={brand.url} target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">{brand.name}</a>
              <span className="opacity-60"> · {brand.standing}</span>
            </p>
          ) : <p className="text-sm opacity-60">{page.note}</p>}
          {page.chips.length > 0 && (
            <ul className="flex flex-wrap gap-2 mt-5">
              {page.chips.map(chip => <li key={chip} className="rounded-full border border-background/30 text-xs px-3 py-1">{chip}</li>)}
            </ul>
          )}
        </div>
      </header>

      <div className="container mx-auto px-4 max-w-3xl py-6">
        <article>
          {brand && (
            <section className="mt-6 rounded-lg border border-primary/30 bg-primary/5 p-5" aria-label={`About ${brand.name}`}>
              <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">The brand</p>
              <h2 className="font-heading text-xl font-bold text-foreground mb-2">About {brand.name}</h2>
              <p className={`${body} mb-2`}>{brand.about}</p>
              <p className="text-sm"><a href={brand.url} target="_blank" rel="noopener" className={link}>Visit {brand.name}</a> →</p>
            </section>
          )}
          {page.blocks.map((block, index) => <BlockView key={index} block={block as Block} />)}
        </article>
      </div>

      <div className="mt-12"><OurWorkSection service="a digital marketing campaign" /></div>

      <div className="container mx-auto px-4 max-w-3xl pb-14">
        <section className="mt-12 rounded-lg bg-secondary/60 border border-border p-6 md:p-8">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-2">{caseStudiesContent.ctaHeading}</h2>
          <p className={`${body} mb-6`}>{caseStudiesContent.ctaText}</p>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {caseStudiesContent.services.map(service => (
              <Link key={service.path} to={service.path} className="group rounded-lg border border-border bg-card p-4 hover:border-primary transition-colors">
                <span className="block text-xs font-semibold uppercase text-primary mb-1">{service.kicker}</span>
                <span className="block font-heading font-bold text-foreground mb-1.5">{service.title}</span>
                <span className="block text-sm text-muted-foreground mb-2">{service.text}</span>
                <span className="text-sm font-semibold text-primary group-hover:underline">Learn more →</span>
              </Link>
            ))}
          </div>
          <Button asChild size="lg" className="bg-cta text-cta-foreground hover:bg-cta/90 border-none whitespace-normal h-auto min-h-11 py-3">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-cta-placement="case-study-cta"><MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />Chat with us on WhatsApp</a>
          </Button>
        </section>
      </div>
    </div>
  );
}
