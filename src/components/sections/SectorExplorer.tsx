"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { sectors } from "@/data/sectors";
import { workItems } from "@/data/work";
import { revealWork } from "@/lib/workStore";

export function SectorExplorer() {
  const [openId, setOpenId] = useState<string | null>(sectors[0].id);
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});

  function select(id: string) {
    const accordion = window.matchMedia("(width < 48rem)").matches;
    setOpenId(accordion && openId === id ? null : id);
    if (!accordion) return;
    // When a panel above closes, the tapped heading can jump off screen. Bring it back.
    requestAnimationFrame(() => {
      const button = buttons.current[id];
      if (button && button.getBoundingClientRect().top < 80) {
        button.scrollIntoView({ block: "start" });
      }
    });
  }

  return (
    <div className="sector-grid space-y-3 md:space-y-0">
      {sectors.map((sector, index) => {
        const open = sector.id === openId;
        return (
          <div key={sector.id} className="sector-item">
            <button
              ref={(el) => {
                buttons.current[sector.id] = el;
              }}
              type="button"
              id={`sector-button-${sector.id}`}
              aria-expanded={open}
              aria-controls={`sector-panel-${sector.id}`}
              onClick={() => select(sector.id)}
              style={{ "--row": index + 1 } as React.CSSProperties}
              className={`sector-button flex min-h-16 w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-colors duration-300 ${
                open
                  ? "border-brand/70 bg-ink-700 text-mist"
                  : "border-haze/15 bg-ink-800/60 text-haze hover:border-haze/40 hover:text-mist"
              }`}
            >
              <Icon name={sector.icon} className={`size-6 shrink-0 ${open ? "text-brand" : ""}`} />
              <span className="flex-1 font-display text-lg leading-tight font-bold">{sector.name}</span>
              <ChevronDown
                aria-hidden
                className={`size-5 shrink-0 transition-transform duration-300 md:hidden ${open ? "rotate-180" : ""}`}
              />
              <ArrowRight
                aria-hidden
                className={`hidden size-5 shrink-0 text-brand transition-opacity duration-300 lg:block ${open ? "" : "opacity-0"}`}
              />
            </button>

            <div
              id={`sector-panel-${sector.id}`}
              role="region"
              aria-labelledby={`sector-button-${sector.id}`}
              data-open={open}
              className={`sector-panel glass mt-3 rounded-card p-5 md:mt-0 md:p-8 lg:p-10 ${open ? "" : "max-md:hidden"}`}
            >
              <div key={String(open)} className={`flex h-full flex-col ${open ? "rise" : ""}`}>
                <p className="font-semibold text-brand">{sector.audience}</p>
                <h3 className="mt-2 max-w-2xl text-2xl md:text-3xl">{sector.summary}</h3>

                <div className="mt-7 mb-8 grid gap-8 md:grid-cols-2">
                  <div>
                    <h4 className="font-display text-lg font-bold">What gets in the way</h4>
                    <ul className="mt-3 space-y-2.5 text-haze">
                      {sector.problems.map((problem) => (
                        <li key={problem} className="border-l-2 border-amber/60 pl-3.5">
                          {problem}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold">What we can build</h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {sector.systems.map((system) => (
                        <li key={system} className="rounded-lg bg-ink-700/80 px-3 py-1.5 text-mist">
                          {system}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-5 border-t border-haze/15 pt-6 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <h4 className="font-display text-lg font-bold">Related work</h4>
                    <p className="mt-1 text-haze">{sector.related}</p>
                    <p className="mt-1 flex flex-wrap gap-x-6">
                      {sector.relatedWorkIds.map((id) => {
                        const work = workItems.find((w) => w.id === id);
                        return (
                          work && (
                            <a
                              key={id}
                              href={`#work-${id}`}
                              onClick={revealWork}
                              className="inline-flex min-h-11 items-center font-semibold text-brand underline-offset-4 hover:underline"
                            >
                              See {work.title}
                            </a>
                          )
                        );
                      })}
                    </p>
                  </div>
                  <EnquiryLink topic="workflow" sector={sector.id} label={sector.name} className="shrink-0">
                    Discuss your workflow
                  </EnquiryLink>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
