import { useMemo, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Container, Crumbs, Shell } from "@/components/layout";
import { BookingEmbed } from "@/components/booking";
import { getCopy, BOOKING_LINK } from "@/content/site";
import { briefFromSearch } from "@/components/offer-board";
import { sendInquiry } from "@/lib/inquiry";
import type { Locale } from "@/content/types";

type Mode = "meet" | "quote";

interface Fields {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  website: string;
  sector: string;
  budget: string;
  files: string;
  honey: string;
}

const empty: Fields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  website: "",
  sector: "",
  budget: "",
  files: "",
  honey: "",
};

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function ContactPage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).contact;
  const href = useRouterState({ select: (state) => state.location.href });
  const search = href.includes("?") ? href.slice(href.indexOf("?")) : "";
  const brief = useMemo(() => briefFromSearch(locale, search), [locale, search]);
  const initial = useMemo<Mode>(() => (href.includes("intent=quote") ? "quote" : "meet"), [href]);
  const [mode, setMode] = useState<Mode>(initial);
  const [fields, setFields] = useState<Fields>({
    ...empty,
    service: brief.service,
    message: brief.message,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "unconfigured" | "error">("idle");

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (fields.honey) {
      setStatus("sent");
      return;
    }
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = copy.errors.name;
    if (!validEmail(fields.email.trim())) next.email = copy.errors.email;
    if (fields.message.trim().length < 8) next.message = copy.errors.message;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    const result = await sendInquiry({
      data: {
        name: fields.name,
        email: fields.email,
        message: fields.message,
        mode,
        company: fields.company,
        phone: fields.phone,
        service: fields.service,
        website: fields.website,
        sector: fields.sector,
        budget: fields.budget,
        honey: fields.honey,
      },
    });
    if (result.ok) setStatus("sent");
    else if (result.reason === "unconfigured") setStatus("unconfigured");
    else setStatus("error");
  }

  const nl = getCopy(locale).locale === "nl";

  return (
    <Shell locale={locale}>
      <section className="bg-[#f4efe6]">
        <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <Crumbs locale={locale} items={[{ label: getCopy(locale).nav.contact }]} />
            <img src="/images/brand/mark.png" alt="" className="mt-8 h-20 w-auto" />
            <p className="italic mt-6 text-xs font-medium tracking-widest text-accent uppercase">{copy.eyebrow}</p>
            <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-ink">{copy.title}</h1>
            <p className="mt-5 text-lg text-muted">{copy.lead}</p>
            <p className="mt-4 text-sm text-ink">{copy.region}</p>
            <ul className="mt-8 space-y-5">
              {copy.points.map((point) => (
                <li key={point.title} className="border-t border-line pt-4">
                  <p className="font-medium">{point.title}</p>
                  <p className="mt-1 text-sm text-muted">{point.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-line bg-card p-5 shadow-sm sm:p-8 lg:col-span-7">
            <div className="grid grid-cols-2 gap-2" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "meet"}
                className={tabClass(mode === "meet")}
                onClick={() => {
                  setMode("meet");
                  setStatus("idle");
                  setErrors({});
                }}
              >
                {copy.meetTab}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "quote"}
                className={tabClass(mode === "quote")}
                onClick={() => {
                  setMode("quote");
                  setStatus("idle");
                  setErrors({});
                }}
              >
                {copy.quoteTab}
              </button>
            </div>

            {status === "sent" || status === "unconfigured" || status === "error" ? (
              <div className="mt-8">
                <h2 className="font-display text-3xl font-semibold">
                  {status === "sent"
                    ? nl
                      ? "Uw bericht is verstuurd."
                      : "Your message was sent."
                    : status === "unconfigured"
                      ? nl
                        ? "Verzenden lukte nog niet."
                        : "Sending is not ready yet."
                      : nl
                        ? "Verzenden lukte niet."
                        : "Sending did not work."}
                </h2>
                <p className="mt-3 text-muted">
                  {status === "sent"
                    ? nl
                      ? "We nemen contact op via het adres dat u opgaf. Dit is een aanvraag, nog geen afspraak."
                      : "We will reply to the address you gave. This is a request, not a confirmed appointment."
                    : status === "unconfigured"
                      ? nl
                        ? "Verzenden lukte nog niet. Mail ons op hello@expora.be."
                        : "Sending is not ready yet. Email us at hello@expora.be."
                      : nl
                        ? "Probeer het opnieuw. Er is niets verstuurd."
                        : "Try again. Nothing was sent."}
                </p>
                <button
                  type="button"
                  className="mt-6 text-sm text-accent"
                  onClick={() => {
                    setStatus("idle");
                    if (status === "sent") setFields(empty);
                    setErrors({});
                  }}
                >
                  {copy.another}
                </button>
              </div>
            ) : mode === "meet" && BOOKING_LINK ? (
              <div className="mt-8">
                <p className="mb-4 text-sm text-muted">{copy.meetText}</p>
                <BookingEmbed calLink={BOOKING_LINK} />
              </div>
            ) : (
              <form className="mt-8 space-y-4" onSubmit={submit} noValidate>
                <p className="text-sm text-muted">{mode === "meet" ? copy.meetText : copy.quoteText}</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={copy.name} error={errors.name} value={fields.name} onChange={(value) => update("name", value)} autoComplete="name" />
                  <Field label={copy.company} error={errors.company} value={fields.company} onChange={(value) => update("company", value)} autoComplete="organization" />
                  <Field label={copy.email} error={errors.email} value={fields.email} onChange={(value) => update("email", value)} type="email" autoComplete="email" />
                  <Field label={copy.phone} error={errors.phone} value={fields.phone} onChange={(value) => update("phone", value)} type="tel" autoComplete="tel" />
                </div>
                <SelectField
                  label={copy.service}
                  error={errors.service}
                  value={fields.service}
                  onChange={(value) => update("service", value)}
                  options={copy.serviceOptions}
                  placeholder={copy.service}
                />
                {mode === "quote" ? (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label={`${copy.website} (${copy.optional})`}
                        value={fields.website}
                        onChange={(value) => update("website", value)}
                        placeholder={copy.notSure}
                      />
                      <SelectField
                        label={copy.sector}
                        error={errors.sector}
                        value={fields.sector}
                        onChange={(value) => update("sector", value)}
                        options={copy.sectors.map((sector) => ({ value: sector, label: sector }))}
                        placeholder={copy.sector}
                      />
                    </div>
                    <SelectField
                      label={`${copy.budget} (${copy.optional})`}
                      value={fields.budget}
                      onChange={(value) => update("budget", value)}
                      options={copy.budgets}
                      placeholder={copy.budgets[0]?.label ?? ""}
                    />
                  </>
                ) : null}
                <label className="block text-sm font-medium">
                  {mode === "meet" ? copy.message : copy.message}
                  <textarea
                    required
                    rows={5}
                    value={fields.message}
                    onChange={(event) => update("message", event.target.value)}
                    className={inputClass(Boolean(errors.message))}
                  />
                  {errors.message ? <span className="mt-1 block text-sm text-accent">{errors.message}</span> : null}
                </label>
                <label className="sr-only">
                  {copy.honeypot}
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={fields.honey}
                    onChange={(event) => update("honey", event.target.value)}
                  />
                </label>
                <button type="submit" disabled={status === "sending"} className="press min-h-11 w-full rounded-full bg-accent px-4 text-sm font-medium text-on-accent disabled:opacity-60 sm:w-auto">
                  {status === "sending" ? (nl ? "Verzenden…" : "Sending…") : mode === "meet" ? copy.submitMeet : copy.submitQuote}
                </button>
              </form>
            )}
          </div>
        </Container>
      </section>
    </Shell>
  );
}

function tabClass(active: boolean) {
  return active
    ? "min-h-11 rounded-full border border-ink bg-ink text-sm text-paper"
    : "min-h-11 rounded-full border border-line text-sm text-ink";
}

function inputClass(invalid: boolean) {
  return `mt-2 w-full min-h-11 rounded-2xl border bg-paper px-3 text-base text-ink ${invalid ? "border-accent" : "border-line"}`;
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass(Boolean(error))}
        aria-invalid={Boolean(error)}
      />
      {error ? <span className="mt-1 block text-sm font-normal text-accent">{error}</span> : null}
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
  error?: string;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass(Boolean(error))}
        aria-invalid={Boolean(error)}
      >
        <option value="">{placeholder}</option>
        {options
          .filter((option) => option.value !== "")
          .map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
      </select>
      {error ? <span className="mt-1 block text-sm font-normal text-accent">{error}</span> : null}
    </label>
  );
}
