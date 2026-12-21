import type { Locale } from "./types";

export type GuideSlug = "website" | "huisstijl" | "automations";

export interface GuideBlock {
  heading?: string;
  text?: string;
  image?: string;
}

export interface Guide {
  slug: GuideSlug;
  title: string;
  description: string;
  lead: string;
  blocks: GuideBlock[];
}

const nl: Guide[] = [
  {
    slug: "website",
    title: "Website of webshop",
    description: "Een site of webshop die bij uw zaak past, met basis-SEO, oog voor uw markt en een prijs die vooraf vastligt.",
    lead: "Voor een website kijken we naar uw doelgroep en hoe u in de markt staat. Voor een webshop zetten we uw producten in een catalogus die verkoopt. Alles in uw huisstijl.",
    blocks: [
      { image: "/images/guides/site-desk.jpg" },
      {
        heading: "Een website die bij uw zaak past",
        text: "We bekijken uw doelgroep, hoe u nu gevonden wordt en wat bezoekers moeten kunnen doen. Daarop komt een basis-SEO: paginatitels, een heldere structuur en een correcte basis. Een positie in Google beloven we niet.",
      },
      {
        heading: "Mooi, in uw huisstijl, en gemaakt om te converteren",
        text: "De site volgt uw kleuren, uw logo en uw toon. Bezoekers zien meteen wie u bent, en kunnen zonder omweg bellen, mailen, reserveren of bestellen.",
      },
      { image: "/images/guides/catalog.jpg" },
      {
        heading: "Een webshop waarin uw producten kloppen",
        text: "We catalogiseren uw producten: naam, foto, prijs en varianten, overzichtelijk voor wie wil kopen. De opbouw is gericht op conversie, van het aanbod tot de afrekening.",
      },
      {
        heading: "De prijs, vooraf",
        text: "Voor we bouwen, bespreken we de prijs. Helder, en zonder verrassingen achteraf. Geen verplichte pakketten. U weet wat erin zit, en wat niet.",
      },
    ],
  },
  {
    slug: "huisstijl",
    title: "Huisstijl",
    description: "Van logo tot volledige huisstijl, visitekaartjes en stickers.",
    lead: "Alles kan ontworpen worden. Een logo, de volledige huisstijl, visitekaartjes en stickers. Of een uitstraling die u al hebt, in één lijn.",
    blocks: [
      { image: "/images/guides/swatches.jpg" },
      {
        heading: "Een logo dat bij de zaak hoort",
        text: "Nieuw, of een bestaand logo dat strakker wordt. We vertrekken van wat u doet en voor wie, niet van een vorm die overal hetzelfde oogt.",
      },
      {
        heading: "Kleuren en lettertypes",
        text: "Een beperkt palet en letters die bij elkaar passen. Genoeg om de site, een menu of een bericht dezelfde toon te geven, zonder een map vol regels die u toch niet gebruikt.",
      },
      { image: "/images/guides/notes.jpg" },
      {
        heading: "Dezelfde lijn, overal",
        text: "Site, kaart, sociale media. Dezelfde kleuren, hetzelfde logo, dezelfde toon. Zo herkent iemand u, ook als hij u eerst op een ander kanaal zag.",
      },
      {
        heading: "Van logo tot kaartje en sticker",
        text: "Een logo, de volledige huisstijl, visitekaartjes en stickers. Wat u nodig hebt, in dezelfde kleuren en dezelfde toon. We kijken samen wat dat is, en spreken de prijs vooraf af.",
      },
    ],
  },
  {
    slug: "automations",
    title: "Automations",
    description: "Terugkerende taken die vanzelf verder lopen: een bevestiging, een herinnering of een reeks stappen.",
    lead: "Werk dat u telkens opnieuw doet, kan vaak vanzelf verder. We bouwen alleen wat voor uw zaak tijd bespaart.",
    blocks: [
      { image: "/images/guides/calendar.jpg" },
      {
        heading: "Een bevestiging die vertrekt",
        text: "Iemand vraagt een afspraak, een bestelling of een offerte. De bevestiging gaat meteen uit, met de juiste gegevens. U hoeft dat bericht niet meer over te typen.",
      },
      {
        heading: "Een herinnering op het juiste moment",
        text: "Een seintje voor een afspraak, of een opvolging als iemand nog niet reageerde. Kort, en op het moment dat het voor de klant klopt.",
      },
      { image: "/images/guides/notes.jpg" },
      {
        heading: "Meerdere stappen aan elkaar",
        text: "Van de aanvraag tot de opvolging. Een melding naar u, een bericht naar de klant, en een plek waar de afspraak of bestelling staat. Alleen de stappen die uw werking echt gebruikt.",
      },
      {
        heading: "Alleen wat zinvol is",
        text: "Geen systeem om het systeem. We kijken eerst hoe u nu werkt, en automatiseren daarna wat anders blijft liggen. Eenvoudig, uitgebreider, of volledig op maat. De prijs ligt vooraf vast.",
      },
    ],
  },
];

