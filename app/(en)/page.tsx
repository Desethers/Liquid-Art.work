import type { Metadata } from "next";
import LandingNav from "@/components/landing/LandingNav";
import { GlideHero } from "@/components/landing/glide/GlideHome";
import ConversationSections, {
  CONVERSATION_SECTIONS_EN,
} from "@/components/landing/conversations/ConversationSections";
import LandingOffers from "@/components/landing/LandingOffers";
import LandingFaq from "@/components/landing/LandingFaq";
import LandingCta from "@/components/landing/LandingCta";

import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Liquid Artwork — The sales assistant for art galleries" },
  description:
    "An assistant that knows your works, prepares what you send in Gmail and WhatsApp, and keeps each collector’s history. You always send.",
  alternates: alternates("en", "/"),
  openGraph: {
    url: "/",
    title: "Liquid Artwork — The sales assistant for art galleries",
    description:
      "An assistant that knows your works, prepares what you send in Gmail and WhatsApp, and keeps each collector’s history. You always send.",
  },
};

export default function Home() {
  return (
    <main className="relative bg-white">
      <LandingNav />
      <GlideHero showConnectionScene={false} />
      <ConversationSections copy={CONVERSATION_SECTIONS_EN} />
      <LandingOffers />
      <LandingFaq />
      <LandingCta />
    </main>
  );
}
