import type { Metadata } from "next";
import PageStructuredData from "@/components/PageStructuredData";
import PricingPageFr from "@/components/PricingPageFr";
import { pageMetadata } from "@/lib/seo";

const seo = {
  lang: "fr",
  path: "/pricing",
  title: "Tarifs",
  description:
    "29 € par mois HT, après 14 jours d’essai gratuit sans carte bancaire. Contacts et œuvres illimités, assistant compris, sans engagement.",
} as const;

export const metadata: Metadata = pageMetadata(seo);

export default function Page() {
  return (
    <>
      <PageStructuredData {...seo} />
      <PricingPageFr />
    </>
  );
}
