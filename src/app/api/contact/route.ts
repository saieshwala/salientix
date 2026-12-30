import { siteConfig } from "@/data/siteConfig";
import { formatEnquiry, parseEnquiry, validateEnquiry } from "@/lib/enquiry";

/**
 * Receives the contact form and emails it through Resend (https://resend.com).
 * The key stays on the server. Until RESEND_API_KEY is set this answers
 * "not_configured" and the form offers the visitor their own email app instead.
 */
export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 20_000) return Response.json({ code: "too_large" }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ code: "bad_request" }, { status: 400 });
  }

  // Honeypot: people never see this field, so a value means a bot. Pretend it worked.
  if (typeof body === "object" && body !== null && "referenceCode" in body && body.referenceCode) {
    return Response.json({ code: "sent" });
  }

  const enquiry = parseEnquiry(body);
  const errors = validateEnquiry(enquiry);
  if (Object.keys(errors).length > 0) {
    return Response.json({ code: "invalid", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return Response.json({ code: "not_configured" }, { status: 503 });

  const { subject, text } = formatEnquiry(enquiry);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || `${siteConfig.name} website <onboarding@resend.dev>`,
        to: [process.env.CONTACT_TO || siteConfig.email],
        reply_to: enquiry.email,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact email rejected:", response.status, await response.text());
      return Response.json({ code: "send_failed" }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact email failed:", error);
    return Response.json({ code: "send_failed" }, { status: 502 });
  }

  return Response.json({ code: "sent" });
}
