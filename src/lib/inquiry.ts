import { INQUIRY_EMAIL } from "@/content/site";

export type InquiryInput = {
  name: string;
  email: string;
  message: string;
  mode: "meet" | "quote";
  company?: string;
  phone?: string;
  service?: string;
  website?: string;
  sector?: string;
  budget?: string;
  honey?: string;
};

export type InquiryResult =
  | { ok: true }
  | { ok: false; reason: "unconfigured" | "invalid" | "failed" };

function clean(value: string | undefined, max = 500) {
  return (value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

/** Posts the quote form to Netlify Forms. The inbox is set in the Netlify dashboard. */
export async function sendInquiry({ data }: { data: InquiryInput }): Promise<InquiryResult> {
  const name = clean(data.name, 120);
  const email = clean(data.email, 180);
  const message = clean(data.message, 4000);
  if (data.honey) return { ok: true };
  if (name.length < 2 || message.length < 8 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, reason: "invalid" };
  }

  const body = new URLSearchParams();
  body.set("form-name", "offerte");
  body.set("name", name);
  body.set("email", email);
  body.set("company", clean(data.company));
  body.set("phone", clean(data.phone));
  body.set("service", clean(data.service));
  body.set("website", clean(data.website));
  body.set("sector", clean(data.sector));
  body.set("budget", clean(data.budget));
  body.set("message", message);
  body.set("honey", "");
  body.set("_replyto", email);
  body.set("to", INQUIRY_EMAIL);

  try {
    const response = await fetch("/offerte.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    if (!response.ok) return { ok: false, reason: "failed" };
    return { ok: true };
  } catch {
    return { ok: false, reason: "failed" };
  }
}
