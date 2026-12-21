import { createFileRoute, notFound } from "@tanstack/react-router";
import { GuidePage } from "@/components/pages/guide-page";
import { ServicePage } from "@/components/pages/services-page";
import { guideBySlug } from "@/content/guides";
import { headFor, serviceBySlug } from "@/content/site";

export const Route = createFileRoute("/en/services/$slug")({
  loader: ({ params }) => {
    if (guideBySlug("en", params.slug)) return { slug: params.slug, kind: "guide" as const };
    const service = serviceBySlug("en", params.slug);
    if (!service) throw notFound();
    return { slug: service.slug, kind: "service" as const };
  },
  head: ({ loaderData }) => {
    const guide = guideBySlug("en", loaderData?.slug ?? "");
    if (guide) {
      return headFor({
        title: `${guide.title} — HELDER Digital`,
        description: guide.description,
        path: `/en/services/${guide.slug}`,
      });
    }
    const service = serviceBySlug("en", loaderData?.slug ?? "");
    if (!service) return { meta: [{ title: "HELDER Digital" }] };
    return headFor({
      title: `${service.name} — HELDER Digital`,
      description: service.metaDescription,
      path: `/en/services/${service.slug}`,
    });
  },
  component: ServiceRoute,
});

function ServiceRoute() {
  const { slug, kind } = Route.useLoaderData();
  if (kind === "guide") {
    const guide = guideBySlug("en", slug);
    if (!guide) return null;
    return <GuidePage locale="en" guide={guide} />;
  }
  const service = serviceBySlug("en", slug);
  if (!service) return null;
  return <ServicePage locale="en" service={service} />;
}
