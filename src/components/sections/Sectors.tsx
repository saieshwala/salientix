import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectorExplorer } from "./SectorExplorer";

export function Sectors() {
  return (
    <section id="sectors" aria-labelledby="sectors-title" className="section-y bg-ink-900 text-mist">
      <div className="shell">
        <SectionHeading id="sectors-title" title="Sectors we work with" dark>
          Every sector has its own kind of queue. Choose yours to see what usually goes wrong and
          what we can build for it.
        </SectionHeading>
        <div className="mt-10 lg:mt-12">
          <SectorExplorer />
        </div>
      </div>
    </section>
  );
}
