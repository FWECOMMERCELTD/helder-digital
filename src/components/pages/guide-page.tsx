import { Cta } from "@/components/cta";
import { Container, Crumbs, Shell } from "@/components/layout";
import { guidesFor, type Guide } from "@/content/guides";
import { getCopy, paths } from "@/content/site";
import type { Locale } from "@/content/types";

export function GuidePage({ locale, guide }: { locale: Locale; guide: Guide }) {
  const copy = getCopy(locale);
  const route = paths(locale);
  const others = guidesFor(locale).filter((item) => item.slug !== guide.slug);

  return (
    <Shell locale={locale}>
      <article className="bg-white">
        <Container className="max-w-3xl py-14 lg:py-20">
          <Crumbs locale={locale} items={[{ href: route.services, label: copy.nav.services }, { label: guide.title }]} />
          <h1 className="mt-10 font-heavy text-5xl font-extrabold tracking-tight text-ink sm:text-6xl">{guide.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-neutral-600">{guide.lead}</p>
        </Container>
        <div className="mx-auto max-w-5xl space-y-14 px-5 pb-8 sm:px-8">
          {guide.blocks.map((block, index) =>
            block.image ? (
              <img
                key={block.image + index}
                src={block.image}
                alt=""
                className="aspect-[16/10] w-full rounded-[1.4rem] object-cover"
              />
            ) : (
              <div key={block.heading} className="mx-auto max-w-3xl">
                <h2 className="font-heavy text-3xl font-extrabold tracking-tight text-ink">{block.heading}</h2>
                <p className="mt-4 text-base leading-relaxed text-neutral-600">{block.text}</p>
              </div>
            ),
          )}
        </div>
        <Container className="max-w-3xl py-16">
          <h2 className="font-heavy text-3xl font-extrabold tracking-tight text-ink">
            {locale === "nl" ? "Bekijken we het samen?" : "Shall we look at it together?"}
          </h2>
          <p className="mt-4 max-w-xl text-neutral-600">
            {locale === "nl"
              ? "Een kennismaking, zonder verplichting. We luisteren naar de zaak en zeggen wat mogelijk is."
              : "An introduction, without obligation. We listen to the business and say what is possible."}
          </p>
          <div className="mt-8">
            <Cta href={route.meet}>{locale === "nl" ? "Plan een kennismaking" : "Plan an introduction"}</Cta>
          </div>
          <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 text-sm">
            {others.map((item) => (
              <li key={item.slug}>
                <a href={`${route.services}/${item.slug}`} className="font-medium text-ink underline decoration-black/20 underline-offset-4 hover:text-accent">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </article>
    </Shell>
  );
}
