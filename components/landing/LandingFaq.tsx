"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { EYEBROW, H2, SECTION } from "@/components/landing/styles";

const ease = [0.16, 1, 0.3, 1] as const;

const ITEMS = [
  {
    q: "Does the assistant write to my collectors on its own?",
    a: "No. It prepares the card or the reply. Someone on your team reads it and sends it, from your own Gmail or WhatsApp.",
  },
  {
    q: "Can it get a price wrong?",
    a: "It takes prices and availability from your records and never makes one up. If the information is missing, it says so. Keep your records up to date and its answers will be too.",
  },
  {
    q: "Does it read all my messages?",
    a: "No. In Gmail, it keeps the threads you open with the add-in and the replies to what you sent with Liquid Artwork. Your usual WhatsApp is not read: only the works you prepare for a collector are recorded.",
  },
  {
    q: "Do I have to fill in a CRM?",
    a: "Not for what you send with Liquid Artwork: the work, the collector and the date are added to their history. You can add notes and follow-ups yourself.",
  },
  {
    q: "Does it replace Artlogic?",
    a: "No. It works alongside it, from your Artlogic exports, or from spreadsheets.",
  },
  {
    q: "What happens if I stop?",
    a: "Your data belongs to your gallery. Your inventory is handed back to you on request.",
  },
] as const;

/** One question that opens on click; reused by the secondary pages. */
export function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#E8E8E6]">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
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
      {/* The answer stays in the page while closed, so search engines and AI assistants read it. */}
      <motion.div
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease }}
        className="overflow-hidden"
      >
        <p className="max-w-2xl pb-6 text-[14px] leading-relaxed text-[#6B6A67] md:text-[15px]">
          {a}
        </p>
      </motion.div>
    </div>
  );
}

export default function LandingFaq() {
  return (
    <section id="faq" className={`${SECTION} bg-white`}>
      <div className="mx-auto w-full max-w-4xl">
        <p className={EYEBROW}>FAQ</p>
        <h2 className={`${H2} mt-5 max-w-2xl`}>Questions.</h2>
        <div className="mt-8 md:mt-10">
          {ITEMS.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
