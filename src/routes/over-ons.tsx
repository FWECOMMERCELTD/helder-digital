import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/pages/about-page";
import { getCopy, headFor } from "@/content/site";

export const Route = createFileRoute("/over-ons")({
  head: () => {
    const copy = getCopy("nl");
    return headFor({
      title: copy.meta.aboutTitle,
      description: copy.meta.aboutDescription,
      path: "/over-ons",
    });
  },
  component: () => <AboutPage locale="nl" />,
});
