import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { alternate, getCopy, paths } from "@/content/site";
import { offerCopy } from "@/content/offers";
import type { Locale } from "@/content/types";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/logo";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 md:px-8", className)}>{children}</div>;
}

function TextLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (href.includes("?") || href.includes("#")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href as "/"} className={className}>
      {children}
    </Link>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const route = paths(locale);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const search = useRouterState({ select: (state) => state.location.searchStr });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const items = [
    { href: route.home, label: copy.nav.home, exact: true },
    { href: `${route.home}#diensten`, label: copy.nav.services },
    { href: route.cases, label: copy.nav.cases },
    { href: route.about, label: copy.nav.about },
    { href: route.contact, label: copy.nav.contact },
  ];

  const other: Locale = locale === "nl" ? "en" : "nl";
  const switchHref = `${alternate(pathname, other)}${search ?? ""}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <Container className="flex h-16 items-center justify-between gap-4">
        <TextLink href={route.home} className="shrink-0">
          <Logo />
        </TextLink>
        <nav className="hidden items-center gap-6 lg:flex" aria-label={copy.nav.home}>
          {items.map((item) => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <TextLink
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm transition-colors hover:text-ink",
                  active ? "text-ink" : "text-muted",
                )}
              >
                {item.label}
              </TextLink>
            );
          })}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center text-xs tracking-widest" aria-label={copy.nav.language}>
            <a
              href={locale === "nl" ? `${pathname}${search ?? ""}` : switchHref}
              hrefLang="nl"
              className={cn("px-1 py-2", locale === "nl" ? "text-ink" : "text-muted")}
              aria-current={locale === "nl" ? "true" : undefined}
            >
              NL
            </a>
            <span className="text-stone" aria-hidden="true">
              |
            </span>
            <a
              href={locale === "en" ? `${pathname}${search ?? ""}` : switchHref}
              hrefLang="en"
              className={cn("px-1 py-2", locale === "en" ? "text-ink" : "text-muted")}
              aria-current={locale === "en" ? "true" : undefined}
            >
              EN
            </a>
          </div>
          <TextLink
            href={route.meet}
            className="press hidden min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-on-accent transition-colors hover:bg-ink sm:inline-flex"
          >
            <span className="lg:hidden">{copy.nav.ctaShort}</span>
            <span className="hidden lg:inline">{copy.nav.cta}</span>
          </TextLink>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">{open ? copy.nav.close : copy.nav.open}</span>
          </button>
        </div>
      </Container>
      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-paper lg:hidden">
          <Container className="flex flex-col py-4">
            {items.map((item) => (
              <TextLink
                key={item.href}
                href={item.href}
                className="border-b border-line py-4 font-display text-3xl font-semibold"
              >
                {item.label}
              </TextLink>
            ))}
            <TextLink
              href={route.meet}
              className="press mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-4 text-sm font-medium text-on-accent"
            >
              {copy.nav.cta}
            </TextLink>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const route = paths(locale);
  const year = new Date().getFullYear();
  const nl = locale === "nl";
  const columns = [
    {
      label: copy.footer.explore,
      links: [
        [copy.nav.services, route.services],
        [copy.nav.cases, route.cases],
        [copy.nav.about, route.about],
        [copy.nav.contact, route.contact],
      ],
    },
    {
      label: copy.footer.services,
      links: offerCopy(locale).items.map((offer) => [offer.name, `${route.services}#${offer.id}`] as const),
    },
  ];
  return (
    <footer className="relative -mt-px overflow-hidden bg-[#4169df] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-24 bottom-0 bg-[radial-gradient(ellipse_at_110%_80%,#1d3f9e,transparent_54%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-24 bottom-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <Container className="relative grid items-start gap-12 pt-16 pb-12 lg:grid-cols-[1.25fr_0.9fr] lg:pt-20">
        <div>
          <Logo className="h-11 brightness-0 invert" />
          <h2 className="mt-8 max-w-md font-display text-4xl leading-[1.02] font-semibold tracking-tight sm:text-5xl">
            {copy.footer.tagline}
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
            {nl
              ? "Een vrijblijvend gesprek over wat digitaal mogelijk is voor uw zaak."
              : "A conversation, without obligation, about what is digitally possible for your business."}
          </p>
          <TextLink
            href={route.meet}
            className="press mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-black px-5 text-sm font-medium text-white hover:bg-ink"
          >
            {copy.nav.cta}
            <span aria-hidden="true">→</span>
          </TextLink>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:pt-16">
          {columns.map((column) => (
            <div key={column.label}>
              <p className="text-[11px] tracking-[0.16em] text-white/70 uppercase">{column.label}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <TextLink href={href} className="text-white/90 hover:text-white">
                      {label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
      <Container className="relative flex flex-col gap-2 border-t border-white/30 py-4 text-[11px] text-white/75 sm:flex-row sm:items-start sm:justify-between">
        <p>© {year} {copy.footer.rights}</p>
        <p className="max-w-md sm:text-right">{copy.footer.ownership}</p>
      </Container>
      <p
        aria-hidden="true"
        className="pointer-events-none relative -mb-[0.28em] text-center font-display text-[22vw] leading-none font-semibold tracking-tight text-[#2a4cb5]"
      >
        HELDER
      </p>
    </footer>
  );
}

export function Shell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const copy = getCopy(locale);
  const route = paths(locale);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const onContact = pathname.startsWith(route.contact);
  const skip = locale === "nl" ? "Ga naar inhoud" : "Skip to content";
  return (
    <div className="min-h-screen bg-paper pb-20 text-ink lg:pb-0">
      <div className="scroll-progress" aria-hidden="true" />
      <a href="#content" className="skip">
        {skip}
      </a>
      <Header locale={locale} />
      <main id="content">{children}</main>
      <Footer locale={locale} />
      {onContact ? null : (
        <a
          href={route.meet}
          className="fixed inset-x-3 bottom-3 z-40 flex min-h-12 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-white shadow-[0_12px_30px_-12px_rgba(20,24,22,0.45)] lg:hidden"
        >
          {copy.nav.cta}
        </a>
      )}
    </div>
  );
}

export function Crumbs({
  locale,
  items,
}: {
  locale: Locale;
  items: { href?: string; label: string }[];
}) {
  const home = getCopy(locale).labels.crumbsHome;
  const route = paths(locale);
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <TextLink href={route.home} className="hover:text-ink">
            {home}
          </TextLink>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {item.href ? (
              <TextLink href={item.href} className="hover:text-ink">
                {item.label}
              </TextLink>
            ) : (
              <span className="text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
