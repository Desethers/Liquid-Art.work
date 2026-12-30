"use client";

import LandingNav from "@/components/landing/LandingNav";
import LandingCta from "@/components/landing/LandingCta";
import { Offers } from "@/components/landing/Offers";
import { PricingFaqItem } from "@/components/landing/PricingFaqItem";
import { CONTAINER, EYEBROW, H2, H2_SUB } from "@/components/landing/styles";

const FAQ = [
  {
    q: "Who owns my data?",
    a: "You do. You can export everything as spreadsheets at any time, from the settings.",
  },
  {
    q: "What is the price for the first galleries?",
    a: "The first three galleries on Liquid Artwork pay €29 a month before tax and keep that price for as long as their subscription stays active.",
  },
  {
    q: "How does the trial work?",
    a: "Fourteen days free, with no card. You open your account with your email and start straight away, with your own contacts or with the example gallery.",
  },
  {
    q: "Is there a commitment?",
    a: "No. Liquid Artwork is paid monthly, and you can cancel whenever you like.",
  },
  {
    q: "What happens if I stop?",
    a: "Your account turns read-only. Everything you entered stays visible and can still be exported.",
  },
  {
    q: "How long does setup take?",
    a: "A few minutes. You import your contacts and your inventory from the files you already have: Excel, CSV, Google Contacts, Outlook or Apple Contacts.",
  },
  {
    q: "Is there a limit?",
    a: "Contacts, works and offers are unlimited. Pictures and files are limited to 10 GB per gallery, and to 500 MB during the trial.",
  },
  {
    q: "Is the assistant included?",
    a: "Yes. It answers from your records and prepares the messages you review and send, up to 100 questions a day.",
  },
];

export default function PricingPage() {
  return (
    <main className="relative bg-white">
      <LandingNav />

      <section className="px-4 pt-32 md:px-6 md:pt-40">
        <div className={CONTAINER}>
          <div className="mx-auto max-w-2xl text-center">
            <p className={EYEBROW}>Pricing</p>
            <h1 className={`${H2} mt-4`}>Clear costs, no surprise.</h1>
            <p className={H2_SUB}>One simple price. No commitment.</p>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 pt-16 md:px-6 md:pt-20">
        <div className={CONTAINER}>
          <Offers lang="en" />
        </div>
      </section>

      <section className="bg-white px-4 pt-24 pb-8 md:px-6 md:pt-28">
        <div className="mx-auto w-full max-w-4xl">
          <h2 className={`${H2} max-w-2xl`}>Questions about the offer</h2>
          <div className="mt-8">
            {FAQ.map((item) => (
              <PricingFaqItem key={item.q} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      <LandingCta />
    </main>
  );
}
