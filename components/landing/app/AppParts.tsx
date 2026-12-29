import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUp,
  CalendarHeart,
  Copy,
  Handshake,
  History,
  Image as ImageIcon,
  LogOut,
  Mail,
  PanelLeftClose,
  Phone,
  Search,
  Settings,
  Sparkles,
  Store,
  Sun,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

/*
 * The app's own screens, as they are in liquid-artwork-app: same markup, same
 * classes, filled with the demo gallery. Nothing here is drawn for the site.
 * When a screen changes in the app, change it here too.
 *
 *   Shell.tsx, SideNav.tsx      → AppFrame
 *   PileHome.tsx                → Pile, NextUp, HomeHeader
 *   UnderPile.tsx               → WorksRow, ExchangesCard
 *   AssistantChat.tsx           → AssistantBar, AssistantPanel
 *   ContactsBrowser.tsx         → ContactsList
 *   Welcome.tsx                 → StartCards
 */

export type Lang = "en" | "fr";

const L = {
  en: {
    today: "Today",
    assistant: "Assistant",
    contacts: "Contacts",
    activity: "Activity",
    artworks: "Artworks",
    offers: "Offers",
    groups: "Groups",
    collectors: "Collectors",
    decorators: "Decorators",
    account: "Account",
    settings: "Settings",
    search: "Search a contact…",
    trial: "14 days of trial left",
    keep: "Keep my account",
    gallery: "Demo Gallery",
    plan: "Free trial",
    hello: "Good morning",
    date: "Tuesday 29 December · 4 people to see",
    spread: "Spread out",
    note: "Note",
    urgent: "Urgent",
    why: "Her option ends in 5 days",
    last: "1 Jan · Ask her for the measurements of her wall",
    write: "Write",
    done: "It is done",
    later: "Later",
    next: "Next up",
    reminderToday: "Reminder due today",
    noAnswer: "Offer without an answer recorded",
    bought: "Bought from you, and nothing recorded since",
    discussed: "Works being discussed",
    exchanges: "Latest exchanges",
    allActivity: "All activity",
    call: "Call",
    visit: "Visit",
    email: "Email",
    fair: "Fair or opening",
    e1: "Hesitates on the size, will measure her wall.",
    e2: "Came with her husband. Stayed a long time in front of the first piece.",
    e3: "Looking for three pieces for a flat in Paris.",
    e4: "Met at the fair. Would like pictures in daylight.",
    d1: "23 Dec",
    d2: "8 Dec",
    d3: "7 Dec",
    d4: "19 Nov",
    ask: "A question about Marie…",
    askAny: "Ask a question…",
    o1: "Where do we stand?",
    o2: "What have I shown them?",
    o3: "Prepare a message",
    reads: "It reads your records and prepares. You review, and you send.",
    question: "What have I shown Marie Beaumont?",
    answerIntro: "has been shown two works:",
    a1: "offered on 23 Dec, on option until 3 Jan.",
    a2: "seen at the gallery on 8 Dec, still available.",
    answerEnd:
      "On the phone on 23 Dec she was hesitating on the size and was going to measure her wall.",
    from: "From your records: history",
    copy: "Copy",
    name: "Name",
    lastExchange: "Last exchange",
    reminder: "Reminder",
    nContacts: "4 contacts",
    all: "All",
    w1: "Evening field",
    w5: "Sun Dog",
    w9: "Untitled (Horizon)",
    w10: "Study in black",
    s1t: "Bring your contacts in.",
    s1d: "Your address book, a spreadsheet, an export from another tool: as it is.",
    s1b: "Import contacts",
    s2t: "Bring your inventory in",
    s2d: "From a spreadsheet as it is, or one by one: a title, a price and a picture are enough.",
    s2b: "Add an artwork",
    s3t: "See it with examples",
    s3d: "A demo gallery with its collectors, its works and its exchanges. You remove it in one click.",
    s3b: "Look around with examples first",
  },
  fr: {
    today: "Aujourd’hui",
    assistant: "Assistant",
    contacts: "Contacts",
    activity: "Activité",
    artworks: "Œuvres",
    offers: "Offres",
    groups: "Groupes",
    collectors: "Collectionneurs",
    decorators: "Décorateurs",
    account: "Compte",
    settings: "Réglages",
    search: "Rechercher un contact…",
    trial: "Plus que 14 jours d’essai",
    keep: "Garder mon compte",
    gallery: "Galerie Démo",
    plan: "Essai gratuit",
    hello: "Bonjour",
    date: "Mardi 29 décembre · 4 personnes à voir",
    spread: "Étaler",
    note: "Noter",
    urgent: "Urgent",
    why: "Son option se termine dans 5 jours",
    last: "1 janv. · Lui demander les mesures de son mur",
    write: "Écrire",
    done: "C’est fait",
    later: "Plus tard",
    next: "Ensuite",
    reminderToday: "Rappel prévu aujourd’hui",
    noAnswer: "Offre sans réponse enregistrée",
    bought: "Vous a acheté, et rien d’enregistré depuis",
    discussed: "Œuvres en discussion",
    exchanges: "Derniers échanges",
    allActivity: "Toute l’activité",
    call: "Appel",
    visit: "Visite",
    email: "E-mail",
    fair: "Salon ou vernissage",
    e1: "Hésite sur la taille, va mesurer son mur.",
    e2: "Venue avec son mari. Restée longtemps devant la première pièce.",
    e3: "Cherche trois pièces pour un appartement à Paris.",
    e4: "Rencontré au salon. Voudrait des photos en lumière du jour.",
    d1: "23 déc.",
    d2: "8 déc.",
    d3: "7 déc.",
    d4: "19 nov.",
    ask: "Une question sur Marie…",
    askAny: "Posez une question…",
    o1: "Où en est-on ?",
    o2: "Que lui ai-je montré ?",
    o3: "Prépare-lui un mot",
    reads: "Il lit vos fiches et prépare. Vous relisez, et vous envoyez.",
    question: "Que lui ai-je montré ?",
    answerIntro: "a vu deux œuvres :",
    a1: "proposée le 23 déc., en option jusqu’au 3 janv.",
    a2: "vue à la galerie le 8 déc., toujours disponible.",
    answerEnd: "Au téléphone le 23 déc., elle hésitait sur la taille et devait mesurer son mur.",
    from: "D’après vos fiches : historique",
    copy: "Copier",
    name: "Nom",
    lastExchange: "Dernier échange",
    reminder: "Rappel",
    nContacts: "4 contacts",
    all: "Tout",
    w1: "Champ du soir",
    w5: "Parhélie",
    w9: "Sans titre (Horizon)",
    w10: "Étude en noir",
    s1t: "Faites entrer vos contacts.",
    s1d: "Votre carnet d’adresses, un tableur, l’export d’un autre outil : tel quel.",
    s1b: "Importer des contacts",
    s2t: "Faites entrer votre inventaire",
    s2d: "Depuis un tableur tel quel, ou une par une : un titre, un prix et une photo suffisent.",
    s2b: "Ajouter une œuvre",
    s3t: "Voir avec des exemples",
    s3d: "Une galerie de démonstration, avec ses collectionneurs, ses œuvres et ses échanges. Vous la retirez d’un clic.",
    s3b: "Découvrir d’abord avec des exemples",
  },
} as const;

