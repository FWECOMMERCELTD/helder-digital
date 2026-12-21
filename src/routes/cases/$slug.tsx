import { createFileRoute, notFound } from "@tanstack/react-router";
import { CasePage } from "@/components/pages/cases-page";
import { caseBySlug, headFor } from "@/content/site";

export const Route = createFileRoute("/cases/$slug")({
  loader: ({ params }) => {
    const project = caseBySlug("nl", params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  head: ({ loaderData }) => {
    const project = caseBySlug("nl", loaderData?.slug ?? "");
    if (!project) return { meta: [{ title: "HELDER Digital" }] };
    return headFor({
      title: `${project.name} — HELDER Digital`,
      description: project.metaDescription,
      path: `/cases/${project.slug}`,
    });
  },
  component: CaseRoute,
});

function CaseRoute() {
  const { slug } = Route.useLoaderData();
  const project = caseBySlug("nl", slug);
  if (!project) return null;
  return <CasePage locale="nl" project={project} />;
}