const en: Guide[] = [
  {
    slug: "website",
    title: "Website or shop",
    description: "A site or shop that fits your business, with basic SEO, a look at your market, and a price agreed up front.",
    lead: "For a website we look at your audience and where you stand. For a shop we put your products in a catalogue that sells. All of it in your identity.",
    blocks: [
      { image: "/images/guides/site-desk.jpg" },
      {
        heading: "A website that fits the business",
        text: "We look at your audience, how you are found now and what visitors need to be able to do. On that sits a basic SEO setup: page titles, a clear structure and a correct base. We do not promise a Google ranking.",
      },
      {
        heading: "Clear, in your identity, and built to convert",
        text: "The site follows your colours, your logo and your tone. Visitors see at once who you are, and can call, email, book or order without a detour.",
      },
      { image: "/images/guides/catalog.jpg" },
      {
        heading: "A shop where the products are right",
        text: "We catalogue your products: name, photo, price and variants, clear for someone who wants to buy. The structure is aimed at conversion, from the range through to checkout.",
      },
      {
        heading: "The price, up front",
        text: "Before we build, we agree the price. Clear, and without surprises afterwards. No forced packages. You know what is included, and what is not.",
      },
    ],
  },
  {
    slug: "huisstijl",
    title: "Identity",
    description: "From a logo to a full identity, business cards and stickers.",
    lead: "Everything can be designed. A logo, the full identity, business cards and stickers. Or a look you already have, brought onto one line.",
    blocks: [
      { image: "/images/guides/swatches.jpg" },
      {
        heading: "A logo that belongs to the business",
        text: "New, or an existing logo made tighter. We start from what you do and for whom, not from a shape that looks the same everywhere.",
      },
      {
        heading: "Colours and type",
        text: "A small palette and letters that belong together. Enough to give the site, a menu or a post the same tone, without a folder of rules you will not use.",
      },
      { image: "/images/guides/notes.jpg" },
      {
        heading: "The same line, everywhere",
        text: "Site, card, social media. The same colours, the same logo, the same tone. So someone recognises you, even if they saw you somewhere else first.",
      },
      {
        heading: "From a logo to a card and a sticker",
        text: "A logo, the full identity, business cards and stickers. Whatever you need, in the same colours and the same tone. We look together at what that is, and agree the price up front.",
      },
    ],
  },
  {
    slug: "automations",
    title: "Automations",
    description: "Repeating tasks that continue on their own: a confirmation, a reminder or a series of steps.",
    lead: "Work you do again and again can often continue by itself. We build only what saves your business time.",
    blocks: [
      { image: "/images/guides/calendar.jpg" },
      {
        heading: "A confirmation that goes out",
        text: "Someone asks for an appointment, an order or a quote. The confirmation leaves at once, with the right details. You no longer retype that message.",
      },
      {
        heading: "A reminder at the right moment",
        text: "A note before an appointment, or a follow-up if someone has not replied. Short, and at the moment that suits the customer.",
      },
      { image: "/images/guides/notes.jpg" },
      {
        heading: "Several steps, joined",
        text: "From the request through to the follow-up. A notice to you, a message to the customer, and a place where the appointment or order sits. Only the steps your work actually uses.",
      },
      {
        heading: "Only what is useful",
        text: "No system for the sake of a system. We look first at how you work now, and then automate what otherwise keeps waiting. Simple, broader, or fully tailored. The price is fixed up front.",
      },
    ],
  },
];

export const GUIDE_SLUGS: GuideSlug[] = ["website", "huisstijl", "automations"];

export function guideBySlug(locale: Locale, slug: string) {
  return (locale === "nl" ? nl : en).find((guide) => guide.slug === slug);
}

export function guidesFor(locale: Locale) {
  return locale === "nl" ? nl : en;
}
