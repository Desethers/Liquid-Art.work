import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment Liquid Artwork collecte, utilise et protège les données, dans l’app et sur ce site.",
  alternates: alternates("fr", "/privacy"),
};

export default function PrivacyPage() {
  return <LegalPage kind="privacy" lang="fr" />;
}
