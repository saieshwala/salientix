"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { prefillEnquiry } from "@/lib/enquiryStore";
import { buttonClass, type ButtonVariant } from "./Button";

/** Any link to the contact form. Pre-selects the topic and/or sector on the way. */
export function EnquiryLink({
  topic,
  sector,
  variant = "primary",
  arrow = true,
  className = "",
  children,
  label,
}: {
  topic?: string;
  sector?: string;
  variant?: ButtonVariant | "text";
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
  /** Fuller name for screen readers when the visible text repeats across cards. */
  label?: string;
}) {
  const classes =
    variant === "text"
      ? `group inline-flex min-h-11 items-center gap-2 font-semibold text-brand-deep underline-offset-4 hover:underline ${className}`
      : buttonClass(variant, className);

  return (
    <Link
      href="/#contact"
      className={classes}
      onClick={() => prefillEnquiry({ topic, sector })}
    >
      {children}
      {label && <span className="sr-only">: {label}</span>}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}
