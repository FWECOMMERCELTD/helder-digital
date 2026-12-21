import type { Locale, VisualKind } from "@/content/types";
import { cn } from "@/lib/cn";

const copy = {
  nl: {
    open: "Vandaag open.",
    blurb: "Openingstijden, de kaart en een duidelijke weg om te bellen of te reserveren.",
    route: "Route & contact",
    meals: ["Lunch", "Avond", "Afhaal"],
    book: "Reserveer",
    pick: "Kies een moment.",
    confirm: "Bevestig",
    view: "Bekijk",
    story: "Verhaal",
    storyLine: "Het huis, het licht, de tafel.",
    news: "Nieuwsbrief",
    visit: "Bezoek",
    slow: "Een trage dag, helder gebracht.",
    profile: "Google-profiel · lokaal",
    map: "Uw zaak, op de kaart.",
    noRank: "Geen positiebelofte",
    campaign: "Campagne",
    budget: "Budget bij u",
    honest: "Doel afgesproken. Omzet niet gegarandeerd.",
    order: "Bestelling",
    steps: ["Samenstellen", "Afhaalmoment", "Betaling", "Bevestiging"],
    post: "Post",
    newImage: "Nieuw beeld",
    days: ["Ma", "Wo", "Vr"],
    study: "visuele voorstelling",
    sample: "voorbeeld — websitecompositie",
  },
  en: {
    open: "Open today.",
    blurb: "Hours, the menu and a clear way to call or book.",
    route: "Route & contact",
    meals: ["Lunch", "Evening", "Pickup"],
    book: "Book",
    pick: "Pick a time.",
    confirm: "Confirm",
    view: "View",
    story: "Story",
    storyLine: "The house, the light, the table.",
    news: "Newsletter",
    visit: "Visit",
    slow: "A slow day, clearly presented.",
    profile: "Google profile · local",
    map: "Your business, on the map.",
    noRank: "No ranking promise",
    campaign: "Campaign",
    budget: "Budget stays yours",
    honest: "Goal agreed. Revenue not guaranteed.",
    order: "Order",
    steps: ["Compose", "Pickup time", "Payment", "Confirmation"],
    post: "Post",
    newImage: "New image",
    days: ["Mo", "We", "Fr"],
    study: "visual study",
    sample: "study — website composition",
  },
} as const;

function Chrome({ url, children, className }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-3xl border border-line bg-card shadow-sm", className)}>
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-stone" />
        <span className="size-2 rounded-full bg-stone" />
        <span className="size-2 rounded-full bg-stone" />
        <span className="ml-2 truncate text-xs tracking-wide text-muted">{url}</span>
      </div>
      {children}
    </div>
  );
}

