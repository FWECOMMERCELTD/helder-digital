import { createFileRoute } from "@tanstack/react-router";
import { CasesPage } from "@/components/pages/cases-page";
import { getCopy, headFor } from "@/content/site";

export const Route = createFileRoute("/en/cases/")({
  head: () => {
    const copy = getCopy("en");
    return headFor({
      title: copy.meta.casesTitle,
      description: copy.meta.casesDescription,
      path: "/en/cases",
    });
  },
  component: () => <CasesPage locale="en" />,
});
