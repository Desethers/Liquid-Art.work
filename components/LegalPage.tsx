import type { ReactNode } from "react";

/*
 * The site's privacy policy and terms, in both languages. They describe the
 * app as it is (liquid-artwork-app) and this site: keep them in step with the
 * app's own /legal page, its price and its trial (src/lib/brand.ts there).
 * Nothing here is about Gmail or WhatsApp any more: the app reads neither.
 */

type Lang = "en" | "fr";
type Section = { title: string; body: ReactNode };

const CONTACT_EMAIL = "bonjour@liquidart.work";
const UPDATED = { en: "1 January 2027", fr: "1 janvier 2027" };
const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
const google = (label: string) => (
  <a href="https://developers.google.com/terms/api-services-user-data-policy">{label}</a>
);

const PRIVACY: Record<Lang, { title: string; updated: string; sections: Section[] }> = {
  en: {
    title: "Privacy Policy",
    updated: "Last updated",
    sections: [
      {
        title: "Who we are",
        body: (
          <p>
            Liquid Art is an app for art galleries, dealers and antique dealers: it keeps their
            contacts, their works and their exchanges in one place, and its assistant prepares what
            they send. It is published by R.R Studio. For any question about this policy, write to{" "}
            {mail}.
          </p>
        ),
      },
      {
        title: "What we collect in the app",
        body: (
          <ul>
            <li>Your account: your email address and the name of your business.</li>
            <li>
              What you enter: contacts, exchanges, offers, reminders, works and the files you add.
            </li>
            <li>A count of the questions asked to the assistant each day. Never the questions.</li>
          </ul>
        ),
      },
      {
        title: "What we collect on this site",
        body: (
          <ul>
            <li>What you write in the contact form, and the email address you give there.</li>
            <li>The slot you book and the details you enter, when you book a call.</li>
            <li>A cookie that remembers your language, and anonymous visit statistics.</li>
          </ul>
        ),
      },
      {
        title: "The assistant",
        body: (
          <p>
            When you ask the assistant a question, your question and the records needed to answer it
            (names, cities, groups, tastes, exchanges, offers, reminders, works) are passed to Groq,
            our artificial intelligence provider, to produce the answer. Email addresses, phone
            numbers, private notes and purchase prices are not. If you do not use the assistant,
            nothing is passed on. The app does not read your Gmail or your WhatsApp.
          </p>
        ),
      },
      {
        title: "Connecting ChatGPT",
        body: (
          <p>
            You can connect ChatGPT to your account from the settings. ChatGPT (OpenAI) can then
            read your contacts, works, exchanges, offers and reminders to answer you, without email
            addresses, phone numbers, private notes or purchase prices. It can propose contacts,
            exchanges and reminders: nothing is recorded until you accept it in the app. What
            ChatGPT reads is then handled by OpenAI under its own terms, as is anything else you
            give it, such as your emails. You withdraw this access at any time by removing the
            connector in ChatGPT. If you do not connect it, nothing is passed on.
          </p>
        ),
      },
      {
        title: "Signing in with Google",
        body: (
          <p>
            If you choose to sign in with Google, we receive your name and your email address, only
            to open your account. Liquid Art’s use and transfer of information received from Google
            APIs to any other app will adhere to the{" "}
            {google("Google API Services User Data Policy")}, including the Limited Use
            requirements.
          </p>
        ),
      },
      {
        title: "Where data is kept, and who helps us",
        body: (
          <p>
            Data travels over encrypted connections. It is kept with the providers that run the
            service, and only for that purpose: Vercel (hosting), Supabase (database and files),
            Resend (emails), Stripe (payments: no card number passes through us), Groq (the
            assistant) and Cal.com (call booking). Each business is kept apart from the others in
            the database itself. We do not sell or rent personal data, and we do not use it for
            advertising.
          </p>
        ),
      },
      {
        title: "Keeping and deleting data",
        body: (
          <p>
            You can export everything you entered at any time from the app’s settings, even after
            the trial. To have your account and its content corrected or deleted, write to {mail};
            we do so within 30 days. Under the GDPR, anyone can ask to see, correct or delete the
            personal data we hold about them, and can contact their data protection authority.
          </p>
        ),
      },
      {
        title: "Changes",
        body: (
          <p>
            If this policy changes, we update this page and the date above, and tell account holders
            by email when the change matters.
          </p>
        ),
      },
    ],
  },
  fr: {
    title: "Politique de confidentialité",
    updated: "Dernière mise à jour",
    sections: [
      {
        title: "Qui nous sommes",
        body: (
          <p>
            Liquid Art est une application pour les galeries d’art, les marchands et les antiquaires
            : elle garde leurs contacts, leurs œuvres et leurs échanges au même endroit, et son
            assistant prépare ce qu’ils envoient. Elle est éditée par R.R Studio. Pour toute
            question sur cette politique, écrivez à {mail}.
          </p>
        ),
      },
      {
        title: "Ce que nous collectons dans l’app",
        body: (
          <ul>
            <li>Votre compte : votre adresse e-mail et le nom de votre maison.</li>
            <li>
              Ce que vous saisissez : contacts, échanges, offres, rappels, œuvres et les fichiers
              que vous ajoutez.
            </li>
            <li>Le nombre de questions posées à l’assistant chaque jour. Jamais les questions.</li>
          </ul>
        ),
      },
      {
        title: "Ce que nous collectons sur ce site",
        body: (
          <ul>
            <li>
              Ce que vous écrivez dans le formulaire de contact, et l’adresse e-mail que vous y
              donnez.
            </li>
            <li>
              Le créneau que vous réservez et ce que vous saisissez, quand vous prenez rendez-vous.
            </li>
            <li>Un cookie qui retient votre langue, et des statistiques de visite anonymes.</li>
          </ul>
        ),
      },
      {
        title: "L’assistant",
        body: (
          <p>
            Quand vous posez une question à l’assistant, votre question et les fiches nécessaires à
            la réponse (noms, villes, groupes, goûts, échanges, offres, rappels, œuvres) sont
            transmises à Groq, notre prestataire d’intelligence artificielle, pour produire la
            réponse. Les adresses e-mail, les téléphones, les notes privées et les prix d’achat ne
            le sont pas. Si vous n’utilisez pas l’assistant, rien ne lui est transmis. L’app ne lit
            ni votre Gmail ni votre WhatsApp.
          </p>
        ),
      },
      {
        title: "Relier ChatGPT",
        body: (
          <p>
            Vous pouvez relier ChatGPT à votre compte depuis les réglages. ChatGPT (OpenAI) peut
            alors lire vos contacts, vos œuvres, vos échanges, vos offres et vos rappels pour vous
            répondre, sans les adresses e-mail, les téléphones, les notes privées ni les prix
            d’achat. Il peut proposer des contacts, des échanges et des rappels : rien n’est
            enregistré tant que vous ne l’acceptez pas dans l’app. Ce que ChatGPT lit est alors
            traité par OpenAI selon ses propres conditions, comme tout ce que vous lui confiez par
            ailleurs, vos e-mails par exemple. Vous retirez cet accès à tout moment en supprimant le
            connecteur dans ChatGPT. Si vous ne le reliez pas, rien ne lui est transmis.
          </p>
        ),
      },
      {
        title: "Connexion avec Google",
        body: (
          <p>
            Si vous choisissez de vous connecter avec Google, nous recevons votre nom et votre
            adresse e-mail, uniquement pour ouvrir votre compte. L’utilisation et le transfert par
            Liquid Art des informations reçues des API Google respectent les{" "}
            {google("règles relatives aux données utilisateur des services API Google")}, y compris
            les exigences d’utilisation limitée.
          </p>
        ),
      },
      {
        title: "Où sont les données, et qui nous aide",
        body: (
          <p>
            Les données circulent sur des connexions chiffrées. Elles sont conservées chez les
            prestataires qui font fonctionner le service, et seulement pour cela : Vercel
            (hébergement), Supabase (base de données et fichiers), Resend (e-mails), Stripe
            (paiement : aucun numéro de carte ne passe par nous), Groq (l’assistant) et Cal.com
            (prise de rendez-vous). Chaque maison est séparée des autres dans la base elle-même.
            Nous ne vendons ni ne louons de données personnelles, et nous ne les utilisons pas pour
            de la publicité.
          </p>
        ),
      },
      {
        title: "Conservation et suppression",
        body: (
          <p>
            Vous pouvez exporter tout ce que vous avez saisi à tout moment depuis les réglages de
            l’app, même après l’essai. Pour faire corriger ou supprimer votre compte et son contenu,
            écrivez à {mail} ; nous le faisons sous 30 jours. En application du RGPD, toute personne
            peut demander à consulter, corriger ou supprimer les données personnelles que nous
            détenons sur elle, et peut saisir la CNIL.
          </p>
        ),
      },
      {
        title: "Modifications",
        body: (
          <p>
            Si cette politique change, nous mettons à jour cette page et la date ci-dessus, et nous
            prévenons les titulaires de compte par e-mail quand le changement compte.
          </p>
        ),
      },
    ],
  },
};

