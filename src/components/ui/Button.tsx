import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-base font-semibold leading-tight transition-colors duration-200";

const variants = {
  primary: "bg-brand text-ink-950 hover:bg-[#5fceff]",
  /** Outline for dark sections */
  outline: "border border-haze/40 text-mist hover:border-brand hover:bg-brand/10",
  /** Outline for light sections */
  outlineLight:
    "border border-ink-900/25 text-ink-900 hover:border-brand-deep hover:bg-brand-deep/8",
};

export type ButtonVariant = keyof typeof variants;

export function buttonClass(variant: ButtonVariant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
