import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/pages/contact-page";
import { getCopy, headFor } from "@/content/site";

export const Route = createFileRoute("/contact")({
  head: () => {
    const copy = getCopy("nl");
    return headFor({
      title: copy.meta.contactTitle,
      description: copy.meta.contactDescription,
      path: "/contact",
    });
  },
  component: () => <ContactPage locale="nl" />,
});
