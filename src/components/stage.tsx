import { Clock, Globe, MapPin, Navigation, Phone, Share2 } from "lucide-react";
import type { Locale } from "@/content/types";

function Chrome({ url, children, className = "" }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[22px] bg-white shadow-[0_1px_2px_rgba(20,24,22,0.05),0_22px_44px_-18px_rgba(20,24,22,0.22)] ring-1 ring-black/5 ${className}`}>
      <div className="flex items-center gap-2 bg-[#f4f4f1] px-3 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto truncate rounded-full bg-white px-3 py-1 text-[11px] text-neutral-500 ring-1 ring-black/5">{url}</span>
      </div>
      {children}
    </div>
  );
}


export function HeroStage({ locale }: { locale: Locale }) {
  const label =
    locale === "nl"
      ? "Officina Di Nando op een laptop en een telefoon"
      : "Officina Di Nando on a laptop and a phone";
  return (
    <div className="relative mx-auto h-[340px] w-full sm:h-[430px] lg:h-[520px]" role="img" aria-label={label}>
      <div className="pointer-events-none absolute top-[8%] right-[6%] h-[70%] w-[78%] rounded-[40%] bg-[#4169df]/20 blur-3xl" />
      <div className="pointer-events-none absolute right-[16%] bottom-[2%] left-[10%] h-8 rounded-[100%] bg-[#1c2430]/25 blur-xl" />

      <div className="absolute top-0 right-0 left-[8%] [perspective:1400px] sm:left-[12%]">
        <div className="origin-bottom [transform:rotateX(7deg)_rotateY(-16deg)_rotateZ(1deg)]">
          <div className="rounded-t-[1.05rem] bg-[#16181c] p-[8px] pb-0 shadow-[0_40px_60px_-28px_rgba(16,20,28,0.7)]">
            <div className="relative h-[188px] overflow-hidden rounded-t-[0.55rem] bg-[#0c0d10] sm:h-[248px] lg:h-[300px]">
              <div className="site-scroll">
                <img src="/images/proof/officina-full.jpg" alt="" className="block w-full" />
                <img src="/images/proof/officina-full.jpg" alt="" className="block w-full" />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
            </div>
            <div className="flex h-4 items-center justify-center">
              <span className="size-1 rounded-full bg-[#3a3e46]" />
            </div>
          </div>
          <div className="h-[10px] bg-gradient-to-b from-[#f3f4f6] via-[#d5d8df] to-[#b7bec8]" />
          <div className="mx-auto h-[7px] w-[72%] rounded-b-[14px] bg-gradient-to-b from-[#aeb6c2] to-[#8e97a4] shadow-[0_10px_16px_-10px_rgba(16,20,28,0.8)]" />
        </div>
      </div>

      <div className="absolute bottom-3 left-0 w-[38%] [perspective:800px] sm:bottom-6 sm:w-[30%] lg:w-[27%]">
        <div className="origin-bottom [transform:rotateY(18deg)_rotateX(6deg)]">
          <div className="rounded-[1.35rem] bg-[#0e0f12] p-[6px] shadow-[0_28px_40px_-18px_rgba(16,20,28,0.75)] ring-1 ring-white/10">
            <div className="relative h-[200px] overflow-hidden rounded-[1.05rem] bg-black sm:h-[250px] lg:h-[286px]">
              <span className="absolute top-1.5 left-1/2 z-10 h-[5px] w-10 -translate-x-1/2 rounded-full bg-black" />
              <div className="site-scroll [animation-delay:-14s]">
                <img src="/images/proof/officina-full.jpg" alt="" className="block w-full" />
                <img src="/images/proof/officina-full.jpg" alt="" className="block w-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="absolute right-1 bottom-6 rounded-full bg-[#e8782a] px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-white uppercase shadow-[0_10px_18px_-10px_rgba(180,70,10,0.9)] lg:right-2 lg:bottom-16 lg:text-[11px]">
        {locale === "nl" ? "Gerealiseerd werk" : "Selected work"}
      </p>
    </div>
  );
}

function Frame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`h-[248px] w-[300px] shrink-0 overflow-hidden rounded-[22px] shadow-[0_18px_40px_-24px_rgba(30,24,18,0.45)] ring-1 ring-black/5 sm:h-[268px] sm:w-[340px] ${className}`}>
      {children}
    </div>
  );
}

export function ExampleShelf({ locale }: { locale: Locale }) {
  const nl = locale === "nl";
  const row = (copy: number) => (
    <div key={copy} className="flex gap-5 pr-5" aria-hidden={copy === 1}>
        <Frame className="bg-white">
          <div className="flex h-full flex-col px-3.5 pt-3">
            <div className="flex items-center justify-between text-[8px]">
              <span className="flex items-center gap-1 font-semibold">
                <span className="grid size-3.5 place-items-center rounded bg-[#4169df] text-[7px] text-white">R</span>
                Rekenhuis
              </span>
              <span className="hidden text-neutral-400 sm:inline">{nl ? "Diensten  Prijzen  Over" : "Services  Pricing  About"}</span>
              <span className="flex gap-1">
                <span className="rounded-full px-1.5 py-0.5 text-neutral-500 ring-1 ring-neutral-200">{nl ? "Inloggen" : "Log in"}</span>
                <span className="rounded-full bg-[#4169df] px-1.5 py-0.5 text-white">{nl ? "Plan een gesprek" : "Book a call"}</span>
              </span>
            </div>
            <div className="mt-5 text-center">
              <span className="rounded-full bg-[#eef2ff] px-2 py-0.5 text-[8px] font-medium text-[#4169df]">{nl ? "Voor zelfstandigen" : "For independents"}</span>
              <p className="mt-2 font-display text-[22px] leading-[1.05] font-semibold text-ink">{nl ? "Cijfers die u meteen begrijpt." : "Numbers you understand at once."}</p>
              <p className="mx-auto mt-1.5 max-w-[220px] text-[9px] leading-snug text-neutral-500">{nl ? "Boekhouding en btw, uitgelegd zonder omweg." : "Bookkeeping and VAT, explained without a detour."}</p>
              <span className="mt-2 inline-block rounded-full bg-ink px-2.5 py-1 text-[9px] font-semibold text-white">{nl ? "Bekijk hoe het werkt" : "See how it works"}</span>
            </div>
            <div className="mt-auto mb-3 flex gap-2">
              <div className="flex-1 rounded-lg bg-[#f6f7fb] p-2 ring-1 ring-black/5">
                <p className="text-[8px] text-neutral-400">{nl ? "Overzicht" : "Overview"}</p>
                <div className="mt-1 flex h-8 items-end gap-1">
                  {[40, 65, 48, 80, 58].map((h) => (
                    <span key={h} className="flex-1 rounded-sm bg-[#4169df]" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              <div className="w-[42%] rounded-lg bg-white p-2 ring-1 ring-black/5">
                <p className="text-[8px] font-medium">{nl ? "Openstaand" : "Open"}</p>
                <p className="mt-1 text-[8px] text-neutral-400">{nl ? "Btw  ·  Facturen  ·  Aangifte" : "VAT  ·  Invoices  ·  Return"}</p>
              </div>
            </div>
          </div>
        </Frame>

        <Frame className="relative bg-black text-white">
          <div className="flex items-center justify-between px-3.5 pt-3 text-[8px] text-white/70">
            <b className="font-display text-[13px] tracking-[0.18em] text-white">LEIF</b>
            <span>{nl ? "Menu   Lunch   Contact" : "Menu   Lunch   Contact"}</span>
          </div>
          <div className="grid grid-cols-[1fr_108px] gap-2 px-3.5 pt-3">
            <div>
              <p className="font-display text-[22px] leading-[0.92] font-semibold">{nl ? "Keuken & lunch om de hoek." : "Kitchen and lunch nearby."}</p>
              <p className="mt-1.5 text-[8px] text-white/60">{nl ? "Warme lunch, afhalen wanneer het u past." : "A hot lunch, collected when it suits you."}</p>
            </div>
            <div className="rounded-lg bg-white p-2 text-ink">
              <p className="text-[8px] font-semibold tracking-wide">{nl ? "AFHALEN" : "TAKEAWAY"}</p>
              <p className="mt-1 text-[8px] leading-snug text-neutral-500">{nl ? "Klaar op het uur dat u kiest." : "Ready at the time you pick."}</p>
              <span className="mt-2 block bg-black py-1 text-center text-[8px] font-semibold text-white">{nl ? "Bestel" : "Order"}</span>
            </div>
          </div>
          <img src="/images/studio/cafe.jpg" alt="" className="absolute inset-x-0 bottom-0 h-[92px] w-full object-cover" />
        </Frame>

        <Frame className="relative bg-[#f6efe4]">
          <div className="flex items-center justify-between px-3.5 pt-3 text-[7px] tracking-[0.14em] text-[#8a5a3a] uppercase">
            <span>{nl ? "Eten" : "Food"}</span>
            <span>Kadebar</span>
            <span>{nl ? "Reservatie" : "Book"}</span>
          </div>
          <p className="mt-2 text-center font-serif text-[26px] leading-[0.9] text-[#b4452d]">
            Zomerterras
            <span className="block">Wintertafel</span>
            <span className="block text-[18px] text-[#8a5a3a]">aan de kade</span>
          </p>
          <div className="absolute inset-x-3 bottom-3 flex gap-1.5">
            <img src="/images/studio/fries.jpg" alt="" className="h-[78px] w-[34%] rounded-md object-cover" />
            <img src="/images/studio/bread.jpg" alt="" className="h-[92px] w-[32%] -translate-y-2 rounded-md object-cover ring-2 ring-[#f6efe4]" />
            <img src="/images/studio/cafe.jpg" alt="" className="h-[78px] w-[34%] rounded-md object-cover" />
          </div>
        </Frame>

        <Frame className="bg-[#f7f1ec]">
          <div className="grid h-full grid-cols-2">
            <div className="flex flex-col px-3.5 py-3">
              <p className="font-serif text-[11px] text-[#8d5b4a] italic">mira</p>
              <p className="mt-3 font-display text-[22px] leading-[0.95] font-semibold text-ink">{nl ? "Een knip, rustig ingepland." : "A cut, calmly booked."}</p>
              <p className="mt-2 text-[9px] text-neutral-500">{nl ? "Knippen, kleuren, baard." : "Cut, colour, beard."}</p>
              <span className="mt-auto mb-1 inline-block self-start rounded-full bg-ink px-2.5 py-1 text-[9px] font-semibold text-white">{nl ? "Maak een afspraak" : "Book a time"}</span>
            </div>
            <img src="/images/studio/salon.jpg" alt="" className="h-full w-full object-cover" />
          </div>
        </Frame>

        <Frame className="relative bg-[#141414] text-white">
          <img src="/images/studio/workshop.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
          <div className="relative flex h-full flex-col px-3.5 py-3">
            <div className="flex items-center justify-between text-[8px]">
              <b className="font-display tracking-[0.2em]">HOLT</b>
              <span className="text-white/70">{nl ? "Garage  Onderhoud  Contact" : "Garage  Service  Contact"}</span>
            </div>
            <p className="mt-6 font-display text-[24px] leading-[0.95] font-semibold">{nl ? "Onderhoud, zonder verrassing." : "Service, without a surprise."}</p>
            <div className="mt-auto flex overflow-hidden rounded-md bg-white text-[9px] font-semibold text-ink">
              <span className="flex-1 px-2 py-1.5">{nl ? "Merk" : "Make"}</span>
              <span className="flex-1 border-l border-black/10 px-2 py-1.5">{nl ? "Dienst" : "Job"}</span>
              <span className="bg-[#c5362b] px-3 py-1.5 text-white">{nl ? "Zoek" : "Find"}</span>
            </div>
          </div>
        </Frame>
    </div>
  );
  return (
    <div className="band band-slow">
      <div className="band-track py-4">
        {[0, 1].map(row)}
      </div>
    </div>
  );
}

const gets = {
  nl: [
    ["Ontwerp op maat", "Vertrekkend vanuit de zaak, de klanten en het aanbod. Geen standaardthema."],
    ["Mobiel eerst", "Gemaakt voor gsm, tablet en computer. De meeste bezoekers komen via hun gsm."],
    ["Heldere structuur", "Aanbod, uren en de volgende stap zijn meteen te vinden."],
    ["Snel en rustig", "Weinig ruis, korte laadtijd, tekst die een mens schreef."],
    ["Vindbaar opgezet", "Paginatitels, een juiste structuur en een correcte Google-vermelding. Geen beloofde positie."],
  ],
  en: [
    ["Designed for the business", "We start from the shop, the customers and the offer. Not a theme already used elsewhere."],
    ["Mobile first", "Drawn and checked on phone, tablet and computer. Most visitors arrive on a phone."],
    ["A clear structure", "People find the offer, the hours and the next step without hunting."],
    ["Fast and calm", "Little noise, a short load, words written by a person."],
    ["Set up to be found", "Page titles, structure and a correct Google listing. No promised ranking."],
  ],
} as const;

export function Gets({ locale }: { locale: Locale }) {
  const items = gets[locale];
  return (
    <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
      {items.map(([title, body], i) => (
        <article key={title} className={`rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
          <div className="flex items-center justify-between text-xs text-honey">
            <span className="flex size-7 items-center justify-center rounded-lg bg-white/10">✓</span>
            <span>0{i + 1}</span>
          </div>
          <h3 className="mt-6 font-display text-xl font-semibold">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-paper-dim">{body}</p>
        </article>
      ))}
    </div>
  );
}

