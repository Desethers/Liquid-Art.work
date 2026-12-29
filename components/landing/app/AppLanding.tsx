import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { SIGNUP_URL } from "@/lib/app-url";
import { BODY, CONTAINER, EYEBROW, H2, H2_SUB, SECTION } from "@/components/landing/styles";
import {
  AppFrame,
  AssistantBar,
  AssistantPanel,
  ContactsList,
  ExchangesCard,
  HomeHeader,
  NextUp,
  Pile,
  StartCards,
  WorksRow,
  type Lang,
} from "@/components/landing/app/AppParts";

/*
 * The home's story, told with the app's own screens (AppParts): what you
 * recognise, the pile, the memory, the assistant, how to start. Text is
 * inline, one block per language: change both.
 */

type Feature = { eyebrow: string; title: string; sub: string; body: string; points: string[] };

const COPY: Record<
  Lang,
  {
    hero: { title: [string, string]; sub: string; cta: string; note: string };
    recognition: { eyebrow: string; title: string; sub: string; lines: string[] };
    pile: Feature;
    memory: Feature;
    assistant: Feature;
    start: { eyebrow: string; title: string; sub: string; body: string };
  }
> = {
  en: {
    hero: {
      title: ["Every morning, who to talk to.", "And why."],
      sub: "Liquid Artwork keeps your collectors, your works and what you said to each other. It shows who deserves a word today, and its assistant prepares the rest. You are the one who sends.",
      cta: "Start my free trial",
      note: "14 days free. No card needed.",
    },
    recognition: {
      eyebrow: "You know the moment",
      title: "You showed her something.",
      sub: "But what, and when?",
      lines: [
        "An option ends on Friday, and nobody remembers who holds it.",
        "An offer went out three weeks ago. No answer, no follow-up.",
        "A collector who bought last year has not heard from you since.",
      ],
    },
    pile: {
      eyebrow: "Today",
      title: "One person at a time.",
      sub: "Each with the reason.",
      body: "The home is a pile of people to talk to, the most urgent on top. You write, you mark it done, or you put it off. The next one comes up.",
      points: [
        "An option ending, a reminder due, an offer without an answer.",
        "A rhythm you chose for someone, once it has passed.",
        "A buyer you have not spoken to in a while.",
      ],
    },
    memory: {
      eyebrow: "Memory",
      title: "What was said.",
      sub: "What was shown.",
      body: "A call, a visit, an email, a fair: you write it down in ten seconds, with the works you talked about. Each contact keeps its history, each work keeps who it was offered to and at what price.",
      points: [
        "Offers with their price, their date and what came of them.",
        "Options with their last day, so none slips by.",
        "Everything exportable as spreadsheets, at any time.",
      ],
    },
    assistant: {
      eyebrow: "The assistant",
      title: "Ask the question.",
      sub: "It answers from your records.",
      body: "At the foot of every page, a bar. Ask where you stand with someone, what they have seen, or for a message to review. The answer says which records it read.",
      points: [
        "It never invents a price, an availability or a date.",
        "It prepares the message. You review it, and you send it.",
        "It does not read your Gmail or your WhatsApp: only what you recorded here.",
      ],
    },
    start: {
      eyebrow: "Getting started",
      title: "Ready in a few minutes.",
      sub: "With the files you already have.",
      body: "Excel, CSV, Google Contacts, Outlook or Apple Contacts for people; a spreadsheet or your Artlogic exports for works. The app shows a preview before anything is added.",
    },
  },
  fr: {
    hero: {
      title: ["Chaque matin, à qui parler.", "Et pourquoi."],
      sub: "Liquid Artwork garde vos collectionneurs, vos œuvres et ce que vous vous êtes dit. Il vous montre qui mérite un mot aujourd’hui, et son assistant prépare la suite. C’est vous qui envoyez.",
      cta: "Commencer mon essai gratuit",
      note: "14 jours gratuits. Sans carte bancaire.",
    },
    recognition: {
      eyebrow: "Vous connaissez ce moment",
      title: "Vous lui avez montré quelque chose.",
      sub: "Mais quoi, et quand ?",
      lines: [
        "Une option se termine vendredi, et personne ne sait plus qui la tient.",
        "Une offre est partie il y a trois semaines. Pas de réponse, pas de relance.",
        "Un collectionneur qui a acheté l’an dernier n’a plus de nouvelles de vous.",
      ],
    },
    pile: {
      eyebrow: "Aujourd’hui",
      title: "Une personne à la fois.",
      sub: "Chacune avec sa raison.",
      body: "L’accueil est une pile de personnes à qui parler, la plus urgente au-dessus. Vous écrivez, vous notez que c’est fait, ou vous remettez à plus tard. La suivante remonte.",
      points: [
        "Une option qui se termine, un rappel prévu, une offre sans réponse.",
        "Un rythme que vous avez choisi pour quelqu’un, une fois dépassé.",
        "Un acheteur à qui vous n’avez pas parlé depuis longtemps.",
      ],
    },
    memory: {
      eyebrow: "Mémoire",
      title: "Ce qui a été dit.",
      sub: "Ce qui a été montré.",
      body: "Un appel, une visite, un e-mail, un salon : vous le notez en dix secondes, avec les œuvres dont vous avez parlé. Chaque contact garde son historique, chaque œuvre garde à qui elle a été proposée et à quel prix.",
      points: [
        "Les offres avec leur prix, leur date et leur issue.",
        "Les options avec leur dernier jour, pour qu’aucune ne vous échappe.",
        "Tout s’exporte en tableurs, à tout moment.",
      ],
    },
    assistant: {
      eyebrow: "L’assistant",
      title: "Posez la question.",
      sub: "Il répond d’après vos fiches.",
      body: "Au pied de chaque page, une barre. Demandez où vous en êtes avec quelqu’un, ce qu’il a déjà vu, ou un message à relire. La réponse dit quelles fiches il a lues.",
      points: [
        "Il n’invente jamais un prix, une disponibilité ni une date.",
        "Il prépare le message. Vous le relisez, et vous l’envoyez.",
        "Il ne lit ni votre Gmail ni votre WhatsApp : seulement ce que vous avez enregistré ici.",
      ],
    },
    start: {
      eyebrow: "Démarrer",
      title: "Prêt en quelques minutes.",
      sub: "Avec les fichiers que vous avez déjà.",
      body: "Excel, CSV, Google Contacts, Outlook ou Contacts d’Apple pour les personnes ; un tableur ou vos exports Artlogic pour les œuvres. L’app montre un aperçu avant de rien ajouter.",
    },
  },
};

