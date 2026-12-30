import { siteConfig } from "@/data/siteConfig";

/** The Salientix mark: four arrows meeting at one point. `lit` highlights a single arrow. */
export function LogoMark({ lit, className }: { lit?: number; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      {[0, 90, 180, 270].map((angle, i) => (
        <g
          key={angle}
          transform={`rotate(${angle} 32 32)`}
          className="transition-opacity duration-500"
          opacity={lit === undefined || lit === i ? 1 : 0.28}
        >
          <path
            d="M17.6 5 32 18.8 46.4 5"
            fill="none"
            stroke="#12b5ff"
            strokeWidth="8.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="21" r="5.7" fill="#12b5ff" />
          <path d="M21 14Q26.3 19.2 26.5 23L37.5 23Q37.7 19.2 43 14L32 14Z" fill="#12b5ff" />
        </g>
      ))}
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex min-h-11 items-center gap-2.5">
      <LogoMark className="size-8" />
      <span className="font-display text-[1.375rem] font-extrabold tracking-tight">
        {siteConfig.name}
      </span>
    </span>
  );
}
