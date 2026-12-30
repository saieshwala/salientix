import { allTopics, budgetOptions, sectorOptions } from "@/data/contact";
import { siteConfig } from "@/data/siteConfig";

/** Shared by the browser form and the API route, so both apply the same rules. */
export type Enquiry = {
  name: string;
  business: string;
  email: string;
  phone: string;
  sector: string;
  topic: string;
  message: string;
  budget: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry: Enquiry = {
  name: "",
  business: "",
  email: "",
  phone: "",
  sector: "",
  topic: "general",
  message: "",
  budget: "",
};

export const limits = { name: 100, business: 150, email: 200, phone: 30, message: 4000 };

export function parseEnquiry(input: unknown): Enquiry {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const result = { ...emptyEnquiry };
  for (const key of Object.keys(result) as (keyof Enquiry)[]) {
    const value = source[key];
    if (typeof value === "string") result[key] = value.trim();
  }
  return result;
}

export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!e.name) errors.name = "Please enter your name.";
  else if (e.name.length > limits.name) errors.name = "Please shorten your name.";

  if (!e.business) errors.business = "Please enter your business or organisation.";
  else if (e.business.length > limits.business) errors.business = "Please shorten this name.";

  if (!e.email) errors.email = "Please enter your email address.";
  else if (e.email.length > limits.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email))
    errors.email = "Please check the email address, for example name@company.com.";

  if (e.phone && (e.phone.length > limits.phone || !/^\+?[\d\s()-]{7,}$/.test(e.phone)))
    errors.phone = "Please check the number, or leave it empty.";

  if (!sectorOptions.some((o) => o.value === e.sector)) errors.sector = "Please choose a sector.";
  if (!allTopics.some((o) => o.value === e.topic)) errors.topic = "Please choose a topic.";
  if (e.budget && !budgetOptions.includes(e.budget)) errors.budget = "Please choose a listed range.";

  if (e.message.length < 10) errors.message = "Please tell us a little more, in a sentence or two.";
  else if (e.message.length > limits.message)
    errors.message = `Please keep this under ${limits.message} characters.`;

  return errors;
}

export function formatEnquiry(e: Enquiry) {
  const label = (options: { value: string; label: string }[], value: string) =>
    options.find((o) => o.value === value)?.label ?? value;
  const topic = label(allTopics, e.topic);
  const oneLine = (value: string) => value.replace(/\s+/g, " ");

  return {
    subject: oneLine(`Website enquiry: ${topic} (${e.business})`),
    text: [
      `Name: ${e.name}`,
      `Business / organisation: ${e.business}`,
      `Email: ${e.email}`,
      `Phone / WhatsApp: ${e.phone || "Not given"}`,
      `Sector: ${label(sectorOptions, e.sector)}`,
      `About: ${topic}`,
      `Budget: ${e.budget || "Not given"}`,
      "",
      e.message,
    ].join("\n"),
  };
}

export function enquiryMailto(e: Enquiry) {
  const { subject, text } = formatEnquiry(e);
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    text.replace(/\n/g, "\r\n"),
  )}`;
}
