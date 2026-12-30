import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pricing } from "@/data/home";

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="on-light section-y bg-paper">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading id="pricing-title" title={pricing.title}>
            {pricing.intro}
          </SectionHeading>
          <EnquiryLink topic="quote" className="mt-8">
            {pricing.cta}
          </EnquiryLink>
        </div>
        <ul className="grid content-start gap-5 sm:grid-cols-2">
          {pricing.points.map((point) => (
            <li key={point.title} className="reveal rounded-card border border-rule bg-white p-6">
              <h3 className="text-xl">{point.title}</h3>
              <p className="mt-2 text-slate">{point.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
