import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { paths } from "@/content/site";
import type { Locale } from "@/content/types";
import { cn } from "@/lib/cn";

type Slide = {
  host: string;
  screen: string;
  phone: string;
  pill: string;
  tag: string;
  caption: string;
  href: string;
};

function slidesFor(locale: Locale): Slide[] {
  const route = paths(locale);
  const nl = locale === "nl";
  return [
    {
      host: "officinadinando.be",
      screen: "/images/cases/officina.jpg",
      phone: "/images/cases/officina.jpg",
      pill: nl ? "Website + lokale zichtbaarheid" : "Website + local visibility",
      tag: "Google Maps",
      caption: nl
        ? "Website en lokale aanwezigheid voor Officina Di Nando"
        : "Website and local presence for Officina Di Nando",
      href: route.project("officina-di-nando"),
    },
    {
      host: "kastorcare.com",
      screen: "/images/cases/kastor-1.jpg",
      phone: "/images/cases/kastor-2.jpg",
      pill: nl ? "Shopify-webshop" : "Shopify shop",
      tag: nl ? "Eigen merk" : "Own brand",
      caption: nl ? "Branding en webshop voor KASTOR" : "Branding and shop for KASTOR",
      href: route.project("kastor"),
    },
    {
      host: "zondagsgevoel.com",
      screen: "/images/cases/zondagsgevoel.jpg",
      phone: "/images/cases/zondagsgevoel.jpg",
      pill: nl ? "Website" : "Website",
      tag: nl ? "Merkpresentatie" : "Brand site",
      caption: nl ? "Website voor Zondagsgevoel" : "Website for Zondagsgevoel",
      href: route.project("zondagsgevoel"),
    },
  ];
}

export function HeroShowcase({ locale }: { locale: Locale }) {
  const slides = slidesFor(locale);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index] ?? slides[0];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((value) => (value + 1) % slides.length), 7000);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  function go(next: number) {
    setPaused(true);
    setIndex((next + slides.length) % slides.length);
  }

  const previous = locale === "nl" ? "Vorige case" : "Previous case";
  const nextLabel = locale === "nl" ? "Volgende case" : "Next case";

  return (
    <div>
      <div className="relative px-3 pt-5">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-8 rounded-t-2xl border border-line bg-card/80" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-5 top-2 h-8 rounded-t-2xl border border-line bg-card" />
        <div className="relative overflow-hidden rounded-[1.75rem] bg-honey px-4 pt-8 pb-24 sm:px-7 sm:pt-10">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <span className="rounded-full bg-sage px-3 py-1.5 text-xs font-medium text-ink">{slide.pill}</span>
            <span className="rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-paper">{slide.tag}</span>
          </div>
          <div className="relative mx-auto mt-5 w-[86%] max-w-md">
            <div className="overflow-hidden rounded-t-2xl border border-ink/10 bg-card shadow-lg">
              <div className="flex items-center justify-center gap-2 border-b border-line px-3 py-1.5">
                <span className="size-1.5 rounded-full bg-stone" />
                <span className="size-1.5 rounded-full bg-stone" />
                <span className="size-1.5 rounded-full bg-stone" />
                <span className="truncate rounded-full bg-paper px-2 py-0.5 text-[10px] text-muted">{slide.host}</span>
              </div>
              <img src={slide.screen} alt={slide.caption} className="aspect-[16/10] w-full object-cover object-top" />
            </div>
            <div className="h-3 rounded-b-xl bg-ink" />
            <div className="mx-auto h-1.5 w-2/5 rounded-b-md bg-ink/70" />
            <div className="absolute -right-2 bottom-6 w-[34%] overflow-hidden rounded-[1.1rem] border-[3px] border-ink bg-card shadow-xl sm:-right-6">
              <img src={slide.phone} alt="" className="aspect-[9/16] w-full object-cover object-top" />
            </div>
          </div>
          <a
            href={slide.href}
            className="absolute bottom-4 left-4 right-16 z-10 block max-w-xs rounded-2xl bg-ink p-4 text-paper shadow-lg sm:left-6"
          >
            <p className="text-[10px] tracking-widest text-paper/70">CASE</p>
            <p className="mt-1 font-display text-base font-semibold leading-snug sm:text-lg">
              {slide.caption}
              <span aria-hidden="true"> →</span>
            </p>
          </a>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          className="press inline-flex size-10 items-center justify-center rounded-full border border-line bg-card text-ink"
          aria-label={previous}
          onClick={() => go(index - 1)}
        >
          <ChevronLeft className="size-4" />
        </button>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {slides.map((item, itemIndex) => (
            <span
              key={item.host}
              className={cn("h-1 rounded-full", itemIndex === index ? "w-8 bg-accent" : "w-5 bg-stone")}
            />
          ))}
        </div>
        <button
          type="button"
          className="press inline-flex size-10 items-center justify-center rounded-full border border-line bg-card text-ink"
          aria-label={nextLabel}
          onClick={() => go(index + 1)}
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
