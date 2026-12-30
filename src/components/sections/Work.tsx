import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkExplorer } from "@/components/work/WorkExplorer";
import { WorkVisual } from "@/components/work/WorkVisual";
import { workItems } from "@/data/work";

export function Work() {
  const visuals = Object.fromEntries(
    workItems.map((item) => [item.id, <WorkVisual key={item.id} item={item} />]),
  );

  return (
    <section id="work" aria-labelledby="work-title" className="on-light section-y bg-paper">
      <div className="shell">
        <SectionHeading id="work-title" title="Selected work">
          What we have built, and what we are building now. Each item says which. The interface
          visuals are illustrations.
        </SectionHeading>
        <div className="mt-10">
          <WorkExplorer visuals={visuals} />
        </div>
      </div>
    </section>
  );
}
