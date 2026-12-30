import type { Metadata } from "next";
import PageStructuredData from "@/components/PageStructuredData";
import PricingPage from "@/components/PricingPage";
import { pageMetadata } from "@/lib/seo";

const seo = {
  lang: "en",
  path: "/pricing",
  title: "Pricing",
  description:
    "€29 a month before tax, after a 14-day free trial with no card. Unlimited contacts and works, the assistant included, no commitment.",
} as const;

export const metadata: Metadata = pageMetadata(seo);

export default function Page() {
  return (
    <>
      <PageStructuredData {...seo} />
      <PricingPage />
    </>
  );
}
