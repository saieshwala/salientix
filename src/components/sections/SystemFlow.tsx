"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/Icon";
import { LogoMark } from "@/components/ui/Logo";
import { flowScenarios } from "@/data/home";

const STEP_MS = 2200;
const reducedQuery = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(reducedQuery);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(reducedQuery).matches,
    () => false,
  );
}

/* Clockwise around the mark: top-left, top-right, bottom-right, bottom-left. */
const cells = [
  "col-start-1 row-start-1",
  "col-start-2 row-start-1",
  "col-start-2 row-start-2",
  "col-start-1 row-start-2",
];

/** Connector from step n to step n+1. The last one closes the loop. */
const connectors = [
  { className: "left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2", rotate: "" },
  { className: "left-3/4 top-1/2 -translate-x-1/2 -translate-y-1/2", rotate: "rotate-90" },
  { className: "left-1/2 top-3/4 -translate-x-1/2 -translate-y-1/2", rotate: "rotate-180" },
];

export function SystemFlow() {
  const [scenarioId, setScenarioId] = useState(flowScenarios[0].id);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const scenario = flowScenarios.find((s) => s.id === scenarioId) ?? flowScenarios[0];

  useEffect(() => {
    if (paused || reduced) return;
    const timer = setInterval(() => {
      const box = root.current?.getBoundingClientRect();
      const onScreen = box && box.bottom > 0 && box.top < window.innerHeight;
      if (onScreen && !document.hidden) setStep((s) => (s + 1) % 4);
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [paused, reduced, scenarioId]);

  return (
    <div
      ref={root}
      role="group"
      aria-label="Example of a connected workflow"
      className="glass relative rounded-[1.75rem] p-3.5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex rounded-full bg-ink-950/60 p-1">
          {flowScenarios.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === scenarioId}
              onClick={() => {
                setScenarioId(s.id);
                setStep(0);
              }}
              className="min-h-11 rounded-full px-3.5 text-[0.9375rem] font-semibold text-haze transition-colors hover:text-mist aria-pressed:bg-ink-700 aria-pressed:text-mist sm:px-5"
            >
              {s.label}
            </button>
          ))}
        </div>
        {!reduced && (
          <button
            type="button"
            aria-label={paused ? "Play animation" : "Pause animation"}
            onClick={() => setPaused(!paused)}
            className="grid size-11 shrink-0 place-items-center rounded-full text-haze transition-colors hover:text-mist"
          >
            {paused ? <Play aria-hidden className="size-4.5 fill-current" /> : <Pause aria-hidden className="size-4.5 fill-current" />}
          </button>
        )}
      </div>

      <div className="relative mt-4 sm:mt-6">
        <ol className="grid grid-cols-2 grid-rows-2 gap-14 sm:gap-20">
          {scenario.steps.map((s, i) => {
            const active = reduced || i === step;
            return (
              <li
                key={`${scenario.id}-${i}`}
                className={`${cells[i]} flex min-h-40 flex-col rounded-2xl border p-3 transition-[border-color,background-color] duration-500 sm:min-h-44 sm:p-4.5 ${
                  active ? "border-brand bg-ink-700" : "border-haze/15 bg-ink-900/80"
                }`}
              >
                <Icon
                  name={s.icon}
                  className={`size-6 transition-colors duration-500 ${active ? "text-brand" : "text-haze"}`}
                />
                <span className="mt-2.5 text-sm text-haze">{s.role}</span>
                <span className="font-display text-base leading-snug font-bold text-mist sm:text-lg">
                  {s.title}
                </span>
                <span className="mt-auto pt-1.5 text-sm leading-snug text-haze sm:text-[0.9375rem]">
                  {s.detail}
                </span>
              </li>
            );
          })}
        </ol>

        {connectors.map((c, i) => {
          const live = !reduced && step === i;
          return (
            <svg
              key={i}
              aria-hidden
              viewBox="0 0 40 16"
              className={`absolute w-10 sm:w-14 ${c.className} ${c.rotate} transition-colors duration-500 ${
                live ? "text-brand" : "text-haze/40"
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8h32" className={live && !paused ? "travel" : ""} />
              <path d="m30 2.5 6 5.5-6 5.5" />
            </svg>
          );
        })}

        <LogoMark
          lit={reduced ? undefined : step}
          className="absolute top-1/2 left-1/2 size-12 -translate-1/2 sm:size-18"
        />
      </div>
    </div>
  );
}