function Text({ c, children }: { c: Feature; children?: ReactNode }) {
  return (
    <div className="max-w-xl">
      <p className={EYEBROW}>{c.eyebrow}</p>
      <h2 className={`${H2} mt-5`}>{c.title}</h2>
      <p className={H2_SUB}>{c.sub}</p>
      <p className={`${BODY} mt-6`}>{c.body}</p>
      <ul className="mt-6 flex list-none flex-col gap-3 border-t border-[#E8E8E6] pl-0 pt-6">
        {c.points.map((p) => (
          <li key={p} className="text-[15px] leading-[1.55] tracking-[-0.01em] text-[#111110]">
            {p}
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

/** A piece of the app laid on the grey ground, as it sits in the app's window. */
function Stage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-[26px] bg-zinc-100 p-1.5 ring-1 ring-black/[0.06] ${className}`}
    >
      <div className="overflow-hidden rounded-[20px] bg-white px-5 py-8 shadow-[0_1px_3px_rgb(0_0_0/0.04)] ring-1 ring-black/[0.06] sm:px-9 sm:py-10">
        {children}
      </div>
    </div>
  );
}

export function AppHero({ lang }: { lang: Lang }) {
  const c = COPY[lang].hero;
  return (
    <section className="relative overflow-hidden bg-white px-4 pb-16 pt-32 md:px-6 md:pb-24 md:pt-44">
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <h1 className="m-0 font-display text-[clamp(30px,8.4vw,44px)] font-medium leading-[1.12] tracking-[-0.04em] text-[#111110] md:text-[64px]">
          <span className="hero-reveal hero-d-1 block">{c.title[0]}</span>
          <span className="hero-reveal hero-d-2 block text-[#ADADAA]">{c.title[1]}</span>
        </h1>
        <p className="hero-soft hero-d-2 mt-6 max-w-2xl text-balance text-[16px] leading-[1.55] text-[#6B6A67] md:mt-8 md:text-[19px] md:leading-[1.6]">
          {c.sub}
        </p>
        <div className="hero-soft hero-d-3 mt-9 flex flex-col items-center gap-3 md:mt-10">
          <Button size="lg" href={SIGNUP_URL}>
            {c.cta}
          </Button>
          <p className="text-[13px] text-[#ADADAA]">{c.note}</p>
        </div>
      </div>

      {/* The home of the app, whole: the menu, the pile, the assistant's bar at its foot. */}
      <div className="hero-soft hero-d-3 mx-auto mt-14 max-w-[1240px] md:mt-20">
        <AppFrame lang={lang} className="h-[620px] md:h-[720px]">
          <div className="mx-auto w-full max-w-5xl px-5 pb-4 pt-6 sm:px-8 sm:pt-9">
            <HomeHeader lang={lang} />
            <Pile lang={lang} className="pt-12 max-sm:pt-8" />
          </div>
          <div className="absolute inset-x-0 bottom-0 flex justify-center px-3 pb-3 sm:pb-5">
            <AssistantBar lang={lang} />
          </div>
        </AppFrame>
      </div>
    </section>
  );
}

export function AppSections({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const split = "grid items-center gap-12 lg:grid-cols-2 lg:gap-20";
  return (
    <>
      {/* 1. Recognition: the moment lived, before any screen. */}
      <section className={`${SECTION} border-t border-[#E8E8E6] bg-[#F5F5F3]`}>
        <div className={CONTAINER}>
          <p className={EYEBROW}>{c.recognition.eyebrow}</p>
          <h2 className={`${H2} mt-5`}>{c.recognition.title}</h2>
          <p className={H2_SUB}>{c.recognition.sub}</p>
          <ul className="mt-10 grid list-none gap-6 pl-0 md:mt-14 md:grid-cols-3 md:gap-10">
            {c.recognition.lines.map((line) => (
              <li
                key={line}
                className="border-t border-[#DCDCD8] pt-5 text-[16px] leading-[1.5] tracking-[-0.015em] text-[#111110] md:text-[18px]"
              >
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. The pile. */}
      <section id="today" className={`${SECTION} border-t border-[#E8E8E6] bg-white`}>
        <div className={`${CONTAINER} ${split}`}>
          <Text c={c.pile} />
          <Stage>
            <Pile lang={lang} />
            <NextUp lang={lang} className="pt-12" />
          </Stage>
        </div>
      </section>

      {/* 3. The memory. */}
      <section id="memory" className={`${SECTION} border-t border-[#E8E8E6] bg-[#F5F5F3]`}>
        <div className={`${CONTAINER} ${split}`}>
          <Stage className="lg:order-first">
            <ExchangesCard lang={lang} />
            <div className="-mr-9 overflow-hidden pt-12 max-sm:-mr-5">
              <WorksRow lang={lang} />
            </div>
          </Stage>
          <Text c={c.memory} />
        </div>
      </section>

      {/* 4. The assistant: the answer in its panel, and the human step in plain sight. */}
      <section id="assistant" className={`${SECTION} border-t border-[#E8E8E6] bg-white`}>
        <div className={`${CONTAINER} ${split}`}>
          <Text c={c.assistant} />
          <div
            aria-hidden="true"
            className="overflow-hidden rounded-[26px] bg-zinc-100 p-1.5 ring-1 ring-black/[0.06]"
          >
            <div className="rounded-[20px] bg-white px-5 pb-5 pt-6 shadow-[0_1px_3px_rgb(0_0_0/0.04)] ring-1 ring-black/[0.06]">
              <AssistantPanel lang={lang} />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Getting started: the first visit's own cards, then the list once it is filled. */}
      <section id="start" className={`${SECTION} border-t border-[#E8E8E6] bg-[#F5F5F3]`}>
        <div className={CONTAINER}>
          <div className="max-w-2xl">
            <p className={EYEBROW}>{c.start.eyebrow}</p>
            <h2 className={`${H2} mt-5`}>{c.start.title}</h2>
            <p className={H2_SUB}>{c.start.sub}</p>
            <p className={`${BODY} mt-6`}>{c.start.body}</p>
          </div>
          <div aria-hidden="true" className="mt-10 md:mt-14">
            <StartCards lang={lang} />
            <ContactsList lang={lang} className="mt-10 md:mt-14" />
          </div>
        </div>
      </section>
    </>
  );
}
