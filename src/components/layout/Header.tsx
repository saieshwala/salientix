"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { hero } from "@/data/home";
import { navigation, siteConfig } from "@/data/siteConfig";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { Logo } from "@/components/ui/Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState("home");
  const menu = useRef<HTMLDialogElement>(null);
  const active = pathname === "/" ? section : "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The section crossing the middle of the screen is the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setSection(entry.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Close the mobile menu if the window grows to laptop width.
  useEffect(() => {
    const wide = window.matchMedia("(width >= 64rem)");
    const onChange = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => menu.current?.close();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b text-mist transition-colors duration-300 ${
        scrolled ? "border-haze/15 bg-ink-950/94 backdrop-blur-lg" : "border-transparent"
      }`}
    >
      <div className="shell flex h-18 items-center justify-between gap-4">
        <Link href="/#home" aria-label={`${siteConfig.name}, home`} className="rounded-lg">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={active === item.id ? "location" : undefined}
                  className="relative block rounded-lg px-3 py-2.5 text-base font-medium text-haze transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform after:duration-300 hover:text-mist aria-[current]:text-mist aria-[current]:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <EnquiryLink arrow={false} className="min-h-11! py-2! max-sm:hidden">
            {hero.primaryCta}
          </EnquiryLink>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className="grid size-12 place-items-center rounded-full border border-haze/30 lg:hidden"
          >
            <Menu aria-hidden className="size-5.5" />
          </button>
        </div>
      </div>

      {/* A native dialog gives us focus trapping and Escape-to-close for free. */}
      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(event) => event.target === event.currentTarget && closeMenu()}
        className="menu-dialog fixed inset-x-0 top-0 m-0 max-h-dvh w-full max-w-none overflow-y-auto rounded-b-3xl border-b border-haze/20 bg-ink-900 text-mist lg:hidden"
      >
        <div className="shell flex flex-col pb-6">
          <div className="flex h-18 items-center justify-between">
            <Logo />
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="grid size-12 place-items-center rounded-full border border-haze/30"
            >
              <X aria-hidden className="size-5.5" />
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul>
              {navigation.map((item) => (
                <li key={item.id} className="border-b border-haze/12">
                  <Link
                    href={`/#${item.id}`}
                    onClick={closeMenu}
                    aria-current={active === item.id ? "location" : undefined}
                    className="flex min-h-14 items-center font-display text-xl font-bold aria-[current]:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-6 flex flex-col gap-3" onClick={closeMenu}>
            <EnquiryLink>{hero.primaryCta}</EnquiryLink>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex min-h-12 items-center justify-center font-semibold text-haze"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