function WorkshopFace({ title, locale }: { title: string; locale: Locale }) {
  const text = copy[locale];
  return (
    <div className="bg-paper p-4 sm:p-6">
      <div className="flex items-center justify-between text-xs tracking-widest text-muted">
        <span>{title}</span>
        <span>MENU · CONTACT</span>
      </div>
      <p className="mt-8 font-display text-3xl font-semibold leading-none text-ink sm:text-5xl">{text.open}</p>
      <p className="mt-4 max-w-xs text-sm text-muted">{text.blurb}</p>
      <div className="mt-6 inline-flex bg-ink px-3 py-2 text-xs tracking-wide text-paper">{text.route}</div>
      <div className="mt-8 grid grid-cols-3 gap-2">
        {text.meals.map((item, index) => (
          <div key={item} className={cn("rounded-2xl border border-line p-3", index === 1 && "bg-accent-soft")}>
            <p className="font-display text-sm font-semibold text-ink">{item}</p>
            <div className="mt-3 h-1 w-8 bg-stone" />
            <div className="mt-2 h-1 w-12 bg-line" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Phone({ locale }: { locale: Locale }) {
  const text = copy[locale];
  return (
    <div className="w-36 rounded-3xl border border-line bg-card p-3 shadow-sm sm:w-40">
      <p className="text-xs tracking-widest text-muted">{text.book}</p>
      <p className="mt-3 font-display text-lg font-semibold leading-tight text-ink">{text.pick}</p>
      <div className="mt-3 grid grid-cols-2 gap-1.5">
        {["12:30", "13:00", "18:30", "19:15"].map((slot, index) => (
          <span
            key={slot}
            className={cn(
              "px-1 py-2 text-center text-xs",
              index === 2 ? "rounded-full bg-accent text-on-accent" : "rounded-full border border-line text-ink",
            )}
          >
            {slot}
          </span>
        ))}
      </div>
      <div className="mt-3 bg-ink py-2 text-center text-xs text-paper">{text.confirm}</div>
    </div>
  );
}

export function HeroStage({ locale }: { locale: Locale }) {
  return (
    <div className="relative pb-4 sm:pb-16">
      <Chrome url={copy[locale].sample} className="relative z-10">
        <WorkshopFace title="ATELIER" locale={locale} />
      </Chrome>
      <div className="absolute -bottom-2 left-4 z-20 hidden sm:block">
        <Phone locale={locale} />
      </div>
      <div className="absolute -top-4 right-6 z-0 hidden size-24 border border-accent bg-accent-soft lg:block" />
    </div>
  );
}

const liveShot = {
  workshop: { src: "/images/cases/officina.jpg", host: "officinadinando.be" },
  editorial: { src: "/images/cases/zondagsgevoel.jpg", host: "zondagsgevoel.com" },
} as const;

export function ProjectVisual({
  kind,
  label,
}: {
  kind: VisualKind;
  label: string;
  locale: Locale;
}) {
  if (kind === "shop") {
    return (
      <Chrome url="kastorcare.com">
        <div className="bg-[#f6f1ea] p-3 sm:p-4">
          <img src="/images/cases/kastor-wordmark.png" alt="" className="mx-auto h-5 w-auto sm:h-6" />
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["kastor-1", "kastor-2", "kastor-3"].map((file) => (
              <img
                key={file}
                src={`/images/cases/${file}.jpg`}
                alt={label}
                className="aspect-square w-full rounded-2xl object-cover"
              />
            ))}
          </div>
        </div>
      </Chrome>
    );
  }

  const shot = liveShot[kind];
  return (
    <Chrome url={shot.host}>
      <img src={shot.src} alt={label} className="block w-full" />
    </Chrome>
  );
}

export function ServiceVisual({ slug, locale }: { slug: string; locale: Locale }) {
  const text = copy[locale];
  if (slug === "social-media") {
    return (
      <div className="grid grid-cols-3 gap-2 rounded-3xl border border-line bg-card p-3">
        {text.days.map((day, index) => (
          <div key={day} className={cn("rounded-2xl p-3", index === 1 ? "bg-accent text-on-accent" : "bg-paper")}>
            <p className="text-xs tracking-widest">{day}</p>
            <p className="mt-8 font-display text-sm font-semibold leading-tight">
              {index === 1 ? text.newImage : text.post}
            </p>
          </div>
        ))}
      </div>
    );
  }
  if (slug === "seo") {
    return (
      <div className="rounded-3xl border border-line bg-card p-4">
        <p className="text-xs text-muted">{text.profile}</p>
        <p className="mt-3 font-display text-2xl font-semibold text-ink">{text.map}</p>
        <div className="mt-4 space-y-2">
          <div className="h-2 w-full bg-accent-soft" />
          <div className="h-2 w-4/5 bg-line" />
          <div className="h-2 w-2/3 bg-line" />
        </div>
        <p className="mt-4 text-xs tracking-widest text-accent">{text.noRank}</p>
      </div>
    );
  }
  if (slug === "marketing") {
    return (
      <div className="rounded-3xl border border-line bg-card p-4">
        <div className="flex items-center justify-between gap-3 text-xs tracking-widest text-muted">
          <span>{text.campaign}</span>
          <span>{text.budget}</span>
        </div>
        <div className="mt-4 flex h-16 items-end gap-2">
          <div className="h-2/5 flex-1 bg-accent-soft" />
          <div className="h-3/5 flex-1 bg-accent-soft" />
          <div className="h-1/2 flex-1 bg-accent-soft" />
          <div className="h-4/5 flex-1 bg-accent" />
        </div>
        <p className="mt-4 text-sm text-ink">{text.honest}</p>
      </div>
    );
  }
  if (slug === "automation") {
    return (
      <div className="rounded-3xl border border-line bg-card p-4">
        <p className="text-xs tracking-widest text-muted">{text.order}</p>
        {text.steps.map((step, index) => (
          <div key={step} className="mt-2 flex items-center gap-3 rounded-2xl border border-line px-3 py-2">
            <span className={cn("size-2", index === 3 ? "bg-accent" : "bg-stone")} />
            <span className="text-sm text-ink">{step}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <Chrome url={text.sample}>
      <WorkshopFace title="STUDIO" locale={locale} />
    </Chrome>
  );
}
