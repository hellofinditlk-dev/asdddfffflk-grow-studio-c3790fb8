import { Link } from "react-router-dom";
import { CheckCircle, MessageCircle } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import { useWhatsappNumber } from "@/lib/whatsapp";
import {
  CASE_STUDIES_PATH, caseStudiesMeta, caseStudiesContent as content, caseStudiesSchemas, campaignCaseStudies,
  featuredCaseStudies, channelLinks, caseStudies,
} from "@/data/caseStudies";

type Study = (typeof caseStudies)[number];

const link = "text-primary font-semibold hover:underline";
const h2 = "font-heading text-2xl md:text-3xl font-bold text-foreground mb-3";
const h4 = "font-heading text-xs font-bold uppercase tracking-wide text-foreground mt-5 mb-1.5";
const body = "text-sm text-muted-foreground leading-relaxed";

function StudyList({ list }: { list: Study["lists"][number] }) {
  const Tag = list.ordered ? "ol" : "ul";
  return (
    <Tag className={`${body} space-y-2 ${list.ordered ? "list-decimal pl-5" : ""}`}>
      {list.items.map(item => (
        <li key={item.text}>{"label" in item && item.label ? <strong className="text-foreground">{item.label}: </strong> : null}{item.text}</li>
      ))}
    </Tag>
  );
}

function Outcome({ study }: { study: Study }) {
  return (
    <>
      <h4 className={h4}>What changed</h4>
      <ul className="space-y-2">
        {(study.changed ?? []).map(point => (
          <li key={point} className="flex items-start gap-2 text-sm text-foreground"><CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />{point}</li>
        ))}
      </ul>
    </>
  );
}

function StudyFooter({ study }: { study: Study }) {
  return (
    <>
      <p className="mt-5 rounded-lg bg-primary/5 border border-primary/20 p-4 text-sm text-foreground"><strong>Takeaway:</strong> {study.takeaway}</p>
      {study.pagePath && <p className="mt-4 text-sm"><Link to={study.pagePath} className={link}>Read the full case study →</Link></p>}
      <p className={`${body} mt-3`}>
        Related services:{" "}
        {study.links.map((item, index) => (
          <span key={item.path}>{index > 0 && " · "}<Link to={item.path} className={link}>{item.label}</Link></span>
        ))}
      </p>
    </>
  );
}

function StudyHead({ study }: { study: Study }) {
  return (
    <>
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="rounded-full bg-primary/10 text-primary text-xs font-semibold px-3 py-1">{study.tag}</span>
        <span className="text-xs font-semibold text-muted-foreground">{study.no}</span>
      </div>
      <h3 className="font-heading text-xl font-bold text-foreground leading-snug">{study.title}</h3>
      {study.brand && (
        <p className="mt-2 text-sm text-foreground">
          <strong>Client:</strong>{" "}
          <a href={study.brand.url} target="_blank" rel="noopener" className={link}>{study.brand.name}</a>
          <span className="text-muted-foreground"> · {study.brand.standing}</span>
        </p>
      )}
    </>
  );
}

const card = "min-w-0 rounded-lg border border-border bg-card p-6 scroll-mt-24";

