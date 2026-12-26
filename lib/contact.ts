/*
 * Contact form rules, kept free of any I/O so they can be tested on their own
 * (tests/contact.test.ts). The route in app/api/contact only wires them to
 * Resend; the form reads the length limits from here.
 */

export const CONTACT_LIMITS = { nom: 120, galerie: 200, email: 254, projet: 5000 } as const;

/** Largest JSON body read, well above what the length limits allow. */
export const MAX_BODY_BYTES = 64 * 1024;

export type ContactFields = Record<keyof typeof CONTACT_LIMITS, string>;
export type ContactErrorCode = "invalid" | "email" | "tooLong" | "rateLimited" | "server";

/**
 * What the visitor reads: never a provider message, never their own input. The
 * route answers with a code; the form shows the text in the page's language.
 */
export const CONTACT_ERRORS: Record<"fr" | "en", Record<ContactErrorCode, string>> = {
  fr: {
    invalid: "Le formulaire n’a pas pu être lu. Réessayez.",
    email: "Cette adresse e-mail ne semble pas valide.",
    tooLong: "Votre message est trop long.",
    rateLimited: "Trop de demandes envoyées. Réessayez dans quelques minutes.",
    server: "Le message n’a pas pu être envoyé. Réessayez plus tard.",
  },
  en: {
    invalid: "We couldn’t read the form. Please try again.",
    email: "This email address doesn’t look valid.",
    tooLong: "Your message is too long.",
    rateLimited: "Too many requests. Please try again in a few minutes.",
    server: "Your message couldn’t be sent. Please try again later.",
  },
};

/** One plain address: no display name, no list, no quoted local part. */
const EMAIL =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/i;

export function isValidEmail(value: string): boolean {
  return value.length <= CONTACT_LIMITS.email && value.indexOf("@") <= 64 && EMAIL.test(value);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Safe in a mail header: line breaks and control characters become spaces. */
export function headerSafe(value: string): string {
  return value
    .replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, " ")
    .replace(/ {2,}/g, " ")
    .trim();
}

export function parseContact(
  body: unknown
): { ok: true; fields: ContactFields } | { ok: false; code: ContactErrorCode } {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, code: "invalid" };
  }
  const fields: ContactFields = { nom: "", galerie: "", email: "", projet: "" };
  for (const key of Object.keys(CONTACT_LIMITS) as (keyof ContactFields)[]) {
    const value = (body as Record<string, unknown>)[key] ?? "";
    if (typeof value !== "string") return { ok: false, code: "invalid" };
    fields[key] = value.trim();
    if (fields[key].length > CONTACT_LIMITS[key]) {
      return { ok: false, code: key === "email" ? "email" : "tooLong" };
    }
  }
  if (!isValidEmail(fields.email)) return { ok: false, code: "email" };
  return { ok: true, fields };
}

/** The message for our inbox. Nothing is ever sent to the visitor's address. */
export function buildContactMail({ nom, galerie, email, projet }: ContactFields) {
  // Demo request from the e-mail field alone: name, gallery and project are optional.
  const demoOnly = !nom && !galerie && !projet;
  return {
    replyTo: headerSafe(email),
    subject: headerSafe(
      demoOnly
        ? `Demande de démo — ${email}`
        : `Nouveau message de ${nom || email}${galerie ? ` — ${galerie}` : ""}`
    ),
    html: demoOnly
      ? `<p><strong>Demande de démo</strong> (e-mail seul) : ${escapeHtml(email)}</p>
        <p>À recontacter pour proposer un créneau.</p>`
      : `
        <p><strong>Nom :</strong> ${escapeHtml(nom)}</p>
        <p><strong>Galerie :</strong> ${escapeHtml(galerie)}</p>
        <p><strong>Email :</strong> ${escapeHtml(email)}</p>
        <p><strong>Projet :</strong></p>
        <p>${escapeHtml(projet).replace(/\r\n|\r|\n/g, "<br>")}</p>
      `,
  };
}

/**
 * Fixed-window counter per key. Returns the seconds to wait when the limit is
 * reached, 0 when the request may go through.
 *
 * In memory: each server instance counts on its own and a restart resets it.
 * It stops a simple flood, not a distributed one; a strict limit would need a
 * shared store or a rule in the Vercel firewall.
 */
export function createRateLimiter({
  max,
  windowMs,
  maxKeys = 5000,
}: {
  max: number;
  windowMs: number;
  maxKeys?: number;
}) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return (key: string, now = Date.now()): number => {
    const entry = hits.get(key);
    if (entry && entry.resetAt > now) {
      if (entry.count >= max) return Math.ceil((entry.resetAt - now) / 1000);
      entry.count += 1;
      return 0;
    }
    // Re-inserted at the end, so the first key is always the oldest window.
    hits.delete(key);
    if (hits.size >= maxKeys) hits.delete(hits.keys().next().value!);
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return 0;
  };
}

/** Vercel overwrites both headers with the real client address. */
export function clientIp(headers: Headers): string {
  return (
    headers.get("x-real-ip")?.trim() ||
    headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown"
  );
}
