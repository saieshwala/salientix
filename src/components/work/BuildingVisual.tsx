"use client";

import { useState } from "react";

/** A small working sample of floor exploration. The layouts are illustrative. */
const floors = [
  { name: "Rooftop", rooms: ["Terrace", "Seating"], columns: "2fr 1fr" },
  { name: "Banquet", rooms: ["Main hall", "Foyer", "Service"], columns: "2fr 1fr" },
  { name: "Hotel", rooms: ["Room", "Room", "Room", "Lounge"], columns: "1fr 1fr" },
  { name: "Offices", rooms: ["Office", "Office", "Meeting", "Office"], columns: "1fr 1.4fr" },
  { name: "Shops", rooms: ["Shop", "Shop", "Shop", "Shop"], columns: "1.3fr 1fr" },
];

export function BuildingVisual() {
  const [selected, setSelected] = useState(2);
  const floor = floors[selected];

  return (
    <div
      role="group"
      aria-label="Sample floor explorer. Choose a floor to see an illustrative plan."
      className="flex h-full items-stretch gap-[1.2em] p-[1.4em]"
    >
      <div className="flex w-[44%] flex-col justify-end">
        {floors.map((f, i) => {
          const active = i === selected;
          return (
            <button
              key={f.name}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(i)}
              className={`relative flex min-h-0 flex-1 items-center justify-between gap-[0.5em] border border-b-0 px-[0.8em] text-left font-semibold transition-colors last:border-b focus-visible:z-10 ${
                i === 0 ? "mx-[1.2em] rounded-t-[0.6em]" : ""
              } ${
                active
                  ? "border-brand bg-brand text-ink-950"
                  : "border-haze/30 bg-ink-800 text-mist hover:bg-ink-700"
              }`}
            >
              {f.name}
              {i > 0 && (
                <span aria-hidden className="flex gap-[0.3em]">
                  {[0, 1, 2].map((w) => (
                    <span
                      key={w}
                      className={`h-[1em] w-[0.6em] rounded-[0.1em] ${active ? "bg-ink-950/40" : "bg-haze/30"}`}
                    />
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex flex-1 flex-col rounded-[0.9em] border border-haze/20 bg-ink-800 p-[0.9em]">
        <p aria-live="polite" className="font-display font-bold">
          {floor.name} plan
        </p>
        <div
          key={floor.name}
          className="rise mt-[0.7em] grid flex-1 gap-[0.35em]"
          style={{ gridTemplateColumns: floor.columns }}
        >
          {floor.rooms.map((room, i) => (
            <span
              key={i}
              className={`grid place-items-center rounded-[0.35em] border border-brand/45 bg-brand/8 p-[0.3em] text-center ${
                floor.rooms.length === 3 && i === 0 ? "row-span-2" : ""
              }`}
            >
              {room}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
