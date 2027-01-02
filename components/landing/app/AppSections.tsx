"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArchiveRestore,
  BellRing,
  BotOff,
  Database,
  FileSearch,
  LockKeyhole,
  MessageCircleQuestion,
  PenLine,
  SendHorizontal,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import {
  Heading,
  RowHeading,
  StepCaption,
  Steps,
  useBeats,
} from "@/components/landing/conversations/ConversationSections";
import {
  AssistantBar,
  AssistantPanel,
  activityRows,
  ExchangesCard,
  NextUp,
  Pile,
  StartCards,
  type Lang,
  type ListRow,
} from "@/components/landing/app/AppParts";

/*
 * The home after the hero, in the design it always had: a centred heading
 * over two rows (a scene beside three steps), the memory, the setup on black
 * and the data band. What changed is what the scenes show: the app's own
 * screens (AppParts) instead of the Gmail and WhatsApp mockups.
 * Text is inline, one block per language: change both.
 */

type Step = { k: string; v: string };
type Row = { eyebrow: string; title: string; sub: string; steps: Step[]; line: string };

const COPY: Record<
  Lang,
  {
    block: { eyebrow: string; title: string; sub: string };
    today: Row;
    assistant: Row;
    memory: { eyebrow: string; title: string; sub: string; line: string };
    start: { eyebrow: string; title: string; sub: string; line: string };
    data: { title: string; items: Step[] };
  }
> = {
  en: {
    block: {
      eyebrow: "How it works",
      title: "Who to talk to today.",
      sub: "And what to say.",
    },
    today: {
      eyebrow: "Today",
      title: "One person at a time.",
      sub: "Each with the reason.",
      steps: [
        { k: "Who", v: "A pile of people to talk to, the most urgent on top." },
        {
          k: "Why",
          v: "An option ending, a reminder due, an offer without an answer, a buyer gone quiet.",
        },
        { k: "Then", v: "You write it down in ten seconds, with the works you talked about." },
      ],
      line: "You write, you mark it done, or you put it off.",
    },
    assistant: {
      eyebrow: "The assistant",
      title: "Ask the question.",
      sub: "It answers from your records.",
      steps: [
        { k: "Ask", v: "A bar at the foot of every page, about the person on screen." },
        {
          k: "It reads your records",
          v: "It never invents a price, an availability or a date, and says which records it read.",
        },
        { k: "You review and send", v: "It prepares the message. You are the one who sends it." },
      ],
      line: "It does not read your Gmail or your WhatsApp.",
    },
    memory: {
      eyebrow: "Remember",
      title: "What was said.",
      sub: "What was shown.",
      line: "A call, a visit, an email, a fair. Each contact keeps its history, each work keeps who it was offered to and at what price.",
    },
    start: {
      eyebrow: "Setup",
      title: "Ready in a few minutes.",
      sub: "With the files you already have.",
      line: "Excel, CSV, Google Contacts, Outlook or Apple Contacts. For works, a spreadsheet or your Artlogic exports.",
    },
    data: {
      title: "Your data stays yours.",
      items: [
        {
          k: "Exportable",
          v: "Contacts, exchanges, offers, reminders and works, as spreadsheets.",
        },
        { k: "Nothing sent on its own", v: "Every message is reviewed and sent by you." },
        {
          k: "What the assistant sees",
          v: "Never email addresses, phone numbers, private notes or purchase prices.",
        },
        { k: "If you stop", v: "Your account turns read-only. Everything stays visible." },
      ],
    },
  },
  fr: {
    block: {
      eyebrow: "Comment ça marche",
      title: "À qui parler aujourd’hui.",
      sub: "Et quoi lui dire.",
    },
    today: {
      eyebrow: "Aujourd’hui",
      title: "Une personne à la fois.",
      sub: "Chacune avec sa raison.",
      steps: [
        { k: "Qui", v: "Une pile de personnes à qui parler, la plus urgente au-dessus." },
        {
          k: "Pourquoi",
          v: "Une option qui se termine, un rappel prévu, une offre sans réponse, un acheteur perdu de vue.",
        },
        {
          k: "Ensuite",
          v: "Vous le notez en dix secondes, avec les œuvres dont vous avez parlé.",
        },
      ],
      line: "Vous écrivez, vous notez que c’est fait, ou vous remettez à plus tard.",
    },
    assistant: {
      eyebrow: "L’assistant",
      title: "Posez la question.",
      sub: "Il répond d’après vos fiches.",
      steps: [
        { k: "Demandez", v: "Une barre au pied de chaque page, sur la personne à l’écran." },
        {
          k: "Il lit vos fiches",
          v: "Il n’invente jamais un prix, une disponibilité ni une date, et dit quelles fiches il a lues.",
        },
        {
          k: "Vous relisez et envoyez",
          v: "Il prépare le message. C’est vous qui l’envoyez.",
        },
      ],
      line: "Il ne lit ni votre Gmail ni votre WhatsApp.",
    },
    memory: {
      eyebrow: "Se souvenir",
      title: "Ce qui a été dit.",
      sub: "Ce qui a été montré.",
      line: "Un appel, une visite, un e-mail, un salon. Chaque contact garde son historique, chaque œuvre garde à qui elle a été proposée et à quel prix.",
    },
    start: {
      eyebrow: "Mise en place",
      title: "Prêt en quelques minutes.",
      sub: "Avec les fichiers que vous avez déjà.",
      line: "Excel, CSV, Google Contacts, Outlook ou Contacts d’Apple. Pour les œuvres, un tableur ou vos exports Artlogic.",
    },
    data: {
      title: "Vos données restent les vôtres.",
      items: [
        { k: "Exportables", v: "Contacts, échanges, offres, rappels et œuvres, en tableurs." },
        { k: "Rien ne part seul", v: "Chaque message est relu et envoyé par vous." },
        {
          k: "Ce que voit l’assistant",
          v: "Jamais les e-mails, les téléphones, les notes privées ni les prix d’achat.",
        },
        { k: "Si vous arrêtez", v: "Votre compte passe en lecture seule. Tout reste visible." },
      ],
    },
  },
};

