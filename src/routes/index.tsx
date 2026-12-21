import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/pages/home-page";
import { getCopy, headFor } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => {
    const copy = getCopy("nl");
    return headFor({
      title: copy.meta.homeTitle,
      description: copy.meta.homeDescription,
      path: "/",
    });
  },
  component: () => <HomePage locale="nl" />,
});
