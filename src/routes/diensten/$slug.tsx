import { createFileRoute, notFound } from "@tanstack/react-router";
import { GuidePage } from "@/components/pages/guide-page";
import { ServicePage } from "@/components/pages/services-page";
import { guideBySlug } from "@/content/guides";
import { headFor, serviceBySlug } from "@/content/site";

export const Route = createFileRoute("/diensten/$slug")({
  loader: ({ params }) => {
    if (guideBySlug("nl", params.slug)) return { slug: params.slug, kind: "guide" as const };
    const service = serviceBySlug("nl", params.slug);
    if (!service) throw notFound();
    return { slug: service.slug, kind: "service" as const };
  },
  head: ({ loaderData }) => {
    const guide = guideBySlug("nl", loaderData?.slug ?? "");
    if (guide) {
      return headFor({
        title: `${guide.title} — HELDER Digital`,
        description: guide.description,
        path: `/diensten/${guide.slug}`,
      });
    }
    const service = serviceBySlug("nl", loaderData?.slug ?? "");
    if (!service) return { meta: [{ title: "HELDER Digital" }] };
    return headFor({
      title: `${service.name} — HELDER Digital`,
      description: service.metaDescription,
      path: `/diensten/${service.slug}`,
    });
  },
  component: ServiceRoute,
});

function ServiceRoute() {
  const { slug, kind } = Route.useLoaderData();
  if (kind === "guide") {
    const guide = guideBySlug("nl", slug);
    if (!guide) return null;
    return <GuidePage locale="nl" guide={guide} />;
  }
  const service = serviceBySlug("nl", slug);
  if (!service) return null;
  return <ServicePage locale="nl" service={service} />;
}
