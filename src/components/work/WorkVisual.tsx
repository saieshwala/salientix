import Image from "next/image";
import { Bell, Bot, Check, ImageIcon, Mic, Search, ShieldCheck } from "lucide-react";
import type { WorkItem, WorkVisualId } from "@/data/work";
import { BuildingVisual } from "./BuildingVisual";

/**
 * Shows the real screenshot when `image` is set in data/work.ts.
 * Until then it draws an illustrative interface in code. All sizes inside use em.
 */
export function WorkVisual({ item }: { item: WorkItem }) {
  if (item.image) {
    return (
      <div className="relative aspect-16/10 h-full w-full bg-ink-900">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(width >= 48rem) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  const Visual = visuals[item.visual];
  const interactive = item.visual === "building";

  return (
    <div
      className="visual grid h-full grid-cols-[minmax(0,1fr)] items-center overflow-hidden bg-ink-900 bg-[radial-gradient(ellipse_at_30%_0%,#18405a,transparent_65%)] text-mist"
      data-image-slot={`/work/${item.id}.webp`}
    >
      <div
        aria-hidden={interactive ? undefined : true}
        className="visual-inner relative aspect-4/3 sm:aspect-16/10"
      >
        <Visual />
      </div>
    </div>
  );
}

const card = "rounded-[0.9em] border border-haze/20 bg-ink-800 shadow-[0_1em_2.5em_rgb(0_0_0/0.35)]";
const line = "block h-[0.55em] rounded-full bg-haze/25";

function Heading({ children }: { children: React.ReactNode }) {
  return <p className="font-display font-bold">{children}</p>;
}

function SwasthyaLinkVisual() {
  return (
    <div className="flex h-full items-center justify-center gap-[1em] p-[1.2em]">
      <div className={`${card} flex h-[19em] w-[11.5em] shrink-0 flex-col rounded-[1.4em] p-[0.9em]`}>
        <Heading>Your language</Heading>
        <div className="mt-[0.7em] space-y-[0.45em]">
          {["English", "हिन्दी", "मराठी"].map((name, i) => (
            <p
              key={name}
              className={`flex items-center justify-between rounded-[0.6em] border px-[0.7em] py-[0.4em] ${
                i === 2 ? "border-brand bg-brand/15" : "border-haze/20"
              }`}
            >
              {name}
              {i === 2 && <Check className="size-[1em] text-brand" />}
            </p>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-[0.6em]">
          <span className="grid size-[2.6em] place-items-center rounded-full bg-brand text-ink-950">
            <Mic className="size-[1.3em]" />
          </span>
          <span className="text-haze">Speak or type</span>
        </div>
      </div>

      <div className="w-[17em] min-w-0 space-y-[1em]">
        <div className={`${card} p-[0.9em]`}>
          <Heading>Appointment requests</Heading>
          {[
            ["Priority", "bg-amber/20 text-amber"],
            ["Routine", "bg-teal/15 text-teal"],
          ].map(([label, tone]) => (
            <div key={label} className="mt-[0.6em] flex items-center gap-[0.6em]">
              <span className="size-[1.6em] shrink-0 rounded-full bg-ink-700" />
              <span className={`${line} flex-1`} />
              <span className={`rounded-[0.4em] px-[0.5em] py-[0.15em] ${tone}`}>{label}</span>
            </div>
          ))}
        </div>
        <div className={`${card} p-[0.9em]`}>
          <Heading>Pre-visit summary</Heading>
          <span className={`${line} mt-[0.7em] w-full`} />
          <span className={`${line} mt-[0.5em] w-4/5`} />
          <p className="mt-[0.8em] flex items-center gap-[0.4em] text-teal">
            <ShieldCheck className="size-[1.2em]" /> Shared with consent
          </p>
        </div>
      </div>
    </div>
  );
}

function CafeQVisual() {
  const columns = [
    { name: "New", tone: "bg-amber", tables: ["Table 4", "Table 9"] },
    { name: "Preparing", tone: "bg-brand", tables: ["Table 2", "Table 7"] },
    { name: "Ready", tone: "bg-teal", tables: ["Table 5"] },
  ];
  return (
    <div className="flex h-full flex-col justify-center p-[1.4em]">
      <div className={`${card} p-[1em]`}>
        <Heading>Kitchen board</Heading>
        <div className="mt-[0.8em] grid grid-cols-3 gap-[0.6em]">
          {columns.map((column) => (
            <div key={column.name} className="min-h-[13em] rounded-[0.7em] bg-ink-950/50 p-[0.55em]">
              <p className="flex items-center gap-[0.4em] text-haze">
                <span className={`size-[0.6em] rounded-full ${column.tone}`} />
                {column.name}
              </p>
              {column.tables.map((table) => (
                <div key={table} className="mt-[0.6em] rounded-[0.6em] bg-ink-700 p-[0.6em]">
                  <p className="font-semibold">{table}</p>
                  <span className={`${line} mt-[0.5em] w-full`} />
                  <span className={`${line} mt-[0.4em] w-2/3`} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatVisual() {
  return (
    <div className="flex h-full items-center justify-center p-[1.4em]">
      <div className={`${card} flex w-[23em] max-w-full flex-col gap-[0.7em] p-[1em]`}>
        <p className="self-end rounded-[1em] rounded-br-[0.2em] bg-brand px-[0.9em] py-[0.5em] text-ink-950">
          Is this bag good for a 15-inch laptop?
        </p>
        <p className="max-w-[88%] self-start rounded-[1em] rounded-bl-[0.2em] bg-ink-700 px-[0.9em] py-[0.5em]">
          Yes, it has a padded sleeve that fits. This one also has a rain cover:
        </p>
        <div className="flex w-[88%] items-center gap-[0.8em] rounded-[0.8em] border border-haze/20 p-[0.7em]">
          <span className="grid size-[3.4em] shrink-0 place-items-center rounded-[0.6em] bg-ink-700 text-haze">
            <ImageIcon className="size-[1.5em]" />
          </span>
          <span className="flex-1">
            <span className="block font-semibold">Suggested for you</span>
            <span className={`${line} mt-[0.5em] w-3/4`} />
          </span>
        </div>
        <p className="text-haze">Seller is offline. Assistant is replying.</p>
      </div>
    </div>
  );
}

function AssistantVisual() {
  return (
    <div className="relative h-full p-[1.4em]">
      <div className={`${card} h-full overflow-hidden`}>
        <div className="flex gap-[0.4em] border-b border-haze/15 p-[0.7em]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-[0.6em] rounded-full bg-haze/35" />
          ))}
        </div>
        <div className="p-[1.2em]">
          <span className={`${line} h-[1em] w-1/3`} />
          <span className={`${line} mt-[0.8em] w-2/5`} />
          <span className={`${line} mt-[0.5em] w-1/4`} />
          <span className="mt-[1.2em] block h-[2em] w-[7em] rounded-full bg-ink-700" />
        </div>
      </div>
      <div className="absolute right-[2.4em] bottom-[2.4em] w-[15.5em] rounded-[1em] border border-brand/50 bg-ink-900 p-[0.9em]">
        <p className="flex items-center gap-[0.5em] font-display font-bold">
          <Bot className="size-[1.4em] text-brand" /> How can I help?
        </p>
        {["Find a service", "Ask a question", "Request a call back"].map((option, i) => (
          <p
            key={option}
            className={`mt-[0.5em] rounded-[0.6em] border px-[0.7em] py-[0.35em] ${
              i === 2 ? "border-brand bg-brand/15" : "border-haze/20"
            }`}
          >
            {option}
          </p>
        ))}
        <p className="mt-[0.7em] flex items-center gap-[0.4em] text-teal">
          <Check className="size-[1.1em]" /> Lead saved for follow-up
        </p>
      </div>
    </div>
  );
}

function SchoolVisual() {
  return (
    <div className="h-full p-[1.4em]">
      <div className="flex h-full flex-col overflow-hidden rounded-[0.9em] bg-paper text-ink-900">
        <div className="flex items-center justify-between bg-white px-[1em] py-[0.7em]">
          <p className="font-display font-bold">Your school</p>
          <span className="grid size-[1.8em] place-items-center rounded-full bg-paper text-slate">
            <Search className="size-[1em]" />
          </span>
        </div>
        <div className="grid flex-1 grid-cols-[1.1fr_1fr] gap-[0.9em] p-[1em]">
          <div className="flex flex-col justify-end rounded-[0.8em] bg-[linear-gradient(160deg,#0a6f66,#0f2736)] p-[1em] text-white">
            <p className="font-display text-[1.25em] leading-tight font-bold">Admissions</p>
            <p className="mt-[0.7em] self-start rounded-full bg-white px-[0.9em] py-[0.3em] font-semibold text-ink-900">
              Send an enquiry
            </p>
          </div>
          <div className="rounded-[0.8em] bg-white p-[0.9em]">
            <p className="flex items-center gap-[0.4em] font-display font-bold">
              <Bell className="size-[1.1em] text-brand-deep" /> Notices
            </p>
            {["Holiday list", "Exam timetable", "Parent meeting"].map((notice) => (
              <p key={notice} className="mt-[0.6em] border-t border-rule pt-[0.6em]">
                {notice}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SystemsVisual() {
  const steps = ["Enquiry", "Check", "Approve", "Done"];
  const bars = [45, 70, 55, 85, 60, 95];
  return (
    <div className="flex h-full flex-col justify-center gap-[1em] p-[1.4em]">
      <div className={`${card} p-[1em]`}>
        <Heading>One workflow</Heading>
        <div className="mt-[0.8em] flex items-center">
          {steps.map((step, i) => (
            <div key={step} className={`flex items-center ${i ? "flex-1" : ""}`}>
              {i > 0 && <span className="h-px min-w-[0.5em] flex-1 bg-brand/60" />}
              <span
                className={`rounded-[0.5em] border px-[0.55em] py-[0.35em] ${
                  i === 2 ? "border-amber bg-amber/15 text-amber" : "border-haze/25"
                }`}
              >
                {step}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-[1em]">
        <div className={`${card} p-[1em]`}>
          <Heading>Tasks</Heading>
          {[true, true, false].map((done, i) => (
            <div key={i} className="mt-[0.7em] flex items-center gap-[0.6em]">
              <span
                className={`grid size-[1.2em] shrink-0 place-items-center rounded-[0.3em] ${
                  done ? "bg-teal text-ink-950" : "border border-haze/40"
                }`}
              >
                {done && <Check className="size-[0.9em]" strokeWidth={3} />}
              </span>
              <span className={`${line} flex-1`} />
            </div>
          ))}
        </div>
        <div className={`${card} flex flex-col p-[1em]`}>
          <Heading>Activity</Heading>
          <div className="mt-[0.7em] flex h-[5em] items-end gap-[0.4em]">
            {bars.map((height, i) => (
              <span key={i} className="flex-1 rounded-t-[0.25em] bg-brand/70" style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const visuals: Record<WorkVisualId, React.ComponentType> = {
  swasthyalink: SwasthyaLinkVisual,
  cafeq: CafeQVisual,
  chat: ChatVisual,
  assistant: AssistantVisual,
  building: BuildingVisual,
  school: SchoolVisual,
  systems: SystemsVisual,
};
