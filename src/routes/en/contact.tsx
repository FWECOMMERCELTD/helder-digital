import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/pages/contact-page";
import { getCopy, headFor } from "@/content/site";

export const Route = createFileRoute("/en/contact")({
  head: () => {
    const copy = getCopy("en");
    return headFor({
      title: copy.meta.contactTitle,
      description: copy.meta.contactDescription,
      path: "/en/contact",
    });
  },
  component: () => <ContactPage locale="en" />,
});