export default function CaseStudies() {
  const number = useWhatsappNumber();
  const whatsapp = `https://wa.me/${number}?text=${encodeURIComponent("Hi, I saw your case studies and want to discuss a campaign")}`;

  return (
    <div>
      <SEOHead title={caseStudiesMeta.title} description={caseStudiesMeta.description} canonical={`https://cypherdigital.lk${CASE_STUDIES_PATH}`} />
      {caseStudiesSchemas.map(schema => (
        <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <PageBreadcrumb items={[{ label: "Case Studies" }]} />

      <section className="bg-foreground text-background py-16 lg:py-20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">Case studies</p>
          <h1 className="font-heading text-3xl md:text-5xl font-extrabold mb-5 leading-tight">{caseStudiesMeta.h1}</h1>
          <p className="text-lg opacity-70 leading-relaxed mb-4">{content.intro}</p>
          <p className="text-sm opacity-60">{content.note}</p>
        </div>
      </section>

      <nav className="border-b border-border bg-secondary/40 py-5" aria-label="Case studies by industry">
        <ul className="container mx-auto px-4 max-w-5xl flex flex-wrap justify-center gap-2">
          {caseStudies.map(study => (
            <li key={study.id}><a href={`#${study.id}`} className="inline-block rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors">{study.tag}</a></li>
          ))}
        </ul>
      </nav>

      <div className="container mx-auto px-4 max-w-6xl py-14 space-y-16">
        <section>
          <h2 className={h2}>How we run every campaign</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
            {content.steps.map((step, index) => (
              <li key={step.title} className="rounded-lg border border-border bg-card p-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold mb-3">{index + 1}</span>
                <h3 className="font-heading font-bold text-foreground mb-1.5">{step.title}</h3>
                <p className={body}>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className={h2}>The channels we combine</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
            {content.channels.map(channel => {
              const more = channelLinks[channel.title];
              return (
                <div key={channel.title} className="rounded-lg border border-border bg-card p-5">
                  <h3 className="font-heading font-bold text-foreground mb-1.5">{channel.title}</h3>
                  <p className={body}>{channel.text}</p>
                  {more && <p className="text-sm mt-3"><Link to={more.path} className={link}>{more.label[0].toUpperCase() + more.label.slice(1)}</Link></p>}
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className={h2}>{content.featuredHeading}</h2>
          <div className="space-y-6 mt-6">
            {featuredCaseStudies.map(study => (
              <article key={study.id} id={study.id} className={`${card} border-primary/40`}>
                <StudyHead study={study} />
                {study.summary && <p className={`${body} mt-2`}>{study.summary}</p>}
                <div className="grid md:grid-cols-2 gap-x-10">
                  <div>
                    {study.paras.map(para => (
                      <div key={para.heading}><h4 className={h4}>{para.heading}</h4><p className={body}>{para.text}</p></div>
                    ))}
                  </div>
                  <div>
                    {study.lists.map(list => (
                      <div key={list.heading}><h4 className={h4}>{list.heading}</h4><StudyList list={list} /></div>
                    ))}
                    <Outcome study={study} />
                  </div>
                </div>
                <StudyFooter study={study} />
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className={h2}>{content.campaignsHeading}</h2>
          <p className="text-muted-foreground leading-relaxed">{content.campaignsSub}</p>
          <div className="grid lg:grid-cols-2 gap-6 mt-6 items-start">
            {campaignCaseStudies.map(study => (
              <article key={study.id} id={study.id} className={card}>
                <StudyHead study={study} />
                <ul className="flex flex-wrap gap-1.5 mt-3">
                  {study.chips.map(chip => <li key={chip} className="rounded-full bg-secondary text-xs text-muted-foreground px-2.5 py-1">{chip}</li>)}
                </ul>
                {study.paras.map(para => (
                  <div key={para.heading}><h4 className={h4}>{para.heading}</h4><p className={body}>{para.text}</p></div>
                ))}
                {study.lists.map(list => (
                  <div key={list.heading}><h4 className={h4}>{list.heading}</h4><StudyList list={list} /></div>
                ))}
                <h4 className={h4}>What we tracked</h4>
                <ul className="flex flex-wrap gap-1.5">
                  {(study.kpis ?? []).map(kpi => <li key={kpi} className="rounded-md border border-border text-xs text-foreground px-2.5 py-1">{kpi}</li>)}
                </ul>
                <Outcome study={study} />
                <StudyFooter study={study} />
              </article>
            ))}
          </div>
        </section>

        <section className="max-w-3xl">
          <h2 className={h2}>Common questions</h2>
          <dl className="divide-y divide-border border-y border-border mt-6">
            {content.faqs.map(faq => (
              <div key={faq.q} className="py-5">
                <dt className="font-heading font-bold text-foreground mb-1.5">{faq.q}</dt>
                <dd className={body}>{faq.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="rounded-lg bg-secondary/60 border border-border p-6 md:p-10">
          <h2 className={h2}>{content.ctaHeading}</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">{content.ctaText}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {content.services.map(service => (
              <Link key={service.path} to={service.path} className="group rounded-lg border border-border bg-card p-4 hover:border-primary transition-colors">
                <span className="block text-xs font-semibold uppercase text-primary mb-1">{service.kicker}</span>
                <span className="block font-heading font-bold text-foreground mb-1.5">{service.title}</span>
                <span className="block text-sm text-muted-foreground mb-2">{service.text}</span>
                <span className="text-sm font-semibold text-primary group-hover:underline">Learn more →</span>
              </Link>
            ))}
          </div>
          <Button asChild size="lg" className="bg-cta text-cta-foreground hover:bg-cta/90 border-none whitespace-normal h-auto min-h-11 py-3">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-cta-placement="case-studies-cta"><MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />Chat with us on WhatsApp</a>
          </Button>
        </section>
      </div>
    </div>
  );
}
