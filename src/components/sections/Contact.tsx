import { MapPin, MessageCircle } from "lucide-react";
import { InstagramIcon, LinkedInIcon } from "@/components/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contact } from "@/data/contact";
import { locationLine, siteConfig, whatsappUrl } from "@/data/siteConfig";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative overflow-hidden bg-ink-900 text-mist">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <SectionHeading id="contact-title" title={contact.title} dark>
            {contact.intro}
          </SectionHeading>
          <p className="mt-9 text-haze">Email us directly</p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex min-h-12 items-center font-display text-[1.375rem] font-extrabold text-brand underline decoration-brand/40 underline-offset-6 hover:decoration-brand sm:text-3xl"
          >
            {siteConfig.email}
          </a>
          <ul className="mt-6 space-y-2">
            {whatsappUrl && (
              <li>
                <a href={whatsappUrl} className="inline-flex min-h-11 items-center gap-3 hover:underline">
                  <MessageCircle aria-hidden className="size-5 text-brand" />
                  Chat on WhatsApp
                </a>
              </li>
            )}
            <li>
              <a
                href={siteConfig.social.instagram.url}
                rel="me noopener"
                className="inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline"
              >
                <InstagramIcon className="size-5 text-brand" />
                <span>
                  <span className="sr-only">Instagram: </span>
                  {siteConfig.social.instagram.label}
                </span>
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.linkedin.url}
                rel="me noopener"
                className="inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline"
              >
                <LinkedInIcon className="size-5 text-brand" />
                {siteConfig.social.linkedin.label}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3">
              <MapPin aria-hidden className="size-5 text-brand" />
              {locationLine}
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