const TERMS: Record<Lang, { title: string; updated: string; sections: Section[] }> = {
  en: {
    title: "Terms of Service",
    updated: "Last updated",
    sections: [
      {
        title: "The service",
        body: (
          <p>
            Liquid Art is an app for art galleries, dealers and antique dealers: a register of
            contacts and works, a record of exchanges, offers and reminders, and an assistant that
            answers from those records. These terms apply to anyone who opens an account.
          </p>
        ),
      },
      {
        title: "Trial and subscription",
        body: (
          <p>
            An account starts with a free trial of 14 days, with no card. After that, the
            subscription costs €29 a month before tax, per business, paid by card through Stripe.
            There is no commitment: you can cancel whenever you like. Without a subscription at the
            end of the trial, the account turns read-only: everything you entered stays visible and
            can still be exported.
          </p>
        ),
      },
      {
        title: "Your account and your data",
        body: (
          <p>
            You are responsible for the people you give access to and for what they do with it.
            Everything you add — contacts, works, images, notes — remains yours. We use it only to
            run the service for you, as described in our <a href="/privacy">Privacy Policy</a>.
          </p>
        ),
      },
      {
        title: "The assistant",
        body: (
          <p>
            The assistant answers from what you recorded and prepares messages. It sends nothing:
            you review what it prepares, and you send it yourself. It can be wrong or incomplete;
            check a price, an availability or a date against your records before relying on it.
          </p>
        ),
      },
      {
        title: "Acceptable use",
        body: (
          <p>
            Do not use Liquid Art to send unsolicited messages, to break the law, or to access data
            that is not yours. Do not try to disrupt the service or get around its security.
          </p>
        ),
      },
      {
        title: "Availability",
        body: (
          <p>
            We work to keep Liquid Art available and your data safe, but the service is provided “as
            is”. To the extent the law allows, we are not liable for indirect losses or for losses
            caused by services we do not control.
          </p>
        ),
      },
      {
        title: "Stopping",
        body: (
          <p>
            You can stop at any time: cancel your subscription, export your data from the settings,
            and ask us at {mail} to delete your account. We may suspend an account that breaks these
            terms.
          </p>
        ),
      },
      {
        title: "Changes and contact",
        body: (
          <p>
            If these terms change, we update this page and the date above. They are governed by
            French law. Questions: {mail}.
          </p>
        ),
      },
    ],
  },
  fr: {
    title: "Conditions d’utilisation",
    updated: "Dernière mise à jour",
    sections: [
      {
        title: "Le service",
        body: (
          <p>
            Liquid Art est une application pour les galeries d’art, les marchands et les antiquaires
            : un registre de contacts et d’œuvres, l’historique des échanges, des offres et des
            rappels, et un assistant qui répond d’après ces fiches. Ces conditions s’appliquent à
            toute personne qui ouvre un compte.
          </p>
        ),
      },
      {
        title: "Essai et abonnement",
        body: (
          <p>
            Un compte commence par un essai gratuit de 14 jours, sans carte bancaire. Ensuite,
            l’abonnement coûte 29 € par mois hors taxes, par maison, payé par carte via Stripe. Il
            n’y a pas d’engagement : vous pouvez résilier à tout moment. Sans abonnement à la fin de
            l’essai, le compte passe en lecture seule : tout ce que vous avez saisi reste visible et
            peut encore être exporté.
          </p>
        ),
      },
      {
        title: "Votre compte et vos données",
        body: (
          <p>
            Vous êtes responsable des personnes à qui vous donnez accès et de ce qu’elles en font.
            Tout ce que vous ajoutez — contacts, œuvres, images, notes — reste à vous. Nous ne
            l’utilisons que pour faire fonctionner le service pour vous, comme le décrit notre{" "}
            <a href="/fr/privacy">politique de confidentialité</a>.
          </p>
        ),
      },
      {
        title: "L’assistant",
        body: (
          <p>
            L’assistant répond d’après ce que vous avez enregistré et prépare des messages. Il
            n’envoie rien : vous relisez ce qu’il prépare, et vous l’envoyez vous-même. Il peut se
            tromper ou être incomplet ; vérifiez un prix, une disponibilité ou une date dans vos
            fiches avant de vous y fier.
          </p>
        ),
      },
      {
        title: "Usage acceptable",
        body: (
          <p>
            N’utilisez pas Liquid Art pour envoyer des messages non sollicités, enfreindre la loi ou
            accéder à des données qui ne sont pas les vôtres. N’essayez pas de perturber le service
            ni de contourner sa sécurité.
          </p>
        ),
      },
      {
        title: "Disponibilité",
        body: (
          <p>
            Nous faisons en sorte que Liquid Art reste disponible et que vos données soient en
            sécurité, mais le service est fourni « tel quel ». Dans la limite permise par la loi,
            nous ne sommes pas responsables des pertes indirectes ni de celles causées par des
            services que nous ne maîtrisons pas.
          </p>
        ),
      },
      {
        title: "Arrêter",
        body: (
          <p>
            Vous pouvez arrêter à tout moment : résiliez votre abonnement, exportez vos données
            depuis les réglages, et demandez-nous à {mail} de supprimer votre compte. Nous pouvons
            suspendre un compte qui enfreint ces conditions.
          </p>
        ),
      },
      {
        title: "Modifications et contact",
        body: (
          <p>
            Si ces conditions changent, nous mettons à jour cette page et la date ci-dessus. Elles
            sont régies par le droit français. Questions : {mail}.
          </p>
        ),
      },
    ],
  },
};

