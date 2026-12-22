"use client";

import { useState } from "react";
import { CalInline } from "@/components/booking";
import { Cta } from "@/components/cta";
import { Container, Shell } from "@/components/layout";
import { FaqList, HeroStage } from "@/components/stage";
import { Wave } from "@/components/wave";
import { getCopy, organizationJsonLd, paths } from "@/content/site";
import type { Locale } from "@/content/types";

function ServiceSwitch({ locale }: { locale: Locale }) {
  const nl = locale === "nl";
  const route = paths(locale);
  const items = nl
    ? [
        {
          title: "Website",
          aside: "webshop",
          kicker: "Website",
          heading: "Een site in uw stijl, gemaakt om te kiezen",
          body: "Voor een website kijken we naar uw doelgroep, hoe u in de markt staat en een basis-SEO. Het resultaat is een mooie site in uw huisstijl, gebouwd om te converteren. Voor een webshop catalogiseren we uw producten, met de focus op verkoop. De prijs ligt vooraf vast.",
          image: "/images/guides/site-desk.jpg",
          href: `${route.services}/website`,
        },
        {
          title: "Huisstijl",
          aside: "",
          kicker: "Huisstijl",
          heading: "Eén herkenbare lijn",
          body: "Van logo tot volledige huisstijl, visitekaartjes en stickers. Alles kan ontworpen worden, of een uitstraling die u al hebt en die dezelfde lijn krijgt.",
          image: "/images/guides/swatches.jpg",
          href: `${route.services}/huisstijl`,
        },
        {
          title: "Automations",
          aside: "",
          kicker: "Automations",
          heading: "Taken die vanzelf lopen",
          body: "Een bevestiging, een herinnering, of een paar stappen na elkaar. We kijken wat voor uw zaak zinvol is, en bouwen alleen dat.",
          image: "/images/guides/calendar.jpg",
          href: `${route.services}/automations`,
        },
      ]
    : [
        {
          title: "Website",
          aside: "shop",
          kicker: "Website",
          heading: "Clear, built to convert, in your style",
          body: "For a website we look at your audience, where you stand and a basic SEO setup. You get a clear site in your identity, built to convert. For a shop we catalogue your products, with the focus on sales. The price is fixed up front.",
          image: "/images/guides/site-desk.jpg",
          href: `${route.services}/website`,
        },
        {
          title: "Identity",
          aside: "",
          kicker: "Identity",
          heading: "One recognisable line",
          body: "From a logo to a full identity, business cards and stickers. Everything can be designed, or a look you already have, brought onto one line.",
          image: "/images/guides/swatches.jpg",
          href: `${route.services}/huisstijl`,
        },
        {
          title: "Automations",
          aside: "",
          kicker: "Automations",
          heading: "Tasks that run themselves",
          body: "A confirmation, a reminder, or a few steps in a row. We look at what is useful for your business, and build only that.",
          image: "/images/guides/calendar.jpg",
          href: `${route.services}/automations`,
        },
      ];
  const [on, setOn] = useState(0);
  const current = items[on];

  return (
    <div className="mx-auto mt-10 max-w-5xl lg:mt-14">
      <div className="flex flex-wrap items-end justify-center gap-x-6 gap-y-3 sm:gap-x-10" role="tablist" aria-label={nl ? "Diensten" : "Services"}>
        {items.map((item, index) => {
          const active = index === on;
          const label = item.aside ? `${item.title} / ${item.aside}` : item.title;
          return (
            <button
              key={item.title}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setOn(index)}
              className={
                active
                  ? "border-b-2 border-white pb-1 font-heavy text-lg font-extrabold tracking-tight text-white sm:text-2xl"
                  : "border-b-2 border-transparent pb-1 font-heavy text-lg font-extrabold tracking-tight text-white/45 hover:text-white/80 sm:text-2xl"
              }
            >
              {label}
            </button>
          );
        })}
      </div>
      <div key={current.href} className="offer-pane mt-8 overflow-hidden rounded-[1.6rem] bg-white text-left text-ink shadow-[0_24px_50px_-32px_rgba(0,0,0,0.55)] lg:grid lg:min-h-[420px] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-7 py-10 sm:px-12 sm:py-12">
          <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">{current.kicker}</p>
          <h3 className="mt-4 max-w-sm font-heavy text-3xl font-extrabold tracking-tight sm:text-4xl">{current.heading}</h3>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-neutral-600">{current.body}</p>
          <a href={current.href} className="mt-8 inline-flex w-fit items-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-ink">
            {nl ? "Lees meer" : "Read more"}
          </a>
        </div>
        <img src={current.image} alt="" className="h-64 w-full object-cover lg:h-full lg:min-h-[420px]" />
      </div>
    </div>
  );
}

