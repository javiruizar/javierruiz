import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, ChevronRight, HelpCircle, ListChecks, Mail, Tag } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { landingPages, type LandingPage } from "@/content/landing-pages";
import { processSteps, site } from "@/content/site";

const muted = { color: "var(--color-muted)" };
const body = { color: "#a0a0be" };

/** Metadatos de una página de servicio: canonical y Open Graph propios. */
export function landingMetadata(page: LandingPage): Metadata {
  const path = `/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: path,
      siteName: site.name,
      title: `${page.metaTitle} | ${site.name}`,
      description: page.metaDescription,
      // Al definir openGraph en la página se pierde el del layout: se repite la imagen generada.
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.metaTitle} | ${site.name}`,
      description: page.metaDescription,
      images: ["/opengraph-image"],
    },
  };
}

function landingSchema(page: LandingPage) {
  const url = `${site.url}/${page.slug}`;
  const graph: object[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: site.url },
        { "@type": "ListItem", position: 2, name: page.shortName, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  graph.push({
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.shortName,
    description: page.metaDescription,
    url,
    provider: { "@id": `${site.url}/#business` },
    areaServed: site.areaServed.map((name) =>
      name === "España" ? { "@type": "Country", name } : { "@type": "AdministrativeArea", name }
    ),
  });

  return { "@context": "https://schema.org", "@graph": graph };
}

function formatPrice(from: number | null, period?: string) {
  if (from === null) return "Presupuesto a medida";
  if (from === 0) return "Gratis";
  return `Desde ${from.toLocaleString("es-ES")} €${period ?? ""}`;
}

function SectionTag({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="section-tag mb-6">
      {icon}
      {children}
    </div>
  );
}

/** Plantilla de las páginas dedicadas de cada servicio (plan-seo.md, Fase 2). */
export function LandingPageView({ page }: { page: LandingPage }) {
  const related = Object.values(landingPages).filter((p) => p.slug !== page.slug);

  return (
    <main id="contenido">
      {/* Cabecera */}
      <section className="relative px-6 pt-32 pb-20 overflow-hidden" aria-labelledby="landing-heading">
        <div className="mesh-bg" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <nav aria-label="Migas de pan" className="mb-8 text-sm" style={muted}>
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={14} />
              </li>
              <li aria-current="page" className="text-white">
                {page.shortName}
              </li>
            </ol>
          </nav>

          <p className="section-tag mb-6">{page.eyebrow}</p>
          <h1
            id="landing-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6"
            style={{ letterSpacing: "-0.03em" }}
          >
            {page.h1} <span className="gradient-text">{page.highlight}</span>
          </h1>
          <p className="text-lg md:text-xl leading-relaxed mb-10 max-w-3xl" style={muted}>
            {page.intro}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contacto" className="btn-primary text-base">
              Solicitar auditoría gratuita
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            {page.pricing && (
              <a href="#precios" className="btn-secondary text-base">
                Ver precios
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Contenido */}
      <div className="px-6 pb-8">
        <div className="max-w-3xl mx-auto flex flex-col gap-16">
          {page.sections.map((section) => (
            <section key={section.heading} className="reveal">
              <h2 className="text-3xl font-bold tracking-tight mb-6" style={{ letterSpacing: "-0.02em" }}>
                {section.heading}
              </h2>
              <div className="flex flex-col gap-5 text-base leading-relaxed" style={body}>
                {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              </div>
              {section.bullets && (
                <ul className="flex flex-col gap-3 mt-2">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <CheckCircle2 size={17} className="mt-1 shrink-0 text-blue-400" aria-hidden="true" />
                      <span className="leading-relaxed" style={body}>
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>

      {/* Proceso */}
      <section className="py-20 px-6" aria-labelledby="proceso-heading">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto reveal">
            <SectionTag icon={<ListChecks size={12} aria-hidden="true" />}>Cómo trabajamos</SectionTag>
            <h2 id="proceso-heading" className="text-3xl font-bold tracking-tight mb-10" style={{ letterSpacing: "-0.02em" }}>
              Un proceso claro, de principio a fin
            </h2>
          </div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <li key={step.title} className="glass-card reveal p-7 flex flex-col gap-3" style={{ transitionDelay: `${i * 120}ms` }}>
                <span className="text-3xl font-bold gradient-text" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-bold">
                  <span className="sr-only">Paso {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={muted}>
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Precios */}
      {page.pricing && (
        <section id="precios" className="py-20 px-6" aria-labelledby="precios-heading">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mx-auto reveal mb-10">
              <SectionTag icon={<Tag size={12} aria-hidden="true" />}>Precios</SectionTag>
              <h2 id="precios-heading" className="text-3xl font-bold tracking-tight mb-5" style={{ letterSpacing: "-0.02em" }}>
                {page.pricing.heading}
              </h2>
              <p className="leading-relaxed" style={body}>
                {page.pricing.intro}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {page.pricing.plans.map((plan, i) => (
                <article key={plan.name} className="glass-card reveal p-8 flex flex-col gap-5" style={{ transitionDelay: `${i * 120}ms` }}>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-sm leading-relaxed" style={muted}>
                      {plan.description}
                    </p>
                  </div>
                  <p className="text-2xl font-bold gradient-text">{formatPrice(plan.from, plan.period)}</p>
                  <ul className="flex flex-col gap-3 mt-auto">
                    {plan.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-blue-400" aria-hidden="true" />
                        <span className="text-sm" style={body}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="reveal mt-8 text-center text-sm" style={muted}>
              {page.pricing.note}
            </p>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-20 px-6" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto">
          <div className="reveal">
            <SectionTag icon={<HelpCircle size={12} aria-hidden="true" />}>Preguntas frecuentes</SectionTag>
            <h2 id="faq-heading" className="text-3xl font-bold tracking-tight mb-8" style={{ letterSpacing: "-0.02em" }}>
              Resolvemos tus dudas
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {page.faqs.map((faq) => (
              <details key={faq.question} className="faq-item glass-card reveal px-6 py-5">
                <summary className="flex items-center justify-between gap-4 font-semibold">
                  <h3 className="text-base">{faq.question}</h3>
                  <ChevronDown size={18} className="faq-chevron shrink-0 text-blue-400" aria-hidden="true" />
                </summary>
                <p className="mt-4 text-sm leading-relaxed" style={body}>
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Enlazado interno */}
      <section className="py-12 px-6" aria-labelledby="relacionados-heading">
        <div className="max-w-6xl mx-auto">
          <h2 id="relacionados-heading" className="text-xl font-bold mb-6 text-center">
            También te puede interesar
          </h2>
          <ul className="grid sm:grid-cols-3 gap-4">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="glass-card p-6 flex items-center justify-between gap-4 h-full group">
                  <span>
                    <span className="block font-semibold text-white">{p.shortName}</span>
                    <span className="block text-sm mt-1" style={muted}>
                      {p.metaTitle}
                    </span>
                  </span>
                  <ArrowRight size={18} className="shrink-0 text-blue-400 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contacto */}
      <section
        id="contacto"
        className="py-24 px-6 relative overflow-hidden border-t border-white/5"
        aria-labelledby="contacto-heading"
        style={{ background: "radial-gradient(ellipse 60% 60% at 50% 100%, rgba(59,130,246,0.08), transparent)" }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 reveal">
            <div className="section-tag mx-auto mb-6">
              <Mail size={12} aria-hidden="true" />
              Contacto
            </div>
            <h2 id="contacto-heading" className="text-4xl font-bold tracking-tight mb-5" style={{ letterSpacing: "-0.03em" }}>
              Pide tu <span className="gradient-text">auditoría gratuita</span>
            </h2>
            <p className="text-lg" style={muted}>
              Cuéntanos qué haces y qué quieres conseguir. Revisamos tu web y tu presencia en Google y te enviamos las
              mejoras prioritarias, sin compromiso.
            </p>
          </div>
          <div className="reveal">
            <ContactForm />
          </div>
        </div>
      </section>

      <JsonLd data={landingSchema(page)} />
    </main>
  );
}
