import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="bg-ink-950 text-mist">
      <div className="shell flex min-h-[80svh] flex-col items-start justify-center pt-28 pb-20">
        <LogoMark className="size-14" />
        <h1 className="mt-6 text-4xl md:text-6xl">This page does not exist</h1>
        <p className="mt-4 max-w-lg text-lg text-haze">
          The link may be old, or the address may have a typing mistake. Everything we do is on the
          home page.
        </p>
        <ButtonLink href="/" className="mt-8">
          Go to the home page
        </ButtonLink>
      </div>
    </main>
  );
}
