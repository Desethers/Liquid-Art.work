import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you open a Liquid Artwork account.",
  alternates: alternates("en", "/terms"),
};

export default function TermsPage() {
  return <LegalPage kind="terms" lang="en" />;
}
