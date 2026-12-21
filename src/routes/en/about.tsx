import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/pages/about-page";
import { getCopy, headFor } from "@/content/site";

export const Route = createFileRoute("/en/about")({
  head: () => {
    const copy = getCopy("en");
    return headFor({
      title: copy.meta.aboutTitle,
      description: copy.meta.aboutDescription,
      path: "/en/about",
    });
  },
  component: () => <AboutPage locale="en" />,
});
