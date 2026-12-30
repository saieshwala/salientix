import type { Metadata } from "next";
import { LegalArticle } from "@/components/sections/LegalArticle";
import { privacyPolicy } from "@/data/legal";

export const metadata: Metadata = {
  title: privacyPolicy.title,
  description: privacyPolicy.description,
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <LegalArticle page={privacyPolicy} />;
}
