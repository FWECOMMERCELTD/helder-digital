import { createFileRoute } from "@tanstack/react-router";
import { CasesPage } from "@/components/pages/cases-page";
import { getCopy, headFor } from "@/content/site";

export const Route = createFileRoute("/cases/")({
  head: () => {
    const copy = getCopy("nl");
    return headFor({
      title: copy.meta.casesTitle,
      description: copy.meta.casesDescription,
      path: "/cases",
    });
  },
  component: () => <CasesPage locale="nl" />,
});
