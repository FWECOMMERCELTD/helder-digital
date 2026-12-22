import type { Locale, ServiceSlug, CaseSlug } from "./types";
import { GUIDE_SLUGS } from "./guides";
import { en } from "./en";
import { nl } from "./nl";

/** Change this when the real domain is known. Used for canonical URLs and the sitemap. */
export const SITE_URL = "https://helder.digital";

/**
 * Set this to the studio inbox. While empty, enquiry forms prepare a message
 * you can copy or download. They never pretend a message was delivered.
 */
export const INQUIRY_EMAIL = "hello@expora.be";

/**
 * Cal.com event link, without the domain. Example: "helder/kennismaking".
 * Empty until the real calendar exists. The contact page then keeps the form.
 */
export const BOOKING_LINK = "";

const copies = { nl, en } as const;

export function getCopy(locale: Locale) {
  return copies[locale];
}

export function serviceBySlug(locale: Locale, slug: string) {
  return getCopy(locale).services.find((service) => service.slug === slug);
}

export function caseBySlug(locale: Locale, slug: string) {
  return getCopy(locale).cases.find((item) => item.slug === slug);
}

export function isLocale(value: string): value is Locale {
  return value === "nl" || value === "en";
}

type Pair = { nl: string; en: string };

const STATIC_PAIRS: Pair[] = [
  { nl: "/", en: "/en" },
  { nl: "/diensten", en: "/en/services" },
  { nl: "/cases", en: "/en/cases" },
  { nl: "/over-ons", en: "/en/about" },
  { nl: "/contact", en: "/en/contact" },
];

const SERVICE_SLUGS: ServiceSlug[] = [
  "web-design",
  "social-media",
  "seo",
  "marketing",
  "automation",
];

const CASE_SLUGS: CaseSlug[] = [
  "officina-di-nando",
  "kastor",
  "zondagsgevoel",
];

export function allPairs(): Pair[] {
  return [
    ...STATIC_PAIRS,
    ...SERVICE_SLUGS.map((slug) => ({
      nl: `/diensten/${slug}`,
      en: `/en/services/${slug}`,
    })),
    ...GUIDE_SLUGS.map((slug) => ({
      nl: `/diensten/${slug}`,
      en: `/en/services/${slug}`,
    })),
    ...CASE_SLUGS.map((slug) => ({
      nl: `/cases/${slug}`,
      en: `/en/cases/${slug}`,
    })),
  ];
}

export function paths(locale: Locale) {
  const pair = (item: Pair) => (locale === "nl" ? item.nl : item.en);
  const map = Object.fromEntries(
    [
      ["home", STATIC_PAIRS[0]],
      ["services", STATIC_PAIRS[1]],
      ["cases", STATIC_PAIRS[2]],
      ["about", STATIC_PAIRS[3]],
      ["contact", STATIC_PAIRS[4]],
    ].map(([key, value]) => [key, pair(value as Pair)]),
  ) as {
    home: string;
    services: string;
    cases: string;
    about: string;
    contact: string;
  };

  return {
    ...map,
    service: (slug: ServiceSlug) =>
      locale === "nl" ? `/diensten/${slug}` : `/en/services/${slug}`,
    project: (slug: CaseSlug) =>
      locale === "nl" ? `/cases/${slug}` : `/en/cases/${slug}`,
    meet: `${locale === "nl" ? "/" : "/en"}#kennismaking`,
    quote: `${map.contact}?intent=quote`,
  };
}

export function alternate(pathname: string, target: Locale) {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const found = allPairs().find((pair) => pair.nl === clean || pair.en === clean);
  if (!found) return target === "nl" ? "/" : "/en";
  return target === "nl" ? found.nl : found.en;
}

export function pairFor(pathname: string): Pair {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return (
    allPairs().find((pair) => pair.nl === clean || pair.en === clean) ?? {
      nl: "/",
      en: "/en",
    }
  );
}

export function headFor(opts: {
  title: string;
  description: string;
  path: string;
}) {
  const pair = pairFor(opts.path);
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { name: "robots", content: "index,follow" },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}${opts.path}` },
      { rel: "alternate", hrefLang: "nl", href: `${SITE_URL}${pair.nl}` },
      { rel: "alternate", hrefLang: "en", href: `${SITE_URL}${pair.en}` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}${pair.nl}` },
    ],
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "HELDER Digital",
    url: SITE_URL,
    areaServed: { "@type": "Country", name: "Belgium" },
    description:
      "Digital studio in Flanders for websites, visibility, content, marketing and practical digital tools.",
    knowsLanguage: ["nl", "en"],
  };
}
