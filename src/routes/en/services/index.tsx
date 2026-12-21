import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/pages/services-page";
import { getCopy, headFor } from "@/content/site";

export const Route = createFileRoute("/en/services/")({
  head: () => {
    const copy = getCopy("en");
    return headFor({
      title: copy.meta.servicesTitle,
      description: copy.meta.servicesDescription,
      path: "/en/services",
    });
  },
  component: () => <ServicesPage locale="en" />,
});
