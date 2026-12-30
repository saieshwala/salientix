import { Mail } from "lucide-react";
import { Icon } from "@/components/Icon";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { swasthyaLink } from "@/data/home";
import { siteConfig } from "@/data/siteConfig";

export function SwasthyaLink() {
  return (
    <section
      id="swasthyalink"
      aria-labelledby="swasthyalink-title"
      className="section-y bg-[linear-gradient(155deg,#0b4a50,#0a2b3a_55%,#061119)] text-mist"
    >
      <div className="shell">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2 lg:items-end">
          <div>
            <StatusLabel status={swasthyaLink.status} dark />
            <h2 id="swasthyalink-title" className="mt-4 text-4xl lg:text-6xl">
              {swasthyaLink.name}
            </h2>
            <p className="mt-3 font-display text-xl font-bold text-teal lg:text-2xl">
              {swasthyaLink.tagline}
            </p>
          </div>
          <p className="text-lg text-mist/85">{swasthyaLink.intro}</p>
        </div>

        <ol
          aria-label="The connected patient journey"
          className="mt-14 grid gap-y-8 lg:grid-cols-5 lg:gap-x-6"
        >
          {swasthyaLink.journey.map((stage, index) => (
            <li key={stage.role} className="relative flex gap-5 lg:block">
              {index < swasthyaLink.journey.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-14 -bottom-8 left-7 w-px bg-teal/45 lg:top-7 lg:right-[-1.5rem] lg:bottom-auto lg:left-14 lg:h-px lg:w-auto"
                />
              )}
              <span className="relative grid size-14 shrink-0 place-items-center rounded-full border border-teal/60 bg-ink-900 text-teal">
                <Icon name={stage.icon} className="size-6" />
              </span>
              <div className="reveal pt-1 lg:pt-5">
                <h3 className="text-xl">{stage.role}</h3>
                <p className="mt-1.5 text-mist/80">{stage.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {swasthyaLink.safeguards.map((item) => (
            <div key={item.title} className="glass rounded-card p-6 sm:p-7">
              <h3 className="text-xl">{item.title}</h3>
              <p className="mt-2 text-mist/80">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl">{swasthyaLink.pilotNote}</p>
          <div className="flex shrink-0 flex-col gap-x-6 gap-y-2 sm:flex-row sm:items-center lg:flex-col lg:items-start">
            <EnquiryLink topic="clinic-pilot" sector="healthcare">
              {swasthyaLink.cta}
            </EnquiryLink>
            <a
              href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("SwasthyaLink clinic pilot")}`}
              className="inline-flex min-h-11 items-center gap-2.5 font-semibold underline-offset-4 hover:underline"
            >
              <Mail aria-hidden className="size-5 text-teal" />
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
