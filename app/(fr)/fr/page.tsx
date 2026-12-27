import type { Metadata } from "next";
import LandingNavFr from "@/components/landing/LandingNavFr";
import { GlideHero } from "@/components/landing/glide/GlideHome";
import ConversationSections, {
  CONVERSATION_SECTIONS_FR,
} from "@/components/landing/conversations/ConversationSections";
import LandingOffersFr from "@/components/landing/LandingOffersFr";
import LandingFaqFr from "@/components/landing/LandingFaqFr";
import LandingCtaFr from "@/components/landing/LandingCtaFr";

import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Liquid Artwork — L’assistant de vente des galeries d’art",
  },
  description:
    "Un assistant qui connaît vos œuvres, prépare vos envois dans Gmail et WhatsApp, et garde l’historique de chaque collectionneur. C’est toujours vous qui envoyez.",
  alternates: alternates("fr", "/"),
  openGraph: {
    url: "/fr",
    title: "Liquid Artwork — L’assistant de vente des galeries d’art",
    description:
      "Un assistant qui connaît vos œuvres, prépare vos envois dans Gmail et WhatsApp, et garde l’historique de chaque collectionneur. C’est toujours vous qui envoyez.",
  },
};

export default function Home() {
  return (
    <main className="relative bg-white">
      <LandingNavFr />
      <GlideHero showConnectionScene={false} lang="fr" />
      <ConversationSections copy={CONVERSATION_SECTIONS_FR} />
      <LandingOffersFr />
      <LandingFaqFr />
      <LandingCtaFr />
    </main>
  );
}
