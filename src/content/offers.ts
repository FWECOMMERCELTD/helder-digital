import type { Locale } from "./types";

export type OfferId = "website" | "branding" | "automation";

export interface OfferChoice {
  id: string;
  label: string;
  result: string;
}

export interface OfferExtra {
  id: string;
  label: string;
}

export interface Offer {
  id: OfferId;
  number: string;
  name: string;
  intro: string;
  choices: OfferChoice[];
  extras?: OfferExtra[];
}

export interface OfferCopy {
  choose: string;
  gets: string;
  extras: string;
  also: string;
  cta: string;
  close: string;
  closeCta: string;
  note: string;
  items: Offer[];
}

const nl: OfferCopy = {
  choose: "U kiest",
  gets: "U krijgt",
  extras: "Optioneel erbij",
  also: "Ook meegenomen",
  cta: "Bespreek uw project",
  close: "Geen vaste pakketten en geen prijzen op deze pagina. We kijken samen wat nodig is.",
  closeCta: "Bespreek uw project",
  note: "Keuze",
  items: [
    {
      id: "website",
      number: "01",
      name: "Website / Webshop",
      intro: "Een professionele website of webshop die werkt op mobiel en desktop.",
      choices: [
        {
          id: "site",
          label: "Alleen website",
          result: "Een site die toont wie u bent, wat u doet en hoe iemand contact opneemt. Op telefoon en computer.",
        },
        {
          id: "shop",
          label: "Alleen webshop",
          result: "Een shop om producten te tonen en online te verkopen, met een winkelmand en een duidelijke afrekening.",
        },
        {
          id: "both",
          label: "Website + webshop",
          result: "Bedrijfsinfo en verkoop in één. Bezoekers vinden u, en kunnen meteen bestellen.",
        },
      ],
      extras: [
        { id: "pages", label: "Extra pagina’s" },
        { id: "orders", label: "Online bestelsysteem" },
        { id: "seo", label: "Basis SEO + lokale zichtbaarheid" },
        { id: "cms", label: "CMS" },
      ],
    },
    {
      id: "branding",
      number: "02",
      name: "Branding / Logo / Huisstijl",
      intro: "Van logo tot volledige huisstijl, of uw bestaande uitstraling professionaliseren.",
      choices: [
        {
          id: "logo",
          label: "Logo + basis huisstijl",
          result: "Een logo, kleuren en lettertypes die u meteen kunt gebruiken op kaart, site en sociale media.",
        },
        {
          id: "full",
          label: "Volledige huisstijl",
          result: "Logo, kleuren, typografie en toepassingen voor website, drukwerk en sociale media.",
        },
        {
          id: "refresh",
          label: "Professionalisering (oud naar nieuw)",
          result: "De bestaande uitstraling wordt strakker en consistenter, zonder van nul te beginnen.",
        },
      ],
    },
    {
      id: "automation",
      number: "03",
      name: "Automations",
      intro: "Repetitieve taken automatiseren zodat u minder tijd verliest.",
      choices: [
        {
          id: "simple",
          label: "Eenvoudige automations",
          result: "Eén vaste taak loopt vanzelf. Een bevestiging, een melding of een herinnering.",
        },
        {
          id: "extended",
          label: "Uitgebreidere automations",
          result: "Meerdere stappen aan elkaar, van een aanvraag tot de opvolging.",
        },
        {
          id: "custom",
          label: "Volledig op maat",
          result: "We bekijken samen wat uw zaak nodig heeft, en bouwen alleen wat voor u zinvol is.",
        },
      ],
    },
  ],
};

const en: OfferCopy = {
  choose: "You choose",
  gets: "You get",
  extras: "Optional add-ons",
  also: "Also included in the brief",
  cta: "Discuss your project",
  close: "No fixed packages and no prices on this page. We look together at what is needed.",
  closeCta: "Discuss your project",
  note: "Choice",
  items: [
    {
      id: "website",
      number: "01",
      name: "Website / Shop",
      intro: "A professional website or shop that works on mobile and desktop.",
      choices: [
        {
          id: "site",
          label: "Website only",
          result: "A site that shows who you are, what you do and how to get in touch. On phone and computer.",
        },
        {
          id: "shop",
          label: "Shop only",
          result: "A shop to present products and sell online, with a basket and a clear checkout.",
        },
        {
          id: "both",
          label: "Website + shop",
          result: "Company information and sales in one place. Visitors find you, and can order straight away.",
        },
      ],
      extras: [
        { id: "pages", label: "Extra pages" },
        { id: "orders", label: "Online ordering" },
        { id: "seo", label: "Basic SEO + local visibility" },
        { id: "cms", label: "CMS" },
      ],
    },
    {
      id: "branding",
      number: "02",
      name: "Branding / Logo / Identity",
      intro: "From a logo to a full identity, or a cleaner version of the look you already have.",
      choices: [
        {
          id: "logo",
          label: "Logo + basic identity",
          result: "A logo, colours and type you can use at once on a card, the site and social media.",
        },
        {
          id: "full",
          label: "Full identity",
          result: "Logo, colours, typography and applications for the website, print and social media.",
        },
        {
          id: "refresh",
          label: "From old to new",
          result: "The existing look becomes tighter and more consistent, without starting from zero.",
        },
      ],
    },
    {
      id: "automation",
      number: "03",
      name: "Automations",
      intro: "Automate repetitive tasks so you spend less time on the same work.",
      choices: [
        {
          id: "simple",
          label: "Simple automations",
          result: "One fixed task runs by itself. A confirmation, a notice or a reminder.",
        },
        {
          id: "extended",
          label: "Broader automations",
          result: "Several steps linked together, from an enquiry through to the follow-up.",
        },
        {
          id: "custom",
          label: "Fully custom",
          result: "We look together at what the business needs, and build only what is useful for you.",
        },
      ],
    },
  ],
};

export function offerCopy(locale: Locale) {
  return locale === "nl" ? nl : en;
}

export function offerById(locale: Locale, id: string) {
  return offerCopy(locale).items.find((item) => item.id === id);
}
