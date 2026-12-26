import { Resend } from "resend";
import { NextResponse } from "next/server";
import {
  buildContactMail,
  clientIp,
  CONTACT_ERRORS,
  createRateLimiter,
  headerSafe,
  MAX_BODY_BYTES,
  parseContact,
  type ContactErrorCode,
} from "@/lib/contact";

/*
 * Sending. Without CONTACT_FROM_EMAIL, Resend only delivers from
 * onboarding@resend.dev, and only to the e-mail of the Resend account itself
 * (goodartvvorks@gmail.com). In production (Vercel), CONTACT_FROM_EMAIL is an
 * address on a domain verified at resend.com/domains, "Liquid Artwork
 * <site@goodart.works>", and requests go to the inbox below. CONTACT_TO_EMAIL
 * overrides it.
 */
const CONTACT_FROM =
  process.env.CONTACT_FROM_EMAIL || "Liquid Artwork Contact <onboarding@resend.dev>";
const CONTACT_TO =
  process.env.CONTACT_TO_EMAIL ||
  (process.env.CONTACT_FROM_EMAIL ? "rrstudio.forartworld@gmail.com" : "goodartvvorks@gmail.com");

/* In memory, so per server instance (see createRateLimiter). A visitor normally
 * sends one or two requests; the margin is for a team behind one address. */
const rateLimit = createRateLimiter({ max: 10, windowMs: 10 * 60 * 1000 });

function fail(code: ContactErrorCode, status: number, headers?: Record<string, string>) {
  // The form translates `code`; `error` is the readable default.
  return NextResponse.json({ code, error: CONTACT_ERRORS.fr[code] }, { status, headers });
}

/** Reads the body, giving up (null) as soon as it passes the size limit. */
async function readBody(request: Request): Promise<string | null> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) return null;
  const reader = request.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let text = "";
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

export async function POST(request: Request) {
  const retryAfter = rateLimit(clientIp(request.headers));
  if (retryAfter > 0) {
    return fail("rateLimited", 429, { "Retry-After": String(retryAfter) });
  }

  let body: unknown;
  try {
    const text = await readBody(request);
    if (text === null) return fail("tooLong", 413);
    body = JSON.parse(text);
  } catch {
    return fail("invalid", 400);
  }

  const parsed = parseContact(body);
  if (!parsed.ok) return fail(parsed.code, 400);

  /* Logs name the failure only: the provider's message can quote the visitor's
   * address, so it is never written. */
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: headerSafe(CONTACT_FROM),
      to: CONTACT_TO,
      ...buildContactMail(parsed.fields),
    });
    if (error) {
      console.error("Contact form: Resend refused the message:", error.name);
      return fail("server", 500);
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form: sending failed:", err instanceof Error ? err.name : "unknown");
    return fail("server", 500);
  }
}