const img = (n: string) => `/app/work-${n}.jpg`;

/* ─── moments.tsx: Avatar and the colour of each kind of exchange ──────── */

const TONES: Record<string, string> = {
  MB: "bg-yellow-100 text-yellow-800",
  IC: "bg-cyan-100 text-cyan-800",
  PB: "bg-orange-100 text-orange-800",
  MO: "bg-stone-200 text-stone-700",
};

function Avatar({
  initials,
  className = "h-9 w-9 text-[12px]",
}: {
  initials: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full font-medium ${TONES[initials]} ${className}`}
    >
      {initials}
    </span>
  );
}

const MARK = {
  call: { icon: Phone, tone: "bg-violet-50 text-violet-600" },
  visit: { icon: Store, tone: "bg-violet-50 text-violet-600" },
  email: { icon: Mail, tone: "bg-blue-50 text-blue-600" },
  fair: { icon: CalendarHeart, tone: "bg-rose-50 text-rose-600" },
} as const;

/* ─── Shell.tsx + SideNav.tsx ──────────────────────────────────────────── */

const row =
  "flex items-center gap-2.5 whitespace-nowrap rounded-lg px-2.5 py-[7px] text-[13px] transition-colors";

function NavRow({
  icon: Icon,
  label,
  active,
}: {
  icon: LucideIcon;
  label: string;
  active?: boolean;
}) {
  return (
    <span
      className={`${row} ${active ? "bg-white font-medium text-zinc-950 shadow-[0_0_0_1px_rgb(0_0_0/0.06)]" : "text-zinc-600"}`}
    >
      <Icon size={15} strokeWidth={1.75} className={active ? "text-zinc-900" : "text-zinc-400"} />
      {label}
    </span>
  );
}

/** The app's window: the menu on the grey ground, the page as a white sheet, and the assistant's panel as a second one. */
export function AppFrame({
  lang,
  children,
  panel,
  className = "",
}: {
  lang: Lang;
  children: ReactNode;
  panel?: ReactNode;
  className?: string;
}) {
  const t = L[lang];
  return (
    <div
      aria-hidden="true"
      className={`flex gap-1.5 overflow-hidden rounded-[26px] bg-zinc-100 p-1.5 text-left font-sans ring-1 ring-black/[0.06] ${className}`}
    >
      <aside className="hidden w-60 shrink-0 flex-col lg:flex">
        <div className="flex items-start justify-between pb-2 pl-4 pr-3 pt-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/app/wordmark.png"
            alt=""
            width={1125}
            height={625}
            className="h-7 w-auto px-1"
          />
          <span className="rounded-lg p-2 text-zinc-500">
            <PanelLeftClose size={17} strokeWidth={1.75} />
          </span>
        </div>
        <div className="relative mx-3 mt-3">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <span className="block w-full rounded-lg bg-white py-[7px] pl-8 pr-2 text-[13px] text-zinc-500 ring-1 ring-zinc-200">
            {t.search}
          </span>
        </div>
        <nav className="mt-4 flex flex-col gap-0.5 px-3">
          <NavRow icon={Sun} label={t.today} active />
          <NavRow icon={Sparkles} label={t.assistant} />
          <NavRow icon={Users} label={t.contacts} />
          <NavRow icon={History} label={t.activity} />
          <NavRow icon={ImageIcon} label={t.artworks} />
          <NavRow icon={Handshake} label={t.offers} />
        </nav>
        <div className="mt-6 px-3">
          <p className="px-2.5 pb-1.5 text-[12px] font-medium text-zinc-400">{t.groups}</p>
          {[
            [t.collectors, "bg-orange-300"],
            [t.decorators, "bg-teal-300"],
          ].map(([g, dot]) => (
            <span key={g} className={`${row} text-zinc-600`}>
              <span className={`mx-[3.5px] h-2 w-2 shrink-0 rounded-full ${dot}`} />
              <span className="truncate">{g}</span>
            </span>
          ))}
        </div>
        <div className="mt-6 px-3">
          <p className="px-2.5 pb-1.5 text-[12px] font-medium text-zinc-400">{t.account}</p>
          <NavRow icon={Settings} label={t.settings} />
        </div>
        <div className="mt-auto px-3 pb-3">
          <div className="mb-3 rounded-xl border border-zinc-200 bg-white p-3">
            <p className="text-[12px] font-medium text-zinc-900">{t.trial}</p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-zinc-100">
              <div className="h-full w-full rounded-full bg-emerald-500" />
            </div>
            <span className="mt-3 flex h-8 items-center justify-center rounded-lg bg-zinc-900 text-[12px] font-medium text-white">
              {t.keep}
            </span>
          </div>
          <div className="flex items-center gap-2.5 border-t border-zinc-200 px-1 pt-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-zinc-900 text-[12px] font-semibold text-white">
              {t.gallery.charAt(0)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-medium text-zinc-900">
                {t.gallery}
              </span>
              <span className="block truncate text-[11px] text-zinc-500">{t.plan}</span>
            </span>
            <span className="rounded-md p-1.5 text-zinc-400">
              <LogOut size={14} strokeWidth={1.75} />
            </span>
          </div>
        </div>
      </aside>
      <div className="relative min-w-0 flex-1 overflow-hidden rounded-[20px] bg-white shadow-[0_1px_3px_rgb(0_0_0/0.04)] ring-1 ring-black/[0.06]">
        {children}
      </div>
      {panel ? (
        <div className="hidden w-[340px] shrink-0 rounded-[20px] bg-white px-5 pb-5 pt-6 shadow-[0_1px_3px_rgb(0_0_0/0.04)] ring-1 ring-black/[0.06] xl:block">
          {panel}
        </div>
      ) : null}
    </div>
  );
}

/* ─── PileHome.tsx ─────────────────────────────────────────────────────── */

const quiet = "rounded-full px-3.5 py-2 text-[15px] text-zinc-500";

function Tag({ label }: { label: string }) {
  return (
    <span className="shrink-0 rounded-[5px] bg-orange-700 px-1.5 py-0.5 text-[11px] font-medium leading-none text-white">
      {label}
    </span>
  );
}

export function HomeHeader({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <header>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-3xl font-medium tracking-tight text-zinc-950 sm:text-4xl">{t.hello}</p>
        <div className="-mr-3.5 flex items-center">
          <span className={quiet}>{t.spread}</span>
          <span className={quiet}>{t.note}</span>
        </div>
      </div>
      <p className="mt-1 text-[15px] text-zinc-500">{t.date}</p>
    </header>
  );
}

const TILT = [
  "",
  "translate-x-[14px] translate-y-[4px] rotate-[4deg] scale-[0.97]",
  "-translate-x-[14px] translate-y-[6px] -rotate-[5deg] scale-[0.95]",
  "translate-x-[6px] translate-y-[14px] rotate-[2deg] scale-[0.93]",
];

/** The pile: the first person to talk to, the pictures of the next ones sticking out under it. */
export function Pile({ lang, className = "" }: { lang: Lang; className?: string }) {
  const t = L[lang];
  return (
    <div className={`mx-auto w-full max-w-[520px] font-sans ${className}`}>
      <div className="grid">
        {["05", "09", "07", "06"].map((n, i) => (
          <span
            key={n}
            style={{ zIndex: 4 - i, borderRadius: 22 }}
            className={`col-start-1 row-start-1 flex aspect-video w-full items-center justify-center overflow-hidden bg-zinc-100 ${TILT[i]} ${i === 0 ? "shadow-[0_8px_22px_rgb(0_0_0/0.09)]" : ""}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(n)} alt="" className="h-full w-full scale-[1.01] object-contain" />
          </span>
        ))}
      </div>
      <div className="pt-7 text-[17px] leading-[1.45] max-sm:pt-6">
        <p className="flex items-center gap-2.5 text-zinc-950">
          <span className="truncate font-medium">Marie Beaumont</span>
          <Tag label={t.urgent} />
        </p>
        <p className="text-zinc-800">{t.why}</p>
        <p className="line-clamp-2 break-words text-zinc-500 max-sm:line-clamp-1">{t.last}</p>
      </div>
      <div className="mt-6 flex items-center gap-1 max-sm:mt-4">
        <span className="mr-1.5 rounded-full bg-zinc-950 px-5 py-2 text-[15px] font-medium text-white">
          {t.write}
        </span>
        <span className={quiet}>{t.done}</span>
        <span className={quiet}>{t.later}</span>
      </div>
      <div className="-ml-1.5 mt-6 flex items-center max-sm:mt-2">
        {["bg-orange-600 w-6", "bg-orange-600", "bg-zinc-800", "bg-zinc-300"].map((d, i) => (
          <span key={i} className="px-1.5 py-2.5">
            <span
              className={`block h-1.5 rounded-full ${d} ${i === 0 ? "" : "w-1.5 opacity-50"}`}
            />
          </span>
        ))}
        <span className="ml-1 rounded-full p-2 text-zinc-500">
          <ArrowRight size={16} />
        </span>
      </div>
    </div>
  );
}

