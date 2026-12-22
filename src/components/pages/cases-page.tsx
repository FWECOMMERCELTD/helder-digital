"use client";

import { useEffect, useState } from "react";
import { Cta } from "@/components/cta";
import { Container, Crumbs, Shell } from "@/components/layout";
import { ProjectVisual } from "@/components/mockups";
import { Wave } from "@/components/wave";
import { getCopy, paths } from "@/content/site";
import type { CaseStudy, Locale } from "@/content/types";

const logos: Record<string, { src?: string; word?: string }> = {
  "officina-di-nando": { src: "/images/logos/officina-word.png" },
  kastor: { src: "/images/logos/kastor-word.png" },
  zondagsgevoel: { word: "Zondagsgevoel" },
};

const briefs: Record<string, { nl: string; en: string }> = {
  "officina-di-nando": {
    nl: "Logo, website, visitekaartjes en branding. De site staat nog live.",
    en: "Logo, website, business cards and branding. The site is still live.",
  },
  kastor: {
    nl: "Webshop en branding voor een merk rond castorolie. De site loopt van de homepage tot de verkooppagina.",
    en: "A shop and a brand for a castor-oil label. The site runs from the homepage through to the sales page.",
  },
  zondagsgevoel: {
    nl: "Een nieuwsbrief elke zondag, voor wie de dag rustig begint. De site is hier bewaard.",
    en: "A newsletter every Sunday, for people who like a quiet start to the day. The site is kept here.",
  },
};

export function CasesPage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const nl = locale === "nl";
  const shown = copy.cases;
  const [open, setOpen] = useState<string | null>(null);
  const project = shown.find((item) => item.slug === open) ?? null;

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(null);
    }
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <Shell locale={locale}>
      <section className="bg-[#f4efe6]">
        <Container className="py-16 lg:py-24">
          <Crumbs locale={locale} items={[{ label: copy.nav.cases }]} />
          <h1 className="mt-8 max-w-3xl font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
            {copy.casesPage.title}
          </h1>
          <ul className="mt-16 grid items-center gap-14 sm:grid-cols-3">
            {shown.map((item) => {
              const logo = logos[item.slug];
              return (
                <li key={item.slug} className="flex h-28 items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setOpen(item.slug)}
                    className="press rounded-lg px-2 py-1 hover:opacity-70"
                  >
                    {logo?.src ? (
                      <img src={logo.src} alt={item.name} className="max-h-16 w-auto max-w-[280px] object-contain" />
                    ) : (
                      <span className="font-serif text-3xl tracking-tight text-ink italic">{logo?.word ?? item.name}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </Container>
        <Wave className="text-paper" />
      </section>
      {project ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-3 sm:items-center sm:p-6" onClick={() => setOpen(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            className="flex h-[min(92vh,900px)] w-full max-w-5xl flex-col overflow-hidden rounded-[1.4rem] bg-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/5 px-5 py-5">
              <div>
                <h2 id="case-title" className="font-display text-xl font-semibold tracking-tight">
                  {project.name}
                </h2>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">{nl ? briefs[project.slug]?.nl : briefs[project.slug]?.en}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="press grid size-9 shrink-0 place-items-center rounded-full text-lg text-ink hover:bg-[#efe4d2]"
                aria-label={nl ? "Sluiten" : "Close"}
              >
                ×
              </button>
            </div>
            {project.slug === "officina-di-nando" && project.site ? (
              <iframe title={project.name} src={project.site} className="min-h-0 w-full flex-1 bg-white" />
            ) : null}
            {project.slug === "kastor" ? (
              <div className="min-h-0 flex-1 overflow-y-auto bg-[#f6f1e8]">
                <img src="/images/proof/kastor-scroll.jpg" alt="" className="mx-auto block w-full max-w-3xl" />
              </div>
            ) : null}
            {project.slug === "zondagsgevoel" ? (
              <div className="min-h-0 flex-1 overflow-y-auto bg-[#f3eee6]">
                <img src="/images/proof/zondagsgevoel-scroll.jpg" alt="" className="mx-auto block w-full max-w-3xl" />
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </Shell>
  );
}

export function CasePage({ locale, project }: { locale: Locale; project: CaseStudy }) {
  const copy = getCopy(locale);
  const route = paths(locale);
  const services = copy.services.filter((service) => project.services.includes(service.slug));

  return (
    <Shell locale={locale}>
      <section className="bg-[#f4efe6]">
        <Container className="py-16 lg:py-24">
          <Crumbs
            locale={locale}
            items={[{ href: route.cases, label: copy.nav.cases }, { label: project.name }]}
          />
          <p className="italic mt-8 text-xs tracking-widest text-accent uppercase">{project.sector}</p>
          <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight text-ink sm:text-7xl">
            {project.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">{project.intro}</p>
        </Container>
      </section>
      <section className="border-b border-line">
        <Container className="py-10">
          <ProjectVisual kind={project.visual} label={project.name} locale={locale} />
          <p className="mt-3 text-sm text-muted">
            <span className="text-ink">{copy.labels.visual}. </span>
            {project.visualNote ?? copy.labels.visualNote}
            {project.site ? (
              <>
                {" "}
                <a href={project.site} className="text-accent underline-offset-2 hover:underline" rel="noreferrer" target="_blank">
                  {project.site.replace(/^https:\/\/(www\.)?/, "")}
                </a>
              </>
            ) : null}
          </p>
        </Container>
      </section>
      <section className="border-b border-line">
        <Container className="grid gap-12 py-16 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold">{copy.labels.focus}</h2>
            <p className="mt-4 text-muted">{project.focus}</p>
            {project.note ? <p className="mt-4 border-l-2 border-accent pl-4 text-sm text-ink">{project.note}</p> : null}
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">{copy.labels.delivered}</h2>
            <ul className="mt-4 space-y-3">
              {project.work.map((item) => (
                <li key={item} className="border-t border-line pt-3 text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <section className="border-b border-line">
        <Container className="py-16">
          <h2 className="italic text-xs tracking-widest text-muted uppercase">{copy.labels.relatedServices}</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {services.map((service) => (
              <li key={service.slug}>
                <a
                  href={route.service(service.slug)}
                  className="inline-flex min-h-11 items-center border border-line px-4 text-sm hover:border-ink"
                >
                  {service.name}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="bg-ink text-paper">
        <Container className="flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-xl font-display text-3xl font-semibold">{copy.home.closeTitle}</h2>
          <Cta href={route.meet} variant="inverse">
            {copy.actions.meet}
          </Cta>
        </Container>
      </section>
    </Shell>
  );
}
