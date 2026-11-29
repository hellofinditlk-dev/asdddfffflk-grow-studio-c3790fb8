import { useEffect, Fragment } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, CheckCircle } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { getCareerArticle } from "@/data/careerArticles";
import { eventArticleSchema } from "@/data/eventArticles";
import "@/styles/event-management.css";

function Linked({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return <>{parts.map((p, i) => {
    const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <Link key={i} to={m[2]} className="text-primary underline">{m[1]}</Link> : <Fragment key={i}>{p}</Fragment>;
  })}</>;
}

export default function CareerArticle({ slug }: { slug: string }) {
  const a = getCareerArticle(slug)!;
  const wa = `https://wa.me/94701772626?text=${encodeURIComponent(`Hi, I read "${a.h1}" and would like to apply. My name: , role I'm interested in: . I'll share my CV/portfolio here.`)}`;
  const canonical = `https://cypherdigital.lk/blog/${a.slug}`;

  useEffect(() => {
    document.querySelectorAll("script[data-career-article-schema]").forEach(n => n.remove());
    const s = document.createElement("script");
    s.type = "application/ld+json"; s.setAttribute("data-career-article-schema", "");
    s.text = JSON.stringify(eventArticleSchema({ ...a, photoIndexes: [] }));
    document.head.appendChild(s);
    return () => s.remove();
  }, [a]);

  return (
    <div className="event-page pt-16">
      <SEOHead title={a.title} description={a.description} canonical={canonical} />
      <section className="py-14 lg:py-20 bg-muted/40">
        <div className="container mx-auto px-4 max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted-foreground">
            <Link to="/">Home</Link> / <Link to="/blog">Blog</Link> / <span>{a.h1}</span>
          </nav>
          <h1 className="font-heading text-3xl md:text-5xl font-extrabold mb-6 leading-tight">{a.h1}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed"><Linked text={a.intro} /></p>
        </div>
      </section>
      <article className="container mx-auto px-4 max-w-3xl py-12 space-y-12">
        {a.sections.map((s, i) => (
          <Fragment key={s.id}>
            <section id={s.id} className="scroll-mt-24">
              <h2 className="font-heading text-2xl md:text-3xl font-extrabold mb-4">{s.title}</h2>
              {s.paragraphs.map((p, j) => <p key={j} className="text-muted-foreground leading-relaxed mb-4"><Linked text={p} /></p>)}
              {s.list && <ul className="space-y-2 mt-4">{s.list.map(item => <li key={item} className="flex gap-2 text-sm"><CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />{item}</li>)}</ul>}
            </section>
            {i === 4 && (
              <aside className="rounded-xl border border-primary/20 bg-primary/5 p-6">
                <p className="font-heading font-bold text-lg mb-2">Looking for a digital marketing role?</p>
                <p className="text-sm text-muted-foreground mb-4">See current openings on our <Link to="/careers" className="text-primary underline">careers page</Link>, or send your CV or portfolio on WhatsApp.</p>
                <Button asChild className="border-0 text-primary-foreground"><a href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4 mr-2" />Send my CV on WhatsApp</a></Button>
              </aside>
            )}
          </Fragment>
        ))}
        <section id="faq">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-3">{a.faqs.map(f => <details key={f.q} className="rounded-xl border border-border p-4"><summary className="font-semibold cursor-pointer">{f.q}</summary><p className="text-sm text-muted-foreground mt-3 leading-relaxed">{f.a}</p></details>)}</div>
        </section>
        <aside className="rounded-xl border border-primary/20 bg-primary/5 p-6">
          <p className="font-heading font-bold text-lg mb-2">Ready to start your digital marketing career?</p>
          <p className="text-sm text-muted-foreground mb-4">Browse open roles on our <Link to="/careers" className="text-primary underline">careers page</Link>. Send your name, CV or portfolio link and the role you want to +94 70 177 2626.</p>
          <Button asChild className="border-0 text-primary-foreground"><a href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4 mr-2" />WhatsApp 070 177 2626</a></Button>
        </aside>
      </article>
    </div>
  );
}
