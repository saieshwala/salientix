import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { Faqs } from "@/components/sections/Faqs";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Sectors } from "@/components/sections/Sectors";
import { Services } from "@/components/sections/Services";
import { SwasthyaLink } from "@/components/sections/SwasthyaLink";
import { Why } from "@/components/sections/Why";
import { Work } from "@/components/sections/Work";
import { structuredData } from "@/lib/structuredData";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Services />
      <Sectors />
      <Work />
      <Process />
      <Why />
      <SwasthyaLink />
      <Pricing />
      <Faqs />
      <Contact />
    </main>
  );
}