const lines = {
  nl: {
    forWho: "Voor wie",
    forWhoTitle: "Een digitale aanpak die bij uw zaak past.",
    forWhoBody:
      "Voor praktijken, ateliers, horeca en gespecialiseerde ondernemingen die online hetzelfde niveau willen als in de zaak. We bekijken wat uw onderneming nodig heeft en vertalen dat naar een digitale oplossing die daarbij past.",
    why: "Waarom het loont",
    gets: "Wat je krijgt",
    getsTitle: "Een site die aanvoelt als de zaak. En volledige helderheid.",
    askTitle: "Vaak gestelde vragen",
    doTitle: "Wat we doen",
    clear: "Transparantie",
    clearTitle: "Transparantie staat op één.",
    clearBody:
      "U weet vooraf wat er gebeurt, wat het kost en wat vastligt. Geen verborgen kosten. Na volledige betaling blijven de site, de content en de accounts van u.",
    jacket: "Een oud jasje",
    jacketTitle: "Een verouderde site, opnieuw aangekleed.",
    jacketBody: "Veel zaken hebben al een site. Die is alleen blijven staan. HELDER maakt er iets van dat mensen vandaag vertrouwen.",
    jacketNote: "Voorbeeld van de aanpak. Frituur De Linde is geen klant.",
    before: "Voordien",
    after: "Nadien",
  },
  en: {
    forWho: "Who it is for",
    forWhoTitle: "A digital approach that fits your business.",
    forWhoBody:
      "For practices, studios, hospitality and specialist businesses that want the same standard online as in the room. We look at what the business needs and turn that into a digital solution that matches it.",
    why: "Why it matters",
    gets: "What you get",
    getsTitle: "A site that feels like the business. And full clarity.",
    askTitle: "Frequently asked questions",
    doTitle: "What we do",
    clear: "Transparency",
    clearTitle: "Transparency comes first.",
    clearBody:
      "You know in advance what happens, what it costs and what is fixed. No hidden costs. After full payment the site, the content and the accounts stay yours.",
    jacket: "A new jacket",
    jacketTitle: "An outdated site, dressed again.",
    jacketBody: "Many businesses already have a site. It has simply been left behind. HELDER turns it into something people trust today.",
    jacketNote: "An example of the approach. Frituur De Linde is not a client.",
    before: "Before",
    after: "After",
  },
} as const;

