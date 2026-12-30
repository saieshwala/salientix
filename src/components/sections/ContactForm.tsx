"use client";

import { CircleAlert, CircleCheck, Copy, LoaderCircle, Mail, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { budgetOptions, sectorOptions, topicGroups } from "@/data/contact";
import { siteConfig } from "@/data/siteConfig";
import {
  emptyEnquiry,
  enquiryMailto,
  formatEnquiry,
  limits,
  parseEnquiry,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { getEnquiryPrefill, onEnquiryPrefill } from "@/lib/enquiryStore";

type Status = "idle" | "sending" | "sent" | "error" | "mailto";

const control =
  "w-full min-h-12 rounded-xl border bg-ink-950/60 px-4 py-2.5 text-base text-mist placeholder:text-haze/70 transition-colors focus:border-brand";

export function ContactForm() {
  const [values, setValues] = useState<Enquiry>(() => ({ ...emptyEnquiry, ...getEnquiryPrefill() }));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      onEnquiryPrefill((prefill) => {
        setValues((v) => ({
          ...v,
          topic: prefill.topic ?? v.topic,
          sector: prefill.sector ?? v.sector,
        }));
        setStatus((s) => (s === "sending" ? s : "idle"));
      }),
    [],
  );

  // Move focus to the outcome so screen reader and keyboard users notice it.
  useEffect(() => {
    if (status !== "sent" && status !== "mailto" && status !== "error") return;
    result.current?.focus({ preventScroll: true });
    result.current?.scrollIntoView({ block: status === "error" ? "center" : "start" });
  }, [status]);

  function update(key: keyof Enquiry, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);
    // Once a field has an error, clear it as soon as it is fixed.
    if (errors[key]) setErrors({ ...errors, [key]: validateEnquiry(parseEnquiry(next))[key] });
  }

  function showErrors(found: EnquiryErrors) {
    setErrors(found);
    const first = Object.keys(emptyEnquiry).find((key) => found[key as keyof Enquiry]);
    form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    const enquiry = parseEnquiry(values);
    const found = validateEnquiry(enquiry);
    if (Object.keys(found).length > 0) return showErrors(found);

    setErrors({});
    setCopied(false);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...enquiry, referenceCode: honeypot.current?.value ?? "" }),
      });
      const data: { code?: string; errors?: EnquiryErrors } = await response.json();
      if (response.ok && data.code === "sent") {
        setStatus("sent");
        setValues(emptyEnquiry);
      } else if (data.code === "not_configured") {
        setStatus("mailto");
      } else if (data.code === "invalid" && data.errors) {
        setStatus("idle");
        showErrors(data.errors);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(formatEnquiry(parseEnquiry(values)).text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const panel = "glass scroll-mt-28 self-start rounded-card p-5 sm:p-8";

  if (status === "sent") {
    return (
      <div ref={result} tabIndex={-1} role="status" className={`${panel} rise outline-none`}>
        <CircleCheck aria-hidden className="size-10 text-teal" strokeWidth={1.75} />
        <h3 className="mt-4 text-2xl">Your message is on its way</h3>
        <p className="mt-2 text-haze">
          Thank you. We will read it and reply to the email address you gave us.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className={buttonClass("outline", "mt-6")}>
          Send another message
        </button>
      </div>
    );
  }

  if (status === "mailto") {
    return (
      <div ref={result} tabIndex={-1} role="status" className={`${panel} rise outline-none`}>
        <Mail aria-hidden className="size-10 text-brand" strokeWidth={1.75} />
        <h3 className="mt-4 text-2xl">One more step: send it from your email</h3>
        <p className="mt-2 text-haze">
          Your message is written and ready, but it has not been sent yet. Open it in your email app
          and press send. It goes to {siteConfig.email}.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={enquiryMailto(parseEnquiry(values))} className={buttonClass()}>
            <Mail aria-hidden className="size-4.5" />
            Open in email app
          </a>
          <button type="button" onClick={copyMessage} className={buttonClass("outline")}>
            <Copy aria-hidden className="size-4.5" />
            {copied ? "Message copied" : "Copy message"}
          </button>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 min-h-11 font-semibold text-brand underline-offset-4 hover:underline"
        >
          Edit my message
        </button>
      </div>
    );
  }

  const text = (
    key: "name" | "business" | "email" | "phone",
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <Field id={key} label={label} optional={key === "phone"} error={errors[key]}>
      <input
        {...describe(key, errors[key], key !== "phone")}
        value={values[key]}
        maxLength={limits[key]}
        onChange={(e) => update(key, e.target.value)}
        className={`${control} ${errors[key] ? "border-danger" : "border-haze/35"}`}
        {...props}
      />
    </Field>
  );

  const selectClass = (key: keyof Enquiry) =>
    `${control} ${errors[key] ? "border-danger" : "border-haze/35"} select-arrow [&_optgroup]:bg-ink-900 [&_option]:bg-ink-900`;

  return (
    <form ref={form} onSubmit={submit} noValidate className={panel}>
      <div className="grid gap-5 sm:grid-cols-2">
        {text("name", "Name", { autoComplete: "name" })}
        {text("business", "Business or organisation", { autoComplete: "organization" })}
        {text("email", "Email", { type: "email", autoComplete: "email", inputMode: "email" })}
        {text("phone", "Phone or WhatsApp", { type: "tel", autoComplete: "tel", inputMode: "tel" })}

        <Field id="sector" label="Sector" error={errors.sector}>
          <select
            {...describe("sector", errors.sector, true)}
            value={values.sector}
            onChange={(e) => update("sector", e.target.value)}
            className={selectClass("sector")}
          >
            <option value="" disabled>
              Choose a sector
            </option>
            {sectorOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>

        <Field id="topic" label="Enquiry about" error={errors.topic}>
          <select
            {...describe("topic", errors.topic, true)}
            value={values.topic}
            onChange={(e) => update("topic", e.target.value)}
            className={selectClass("topic")}
          >
            {topicGroups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </Field>

        <Field id="message" label="What do you need?" error={errors.message} wide>
          <textarea
            {...describe("message", errors.message, true)}
            rows={5}
            value={values.message}
            maxLength={limits.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="What happens today, and what would you like to be easier?"
            className={`${control} resize-y ${errors.message ? "border-danger" : "border-haze/35"}`}
          />
        </Field>

        <Field id="budget" label="Budget range" optional error={errors.budget} wide>
          <select
            {...describe("budget", errors.budget, false)}
            value={values.budget}
            onChange={(e) => update("budget", e.target.value)}
            className={selectClass("budget")}
          >
            <option value="">Prefer not to say</option>
            {budgetOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
      </div>

      {/* Honeypot. Hidden from people and assistive technology; bots tend to fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="referenceCode">Leave this field empty</label>
        <input ref={honeypot} id="referenceCode" name="referenceCode" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <div
          ref={result}
          tabIndex={-1}
          role="alert"
          className="mt-6 flex gap-3 rounded-xl border border-danger/60 bg-danger/10 p-4 outline-none"
        >
          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-danger" />
          <p>
            Your message was not sent. Please try again, or{" "}
            <a href={enquiryMailto(parseEnquiry(values))} className="font-semibold underline underline-offset-4">
              send it from your email app
            </a>
            . What you typed is still here.
          </p>
        </div>
      )}

      <button
        type="submit"
        aria-disabled={status === "sending"}
        className={buttonClass("primary", "mt-6 w-full sm:w-auto aria-disabled:opacity-70")}
      >
        {status === "sending" ? (
          <>
            <LoaderCircle aria-hidden className="size-4.5 animate-spin" /> Sending
          </>
        ) : (
          <>
            <Send aria-hidden className="size-4.5" /> Send message
          </>
        )}
      </button>
    </form>
  );
}

function describe(id: string, error: string | undefined, required: boolean) {
  return {
    id,
    name: id,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}

function Field({
  id,
  label,
  optional,
  error,
  wide,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
        {optional && <span className="font-normal text-haze"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[0.9375rem] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
