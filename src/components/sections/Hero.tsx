import { Mail, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { capabilities, hero } from "@/data/home";
import { siteConfig } from "@/data/siteConfig";
import { SystemFlow } from "./SystemFlow";

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className="relative overflow-hidden bg-ink-950 text-mist">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_80%_30%,rgb(18_110_160/0.38),transparent)]" />
      <div aria-hidden className="bg-grid absolute inset-0" />

      <div className="shell relative grid items-center gap-12 pt-28 pb-14 md:pt-36 lg:min-h-[min(50rem,100svh)] lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pt-28 lg:pb-16">
        <div>
          <p className="font-semibold text-brand">{hero.eyebrow}</p>
          <h1
            id="home-title"
            className="mt-4 text-[2.625rem] leading-[1.04] font-black tracking-[-0.03em] sm:text-6xl xl:text-[4.25rem]"
          >
            {hero.headline}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-haze">{hero.subheadline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <EnquiryLink>{hero.primaryCta}</EnquiryLink>
            <ButtonLink href="/#work" variant="outline">
              {hero.secondaryCta}
            </ButtonLink>
          </div>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-4 inline-flex min-h-11 items-center gap-2.5 font-semibold underline-offset-4 hover:underline"
          >
            <Mail aria-hidden className="size-5 text-brand" />
            {siteConfig.email}
          </a>
          <p className="mt-3 flex max-w-md items-start gap-2.5 text-haze">
            <MapPin aria-hidden className="mt-1 size-5 shrink-0" />
            {hero.trustLine}
          </p>
        </div>
        <div className="mx-auto w-full max-w-xl">
          <SystemFlow />
        </div>
      </div>

      <div className="relative border-t border-haze/12">
        <ul
          aria-label="Capabilities"
          className="shell flex flex-wrap items-center gap-x-7 gap-y-2 py-6 font-display font-bold text-haze md:justify-center lg:justify-between lg:gap-x-3"
        >
          {capabilities.map((capability) => (
            <li key={capability}>{capability}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