const pitch = {
  nl: {
    rival: "Uw concurrenten staan niet stil. Uw digitale aanwezigheid mag dat ook niet doen.",
    rivalBody:
      "Terwijl potentiële klanten online zoeken, vergelijken en kiezen, zijn andere zaken misschien al zichtbaar waar uw klanten zoeken. Een sterke digitale aanwezigheid helpt uw zaak relevant te blijven.",
    siteMore:
      "Een sterke digitale aanwezigheid helpt uw onderneming om beter gevonden te worden, vertrouwen op te bouwen en klanten gemakkelijker te bereiken.",
    cmpTitle: "Het verschil tussen aanwezig zijn en vooruitgaan.",
    cmpBody:
      "Wanneer klanten online zoeken, vergelijken ze ondernemingen op vindbaarheid, uitstraling en gemak. Een sterke digitale basis helpt uw zaak om mee in beeld te komen.",
    cmpClose:
      "Een sterke digitale aanwezigheid maakt uw zaak beter voorbereid op hoe klanten vandaag zoeken, vergelijken en kiezen. Meer klanten is geen garantie.",
    cmpCta: "Ontdek wat mogelijk is voor uw onderneming",
    without: "Zonder sterke digitale aanwezigheid",
    with: "Met een sterke digitale aanwezigheid",
    rows: [
      ["Online vindbaarheid", "Mensen vinden u vooral via mond-tot-mond of toeval.", "Een professionele basis via website, Google en lokale vindbaarheid."],
      ["Nieuwe klanten", "U bereikt vooral wie u al kent.", "Een duidelijke site en een herkenbare uitstraling helpen nieuwe mensen kiezen."],
      ["Concurrentie", "Wie u online niet vindt, kan bij een concurrent terechtkomen.", "U bent mee zichtbaar wanneer iemand vergelijkt en beslist."],
      ["Bestellen en reserveren", "Klanten moeten bellen, langskomen of een extern platform gebruiken.", "Via uw site kunnen aanvragen, reservaties of bestellingen, als de site dat kan."],
      ["Klantenrelaties", "Weinig structuur om bestaande klanten opnieuw te bereiken.", "Nieuwsbrieven en eigen communicatie, met toestemming, houden het contact vast."],
      ["Uitstraling", "Een verouderde aanwezigheid kan twijfel zaaien.", "Een verzorgde site en consistente communicatie helpen vertrouwen op te bouwen."],
      ["Inzicht", "Moeilijk te weten hoeveel mensen uw aanbod online zien.", "Met analytics volgt u bezoek, aanvragen en belangrijke acties."],
      ["Later", "Verbeteringen blijven liggen zonder digitale basis.", "De site kan later meegroeien: shop, boekingen, bestellingen, automatisering."],
    ],
    moreTitle: "Meer dan een website. Een sterkere digitale positie.",
    benefits: [
      ["Nieuwe klanten bereiken", "Via een duidelijke website, een herkenbare huisstijl en een bestelling of afspraak online."],
      ["Maak kiezen eenvoudiger", "Aanbod, foto's, uren en diensten. Contact, een reservatie of een bestelling zonder omweg."],
      ["Uw eigen digitale kanaal", "Meer controle over uw presentatie en rechtstreekse klantenrelaties. Zien wat werkt, en waar het beter kan."],
    ],
    flexTitle: "Uw onderneming is uniek. Uw digitale oplossing mag dat ook zijn.",
    flexBody:
      "Van een website of webshop tot een huisstijl en automations. We bekijken samen wat uw onderneming nodig heeft. Geen verplichte standaardpakketten. Diensten kunnen apart of samen, afhankelijk van uw wensen.",
    flexItems: [
      ["Start", "Een professionele website en een sterke online basis."],
      ["Groei", "Een huisstijl die de zaak herkenbaar maakt, op de site en daarbuiten."],
      ["Maatwerk", "Online bestellingen, reservaties, dashboards en automatiseringen op maat."],
    ],
    flexCta: "Bespreek uw project",
    aboutTitle: "Praktische ervaring. Persoonlijke betrokkenheid.",
    aboutBody:
      "Meer dan drie jaar persoonlijke praktijkervaring met webdesign, webshops, branding, indeling, conversie en automations.",
  },
  en: {
    rival: "Your competitors are not standing still. Your digital presence should not either.",
    rivalBody:
      "While people search, compare and choose online, other businesses may already be visible where your customers look. A strong digital presence helps you stay relevant.",
    siteMore:
      "A strong digital presence helps your business be found, build trust and make it easier for customers to reach you.",
    cmpTitle: "The difference between being present and moving forward.",
    cmpBody:
      "When customers search online, they compare businesses on how easy they are to find, how they look and how easy they are to use. A solid digital base helps your business stay in view.",
    cmpClose:
      "A strong digital presence prepares your business for how customers search, compare and decide today. More customers is not a guarantee.",
    cmpCta: "See what is possible for your business",
    without: "Without a strong digital presence",
    with: "With a strong digital presence",
    rows: [
      ["Being found", "People find you mainly by word of mouth or chance.", "A professional base through a website, Google and local visibility."],
      ["New customers", "You mostly reach people who already know you.", "A clear site and a recognisable look help new people choose."],
      ["Competition", "If they cannot find you, they may choose a competitor.", "You are visible when someone compares and decides."],
      ["Orders and bookings", "Customers have to call, visit or use an outside platform.", "Through your site they can enquire, book or order, when the site supports it."],
      ["Relationships", "Little structure for reaching existing customers again.", "Newsletters and your own communication, with consent, keep the contact."],
      ["Impression", "An outdated presence can create doubt.", "A cared-for site and consistent communication help build trust."],
      ["Insight", "Hard to know how many people see your offer online.", "With analytics you follow visits, enquiries and important actions."],
      ["Later", "Improvements stall without a digital base.", "The site can grow later: a shop, bookings, orders, automation."],
    ],
    moreTitle: "More than a website. A stronger digital position.",
    benefits: [
      ["Reach new customers", "Through a clear website, a recognisable identity, and an order or booking online."],
      ["Make choosing easier", "Your offer, photos, hours and services. Contact, a booking or an order without a detour."],
      ["Your own digital channel", "More control over your presentation and direct customer relationships. See what works, and where it can improve."],
    ],
    flexTitle: "Your business is unique. The digital solution can be too.",
    flexBody:
      "From a website or shop to a brand identity and automations. We look together at what your business needs. No compulsory packages. Services can be offered separately or combined.",
    flexItems: [
      ["Start", "A professional website and a strong online base."],
      ["Growth", "An identity that makes the business recognisable, on the site and beyond."],
      ["Custom", "Online orders, bookings, dashboards and automation, built to fit."],
    ],
    flexCta: "Discuss your project",
    aboutTitle: "Practical experience. Personal involvement.",
    aboutBody:
      "More than three years of personal, hands-on experience with web design, shops, branding, layout, conversion and automations.",
  },
} as const;

