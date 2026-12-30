"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { hero } from "@/data/home";

/** Phone: sticky contact bar. Larger screens: a back-to-top button. Both hide near the form. */
export function FloatingActions() {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const contact = document.getElementById("contact");
    const observer = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting));
    if (contact) observer.observe(contact);

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const visible = pastHero && !atContact;

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-haze/15 bg-ink-950/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-mist backdrop-blur-lg transition-[opacity,translate] duration-300 md:inset-x-auto md:right-6 md:bottom-6 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none ${
        visible ? "opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <EnquiryLink className="flex-1 md:hidden">{hero.primaryCta}</EnquiryLink>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0 })}
        className="grid size-12 shrink-0 place-items-center rounded-full border border-haze/40 bg-ink-900 text-mist shadow-lg transition-colors hover:border-brand"
      >
        <ArrowUp aria-hidden className="size-5" />
      </button>
    </div>
  );
}
