import type { Metadata } from "next";
import LandingNav from "@/components/landing/LandingNav";
import { AppHero, AppSections } from "@/components/landing/app/AppLanding";
import LandingOffers from "@/components/landing/LandingOffers";
import LandingFaq from "@/components/landing/LandingFaq";
import LandingCta from "@/components/landing/LandingCta";

import { alternates } from "@/lib/seo";

const TITLE = "Liquid Artwork — Who to talk to today, and why";
const DESCRIPTION =
  "Your collectors, your works and what you said to each other, in one place. Every morning, Liquid Artwork shows who to talk to, and its assistant prepares the rest. You are the one who sends.";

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
      <AppHero lang="en" />
      <AppSections lang="en" />
      <LandingOffers />
      <LandingFaq />
      <LandingCta />
    </main>
  );
}
