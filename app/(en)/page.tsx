import type { Metadata } from "next";
import LandingNav from "@/components/landing/LandingNav";
import { GlideHero } from "@/components/landing/glide/GlideHome";
import AppSections from "@/components/landing/app/AppSections";
import { AssistantBar } from "@/components/landing/app/AppParts";
import LandingOffers from "@/components/landing/LandingOffers";
import LandingFaq from "@/components/landing/LandingFaq";
import LandingCta from "@/components/landing/LandingCta";

import { alternates } from "@/lib/seo";

const TITLE = "Liquid Artwork — Who to talk to today, and why";
const DESCRIPTION =
  "Liquid Artwork brings together your contacts, your works and your exchanges. Every morning, your assistant suggests who to get back to and which works to offer, and prepares your messages.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: alternates("en", "/"),
  openGraph: { url: "/", title: TITLE, description: DESCRIPTION },
};

export default function Home() {
  return (
    <main className="relative bg-white">
      <LandingNav />
      <GlideHero showConnectionScene={false} lang="en" signals={<AssistantBar lang="en" />} />
      <AppSections lang="en" />
      <LandingOffers />
      <LandingFaq />
      <LandingCta />
    </main>
  );
}