const faqs = {
  nl: [
    [
      "Duurtijd van een website, webshop of huisstijl",
      "Een logo of een eenvoudige website start sneller dan een webshop, een volledige huisstijl of automations. Na de kennismaking leggen we planning en feedback vast.",
    ],
    [
      "Hoeveel kost een website, webshop of huisstijl?",
      "Dat hangt af van wat u nodig heeft: een website, een webshop, een logo, een volledige huisstijl of automations. Er zijn geen vaste pakketten. U krijgt vooraf een voorstel op maat, zonder verborgen kosten.",
    ],
    [
      "Wat met SEO en lokale zichtbaarheid?",
      "Een website zetten we juist op: paginatitels, een duidelijke structuur en een correcte Google-vermelding. Lokale zichtbaarheid kan daarbij. Een positie in Google beloven we niet.",
    ],
    [
      "Wie maakt de teksten?",
      "We schrijven de teksten voor de website, de webshop of de huisstijl, op basis van uw zaak. U leest ze na. Levert u ze zelf aan, dan verwerken we die.",
    ],
    [
      "Komt mijn website vanboven in Google?",
      "Dat kunnen we niet garanderen. We maken de site technisch en inhoudelijk duidelijk, zodat mensen in de buurt u kunnen vinden. Een nummer 1-positie beloven we niet.",
    ],
    [
      "Kan ik zelf iets aanpassen achteraf?",
      "Ja. Via een CMS past u zelf teksten, foto’s of producten aan. Voor grotere wijzigingen, of voor automations, spreken we af wat u zelf doet en wat wij opnemen.",
    ],
    [
      "Krijg ik tussentijdse voorbeelden?",
      "Ja. U ziet tussentijdse ontwerpen van de website, de webshop of de huisstijl, voor er iets live gaat. Zo kunt u bijsturen.",
    ],
    [
      "Hoe verloopt de communicatie?",
      "Rechtstreeks, met één aanspreekpunt. We stemmen af op hoe u het liefst werkt: mail, telefoon of een korte meeting. Afspraken blijven duidelijk.",
    ],
    [
      "In welke regio werken jullie?",
      "We werken in Vlaanderen en de rest van België. Kennismaken kan online of ter plaatse.",
    ],
  ],
  en: [
    [
      "How long does a website, shop or identity take?",
      "A logo or a simple website starts sooner than a shop, a full identity or automations. After the introduction we fix the plan and the feedback.",
    ],
    [
      "What does a website, shop or identity cost?",
      "It depends on what you need: a website, a shop, a logo, a full identity or automations. There are no fixed packages. You get a tailored proposal in advance, with no hidden costs.",
    ],
    [
      "What about SEO and local visibility?",
      "We set a website up properly: page titles, a clear structure and a correct Google listing. Local visibility can sit alongside that. We do not promise a Google ranking.",
    ],
    [
      "Who writes the text?",
      "We write the text for the website, the shop or the identity, based on your business. You read it through. If you supply the text, we use that.",
    ],
    [
      "Will my website rank at the top of Google?",
      "We cannot guarantee that. We make the site clear in structure and content, so people nearby can find you. We do not promise a number-one position.",
    ],
    [
      "Can I change things myself afterwards?",
      "Yes. With a CMS you edit text, photos or products yourself. For larger changes, or for automations, we agree what you do and what we take on.",
    ],
    [
      "Do I see drafts along the way?",
      "Yes. You see drafts of the website, the shop or the identity before anything goes live, so you can adjust.",
    ],
    [
      "How does the communication work?",
      "Directly, with one contact. We follow how you prefer to work: email, phone or a short meeting. Agreements stay clear.",
    ],
    [
      "Which region do you work in?",
      "We work in Flanders and the rest of Belgium. We can meet online or on site.",
    ],
  ],
} as const;

