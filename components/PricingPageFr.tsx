"use client";

import LandingNavFr from "@/components/landing/LandingNavFr";
import LandingCtaFr from "@/components/landing/LandingCtaFr";
import { Offers } from "@/components/landing/Offers";
import { PricingFaqItem } from "@/components/landing/PricingFaqItem";
import { CONTAINER, EYEBROW, H2, H2_SUB } from "@/components/landing/styles";

const FAQ = [
  {
    q: "À qui appartiennent mes données ?",
    a: "À vous. Vous pouvez tout exporter en tableurs à tout moment, depuis les réglages.",
  },
  {
    q: "Qu’est-ce que le tarif des premières galeries ?",
    a: "Les trois premières galeries sur Liquid Artwork paient 29 €/mois HT et gardent ce tarif tant que leur abonnement reste actif.",
  },
  {
    q: "Comment se passe l’essai ?",
    a: "Quatorze jours gratuits, sans carte bancaire. Vous ouvrez votre compte avec votre e-mail et vous commencez tout de suite, avec vos contacts ou avec la galerie d’exemple.",
  },
  {
    q: "Y a-t-il un engagement ?",
    a: "Non. Liquid Artwork se paie au mois, et vous pouvez résilier à tout moment.",
  },
  {
    q: "Que se passe-t-il si j’arrête ?",
    a: "Votre compte passe en lecture seule. Tout ce que vous avez saisi reste visible et peut encore être exporté.",
  },
  {
    q: "Combien de temps dure la mise en place ?",
    a: "Quelques minutes. Vous importez vos contacts et votre inventaire depuis les fichiers que vous avez déjà : Excel, CSV, Google Contacts, Outlook ou Contacts d’Apple.",
  },
  {
    q: "Y a-t-il une limite ?",
    a: "Contacts, œuvres et offres sont illimités. Les images et fichiers sont limités à 10 Go par galerie, et à 500 Mo pendant l’essai.",
  },
  {
    q: "L’assistant est-il compris ?",
    a: "Oui. Il répond d’après vos fiches et prépare les messages que vous relisez et envoyez, dans la limite de 100 questions par jour.",
  },
];

export default function PricingPageFr() {
  return (
    <main className="relative bg-white">
      <LandingNavFr />

      <section className="px-4 pt-32 md:px-6 md:pt-40">
        <div className={CONTAINER}>
          <div className="mx-auto max-w-2xl text-center">
            <p className={EYEBROW}>Tarifs</p>
            <h1 className={`${H2} mt-4`}>Un prix clair, aucune surprise.</h1>
            <p className={H2_SUB}>Un seul prix simple. Sans engagement.</p>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 pt-16 md:px-6 md:pt-20">
        <div className={CONTAINER}>
          <Offers lang="fr" />
        </div>
      </section>

      <section className="bg-white px-4 pt-24 pb-8 md:px-6 md:pt-28">
        <div className="mx-auto w-full max-w-4xl">
          <h2 className={`${H2} max-w-2xl`}>Questions sur l’offre</h2>
          <div className="mt-8">
            {FAQ.map((item) => (
              <PricingFaqItem key={item.q} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      <LandingCtaFr />
    </main>
  );
}
