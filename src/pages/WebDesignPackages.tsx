import { Link } from "react-router-dom";
import { CheckCircle, MessageCircle, Phone } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import InquiryForm from "@/components/InquiryForm";
import { Button } from "@/components/ui/button";
import { useWhatsappNumber, formatWhatsappDisplay } from "@/lib/whatsapp";
import {
  WEB_DESIGN_PACKAGES_PATH, webDesignPackagesMeta, webDesignPackages, customWebsiteFeatures, corePages, hostingPoints,
  processSteps, webDesignAddOns, webDesignPackageFaqs, webDesignPackagesSchemas, formatLkr,
} from "@/data/webDesignPackages";

const link = "text-primary font-semibold hover:underline";
const h2 = "font-heading text-2xl md:text-3xl font-bold text-foreground mb-3";
const cta = "bg-cta text-cta-foreground hover:bg-cta/90 border-none whitespace-normal h-auto min-h-11 py-3";

export default function WebDesignPackages() {
  const number = useWhatsappNumber();
  const wa = (text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

  return (
    <div>
      <SEOHead title={webDesignPackagesMeta.title} description={webDesignPackagesMeta.description} canonical={`https://cypherdigital.lk${WEB_DESIGN_PACKAGES_PATH}`} />
      {webDesignPackagesSchemas.map(schema => (
        <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <PageBreadcrumb items={[{ label: "Web Design", href: "/web-design-sri-lanka" }, { label: "Website Packages" }]} />

      <section className="bg-foreground text-background py-16 lg:py-24">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">Web design · Sri Lanka</p>
          <h1 className="font-heading text-3xl md:text-5xl font-extrabold mb-4 leading-tight">{webDesignPackagesMeta.h1}</h1>
          <p className="font-heading text-xl md:text-2xl font-semibold mb-5">A business website that gets you found.</p>
          <p className="text-lg opacity-70 leading-relaxed mb-6">
            Professional corporate websites from <strong>LKR 50,000</strong>. Mobile-ready, Google-ready and live in as little as 7 working days, with free hosting and help registering your .lk domain.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm opacity-80 mb-8">
            {["One-time price", "Free hosting + SSL", "You own it", "SEO & AI-search ready"].map(point => (
              <li key={point} className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />{point}</li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" className={cta}><a href="#packages">View packages</a></Button>
            <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90 border-none h-auto min-h-11 py-3">
              <a href={wa("Hi, I want a free website consultation")} target="_blank" rel="noopener noreferrer" data-cta-placement="web-packages-hero">Free consultation</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary/40 py-8">
        <dl className="container mx-auto px-4 max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[["3", "Simple packages"], ["8", "Core pages included"], ["LKR 0", "Monthly hosting"], ["100%", "Owned by you"]].map(([value, label]) => (
            <div key={label}><dt className="font-heading text-2xl font-bold text-foreground">{value}</dt><dd className="text-sm text-muted-foreground">{label}</dd></div>
          ))}
        </dl>
      </section>

      <div className="container mx-auto px-4 max-w-5xl py-14 space-y-16">
        <section id="packages" className="scroll-mt-24">
          <h2 className={h2}>Website Design Packages in Sri Lanka</h2>
          <p className="text-muted-foreground leading-relaxed mb-2">One-time design and build fee. No hidden costs. No monthly hosting bill.</p>
          <p className="text-muted-foreground leading-relaxed mb-4">Starter, Business &amp; Corporate are corporate websites without a backend or admin panel. Any content changes are done by our team.</p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            These packages are part of our <Link to="/web-design-sri-lanka" className={link}>web design in Sri Lanka</Link> service. Every site is built SEO-ready, and you can add ongoing <Link to="/seo-services-sri-lanka" className={link}>SEO services in Sri Lanka</Link> after launch.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {webDesignPackages.map(pack => (
              <article key={pack.id} className={`flex flex-col min-w-0 rounded-lg border p-6 ${pack.popular ? "border-primary bg-primary/5" : "border-border bg-card"}`}>
                <p className="text-xs font-semibold uppercase text-primary mb-2">{pack.popular ? "Most Popular" : pack.name.replace(" Website", "")}</p>
                <h3 className="font-heading text-xl font-bold text-foreground">{pack.name}</h3>
                <p className="text-xs text-muted-foreground mb-4">Corporate website · no backend</p>
                <p className="text-3xl font-bold text-foreground">{formatLkr(pack.amount)}</p>
                <p className="text-sm text-muted-foreground mb-4">one-time · {pack.pages}</p>
                <p className="text-sm text-foreground mb-3">{pack.bestFor}</p>
                <p className="text-xs text-muted-foreground border-y border-border py-3 mb-4">{pack.domain}</p>
                <ul className="space-y-2 mb-6">
                  {pack.features.map(feature => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground"><CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />{feature}</li>
                  ))}
                </ul>
                <Button asChild className={`mt-auto ${cta}`}>
                  <a href={wa(`Hi, I am interested in the ${pack.name.replace(" Website", "")} website package (${formatLkr(pack.amount)})`)} target="_blank" rel="noopener noreferrer" data-cta-placement={`web-package-${pack.id}`}>
                    Enquire — {pack.name.replace(" Website", "")}
                  </a>
                </Button>
              </article>
            ))}
          </div>

          <article className="mt-5 rounded-lg border border-border bg-card p-6 md:flex md:items-start md:gap-8">
            <div className="md:w-1/2">
              <p className="text-xs font-semibold uppercase text-primary mb-2">Custom</p>
              <h3 className="font-heading text-xl font-bold text-foreground">Custom Website</h3>
              <p className="text-lg font-semibold text-foreground mt-2">Price to be discussed</p>
              <p className="text-sm text-muted-foreground mb-3">Quoted for your requirements</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">For businesses that need more than a corporate website: a fully custom design, special features or a backend.</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                See our <Link to="/web-development-sri-lanka" className={link}>web development in Sri Lanka</Link> service, or an <Link to="/ecommerce-website-sri-lanka" className={link}>e-commerce website in Sri Lanka</Link> if you need online payments.
              </p>
              <Button asChild className={cta}>
                <a href={wa("Hi, I need a custom website. Can we discuss my requirements?")} target="_blank" rel="noopener noreferrer" data-cta-placement="web-package-custom">Discuss your project</a>
              </Button>
            </div>
            <ul className="md:w-1/2 space-y-2 mt-6 md:mt-0">
              {customWebsiteFeatures.map(feature => (
                <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground"><CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />{feature}</li>
              ))}
            </ul>
          </article>
          <p className="text-sm text-muted-foreground mt-5">All prices in Sri Lankan rupees. Domain renewal is paid yearly by the client. 50% to start, 50% before go-live.</p>
        </section>

        <section id="pages" className="scroll-mt-24">
          <h2 className={h2}>The 8 pages every business website needs</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">The pages customers and Google expect to find. Business and Corporate include all of them.</p>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {corePages.map((page, index) => (
              <li key={page.name} className="rounded-lg border border-border bg-card p-5">
                <p className="text-xs font-semibold text-primary mb-2">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="font-heading font-bold text-foreground mb-1">{page.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{page.text}</p>
              </li>
            ))}
          </ol>
          <p className="text-sm text-muted-foreground mt-5"><strong className="text-foreground">Free with every package:</strong> Privacy Policy page · Custom 404 page · Google sitemap</p>
        </section>

        <section id="domain" className="scroll-mt-24">
          <h2 className={h2}>Hosting is free. Your only yearly cost is the domain.</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">Everything is registered in your name, so you always own your website.</p>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-heading text-lg font-bold text-foreground mb-2">Your domain name</h3>
              <p className="text-sm text-muted-foreground">yourbusiness.lk · .com.lk · .com</p>
              <p className="text-xl font-bold text-foreground my-2">from LKR 6,000 / year</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Registered in your business name</li>
                <li>Renewal: yearly, paid by you</li>
                <li>Price depends on the domain you choose. Included for the first year in the Corporate package.</li>
              </ul>
            </div>
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-heading text-lg font-bold text-foreground mb-3">Your hosting</h3>
              <ul className="space-y-2">
                {hostingPoints.map(point => (
                  <li key={point} className="flex items-start gap-2 text-sm text-muted-foreground"><CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />{point}</li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground mt-4">Depending on your website traffic, a paid hosting plan may be needed later. We will let you know in advance.</p>
            </div>
          </div>
        </section>

        <section id="process" className="scroll-mt-24">
          <h2 className={h2}>From first chat to live website</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {processSteps.map((step, index) => (
              <li key={step.name} className="rounded-lg border border-border bg-card p-5">
                <p className="text-xs font-semibold text-primary mb-2">Step {index + 1}</p>
                <h3 className="font-heading font-bold text-foreground mb-1">{step.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="add-ons" className="scroll-mt-24">
          <h2 className={h2}>Need a little more?</h2>
          <dl className="grid sm:grid-cols-2 gap-x-8 mt-4">
            {webDesignAddOns.map(item => (
              <div key={item.id} className="flex justify-between gap-4 border-b border-border py-3 text-sm">
                <dt className="text-muted-foreground">{item.name}</dt>
                <dd className="font-semibold text-foreground whitespace-nowrap">{formatLkr(item.amount)}{item.suffix}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-muted-foreground mt-4">
            Need a full brand mark first? See our <Link to="/logo-design-sri-lanka" className={link}>logo design in Sri Lanka</Link> service.
          </p>
        </section>

        <section id="faq" className="scroll-mt-24 max-w-3xl">
          <h2 className={h2}>Website package questions</h2>
          <div className="mt-4 divide-y divide-border border-y border-border">
            {webDesignPackageFaqs.map(faq => (
              <div key={faq.q} className="py-5">
                <h3 className="font-heading font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-5">
            Comparing quotes from other providers? Read our guide to <Link to="/blog/web-design-price-sri-lanka" className={link}>web design price in Sri Lanka</Link>.
          </p>
        </section>

        <section id="quote" className="scroll-mt-24 rounded-lg border border-border bg-secondary/50 p-6 md:p-10">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className={h2}>Ready to get your business online?</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">Send us a WhatsApp message with your business name and we'll reply with a free recommendation.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild className={cta}>
                  <a href={wa("Hi, I want a quote for a website")} target="_blank" rel="noopener noreferrer" data-cta-placement="web-packages-final">
                    <MessageCircle className="w-4 h-4 mr-2" aria-hidden="true" />Get a Free Quote
                  </a>
                </Button>
                <Button asChild variant="outline" className="h-auto min-h-11 py-3">
                  <a href={`tel:+94${number.slice(2)}`}><Phone className="w-4 h-4 mr-2" aria-hidden="true" />Call {formatWhatsappDisplay(number)}</a>
                </Button>
              </div>
            </div>
            <InquiryForm service="Website Design Packages" />
          </div>
        </section>
      </div>
    </div>
  );
}
