import { createFileRoute, notFound } from "@tanstack/react-router";
import { CasePage } from "@/components/pages/cases-page";
import { caseBySlug, headFor } from "@/content/site";

export const Route = createFileRoute("/en/cases/$slug")({
  loader: ({ params }) => {
    const project = caseBySlug("en", params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  head: ({ loaderData }) => {
    const project = caseBySlug("en", loaderData?.slug ?? "");
    if (!project) return { meta: [{ title: "HELDER Digital" }] };
    return headFor({
      title: `${project.name} — HELDER Digital`,
      description: project.metaDescription,
      path: `/en/cases/${project.slug}`,
    });
  },
  component: CaseRoute,
});

function CaseRoute() {
  const { slug } = Route.useLoaderData();
  const project = caseBySlug("en", slug);
  if (!project) return null;
  return <CasePage locale="en" project={project} />;
}
