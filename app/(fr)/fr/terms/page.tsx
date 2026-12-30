import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Conditions d’utilisation",
  description: "Les conditions qui s’appliquent quand vous ouvrez un compte Liquid Artwork.",
  alternates: alternates("fr", "/terms"),
};

export default function TermsPage() {
  return <LegalPage kind="terms" lang="fr" />;
}
