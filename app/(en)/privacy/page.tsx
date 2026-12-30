import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Liquid Artwork collects, uses and protects data, in the app and on this site.",
  alternates: alternates("en", "/privacy"),
};

export default function PrivacyPage() {
  return <LegalPage kind="privacy" lang="en" />;
}
