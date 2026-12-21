import { OfferBoard } from "@/components/offer-board";
import { Cta } from "@/components/cta";
import { Container, Crumbs, Shell } from "@/components/layout";
import { Loop } from "@/components/loop";
import { ServiceVisual } from "@/components/mockups";
import { Wave } from "@/components/wave";
import { caseBySlug, getCopy, paths, SITE_URL } from "@/content/site";
import type { Locale, Service } from "@/content/types";

export function ServicesPage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const route = paths(locale);
  return (
    <Shell locale={locale}>
      <section className="bg-[#f4efe6]">
        <Container className="grid items-end gap-8 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-8">
            <Crumbs locale={locale} items={[{ label: copy.nav.services }]} />
            <p className="italic mt-8 text-xs font-medium tracking-widest text-accent uppercase">
              {copy.servicesPage.eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
              {copy.servicesPage.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted">{copy.servicesPage.lead}</p>
            <p className="mt-4 max-w-2xl text-sm text-ink">{copy.servicesPage.pricingNote}</p>
          </div>
          <img src="/images/brand/mark.png" alt="" className="h-28 w-auto lg:col-span-4 lg:justify-self-end lg:h-36" />
        </Container>
        <Wave className="text-card" />
      </section>
      <section className="bg-card">
        <Container className="py-14 lg:py-20">
          <OfferBoard locale={locale} />
        </Container>
        <Wave className="text-ink" />
      </section>
      <section className="bg-ink text-paper">
        <Container className="flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-xl font-display text-3xl font-semibold sm:text-4xl">{copy.home.closeTitle}</h2>
          <Cta href={route.meet} variant="inverse">
            {copy.actions.meet}
          </Cta>
        </Container>
      </section>
    </Shell>
  );
}

export function ServicePage({ locale, service }: { locale: Locale; service: Service }) {
  const copy = getCopy(locale);
  const route = paths(locale);
  const related = service.relatedCase ? caseBySlug(locale, service.relatedCase) : undefined;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.summary,
    provider: { "@type": "Organization", name: "HELDER Digital", url: SITE_URL },
    areaServed: "BE",
    url: `${SITE_URL}${route.service(service.slug)}`,
  };

  return (
    <Shell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-[#f4efe6]">
        <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <Crumbs
              locale={locale}
              items={[{ href: route.services, label: copy.nav.services }, { label: service.name }]}
            />
            <p className="mt-8 text-xs tracking-widest text-accent">{service.number}</p>
            <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
              {service.name}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">{service.summary}</p>
            <div className="mt-8">
              <Cta href={route.meet}>{copy.actions.meet}</Cta>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Loop
              src={
                service.slug === "web-design"
                  ? "/images/motion/web.mp4"
                  : service.slug === "social-media"
                    ? "/images/motion/social.mp4"
                    : service.slug === "seo"
                      ? "/images/motion/maps.mp4"
                      : service.slug === "marketing"
                        ? "/images/motion/ads.mp4"
                        : "/images/motion/auto.mp4"
              }
              label={service.name}
              className="w-full rounded-2xl"
            />
          </div>
        </Container>
        <Wave className="text-paper" />
      </section>

      <section className="border-b border-line">
        <Container className="grid gap-12 py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-ink">{service.intro}</p>
          </div>
          <div className="border-l-2 border-accent bg-white p-6 lg:col-span-5">
            <h2 className="font-display text-xl font-semibold">{copy.labels.forWho}</h2>
            <p className="mt-3 text-muted">{service.audience}</p>
          </div>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="grid gap-12 py-16 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold">{copy.labels.solves}</h2>
            <ul className="mt-6 space-y-4">
              {service.problems.map((problem) => (
                <li key={problem} className="border-t border-line pt-4 text-muted">
                  {problem}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">{copy.labels.includes}</h2>
            <ul className="mt-6">
              {service.offerings.map((item) => (
                <li key={item.title} className="border-t border-line py-4">
                  <p className="font-medium text-ink">{item.title}</p>
                  <p className="mt-1 text-sm text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {service.slug === "automation" ? (
        <section className="border-b border-line bg-sand">
          <Container className="grid gap-8 py-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-semibold">
                {locale === "nl"
                  ? "Meer controle over uw bestellingen. Meer rechtstreeks contact."
                  : "More control over orders. More direct contact."}
              </h2>
              <p className="mt-4 text-muted">
                {locale === "nl"
                  ? "Stel: een frituur, een broodjeszaak of een restaurant. Naast een extern platform kan de zaak ook laten bestellen via de eigen site. Menu, opties, mandje, betaling, een afhaalmoment, een bevestiging en een seintje naar de zaak."
                  : "Imagine a fry shop, a sandwich bar or a restaurant. Alongside an outside platform, the business can also take orders on its own site. A menu, options, a basket, payment, a pickup time, a confirmation and a notice to the shop."}
              </p>
              <p className="mt-3 text-sm text-muted">
                {locale === "nl"
                  ? "Rekenvoorbeeld, geen tarief van een bepaald platform. Een bestelling van €30, met een commissie van 30% volgens de overeenkomst, is €9 commissie. Via de eigen site valt die platformcommissie weg op een rechtstreekse bestelling. Betaling, hosting en onderhoud blijven. Het platform brengt zelf verkeer en levering mee. Een eigen kanaal is een aanvulling, geen vervanging."
                  : "An illustration, not a named platform’s rate. A €30 order at a 30% commission, depending on the contract, is €9. On your own site that marketplace commission does not apply to a direct order. Payment, hosting and maintenance still do. The platform brings its own traffic and delivery. Your channel adds to that. It does not replace it."}
              </p>
            </div>
            <div className="rounded-3xl bg-white p-6 ring-1 ring-black/5 lg:col-span-5">
              <p className="italic text-xs tracking-[0.16em] text-accent uppercase">{locale === "nl" ? "Voorbeeld" : "Example"}</p>
              <p className="mt-3 font-display text-4xl font-semibold">€30</p>
              <p className="mt-2 text-sm text-muted">{locale === "nl" ? "Bestelling · 30% commissie, als de overeenkomst dat zegt" : "Order · 30% commission, if the contract says so"}</p>
              <p className="mt-4 font-display text-2xl font-semibold">€9</p>
              <p className="text-sm text-muted">{locale === "nl" ? "Commissie die via de eigen site niet naar het platform gaat." : "Commission that does not go to the platform on a direct order."}</p>
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-[#e9effb]">
        <Container className="py-16">
          <h2 className="font-display text-3xl font-semibold">{copy.labels.benefits}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="border-t-2 border-accent pt-4 text-ink">
                {benefit}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="grid items-center gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="italic text-xs tracking-widest text-accent uppercase">{copy.labels.example}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold">{service.exampleTitle}</h2>
            <p className="mt-4 text-muted">{service.example}</p>
          </div>
          <div className="lg:col-span-6">
            <ServiceVisual slug={service.slug === "web-design" ? "automation" : service.slug} locale={locale} />
          </div>
        </Container>
      </section>

      {related ? (
        <section className="border-b border-line">
          <Container className="py-16">
            <p className="italic text-xs tracking-widest text-muted uppercase">{copy.labels.related}</p>
            <a href={route.project(related.slug)} className="group mt-4 block">
              <h2 className="font-display text-3xl font-semibold group-hover:text-accent">{related.name}</h2>
              <p className="mt-2 max-w-xl text-muted">{related.summary}</p>
            </a>
          </Container>
        </section>
      ) : null}

      <section className="border-b border-line">
        <Container className="py-16">
          <h2 className="font-display text-3xl font-semibold">{copy.labels.faq}</h2>
          <div className="mt-8 border-b border-line">
            {service.faqs.map((faq) => (
              <details key={faq.q} className="group border-t border-line py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
                  {faq.q}
                  <span className="text-accent transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink text-paper">
        <Container className="flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold">{copy.home.closeTitle}</h2>
            <p className="mt-3 max-w-xl text-paper-dim">{copy.home.closeBody}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Cta href={route.meet} variant="inverse">
              {copy.actions.meet}
            </Cta>
            <Cta href={route.quote} variant="ghost">
              {copy.actions.quote}
            </Cta>
          </div>
        </Container>
      </section>
    </Shell>
  );
}
