import { SectionHeading } from "@/components/ui/SectionHeading";
import { whySalientix } from "@/data/home";

export function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="on-light section-y bg-white">
      <div className="shell">
        <SectionHeading id="why-title" title={whySalientix.title}>
          {whySalientix.intro}
        </SectionHeading>
        <ul className="mt-12 grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
          {whySalientix.points.map((point) => (
            <li key={point.title} className="reveal border-t border-rule py-7">
              <h3 className="text-xl">{point.title}</h3>
              <p className="mt-2 text-slate">{point.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