export function HomePage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const route = paths(locale);
  const home = copy.home;
  const text = lines[locale];
  const extra = pitch[locale];

  return (
    <Shell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />

      <section className="relative overflow-hidden bg-[#efe4d2]">
        <Container className="relative grid items-center gap-6 py-8 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-5">
            <p className="text-sm text-ink/70">{home.eyebrow}</p>
            <h1 className="mt-2 font-display text-[2.35rem] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {locale === "nl" ? (
                <>
                  <span className="block leading-[1.05] text-ink">Uw onderneming</span>
                  <span className="block pb-1 leading-[1.05] text-accent">digitaal sterker.</span>
                </>
              ) : (
                <>
                  <span className="block leading-[1.05] text-ink">Your business,</span>
                  <span className="block pb-1 leading-[1.05] text-accent">digitally stronger.</span>
                </>
              )}
            </h1>
            <p className="mt-4 hidden max-w-md text-base leading-relaxed text-ink/80 lg:block">{home.lead}</p>
            <div className="mt-6 hidden flex-wrap items-center gap-x-5 gap-y-3 lg:flex">
              <Cta href={route.meet} className="px-7 py-3 text-base shadow-[0_16px_30px_-14px_rgba(65,105,223,0.85)]">
                {copy.actions.meet}
              </Cta>
              <a href={route.cases} className="text-sm font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                {copy.actions.work}
              </a>
            </div>
          </div>
          <div className="relative lg:col-span-7">
            <HeroStage locale={locale} />
          </div>
          <div className="lg:hidden">
            <p className="text-sm leading-relaxed text-ink/80">{home.lead}</p>
            <Cta href={route.meet} className="mt-4 w-full px-5 py-3 text-sm shadow-[0_16px_30px_-14px_rgba(65,105,223,0.85)]">
              {copy.actions.meet}
            </Cta>
          </div>
        </Container>
        <Wave flip drift className="text-[#4169df]" />
      </section>

      <section className="overflow-hidden bg-[#4169df] text-paper">
        <Container className="py-16 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <p className="italic text-xs tracking-[0.16em] text-honey uppercase">{text.forWho}</p>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{text.forWhoTitle}</h2>
            </div>
            <p className="text-paper-dim lg:col-span-6 lg:col-start-7">{text.forWhoBody}</p>
          </div>
        </Container>
        <Wave drift className="text-[#f4efe6]" />
      </section>

      <section className="overflow-hidden bg-[#f4efe6]">
        <Container className="py-12 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[9.5rem_1fr] lg:gap-14">
            <img src="/images/brand/mark.png" alt="" className="h-36 w-auto lg:h-44" />
            <div>
              <h2 className="font-sans text-lg text-ink italic">{locale === "nl" ? "Waarom HELDER" : "Why HELDER"}</h2>
              <ul className="mt-2">
                {(locale === "nl"
                  ? [
                      ["Heldere communicatie", "Duidelijke afspraken, en rechtstreeks contact."],
                      ["Heldere kwaliteit", "Werk dat het niveau van uw onderneming aankan."],
                      ["Een tevreden klant", "We houden u zo tevreden mogelijk, van start tot oplevering."],
                    ]
                  : [
                      ["Clear communication", "Clear agreements, and direct contact."],
                      ["Clear quality", "Work that matches the standard of your business."],
                      ["A satisfied client", "We keep you as happy as we can, from the start through delivery."],
                    ]
                ).map(([title, line]) => (
                  <li key={title} className="grid gap-1 border-t border-ink/15 py-4 sm:grid-cols-[13.5rem_1fr] sm:items-baseline sm:gap-8">
                    <p className="font-display text-lg leading-none font-semibold tracking-tight lg:text-2xl">{title}</p>
                    <p className="hidden text-sm leading-snug text-muted lg:block">{line}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
        <Wave className="text-[#4169df]" />
      </section>

      <section id="diensten" className="relative scroll-mt-20 overflow-hidden bg-[#4169df] text-white">
        <Container className="relative py-16 text-center lg:py-24">
          <h2 className="font-heavy text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">{locale === "nl" ? "Diensten" : "Services"}</h2>
          <ServiceSwitch locale={locale} />
          <ol className="relative mt-16 grid gap-8 text-left sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-6 lg:text-center">
            <div aria-hidden="true" className="absolute top-[18px] right-[12.5%] left-[12.5%] hidden h-px bg-white/30 lg:block" />
            {home.steps.map((step) => (
              <li key={step.n} className="relative lg:text-center">
                <span className="relative z-10 mx-auto flex size-9 items-center justify-center rounded-full bg-honey font-display text-sm font-semibold text-ink">
                  {step.n}
                </span>
                <p className="mt-3 text-[11px] font-medium tracking-[0.14em] text-white/80 uppercase italic">{step.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
        <Wave flip className="text-[#efe4d2]" />
      </section>

      <section className="relative -mt-px overflow-hidden bg-[#efe4d2]">
        <img src="/images/guides/search.jpg" alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#efe4d2_0%,rgba(239,228,210,0.82)_72px,rgba(239,228,210,0.5)_100%),linear-gradient(90deg,rgba(239,228,210,0.9)_0%,rgba(239,228,210,0.35)_100%)]" />
        <Container className="relative py-4 lg:py-6">
          <div className="grid items-end gap-2 lg:grid-cols-12">
            <h2 className="font-display text-lg leading-snug font-semibold tracking-tight lg:col-span-7 lg:text-2xl">
              <span className="lg:hidden">{locale === "nl" ? "Zonder of met een sterke site." : "Without or with a strong site."}</span>
              <span className="hidden lg:inline">{extra.rival}</span>
            </h2>
            <div className="hidden max-w-xs lg:col-span-4 lg:col-start-9 lg:block">
              <p className="text-xs leading-relaxed text-muted">
                {locale === "nl"
                  ? "Klanten zoeken, vergelijken en kiezen online. Een sterke basis houdt uw zaak in beeld."
                  : "Customers search, compare and choose online. A strong base keeps your business in view."}
              </p>
              <p className="mt-1 text-xs text-accent italic">{locale === "nl" ? "Lokale groei begint online." : "Local growth starts online."}</p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 lg:mt-4 lg:gap-8">
            <div className="enter-left">
              <p className="text-[10px] tracking-[0.12em] text-muted uppercase">
                <span className="lg:hidden">{locale === "nl" ? "Zonder" : "Without"}</span>
                <span className="hidden lg:inline">{extra.without}</span>
              </p>
              <ul className="mt-2 flex flex-col gap-1">
                {(locale === "nl"
                  ? ["Moeilijk vindbaar", "Alleen bekenden", "Verouderde info", "Extra drempels"]
                  : ["Hard to find", "Only people you know", "Outdated info", "Extra hurdles"]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-1.5 text-sm leading-5 text-ink">
                    <span className="w-3 shrink-0 text-[#c4453a]" aria-hidden="true">×</span>
                    <span>{item}</span>
                  </li>
                ))}
                {(locale === "nl"
                  ? ["Geen sterke eerste indruk", "Concurrenten winnen de vergelijking"]
                  : ["No strong first impression", "Competitors win the comparison"]
                ).map((item) => (
                  <li key={item} className="hidden items-start gap-1.5 text-sm leading-5 text-ink lg:flex">
                    <span className="w-3 shrink-0 text-[#c4453a]" aria-hidden="true">×</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="enter-right">
              <p className="text-[10px] tracking-[0.12em] text-accent uppercase">
                <span className="lg:hidden">{locale === "nl" ? "Met" : "With"}</span>
                <span className="hidden lg:inline">{extra.with}</span>
              </p>
              <ul className="mt-2 space-y-1.5">
                {(locale === "nl"
                  ? [
                      ["Gevonden worden", "Gevonden worden", "Website en Google, wanneer iemand in de buurt zoekt."],
                      ["Nieuwe klanten", "Nieuwe klanten", "Een duidelijke site, een herkenbare uitstraling en een bestelling of afspraak online."],
                      ["Meteen kiezen", "Meteen kiezen", "Aanbod, foto's, uren. Reservatie of bestelling online."],
                      ["Meer resultaat", "Groei zonder grote investering", "Slimme digitale oplossingen met een sterke meerwaarde voor uw onderneming."],
                    ]
                  : [
                      ["Get found", "Get found", "Website and Google, when someone nearby is searching."],
                      ["New customers", "New customers", "A clear site, a recognisable look, and an order or booking online."],
                      ["Choose at once", "Choose at once", "Offer, photos, hours. A booking or an order online."],
                      ["More result", "Growth without a large investment", "Smart digital solutions with clear value for your business."],
                    ]
                ).map(([short, title, line]) => (
                  <li key={title}>
                    <p className="flex items-start gap-1.5 text-sm font-semibold leading-5">
                      <svg viewBox="0 0 16 16" className="mt-0.5 size-3.5 shrink-0 text-[#1f8a4c]" aria-hidden="true">
                        <path className="tick" d="M3 8.2 6.2 11.3 13 4.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="lg:hidden">{short}</span>
                      <span className="hidden lg:inline">{title}</span>
                    </p>
                    <p className="mt-0.5 hidden pl-5 text-xs leading-snug text-muted lg:block">{line}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4">
            <Cta href={route.meet} className="w-full sm:w-auto">{extra.cmpCta}</Cta>
          </div>
        </Container>
        <Wave className="text-[#efe4d4]" />
      </section>

      <section id="kennismaking" className="relative scroll-mt-20 overflow-hidden bg-[#efe4d4]">
        <Container className="relative pt-14 lg:pt-20">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-[1.6rem] bg-white shadow-[0_24px_50px_-36px_rgba(28,26,23,0.35)]">
            <CalInline />
          </div>
        </Container>
        <Container className="relative py-16 lg:py-24">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{text.askTitle}</h2>
          <FaqList locale={locale} />
        </Container>
        <Wave flip className="text-[#4169df]" />
      </section>
    </Shell>
  );
}
