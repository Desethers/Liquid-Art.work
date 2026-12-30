import type { Metadata } from "next";
import LandingNavFr from "@/components/landing/LandingNavFr";
import { GlideHero } from "@/components/landing/glide/GlideHome";
import AppSections from "@/components/landing/app/AppSections";
import { AssistantBar } from "@/components/landing/app/AppParts";
import LandingOffersFr from "@/components/landing/LandingOffersFr";
import LandingFaqFr from "@/components/landing/LandingFaqFr";
import LandingCtaFr from "@/components/landing/LandingCtaFr";

import { alternates } from "@/lib/seo";

const TITLE = "Liquid Artwork — À qui parler aujourd’hui, et pourquoi";
const DESCRIPTION =
  "Liquid Artwork rassemble vos contacts, vos œuvres et vos échanges. Chaque matin, votre assistant vous suggère qui recontacter, quelles œuvres proposer et prépare vos messages.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: alternates("fr", "/"),
  openGraph: { url: "/fr", title: TITLE, description: DESCRIPTION },
};

export default function Home() {
  return (
    <main className="relative bg-white">
      <LandingNavFr />
      <GlideHero showConnectionScene={false} lang="fr" signals={<AssistantBar lang="fr" />} />
      <AppSections lang="fr" />
      <LandingOffersFr />
      <LandingFaqFr />
      <LandingCtaFr />
    </main>
  );
}
