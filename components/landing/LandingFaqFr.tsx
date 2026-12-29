"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EYEBROW, H2, SECTION } from "@/components/landing/styles";

const ease = [0.16, 1, 0.3, 1] as const;

const ITEMS = [
  {
    q: "L’assistant écrit-il seul à mes collectionneurs ?",
    a: "Non. Il prépare le message. Vous le relisez, et vous l’envoyez vous-même, depuis votre messagerie ou votre téléphone.",
  },
  {
    q: "Peut-il se tromper de prix ?",
    a: "Il prend les prix et les disponibilités dans vos fiches et n’en invente jamais. Si l’information manque, il le dit. Gardez vos fiches à jour et ses réponses le seront aussi.",
  },
  {
    q: "Lit-il mes e-mails ou mon WhatsApp ?",
    a: "Non. Il ne connaît que ce que vous avez enregistré dans Liquid Artwork : vos contacts, vos œuvres, les échanges que vous avez notés, vos offres et vos rappels.",
  },
  {
    q: "Dois-je tout saisir à la main ?",
    a: "Non. Vous importez vos contacts et votre inventaire depuis les fichiers que vous avez déjà. Ensuite, vous notez un échange, une offre ou un rappel au moment où il a lieu : quelques secondes suffisent.",
  },
  {
    q: "Remplace-t-il Artlogic ?",
    a: "Non. Il fonctionne à côté, à partir de vos exports Artlogic ou de vos tableurs.",
  },
  {
    q: "Que se passe-t-il après les 14 jours ?",
    a: "Vous choisissez. Si vous vous abonnez, rien ne change. Sinon, votre compte passe en lecture seule : tout ce que vous avez saisi reste visible et peut encore être exporté.",
  },
  {
    q: "À qui s’adresse-t-il ?",
    a: "Aux galeries d’art, aux marchands et aux antiquaires. À l’inscription, vous indiquez votre métier, et l’app parle avec vos mots.",
  },
] as const;

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#E8E8E6]">
      <button
        onClick={() => setOpen(!open)}
        className="group flex w-full items-center justify-between gap-8 py-6 text-left"
      >
        <span className="font-display text-[16px] tracking-[-0.01em] text-[#111110] transition-colors group-hover:text-[#3a3a38]">
          {q}
        </span>
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#E8E8E6] text-[#6B6A67] transition-transform duration-300"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M6 1v10M1 6h10" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 text-[14px] leading-relaxed text-[#6B6A67] md:text-[15px]">
              {a}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function LandingFaqFr() {
  return (
    <section id="faq" className={`${SECTION} bg-white`}>
      <div className="mx-auto w-full max-w-4xl">
        <p className={EYEBROW}>FAQ</p>
        <h2 className={`${H2} mt-5 max-w-2xl`}>Questions.</h2>
        <div className="mt-8 md:mt-10">
          {ITEMS.map((item) => (
            <Item key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
