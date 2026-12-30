"use client";

import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { buttonClass } from "@/components/ui/Button";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { workCategories, workItems, type WorkCategory } from "@/data/work";
import { onRevealWork } from "@/lib/workStore";

type Filter = WorkCategory | "All";
const filters: Filter[] = ["All", ...workCategories];

/** Phones start with this many cards, so the page does not become endless. */
const PHONE_START = 3;

export function WorkExplorer({ visuals }: { visuals: Record<string, React.ReactNode> }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);
  const visible = workItems.filter((w) => filter === "All" || w.categories.includes(filter));

  useEffect(
    () =>
      onRevealWork(() =>
        flushSync(() => {
          setFilter("All");
          setExpanded(true);
        }),
      ),
    [],
  );

  function choose(next: Filter) {
    if (next === filter) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) setFilter(next);
    else document.startViewTransition(() => flushSync(() => setFilter(next)));
  }

  return (
    <>
      <div role="group" aria-label="Filter work by sector" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={f === filter}
            onClick={() => choose(f)}
            className="min-h-11 rounded-full border border-ink-900/20 bg-white px-4.5 text-base font-semibold text-slate transition-colors hover:border-ink-900/50 hover:text-ink-900 aria-pressed:border-ink-900 aria-pressed:bg-ink-900 aria-pressed:text-white"
          >
            {f}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {filter === "All" ? "Showing all work" : `Showing ${filter} work`}
      </p>

      <ul className="mt-8 grid gap-6 md:grid-cols-2">
        {visible.map((item, index) => {
          // An odd list gets a wide first card, so the grid never ends on a gap.
          const wide = index === 0 && visible.length % 2 === 1;
          return (
            <li
              key={item.id}
              id={`work-${item.id}`}
              style={{ viewTransitionName: `work-${item.id}` }}
              className={`flex scroll-mt-24 flex-col overflow-hidden rounded-card border border-rule bg-white ${
                wide ? "md:col-span-2 lg:grid lg:grid-cols-2" : ""
              } ${!expanded && index >= PHONE_START ? "max-md:hidden" : ""}`}
            >
              <div className={wide ? "lg:[&_.visual-inner]:text-[1.0625rem]!" : ""}>{visuals[item.id]}</div>
              <article className="flex flex-1 flex-col p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="font-semibold text-slate">{item.categoryLabel}</span>
                  <StatusLabel status={item.status} />
                </div>
                <h3 className="mt-3 text-2xl lg:text-[1.75rem]">{item.title}</h3>
                <p className="mt-3 text-slate">{item.problem}</p>
                <h4 className="mt-5 font-display text-lg font-bold">
                  {item.status === "In development" ? "What we are building" : "What we built"}
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {item.built.map((line) => (
                    <li key={line} className="flex gap-2.5">
                      <Check aria-hidden className="mt-1 size-4.5 shrink-0 text-teal-deep" strokeWidth={2.5} />
                      {line}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 mb-4 text-[0.9375rem] text-slate">
                  <span className="sr-only">Capabilities: </span>
                  {item.tags.join(", ")}
                </p>
                <EnquiryLink
                  topic={`similar-${item.id}`}
                  label={item.title}
                  variant="outlineLight"
                  className="mt-auto self-start"
                >
                  Build something similar
                </EnquiryLink>
              </article>
            </li>
          );
        })}
      </ul>

      {!expanded && visible.length > PHONE_START && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className={buttonClass("outlineLight", "mt-6 w-full md:hidden")}
        >
          Show all work
        </button>
      )}
    </>
  );
}
