import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/pages/services-page";
import { getCopy, headFor } from "@/content/site";

export const Route = createFileRoute("/diensten/")({
  head: () => {
    const copy = getCopy("nl");
    return headFor({
      title: copy.meta.servicesTitle,
      description: copy.meta.servicesDescription,
      path: "/diensten",
    });
  },
  component: () => <ServicesPage locale="nl" />,
});