export default function LegalPage({ kind, lang }: { kind: "privacy" | "terms"; lang: Lang }) {
  const page = (kind === "privacy" ? PRIVACY : TERMS)[lang];
  return (
    <main className="bg-white px-4 py-24 md:px-6 md:py-32">
      <article className="mx-auto max-w-2xl text-[15px] leading-[1.7] text-[#3F3E3B] [&_a]:underline [&_a]:underline-offset-2 [&_li]:mt-2 [&_p+p]:mt-4 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        <a href={lang === "fr" ? "/fr" : "/"} className="!no-underline">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/app/liquid-art.png"
            alt="Liquid Art"
            width={1230}
            height={296}
            className="h-[22px] w-auto"
          />
        </a>
        <h1 className="mt-12 font-display text-[36px] leading-[1.1] tracking-[-0.03em] text-[#111110] md:text-[44px]">
          {page.title}
        </h1>
        <p className="mt-4 text-[13px] text-[#8A8985]">
          {page.updated} {UPDATED[lang]}
        </p>
        {page.sections.map((section) => (
          <section key={section.title} className="mt-12">
            <h2 className="text-[18px] font-medium tracking-[-0.01em] text-[#111110]">
              {section.title}
            </h2>
            <div className="mt-3">{section.body}</div>
          </section>
        ))}
      </article>
    </main>
  );
}
