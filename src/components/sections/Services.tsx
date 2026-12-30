import { Check } from "lucide-react";
import { Icon } from "@/components/Icon";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="on-light section-y bg-paper">
      <div className="shell">
        <SectionHeading id="services-title" title="What we build">
          Systems that take repetitive work off your team and put the information they need in one
          place. Start with one, or connect several.
        </SectionHeading>

        {/* Seven cards on a six-column grid: two wide, three standard, two wide. */}
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {services.map((service, index) => {
            const wide = index < 2 || index > 4;
            return (
              <li
                key={service.id}
                className={`reveal flex flex-col rounded-card border border-rule bg-white p-6 transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgb(10_60_90/0.35)] sm:p-7 ${
                  wide ? "lg:col-span-3" : "lg:col-span-2"
                } ${index === 6 ? "md:col-span-2" : ""}`}
              >
                <Icon name={service.icon} className="size-9 text-brand-deep" />
                <h3 className="mt-5 text-2xl">{service.name}</h3>
                <p className="mt-2 text-lg leading-snug text-slate">{service.outcome}</p>
                <ul className="mt-5 space-y-2.5">
                  {service.capabilities.map((capability) => (
                    <li key={capability} className="flex gap-2.5">
                      <Check aria-hidden className="mt-1 size-4.5 shrink-0 text-teal-deep" strokeWidth={2.5} />
                      {capability}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <p className="border-t border-rule pt-4 text-slate">
                    <strong className="font-semibold text-ink-900">Best for:</strong> {service.bestFor}
                  </p>
                  <EnquiryLink topic={service.id} variant="text" label={service.name} className="mt-2">
                    Discuss this service
                  </EnquiryLink>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
