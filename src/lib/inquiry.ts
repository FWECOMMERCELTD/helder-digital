import { INQUIRY_EMAIL } from "@/content/site";
import { createServerFn } from "@tanstack/react-start";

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

export const sendInquiry = createServerFn({ method: "POST" })
  .validator((data: InquiryInput) => data)
  .handler(async ({ data }): Promise<InquiryResult> => {
    const name = clean(data.name, 120);
    const email = clean(data.email, 180);
    const message = clean(data.message, 4000);
    if (data.honey) return { ok: true };
    if (name.length < 2 || message.length < 8 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, reason: "invalid" };
    }

    const key = process.env.RESEND_API_KEY;
    const from = process.env.CONTACT_FROM_EMAIL;
    const to = INQUIRY_EMAIL;
    const subject = `HELDER · ${data.mode === "quote" ? "offerte" : "kennismaking"} · ${name}`;

    const body = [
      `HELDER Digital — ${data.mode === "quote" ? "offerte" : "kennismaking"}`,
      `Naam: ${name}`,
      `E-mail: ${email}`,
      `Onderneming: ${clean(data.company) || "—"}`,
      `Telefoon: ${clean(data.phone) || "—"}`,
      `Dienst: ${clean(data.service) || "—"}`,
      `Website: ${clean(data.website) || "—"}`,
      `Sector: ${clean(data.sector) || "—"}`,
      `Budget: ${clean(data.budget) || "—"}`,
      "",
      message,
    ].join("\n");

    if (key && from) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject,
          text: body,
        }),
      });
      if (!response.ok) return { ok: false, reason: "failed" };
      return { ok: true };
    }

    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        message: body,
        _subject: subject,
        _replyto: email,
        _template: "box",
      }),
    });

    if (!response.ok) return { ok: false, reason: "failed" };
    return { ok: true };
  });
