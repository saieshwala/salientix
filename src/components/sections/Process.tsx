import { Check } from "lucide-react";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { principles, processIntro, processSteps } from "@/data/process";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section-y bg-ink-950 text-mist">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-lg font-semibold text-brand">How we work</p>
            <SectionHeading id="process-title" title={processIntro.title} dark>
              {processIntro.text}
            </SectionHeading>
            <p className="mt-5 text-haze">{processIntro.timelineNote}</p>
            <EnquiryLink topic="workflow" className="mt-7">
              Tell us how it works today
            </EnquiryLink>
          </div>

          <ol className="relative">
            <span aria-hidden className="absolute top-6 bottom-24 left-6 w-px bg-haze/20" />
            <span
              aria-hidden
              className="grow-line absolute top-6 bottom-24 left-6 w-px bg-linear-to-b from-brand to-teal"
            />
            {processSteps.map((step, index) => (
              <li key={step.title} className="relative flex gap-5 pb-11 last:pb-0 sm:gap-7">
                <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-brand/60 bg-ink-900 font-display text-lg font-extrabold text-brand">
                  {index + 1}
                </span>
                <div className="reveal pt-1.5">
                  <h3 className="text-2xl">{step.title}</h3>
                  <p className="mt-2 text-haze">{step.text}</p>
                  <p className="mt-3">
                    <span className="font-semibold text-teal">You have:</span> {step.outcome}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 border-t border-haze/15 pt-10 lg:mt-24">
          <h3 className="text-2xl">Principles we hold to</h3>
          <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle) => (
              <li key={principle} className="flex gap-3">
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-teal" strokeWidth={2.5} />
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
