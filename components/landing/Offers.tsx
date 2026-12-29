"use client";

import { Button } from "@/components/ui/Button";
import { SIGNUP_URL } from "@/lib/app-url";

/*
 * The single price card, used by the home (LandingOffers /
 * LandingOffersFr) and /pricing (PricingPage / PricingPageFr).
 * Any pricing change happens here, in both languages.
 */

type Copy = {
  label: string;
  price: string;
  per: string;
  description: string;
  features: { title: string; detail: string }[];
  terms: string;
  cta: string;
  footer: string;
};

const COPY: Record<"en" | "fr", Copy> = {
  en: {
    label: "Free for 14 days",
    price: "€29",
    per: "/month, before tax",
    description: "Your contacts, your works, what was said and offered, and the assistant.",
    features: [
      {
        title: "Today",
        detail: "who to talk to, one person at a time, each with the reason.",
      },
      {
        title: "Contacts and works",
        detail: "unlimited, with exchanges, offers, options and reminders.",
      },
      {
        title: "The assistant",
        detail: "answers from your records and prepares messages for you to review and send.",
      },
      {
        title: "Your data",
        detail: "visible and exportable as spreadsheets, even if you stop.",
      },
    ],
    terms: "No card to start. Cancel whenever you like.",
    cta: "Start my free trial",
    footer: "Per gallery. Price for the first three galleries, kept for as long as they stay.",
  },
  fr: {
    label: "Gratuit pendant 14 jours",
    price: "29 €",
    per: "/mois HT",
    description: "Vos contacts, vos œuvres, ce qui a été dit et proposé, et l’assistant.",
    features: [
      {
        title: "Aujourd’hui",
        detail: "à qui parler, une personne à la fois, chacune avec sa raison.",
      },
      {
        title: "Contacts et œuvres",
        detail: "illimités, avec échanges, offres, options et rappels.",
      },
      {
        title: "L’assistant",
        detail: "répond d’après vos fiches et prépare les messages que vous relisez et envoyez.",
      },
      {
        title: "Vos données",
        detail: "visibles et exportables en tableurs, même si vous arrêtez.",
      },
    ],
    terms: "Sans carte bancaire pour commencer. Résiliable à tout moment.",
    cta: "Commencer mon essai gratuit",
    footer: "Par galerie. Tarif des trois premières galeries, conservé tant qu’elles restent.",
  },
};

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#ADADAA"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-[3px] shrink-0"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function Offers({ lang }: { lang: "en" | "fr" }) {
  const copy = COPY[lang];
  return (
    <article className="mx-auto flex max-w-xl flex-col rounded-[12px] bg-[#F5F5F3] p-6 md:p-10">
      <span className="w-fit rounded-full border border-[#DCDCD8] px-3 py-1 text-[12px] text-[#6B6A67]">
        {copy.label}
      </span>

      <p className="mt-8 flex items-baseline gap-1.5">
        <span className="font-display text-[56px] leading-none tracking-[-0.04em] text-[#111110] md:text-[72px]">
          {copy.price}
        </span>
        <span className="text-[16px] text-[#6B6A67]">{copy.per}</span>
      </p>

      <p className="mt-5 text-[15px] leading-[1.5] tracking-[-0.01em] text-[#111110] md:text-[17px]">
        {copy.description}
      </p>

      <ul className="mt-8 flex list-none flex-col gap-4 border-t border-[#E1E1DE] pl-0 pt-8">
        {copy.features.map((f) => (
          <li key={f.title} className="flex items-start gap-3">
            <CheckIcon />
            <p className="text-[14px] leading-[1.5] md:text-[15px]">
              <span className="text-[#111110]">{f.title}</span>
              <span className="text-[#6B6A67]"> — {f.detail}</span>
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-[13px] text-[#6B6A67]">{copy.terms}</p>

      <Button size="lg" href={SIGNUP_URL} className="mt-3 w-full">
        {copy.cta}
      </Button>

      <p className="mt-5 text-[12px] leading-[1.55] text-[#ADADAA]">{copy.footer}</p>
    </article>
  );
}
