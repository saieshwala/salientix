import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/data/faqs";

export function Faqs() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="on-light section-y bg-white">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <SectionHeading id="faq-title" title="Questions people ask first" />
        <div className="border-b border-rule">
          {faqs.map((faq, index) => (
            <details key={faq.question} name="faq" open={index === 0} className="faq group border-t border-rule">
              <summary className="flex min-h-16 list-none items-center justify-between gap-5 py-4 font-display text-lg leading-snug font-bold sm:text-xl">
                {faq.question}
                <Plus
                  aria-hidden
                  className="size-6 shrink-0 text-brand-deep transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-slate">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