export function NextUp({ lang, className = "" }: { lang: Lang; className?: string }) {
  const t = L[lang];
  const rows = [
    ["Paul Brennan", t.reminderToday, true],
    ["Inès Castel", t.noAnswer, false],
    ["Marc Oudin", t.bought, false],
  ] as const;
  return (
    <div
      className={`mx-auto w-full max-w-[520px] font-sans text-[17px] leading-[1.45] ${className}`}
    >
      <p className="font-medium text-zinc-950">{t.next}</p>
      <ul className="mt-3 divide-y divide-zinc-100">
        {rows.map(([name, why, urgent]) => (
          <li key={name} className="flex w-full items-center justify-between gap-5 py-4 text-left">
            <span className="min-w-0">
              <span className="flex items-center gap-2.5 text-zinc-950">
                <span className="truncate">{name}</span>
                {urgent ? <Tag label={t.urgent} /> : null}
              </span>
              <span className="block text-zinc-500">{why}</span>
            </span>
            <ArrowRight size={16} className="shrink-0 text-zinc-400" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── UnderPile.tsx ────────────────────────────────────────────────────── */

export function WorksRow({ lang, className = "" }: { lang: Lang; className?: string }) {
  const t = L[lang];
  const works = [
    [t.w5, "05", "Marie Beaumont", true],
    [t.w9, "09", "Inès Castel", false],
    [t.w10, "10", "Inès Castel", false],
    [t.w1, "01", "Marie Beaumont", false],
  ] as const;
  return (
    <div className={`font-sans text-[17px] leading-[1.45] ${className}`}>
      <p className="font-medium text-zinc-950">{t.discussed}</p>
      <ul className="mt-5 flex gap-3 py-3">
        {works.map(([title, n, person, held]) => (
          <li
            key={title}
            className="w-[212px] shrink-0 rounded-[20px] bg-white p-2 shadow-[0_1px_7px_rgb(0_0_0/0.05)] ring-1 ring-black/[0.05] max-sm:w-[176px]"
          >
            <span className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[14px] bg-zinc-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(n)} alt="" loading="lazy" className="h-full w-full object-cover" />
            </span>
            <span className="mt-3 block truncate px-1.5 text-[16px] font-medium leading-snug text-zinc-950">
              {title}
            </span>
            <p className="flex items-center gap-1.5 px-1.5 pb-1.5 text-[15px] leading-snug text-zinc-500">
              {held ? <i className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" /> : null}
              <span className="truncate">{person}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ExchangesCard({ lang, className = "" }: { lang: Lang; className?: string }) {
  const t = L[lang];
  const rows = [
    [t.d1, "Marie Beaumont", "call", t.call, t.e1],
    [t.d2, "Marie Beaumont", "visit", t.visit, t.e2],
    [t.d3, "Inès Castel", "email", t.email, t.e3],
    [t.d4, "Paul Brennan", "fair", t.fair, t.e4],
  ] as const;
  return (
    <div className={`font-sans text-[17px] leading-[1.45] ${className}`}>
      <p className="font-medium text-zinc-950">{t.exchanges}</p>
      <ul className="mt-5 divide-y divide-zinc-100 rounded-[22px] bg-white px-7 py-2.5 shadow-[0_1px_8px_rgb(0_0_0/0.06)] ring-1 ring-black/[0.05] max-sm:px-5">
        {rows.map(([day, name, kind, label, body]) => (
          <li key={day}>
            <span className="-mx-5 grid grid-cols-[76px_1fr] rounded-[14px] px-5 py-[18px] max-sm:grid-cols-[60px_1fr]">
              <span className="text-zinc-500">{day}</span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-zinc-950">
                  {name}
                  <span
                    className={`rounded-full px-2.5 py-px text-[13px] leading-5 ${MARK[kind].tone}`}
                  >
                    {label}
                  </span>
                </span>
                <span className="mt-0.5 line-clamp-2 break-words text-zinc-500">{body}</span>
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-5 px-1 text-[15px] text-zinc-500">{t.allActivity}</p>
    </div>
  );
}

/* ─── AssistantChat.tsx ────────────────────────────────────────────────── */

const SEND =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-white";

/** The bar at the foot of every page, opened: the question, three suggestions, and what the assistant does. */
export function AssistantBar({
  lang,
  open = true,
  className = "",
}: {
  lang: Lang;
  open?: boolean;
  className?: string;
}) {
  const t = L[lang];
  return (
    <div
      className={`w-full max-w-[592px] rounded-[28px] bg-white p-2 font-sans shadow-[0_3px_14px_rgb(0_0_0/0.07)] ring-1 ring-zinc-950/[0.07] ${className}`}
    >
      <div className="flex flex-col gap-2.5">
        <div className="flex items-end gap-2 pl-2">
          <span className="min-w-0 flex-1 px-2 py-1.5 text-[15px] leading-relaxed text-zinc-400">
            {t.ask}
          </span>
          <span className={SEND}>
            <ArrowUp size={16} />
          </span>
        </div>
        {open ? (
          <>
            <div className="flex gap-2 overflow-hidden px-2">
              {[t.o1, t.o2, t.o3].map((o) => (
                <span
                  key={o}
                  className="shrink-0 rounded-full bg-zinc-100 px-3 py-1.5 text-left text-[13px] text-zinc-700"
                >
                  {o}
                </span>
              ))}
            </div>
            <p className="px-3 pb-1 text-[12px] text-zinc-400">{t.reads}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}

const work = "font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-2";

/** The conversation, as it opens in the right-hand panel: a question, the answer, and where the answer comes from. */
export function AssistantPanel({ lang, className = "" }: { lang: Lang; className?: string }) {
  const t = L[lang];
  return (
    <div className={`flex h-full flex-col font-sans ${className}`}>
      <div className="flex h-8 items-center justify-between">
        <p className="text-[15px] text-zinc-500">{t.assistant}</p>
        <span className="rounded-full p-2 text-zinc-500">
          <X size={16} />
        </span>
      </div>
      <div className="mt-3 flex min-h-0 flex-1 flex-col">
        <div className="space-y-4 pb-1">
          <p className="ml-auto w-fit max-w-[85%] whitespace-pre-line break-words rounded-2xl bg-zinc-900 px-4 py-2 text-[14px] leading-relaxed text-white">
            {t.question}
          </p>
          <div>
            <div className="space-y-2.5 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-[14px] leading-relaxed text-zinc-800">
              <p>
                <strong className="font-medium text-zinc-950">Marie Beaumont</strong>{" "}
                {t.answerIntro}
              </p>
              <ul className="list-disc space-y-1.5 pl-5 marker:text-zinc-300">
                <li>
                  « <span className={work}>{t.w5}</span> », {t.a1}
                </li>
                <li>
                  « <span className={work}>{t.w1}</span> », {t.a2}
                </li>
              </ul>
              <p>{t.answerEnd}</p>
            </div>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 px-1 text-[12px] text-zinc-500">
              <span>{t.from}</span>
              <span className="inline-flex items-center gap-1">
                <Copy size={12} /> {t.copy}
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="mt-6 rounded-[22px] bg-white p-2 shadow-[0_1px_8px_rgb(0_0_0/0.06)] ring-1 ring-black/[0.05]">
        <span className="block min-h-[58px] w-full px-2.5 py-1.5 text-[15px] leading-relaxed text-zinc-400">
          {t.ask}
        </span>
        <div className="flex justify-end">
          <span className={SEND}>
            <ArrowUp size={16} />
          </span>
        </div>
      </div>
      <p className="mt-2.5 px-1 text-[12px] text-zinc-500">{t.reads}</p>
    </div>
  );
}

/* ─── ContactsBrowser.tsx ──────────────────────────────────────────────── */

const GRID =
  "sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_124px_110px_56px] sm:items-center sm:gap-5";

export function ContactsList({ lang, className = "" }: { lang: Lang; className?: string }) {
  const t = L[lang];
  const people = [
    ["IC", "Inès Castel", "Paris", t.decorators, t.d3, "", "1"],
    ["MO", "Marc Oudin", "Bordeaux", t.collectors, "", "", ""],
    ["MB", "Marie Beaumont", "Lyon", t.collectors, t.d1, lang === "fr" ? "1 janv." : "1 Jan", "2"],
    ["PB", "Paul Brennan", "Dublin", t.collectors, t.d4, "", "2"],
  ] as const;
  return (
    <div className={`font-sans ${className}`}>
      <div className="flex items-center justify-between text-[15px]">
        <p className="flex gap-5">
          <span className="font-medium text-zinc-950">{t.all}</span>
          <span className="text-zinc-500">
            {t.collectors} <span className="text-zinc-400">3</span>
          </span>
          <span className="text-zinc-500">
            {t.decorators} <span className="text-zinc-400">1</span>
          </span>
        </p>
        <span className="text-zinc-500">{t.nContacts}</span>
      </div>
      <div className="mt-4 overflow-hidden rounded-[22px] bg-white shadow-[0_1px_8px_rgb(0_0_0/0.06)] ring-1 ring-black/[0.05]">
        <div className={`hidden px-4 pb-1 pt-4 text-[14px] text-zinc-500 sm:px-6 ${GRID}`}>
          <span>{t.name}</span>
          <span>{t.groups}</span>
          <span>{t.lastExchange}</span>
          <span>{t.reminder}</span>
          <span className="text-right">{t.offers}</span>
        </div>
        <ul className="divide-y divide-zinc-100 px-4 sm:px-6">
          {people.map(([initials, name, city, group, last, due, offers]) => (
            <li key={name}>
              <span
                className={`-mx-2.5 flex items-center gap-3.5 rounded-[14px] px-2.5 py-3.5 text-[15px] text-zinc-500 sm:-mx-3.5 sm:px-3.5 ${GRID}`}
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <Avatar initials={initials} />
                  <span className="min-w-0">
                    <span className="block truncate text-[16px] text-zinc-950">{name}</span>
                    <span className="block truncate text-[14px]">{city}</span>
                  </span>
                </span>
                <span className="max-sm:hidden">
                  <span className="rounded-lg bg-zinc-100 px-2 py-0.5 text-[13px] text-zinc-700">
                    {group}
                  </span>
                </span>
                <span className="max-sm:hidden">{last}</span>
                <span className="max-sm:hidden">
                  {due ? (
                    <span className="rounded-lg bg-zinc-100 px-2 py-0.5 text-[13px] text-zinc-700">
                      {due}
                    </span>
                  ) : null}
                </span>
                <span className="text-right max-sm:hidden">
                  {offers ? (
                    <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[13px] text-indigo-700">
                      {offers}
                    </span>
                  ) : null}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ─── Welcome.tsx ──────────────────────────────────────────────────────── */

const card =
  "flex flex-col rounded-[22px] bg-white p-2.5 shadow-[0_1px_8px_rgb(0_0_0/0.06)] ring-1 ring-black/[0.05]";
const tile =
  "relative flex h-40 items-center justify-center overflow-hidden rounded-[14px] bg-zinc-100/70";
const pill =
  "mt-5 inline-flex h-9 w-fit items-center rounded-full bg-white px-4 text-[14px] font-medium text-zinc-950 shadow-[0_1px_2px_rgb(0_0_0/0.08)] ring-1 ring-black/[0.08]";
const bar = "block h-1.5 rounded-full bg-zinc-200";

function WorkLine({ n, tone }: { n: string; tone: string }) {
  return (
    <span className="flex w-44 items-center gap-2.5 rounded-[12px] bg-white p-2 shadow-[0_1px_3px_rgb(0_0_0/0.06)] ring-1 ring-black/[0.04]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img(n)} alt="" className="h-9 w-9 rounded-[8px] object-cover" />
      <span className="flex-1 space-y-1.5">
        <i className={`${bar} w-20`} />
        <i className={`${bar} w-10 bg-zinc-100`} />
      </span>
      <i className={`h-2 w-2 rounded-full ${tone}`} />
    </span>
  );
}

/** The first visit's three ways to start, as the app shows them before anything is in. */
export function StartCards({ lang, className = "" }: { lang: Lang; className?: string }) {
  const t = L[lang];
  const steps = [
    {
      title: t.s1t,
      text: t.s1d,
      button: t.s1b,
      picture: (
        <span className="flex w-44 flex-col gap-2">
          {(["MB", "PB", "IC"] as const).map((initials, i) => (
            <span
              key={initials}
              className="flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-3 shadow-[0_1px_3px_rgb(0_0_0/0.06)] ring-1 ring-black/[0.04]"
              style={{ marginLeft: i * 10 }}
            >
              <Avatar initials={initials} className="h-6 w-6 text-[9px]" />
              <i className={`${bar} ${i === 1 ? "w-14" : "w-20"}`} />
            </span>
          ))}
        </span>
      ),
    },
    {
      title: t.s2t,
      text: t.s2d,
      button: t.s2b,
      picture: (
        <span className="flex flex-col gap-2">
          <WorkLine n="01" tone="bg-emerald-500" />
          <span className="translate-x-4">
            <WorkLine n="05" tone="bg-amber-500" />
          </span>
        </span>
      ),
    },
    {
      title: t.s3t,
      text: t.s3d,
      button: t.s3b,
      picture: (
        <>
          <span className="absolute h-24 w-36 -rotate-6 rounded-[14px] bg-white shadow-[0_1px_5px_rgb(0_0_0/0.07)] ring-1 ring-black/[0.04]" />
          <span className="relative flex h-28 w-36 rotate-2 flex-col gap-2 rounded-[14px] bg-white p-2 shadow-[0_1px_7px_rgb(0_0_0/0.09)] ring-1 ring-black/[0.04]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img("05")} alt="" className="h-16 w-full rounded-[9px] object-cover" />
            <span className="flex items-center gap-1.5">
              <Avatar initials="MB" className="h-4 w-4 text-[7px]" />
              <i className={`${bar} w-16`} />
            </span>
          </span>
        </>
      ),
    },
  ];
  return (
    <ul className={`grid gap-5 font-sans md:grid-cols-3 ${className}`}>
      {steps.map((s) => (
        <li key={s.title} className={card}>
          <div className={tile}>{s.picture}</div>
          <div className="flex flex-1 flex-col px-3 pb-3 pt-4 text-left">
            <p className="text-[16px] font-medium text-zinc-950">{s.title}</p>
            <p className="mt-1.5 flex-1 text-[15px] leading-relaxed text-zinc-500">{s.text}</p>
            <span className={pill}>{s.button}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
