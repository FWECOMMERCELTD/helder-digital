import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/pages/home-page";
import { getCopy, headFor } from "@/content/site";

export const Route = createFileRoute("/en/")({
  head: () => {
    const copy = getCopy("en");
    return headFor({
      title: copy.meta.homeTitle,
      description: copy.meta.homeDescription,
      path: "/en",
    });
  },
  component: () => <HomePage locale="en" />,
});
