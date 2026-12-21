import { useRouterState } from "@tanstack/react-router";
import { Cta } from "@/components/cta";
import { Container, Shell } from "@/components/layout";
import { getCopy, paths } from "@/content/site";
import type { Locale } from "@/content/types";

export function NotFoundPage() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const locale: Locale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "nl";
  const copy = getCopy(locale);
  return (
    <Shell locale={locale}>
      <Container className="py-24">
        <p className="text-xs tracking-widest text-accent">404</p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight">{copy.meta.notFoundTitle}</h1>
        <p className="mt-4 text-muted">{copy.meta.notFoundBody}</p>
        <div className="mt-8">
          <Cta href={paths(locale).home}>{copy.nav.home}</Cta>
        </div>
      </Container>
    </Shell>
  );
}