const TODAY_ICONS: LucideIcon[] = [UserRound, BellRing, PenLine];
const ASSISTANT_ICONS: LucideIcon[] = [MessageCircleQuestion, FileSearch, SendHorizontal];
const DATA_ICONS: LucideIcon[] = [ArchiveRestore, BotOff, LockKeyhole, Database];
const BEATS = [4200, 4200, 4200];

const SCENE_PAD = "flex justify-center px-5 pt-8 md:px-6 md:pt-10 lg:px-10";

/**
 * The frame every scene sits in: the same bordered panel as before, the app's screen inside.
 * `tallest` is the scene that needs the most room: laid out unseen, it sets the height, so
 * nothing is cut at any width and the frame never moves between steps.
 */
function Scene({
  beat,
  tallest,
  children,
}: {
  beat: number;
  tallest?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative overflow-hidden rounded-[20px] border border-[#E8E8E6] bg-white ${tallest ? "min-h-[400px] md:min-h-[500px]" : "h-[400px] md:h-[500px]"}`}
    >
      {tallest ? <div className={`invisible ${SCENE_PAD}`}>{tallest}</div> : null}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={beat}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute inset-0 ${SCENE_PAD}`}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * The pop of the old memory feed: one row first, then each new one drops in on
 * top with a spring while the bordered card grows around them; once all are in, it holds, fades
 * and starts over. Without motion, every row is there from the start.
 */
function PopList({ rows, className }: { rows: ListRow[]; className: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // Starts as soon as the list comes into view, not once it is mostly on screen.
  const inView = useInView(ref, { amount: 0.1 });
  const total = rows.length;
  const [n, setN] = useState(1);
  // Each loop is its own list: the whole card empties at once, then starts from one row.
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (reduce) {
      setN(total);
      return;
    }
    if (!inView) return;
    const t = window.setTimeout(
      () => {
        if (n >= total) {
          setCycle((k) => k + 1);
          setN(1);
        } else {
          setN(n + 1);
        }
      },
      n >= total ? 4500 : 1300
    );
    return () => window.clearTimeout(t);
  }, [n, inView, reduce, total]);

  const shown = rows.slice(0, n).reverse();

  // The card's height follows the list: it grows as rows arrive.
  const listRef = useRef<HTMLDivElement>(null);
  const [listH, setListH] = useState<number | "auto">("auto");
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setListH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      className="overflow-hidden rounded-[22px] border border-[#E8E8E6] bg-white"
      animate={{ height: listH }}
      transition={{ type: "spring", stiffness: 260, damping: 32 }}
    >
      <div ref={listRef}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={cycle}
            className={className}
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
          >
            <AnimatePresence initial={cycle > 0}>
              {shown.map((r) => (
                <motion.li
                  key={r.key}
                  layout="position"
                  initial={reduce ? false : { opacity: 0, y: -14, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.2 } }}
                  transition={{
                    layout: { type: "spring", stiffness: 260, damping: 30 },
                    default: { type: "spring", stiffness: 380, damping: 24 },
                  }}
                  style={{ transformOrigin: "50% 0%" }}
                >
                  {r.node}
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function TodayRow({ c, lang }: { c: Row; lang: Lang }) {
  const { ref, beat, setBeat } = useBeats(BEATS);
  // Phones: heading, scene, caption. Desktop: scene left, heading and steps right.
  return (
    <div
      ref={ref}
      className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto_1fr] lg:gap-x-16 lg:gap-y-0"
    >
      <div className="lg:col-start-2 lg:row-start-1 lg:self-end">
        <RowHeading eyebrow={c.eyebrow} title={c.title} sub={c.sub} />
      </div>
      <div className="lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:self-center">
        <Scene beat={beat}>
          {beat === 0 ? (
            <Pile lang={lang} className="origin-top scale-[0.82] max-md:scale-[0.9]" />
          ) : beat === 1 ? (
            <NextUp lang={lang} />
          ) : (
            <ExchangesCard lang={lang} className="w-full max-w-[560px]" />
          )}
        </Scene>
      </div>
      <div className="lg:col-start-2 lg:row-start-2">
        <div className="lg:hidden">
          <StepCaption
            steps={c.steps}
            icons={TODAY_ICONS}
            active={beat}
            onPick={setBeat}
            line={c.line}
          />
        </div>
        <div className="hidden lg:block">
          <Steps steps={c.steps} icons={TODAY_ICONS} active={beat} onPick={setBeat} line={c.line} />
        </div>
      </div>
    </div>
  );
}

function AssistantRow({ c, lang }: { c: Row; lang: Lang }) {
  const { ref, beat, setBeat } = useBeats(BEATS);
  const answer = <AssistantPanel lang={lang} className="w-full max-w-[380px] pb-6" />;
  // Phones: heading, scene, caption. Desktop: heading and steps left, scene right.
  return (
    <div
      ref={ref}
      className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 md:grid-rows-[1fr_auto_1fr] md:gap-x-20 md:gap-y-0"
    >
      <div className="max-w-lg md:col-start-1 md:row-start-1 md:self-end">
        <RowHeading eyebrow={c.eyebrow} title={c.title} sub={c.sub} />
      </div>
      <div className="md:col-start-2 md:row-span-3 md:row-start-1 md:self-center">
        {/* The answer stays on screen for the last two steps: reading it, then sending. */}
        <Scene beat={Math.min(beat, 1)} tallest={answer}>
          {beat === 0 ? (
            <div className="flex w-full flex-col justify-end pb-8">
              <AssistantBar lang={lang} className="mx-auto" />
            </div>
          ) : (
            answer
          )}
        </Scene>
      </div>
      <div className="max-w-lg md:col-start-1 md:row-start-2">
        <div className="md:hidden">
          <StepCaption
            steps={c.steps}
            icons={ASSISTANT_ICONS}
            active={beat}
            onPick={setBeat}
            line={c.line}
          />
        </div>
        <div className="hidden md:block">
          <Steps
            steps={c.steps}
            icons={ASSISTANT_ICONS}
            active={beat}
            onPick={setBeat}
            line={c.line}
          />
        </div>
      </div>
    </div>
  );
}

export default function AppSections({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <>
      {/* One section holds the rows, alternating scene left and right. */}
      <section className="bg-white px-4 pb-16 pt-0 md:px-6 md:pb-20 md:pt-4">
        <Heading eyebrow={c.block.eyebrow} title={c.block.title} sub={c.block.sub} />
        <div className="mt-14 flex flex-col gap-24 md:mt-28 md:gap-40">
          <TodayRow c={c.today} lang={lang} />
          <AssistantRow c={c.assistant} lang={lang} />
        </div>
      </section>

      {/* The memory: what the app keeps, as its own pages show it. */}
      <section id="memory" className="scroll-mt-16 bg-white px-4 py-16 md:px-6 md:py-20">
        <Heading eyebrow={c.memory.eyebrow} title={c.memory.title} sub={c.memory.sub} />
        <p className="mx-auto mt-6 max-w-2xl text-center font-display text-[16px] leading-[1.5] tracking-[-0.015em] text-[#6B6A67] md:text-[18px]">
          {c.memory.line}
        </p>
        {/* The app's Activity page, its last four entries: the oldest first, so the newest lands on top. */}
        <div aria-hidden="true" className="mx-auto mt-14 max-w-[660px] md:mt-20">
          <PopList
            rows={activityRows(lang).slice(0, 4).reverse()}
            className="divide-y divide-zinc-100 px-5 sm:px-7"
          />
        </div>
      </section>

      {/* Setup, on black: the first visit's own cards. */}
      <section className="bg-[#111110] px-4 pb-8 pt-16 text-white md:px-6 md:py-20">
        <Heading eyebrow={c.start.eyebrow} title={c.start.title} sub={c.start.sub} dark />
        <div className="relative mx-auto mt-10 w-full max-w-4xl md:mt-12">
          <div aria-hidden="true" className="rounded-[32px] bg-zinc-100 p-3 md:p-5">
            <StartCards lang={lang} />
          </div>
          <div className="mt-5 flex flex-col items-center text-center">
            <span className="text-[13px] text-[#ADADAA]">{c.start.line}</span>
          </div>
        </div>
      </section>

      {/* Where the data lives, on its own dark band. */}
      <section className="bg-[#111110] px-4 pb-16 pt-6 md:px-6 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-16">
          <p className="font-display text-[22px] font-medium tracking-[-0.02em] text-white md:text-[26px] lg:whitespace-nowrap">
            {c.data.title}
          </p>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {c.data.items.map((it, i) => {
              const Icon = DATA_ICONS[i];
              return (
                <li key={it.k} className="flex flex-col gap-2">
                  <span className="flex items-center gap-2 text-[15px] font-medium text-white">
                    <Icon
                      size={16}
                      strokeWidth={1.75}
                      className="shrink-0 text-white"
                      aria-hidden="true"
                    />
                    {it.k}
                  </span>
                  <span className="text-[14px] leading-[1.5] text-[#ADADAA]">{it.v}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