export function FaqList({ locale }: { locale: Locale }) {
  return (
    <div className="mt-8 border-t border-ink/30">
      {faqs[locale].map(([q, a], i) => (
        <details key={q} open={i === 0} className="group border-b border-ink/30">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-3 py-3.5 text-[15px] leading-snug font-medium marker:content-none group-open:bg-[#9aab8e] [&::-webkit-details-marker]:hidden">
            <span>{q}</span>
            <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden="true">
              <path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <p className="max-w-3xl px-3 py-3 text-sm leading-relaxed text-ink/80">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function MiniWeb() {
  return (
    <Chrome url="veld.voorbeeld">
      <div className="bg-[#f7f4ef]">
        <div className="flex items-center justify-between px-4 py-3 text-[11px]">
          <b className="tracking-[0.16em]">VELD</b>
          <span>Webshop · Seizoen</span>
        </div>
        <div className="grid grid-cols-5">
          <img src="/images/studio/flowers.jpg" alt="" className="col-span-3 h-44 w-full object-cover" />
          <div className="col-span-2 p-3">
            <p className="text-[10px] tracking-[0.14em] text-neutral-500 uppercase">Boeket</p>
            <p className="mt-1 font-serif text-2xl leading-none">Van de week.</p>
            <p className="mt-3 text-[11px] text-neutral-500">Afhalen of laten brengen.</p>
            <span className="mt-3 inline-block rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold text-white">In de winkel</span>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

export function SocialStage({ locale }: { locale: Locale }) {
  const nl = locale === "nl";
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
      <div className="flex items-center justify-between px-3 py-2">
        <p className="text-xs">
          <b>keuken.noord</b> <span className="text-neutral-400">· {nl ? "Gesponsord" : "Sponsored"}</span>
        </p>
        <span className="font-serif text-sm italic">Instagram</span>
      </div>
      <div className="relative">
        <img src="/images/studio/fries.jpg" alt="" className="aspect-[16/10] w-full object-cover" />
        <p className="absolute right-3 bottom-3 left-3 rounded-lg bg-white/95 px-3 py-2 text-sm font-semibold">
          {nl ? "Wil je ook eens komen eten?" : "Want to come and eat?"}
        </p>
      </div>
      <p className="px-3 py-2 text-[11px] text-neutral-500">{nl ? "Keuken Noord · lunch van 12 tot 14 u" : "Keuken Noord · lunch from 12 to 2"}</p>
    </div>
  );
}

function Action({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="text-center text-[9px] font-bold tracking-wide text-[#1a73e8]">
      <span className="mx-auto mb-1 grid size-9 place-items-center rounded-full border border-[#1a73e8]">{icon}</span>
      {label}
    </div>
  );
}

export function MapsStage({ locale }: { locale: Locale }) {
  const nl = locale === "nl";
  return (
    <div className="overflow-hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-[28px] leading-none font-semibold tracking-tight text-[#202124]">De Tafel</p>
          <p className="mt-1 text-xs text-[#3c4043]">
            {nl ? "Lunchzaak" : "Lunch spot"} · <span className="font-semibold text-[#188038]">Open</span>
          </p>
        </div>
        <span className="rounded-full bg-[#1a73e8] px-3 py-1.5 text-xs font-semibold text-white">{nl ? "Volgen" : "Follow"}</span>
      </div>
      <div className="mt-3 flex gap-2 overflow-hidden text-[11px] font-semibold">
        <span className="rounded-full border border-[#202124] px-3 py-1">{nl ? "Overzicht" : "Overview"}</span>
        <span className="rounded-full bg-[#e8f0fe] px-3 py-1 text-[#1a73e8]">Reviews</span>
        <span className="rounded-full bg-[#e8f0fe] px-3 py-1 text-[#1a73e8]">{nl ? "Foto's" : "Photos"}</span>
        <span className="rounded-full bg-[#e8f0fe] px-3 py-1 text-[#1a73e8]">Menu</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        <img src="/images/studio/cafe.jpg" alt="" className="col-span-2 h-28 w-full rounded-xl object-cover" />
        <img src="/images/studio/bread.jpg" alt="" className="h-28 w-full rounded-xl object-cover" />
      </div>
      <div className="mt-4 grid grid-cols-4">
        <Action icon={<Phone className="size-4" />} label={nl ? "BELLEN" : "CALL"} />
        <Action icon={<Navigation className="size-4" />} label="ROUTE" />
        <Action icon={<Share2 className="size-4" />} label={nl ? "DELEN" : "SHARE"} />
        <Action icon={<Globe className="size-4" />} label="WEBSITE" />
      </div>
      <p className="mt-3 rounded-full border border-[#1a73e8] py-2 text-center text-xs font-semibold tracking-wide text-[#1a73e8]">
        {nl ? "ONLINE BESTELLEN" : "ORDER ONLINE"}
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-neutral-200 p-2">
          <p className="flex justify-between text-xs font-semibold">
            Menu <span>›</span>
          </p>
          <div className="mt-2 flex gap-1">
            <img src="/images/studio/fries.jpg" alt="" className="size-10 rounded-md object-cover" />
            <img src="/images/studio/bread.jpg" alt="" className="size-10 rounded-md object-cover" />
            <img src="/images/studio/cafe.jpg" alt="" className="size-10 rounded-md object-cover" />
          </div>
        </div>
        <div className="rounded-xl border border-neutral-200 p-2 text-xs text-neutral-500">
          <p className="font-semibold text-[#202124]">Reviews</p>
          <p className="mt-2 leading-snug">{nl ? "Voorbeeld. Geen verzonnen score." : "Example. No invented score."}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3 border-t border-neutral-100 pt-3 text-sm">
        <MapPin className="size-4 shrink-0 text-[#1a73e8]" />
        <p>
          Molenstraat 18
          <br />
          9230 Wetteren
        </p>
      </div>
      <div className="mt-2 flex items-center gap-3 border-t border-neutral-100 pt-3 text-sm">
        <Clock className="size-4 text-[#1a73e8]" />
        <p>
          <span className="font-semibold text-[#188038]">Open</span> · {nl ? "sluit om 15:00" : "closes at 3 PM"}
        </p>
      </div>
    </div>
  );
}

export function FindStage({ locale }: { locale: Locale }) {
  const nl = locale === "nl";
  return (
    <div className="overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
      <p className="text-center text-[26px] font-semibold tracking-tight">
        <span className="text-[#4285F4]">G</span>
        <span className="text-[#EA4335]">o</span>
        <span className="text-[#FBBC05]">o</span>
        <span className="text-[#4285F4]">g</span>
        <span className="text-[#34A853]">l</span>
        <span className="text-[#EA4335]">e</span>
      </p>
      <div className="mx-auto mt-3 flex max-w-sm items-center rounded-full border border-neutral-200 px-4 py-2 text-sm shadow-sm">
        <span className="typewrite" style={{ "--type-ch": nl ? "16ch" : "12ch" } as React.CSSProperties}>
          {nl ? "lunch in de buurt" : "lunch nearby"}
        </span>
      </div>
      <div className="type-result mt-5 overflow-hidden rounded-2xl ring-1 ring-black/5">
        <img src="/images/studio/cafe.jpg" alt="" className="h-36 w-full object-cover" />
        <div className="p-4">
          <p className="text-[11px] font-semibold text-[#188038]">{nl ? "Open · lunchzaak" : "Open · lunch spot"}</p>
          <p className="font-display text-2xl font-semibold">De Tafel</p>
          <p className="text-sm text-neutral-500">Molenstraat 18, Wetteren</p>
          <div className="mt-3 flex gap-2 text-xs font-semibold text-[#1a73e8]">
            <span className="rounded-full bg-[#e8f0fe] px-3 py-1.5">{nl ? "Route" : "Directions"}</span>
            <span className="rounded-full bg-[#e8f0fe] px-3 py-1.5">{nl ? "Bellen" : "Call"}</span>
            <span className="rounded-full bg-[#e8f0fe] px-3 py-1.5">Website</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdsStage({ locale }: { locale: Locale }) {
  const nl = locale === "nl";
  return (
    <div className="grid gap-3">
      <article className="overflow-hidden rounded-2xl bg-white ring-1 ring-black/5">
        <div className="grid grid-cols-5">
          <img src="/images/studio/bread.jpg" alt="" className="col-span-2 h-full min-h-28 object-cover" />
          <div className="col-span-3 p-4">
            <p className="text-[10px] tracking-[0.14em] text-neutral-400 uppercase">{nl ? "Mail · elke zondag" : "Mail · every Sunday"}</p>
            <p className="mt-1 font-serif text-xl leading-tight">{nl ? "Vers uit de oven." : "Fresh from the oven."}</p>
            <p className="mt-1 text-xs text-neutral-500">{nl ? "Bakkerij De Korst · zondag 8 tot 12 u" : "Bakery De Korst · Sunday 8 to 12"}</p>
          </div>
        </div>
      </article>
      <article className="rounded-2xl bg-[#fff6ea] p-4 ring-1 ring-black/5">
        <p className="text-[10px] tracking-[0.14em] text-neutral-400 uppercase">{nl ? "Mail · verjaardag" : "Mail · birthday"}</p>
        <p className="mt-1 font-narrow text-xl leading-tight font-semibold">{nl ? "Jarig? Een zakje snoep van ons." : "Birthday? A bag of sweets, from us."}</p>
        <p className="mt-1 text-xs text-neutral-500">{nl ? "Snoepwinkel Suiker · afhalen deze week" : "Sweet shop Suiker · pick up this week"}</p>
      </article>
    </div>
  );
}

export function FlowStage({ locale }: { locale: Locale }) {
  const nl = locale === "nl";
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-black/5">
      <p className="text-[11px] font-semibold tracking-[0.14em] text-accent uppercase">{nl ? "Afspraak" : "Booking"}</p>
      <p className="font-serif mt-2 text-2xl">{nl ? "Binnen, en meteen in de agenda." : "In, and straight into the diary."}</p>
      <p className="mt-2 text-sm text-muted">{nl ? "Naam, uur, telefoon. Niets overtypen." : "Name, time, phone. Nothing to retype."}</p>
    </div>
  );
}

export function JacketStage({ locale }: { locale: Locale }) {
  return (
    <div className="grid gap-3">
      <div className="rounded-2xl bg-[#efe6d2] p-3 ring-1 ring-black/5">
        <p className="text-[10px] tracking-[0.16em] text-neutral-500 uppercase">{locale === "nl" ? "Voordien" : "Before"}</p>
        <div className="mt-2 bg-[#fff8e8] px-3 py-3 text-center ring-1 ring-[#c8a15a]">
          <p className="font-serif text-xl text-[#b42318]">FRITUUR DE LINDE</p>
          <p className="text-[11px] text-[#6b3410]">welkom op onze website · kaart in pdf</p>
        </div>
      </div>
      <Chrome url="delinde.voorbeeld">
        <div className="grid bg-[#f6f3ec] sm:grid-cols-2">
          <div className="relative min-h-48">
            <img src="/images/studio/fries.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="p-5">
            <p className="text-[10px] tracking-[0.16em] text-[#1f8a4c] uppercase">{locale === "nl" ? "Nadien" : "After"}</p>
            <p className="mt-2 font-cond text-4xl leading-[0.9] font-semibold">Vers gesneden. Warm mee.</p>
            <p className="mt-3 text-sm text-neutral-500">Ma – za · 11:30 – 22:00</p>
            <span className="mt-4 inline-block rounded-full bg-[#1f8a4c] px-3 py-2 text-sm font-semibold text-white">
              {locale === "nl" ? "Bel de zaak" : "Call the shop"}
            </span>
          </div>
        </div>
      </Chrome>
    </div>
  );
}

export function OfferStage({ locale }: { locale: Locale }) {
  const rows = locale === "nl"
    ? ["De site, content en accounts blijven van u.", "De offerte noemt de scope.", "Geen beloofde positie of omzet.", "Advertentiebudget betaalt u aan Google of Meta."]
    : ["The site, content and accounts stay yours.", "The proposal names the scope.", "No promised ranking or revenue.", "You pay the ad budget to Google or Meta."];
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
      <p className="text-xs font-bold tracking-[0.16em] text-accent">HELDER · {locale === "nl" ? "OFFERTE" : "PROPOSAL"}</p>
      <h3 className="mt-2 font-display text-3xl font-semibold">{locale === "nl" ? "Wat altijd vastligt." : "What is always fixed."}</h3>
      <ul className="mt-4">
        {rows.map((row, i) => (
          <li key={row} className="flex gap-3 border-t border-line py-3 text-sm sm:text-base">
            <span className="font-semibold text-accent">0{i + 1}</span>
            {row}
          </li>
        ))}
      </ul>
    </div>
  );
}
