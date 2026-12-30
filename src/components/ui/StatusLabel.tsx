import type { WorkStatus } from "@/data/work";

const tones: Record<WorkStatus, string> = {
  Live: "bg-teal/20 text-teal-deep",
  Built: "bg-teal/20 text-teal-deep",
  "In development": "bg-amber/30 text-amber-deep",
  Concept: "bg-rule text-slate",
};

export function StatusLabel({ status, dark = false }: { status: WorkStatus; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-sm font-semibold leading-tight ${
        dark ? "bg-amber/15 text-amber" : tones[status]
      }`}
    >
      {status}
    </span>
  );
}
