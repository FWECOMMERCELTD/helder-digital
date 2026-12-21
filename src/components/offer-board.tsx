import { useEffect, useState } from "react";
import { Cta } from "@/components/cta";
import { offerCopy, type OfferId } from "@/content/offers";
import { paths } from "@/content/site";
import type { Locale } from "@/content/types";
import { cn } from "@/lib/cn";

const visual: Record<OfferId, string> = {
  website: "/images/proof/officina-desk.jpg",
  branding: "/images/studio/flowers.jpg",
  automation: "/images/studio/workshop.jpg",
};

export function offerLink(
  locale: Locale,
  offerId: OfferId,
  choiceId: string,
  extraIds: string[],
) {
  const params = new URLSearchParams({
    intent: "quote",
    dienst: offerId,
    keuze: choiceId,
  });
  if (extraIds.length > 0) params.set("extra", extraIds.join(","));
  return `${paths(locale).contact}?${params.toString()}`;
}

export function OfferBoard({ locale }: { locale: Locale }) {
  const copy = offerCopy(locale);
  const [active, setActive] = useState<OfferId>("website");
  const [choice, setChoice] = useState<Record<OfferId, string>>({
    website: "site",
    branding: "logo",
    automation: "simple",
  });
  const [extras, setExtras] = useState<string[]>([]);

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (id === "website" || id === "branding" || id === "automation") setActive(id);
  }, []);

  const offer = copy.items.find((item) => item.id === active) ?? copy.items[0];
  const selected = offer.choices.find((item) => item.id === choice[offer.id]) ?? offer.choices[0];
  const pickedExtras = (offer.extras ?? []).filter((item) => extras.includes(`${offer.id}:${item.id}`));

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="tablist">
        {copy.items.map((item) => {
          const on = item.id === offer.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={on}
              aria-controls={`panel-${item.id}`}
              onClick={() => setActive(item.id)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                on ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-black/10 hover:bg-white",
              )}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      <div
        key={offer.id}
        id={`panel-${offer.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${offer.id}`}
        className="offer-pane mt-5 grid overflow-hidden rounded-3xl bg-white lg:grid-cols-2"
      >
        <div id={offer.id} className="flex scroll-mt-24 flex-col p-5 sm:p-7">
          <p className="text-xs tracking-[0.18em] text-accent uppercase">{offer.number}</p>
          <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">{offer.name}</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{offer.intro}</p>

          <fieldset className="mt-6">
            <legend className="text-xs font-medium tracking-wide text-ink uppercase">{copy.choose}</legend>
            <div className="mt-3 grid gap-2" role="radiogroup" aria-label={offer.name}>
              {offer.choices.map((item) => {
                const on = item.id === selected.id;
                return (
                  <label
                    key={item.id}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm transition-colors",
                      on ? "border-accent bg-accent-soft text-ink" : "border-line bg-white text-ink hover:border-ink/25",
                    )}
                  >
                    <input
                      type="radio"
                      name={offer.id}
                      value={item.id}
                      checked={on}
                      onChange={() => setChoice((current) => ({ ...current, [offer.id]: item.id }))}
                      className="size-4 accent-[#4169df]"
                    />
                    <span className="font-medium">{item.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {offer.extras ? (
            <fieldset className="mt-5">
              <legend className="text-xs font-medium tracking-wide text-ink uppercase">{copy.extras}</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {offer.extras.map((item) => {
                  const key = `${offer.id}:${item.id}`;
                  const on = extras.includes(key);
                  return (
                    <label
                      key={item.id}
                      className={cn(
                        "flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm",
                        on ? "border-ink bg-white text-ink" : "border-line bg-white text-ink",
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() =>
                          setExtras((current) =>
                            current.includes(key) ? current.filter((value) => value !== key) : [...current, key],
                          )
                        }
                        className="size-4 accent-[#4169df]"
                      />
                      <span>{item.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          <div className="mt-5 rounded-2xl bg-[#f6f4ef] px-4 py-3">
            <p className="text-xs font-medium tracking-wide text-accent uppercase">{copy.gets}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink">{selected.result}</p>
            {pickedExtras.length > 0 ? (
              <p className="mt-2 text-sm text-muted">
                {copy.also}: {pickedExtras.map((item) => item.label).join(", ")}.
              </p>
            ) : null}
          </div>

          <div className="mt-5">
            <Cta
              href={offerLink(
                locale,
                offer.id,
                selected.id,
                pickedExtras.map((item) => item.id),
              )}
            >
              {copy.cta}
            </Cta>
          </div>
        </div>

        <div className="relative min-h-64 lg:min-h-full">
          <img src={visual[offer.id]} alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>
    </div>
  );
}

export function briefFromSearch(locale: Locale, search: string) {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const dienst = params.get("dienst") ?? "";
  const keuze = params.get("keuze") ?? "";
  const extra = (params.get("extra") ?? "").split(",").filter(Boolean);
  const copy = offerCopy(locale);
  const offer = copy.items.find((item) => item.id === dienst);
  if (!offer) return { service: "", message: "" };
  const picked = offer.choices.find((item) => item.id === keuze) ?? offer.choices[0];
  const extraLabels = (offer.extras ?? []).filter((item) => extra.includes(item.id)).map((item) => item.label);
  const message =
    locale === "nl"
      ? `Ik wil graag een voorstel voor ${offer.name}: ${picked.label}.${extraLabels.length ? ` Extra: ${extraLabels.join(", ")}.` : ""}`
      : `I would like a proposal for ${offer.name}: ${picked.label}.${extraLabels.length ? ` Add-ons: ${extraLabels.join(", ")}.` : ""}`;
  return { service: offer.id, message };
}
