import { useEffect, useRef } from "react";
import type { Locale } from "@/content/types";

export function Browser({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-ink shadow-[0_24px_60px_-28px_rgba(37,51,46,0.55)]">
      <div className="flex items-center gap-2 px-3 py-2.5">
        <span className="size-2 rounded-full bg-white/25" />
        <span className="size-2 rounded-full bg-white/25" />
        <span className="size-2 rounded-full bg-white/25" />
        <span className="ml-2 truncate text-xs text-white/70">{url}</span>
      </div>
      <div className="bg-card">{children}</div>
    </div>
  );
}

export function SiteFilm({ label }: { label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    video.play().catch(() => {});
  }, []);

  return (
    <Browser url="officinadinando.be">
      <video
        ref={ref}
        className="aspect-video w-full bg-paper object-cover object-left-top"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/proof/officina-desk.jpg"
        aria-label={label}
      >
        <source src="/images/proof/officina-scroll.mp4" type="video/mp4" />
      </video>
    </Browser>
  );
}

export function ProfileCard({ locale }: { locale: Locale }) {
  const nl = locale === "nl";
  return (
    <article className="overflow-hidden rounded-2xl bg-card shadow-[0_24px_60px_-28px_rgba(37,51,46,0.45)] ring-1 ring-black/5">
      <div className="grid sm:grid-cols-5">
        <img
          src="/images/proof/officina-desk.jpg"
          alt="Officina Di Nando"
          className="h-44 w-full object-cover object-left sm:col-span-2 sm:h-full"
        />
        <div className="p-5 sm:col-span-3 sm:p-6">
          <p className="text-xs tracking-widest text-muted uppercase">Garage · Merelbeke</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-ink">Officina Di Nando</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink">Motsenstraat 146, 9820 Merelbeke-Melle</p>
          <p className="mt-1 text-sm text-muted">
            {nl ? "Maandag tot zaterdag · zondag telefonisch" : "Monday to Saturday · Sunday by phone"}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="tel:+32468561190" className="rounded-full bg-ink px-3 py-2 text-xs font-medium text-paper">
              {nl ? "Bellen" : "Call"}
            </a>
            <a
              href="https://officinadinando.be"
              className="rounded-full border border-line px-3 py-2 text-xs font-medium text-ink"
              target="_blank"
              rel="noreferrer"
            >
              Website
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Officina+Di+Nando+Motsenstraat+146+Merelbeke"
              className="rounded-full border border-line px-3 py-2 text-xs font-medium text-ink"
              target="_blank"
              rel="noreferrer"
            >
              {nl ? "Route" : "Directions"}
            </a>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            {nl
              ? "Echte gegevens van de zaak. Geen verzonnen score of reviews."
              : "The business’s real details. No invented score or reviews."}
          </p>
        </div>
      </div>
    </article>
  );
}
