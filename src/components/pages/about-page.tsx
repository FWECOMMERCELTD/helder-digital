import { Cta } from "@/components/cta";
import { Container, Crumbs, Shell } from "@/components/layout";
import { Logo } from "@/components/logo";
import { Wave } from "@/components/wave";
import { getCopy, paths } from "@/content/site";
import type { Locale } from "@/content/types";

export function AboutPage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const route = paths(locale);
  const about = copy.about;

  return (
    <Shell locale={locale}>
      <section className="bg-[#f4efe6]">
        <Container className="grid items-end gap-8 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-8">
            <Crumbs locale={locale} items={[{ label: copy.nav.about }]} />
            <p className="italic mt-8 text-xs font-medium tracking-widest text-accent uppercase">{about.eyebrow}</p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
              {about.title}
            </h1>
          </div>
          <img src="/images/brand/mark.png" alt="" className="h-28 w-auto lg:col-span-4 lg:justify-self-end lg:h-36" />
        </Container>
        <Wave className="text-paper" />
      </section>
      <section>
        <Container className="grid items-start gap-12 py-16 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-relaxed text-ink">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="lg:col-span-5 lg:pt-2">
            <Logo className="h-12" />
            <p className="mt-5 font-display text-2xl font-semibold">{copy.footer.tagline}</p>
            <p className="mt-2 text-sm text-muted">{copy.footer.region}</p>
          </div>
        </Container>
        <Wave className="text-[#e9effb]" />
      </section>
      <section className="bg-[#e9effb]">
        <Container className="grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {(locale === "nl"
            ? [
                ["3+ jaar", "Praktijkervaring van de oprichter met webdesign, webshops, branding, indeling, conversie en automations."],
                ["€15K+", "Meta Ads-budget dat de oprichter inzette en testte."],
                ["Persoonlijk", "Rechtstreeks contact, van gesprek tot oplevering."],
                ["Blijven kijken", "Nieuwe tools alleen wanneer ze een zaak echt vooruithelpen."],
              ]
            : [
                ["3+ years", "The founder’s hands-on experience with web design, shops, branding, layout, conversion and automations."],
                ["€15K+", "Meta Ads budget the founder spent and tested."],
                ["Personal", "Direct contact, from the first talk to delivery."],
                ["Keep learning", "New tools only when they actually move a business forward."],
              ]
          ).map(([n, d]) => (
            <article key={n}>
              <p className="font-display text-3xl font-semibold text-accent">{n}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{d}</p>
            </article>
          ))}
        </Container>
        <Wave flip className="text-paper" />
      </section>
      <section>
        <Container className="grid gap-x-10 gap-y-8 py-16 sm:grid-cols-2 lg:grid-cols-3">
          {about.principles.map((item) => (
            <article key={item.title} className="border-t-2 border-accent pt-4">
              <h2 className="font-display text-xl font-semibold">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </Container>
      </section>
      <section className="bg-ink text-paper">
        <Container className="flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-xl font-display text-3xl font-semibold">
            {locale === "nl" ? "Ook benieuwd wat HELDER voor uw onderneming kan betekenen?" : "Curious what HELDER can mean for your business?"}
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Cta href={route.meet} variant="inverse">
              {locale === "nl" ? "Plan een gratis kennismakingsgesprek" : "Plan a free introductory conversation"}
            </Cta>
            <Cta href={route.contact} variant="ghost">
              {locale === "nl" ? "Neem gerust contact op" : "Get in touch"}
            </Cta>
          </div>
        </Container>
      </section>
    </Shell>
  );
}
