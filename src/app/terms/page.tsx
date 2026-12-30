import type { Metadata } from "next";
import { LegalArticle } from "@/components/sections/LegalArticle";
import { terms } from "@/data/legal";

export const metadata: Metadata = {
  title: terms.title,
  description: terms.description,
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalArticle page={terms} />;
}
