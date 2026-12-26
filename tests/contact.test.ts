import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import {
  buildContactMail,
  clientIp,
  CONTACT_LIMITS,
  createRateLimiter,
  escapeHtml,
  headerSafe,
  isValidEmail,
  MAX_BODY_BYTES,
  parseContact,
} from "../lib/contact";

const VALID = {
  nom: "Marie Beaumont",
  galerie: "Galerie d’essai",
  email: "marie@example.com",
  projet: "Bonjour,\nune démo ?",
};

test("isValidEmail accepts one plain address and nothing else", () => {
  for (const ok of ["a@b.co", "marie.b+art@sub.example.com", "o'neil@example.xn--p1ai"]) {
    assert.equal(isValidEmail(ok), true, ok);
  }
  for (const bad of [
    "",
    "marie",
    "@example.com",
    "marie@example",
    "a b@example.com",
    "a@b.com, c@d.com",
    "Marie <marie@example.com>",
    "a@example.com\r\nBcc: x@example.com",
    "a@example.com\n",
    ".a@example.com",
    "a..b@example.com",
    "a@-example.com",
    `${"a".repeat(65)}@example.com`,
    `a@${"b.".repeat(130)}com`,
  ]) {
    assert.equal(isValidEmail(bad), false, JSON.stringify(bad));
  }
});

test("escapeHtml and headerSafe neutralise markup and line breaks", () => {
  assert.equal(escapeHtml(`<a href="x">'&`), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;");
  assert.equal(
    headerSafe("Marie\r\nBcc: x@example.com\u2028\0 fin "),
    "Marie Bcc: x@example.com fin"
  );
});

test("parseContact enforces types and lengths", () => {
  assert.deepEqual(parseContact({ email: " a@b.co " }), {
    ok: true,
    fields: { nom: "", galerie: "", email: "a@b.co", projet: "" },
  });
  for (const body of [null, "x", [], { ...VALID, nom: { a: 1 } }]) {
    assert.deepEqual(parseContact(body), { ok: false, code: "invalid" });
  }
  assert.deepEqual(parseContact({}), { ok: false, code: "email" });
  for (const key of ["nom", "galerie", "projet"] as const) {
    const at = parseContact({ ...VALID, [key]: "x".repeat(CONTACT_LIMITS[key]) });
    const over = parseContact({ ...VALID, [key]: "x".repeat(CONTACT_LIMITS[key] + 1) });
    assert.equal(at.ok, true);
    assert.deepEqual(over, { ok: false, code: "tooLong" });
  }
});

test("buildContactMail escapes every field and keeps the subject on one line", () => {
  const mail = buildContactMail({
    nom: "<b>M</b>\r\nBcc: x@example.com",
    galerie: "<i>G</i>",
    email: "a&b@example.com",
    projet: "<script>1</script>\r\nfin",
  });
  assert.doesNotMatch(mail.subject, /[\r\n]/);
  assert.doesNotMatch(mail.html, /<(b|i|script)>/);
  assert.match(mail.html, /a&amp;b@example\.com/);
  assert.match(mail.html, /&lt;\/script&gt;<br>fin/);
});

test("the rate limiter blocks after max, per key, until the window ends", () => {
  const limit = createRateLimiter({ max: 2, windowMs: 10_000, maxKeys: 2 });
  assert.equal(limit("a", 0), 0);
  assert.equal(limit("a", 1000), 0);
  assert.equal(limit("a", 2000), 8);
  assert.equal(limit("b", 2000), 0);
  assert.equal(limit("a", 10_000), 0);
  // Memory stays bounded: a third key drops the oldest window ("b").
  limit("c", 10_000);
  limit("b", 10_000);
  assert.equal(limit("b", 10_000), 0);
});

test("clientIp reads the address set by the platform", () => {
  assert.equal(
    clientIp(new Headers({ "x-forwarded-for": "203.0.113.1, 10.0.0.1" })),
    "203.0.113.1"
  );
  assert.equal(clientIp(new Headers()), "unknown");
});

/* Route handler, with fetch stubbed: no request ever leaves the machine. */

const realFetch = globalThis.fetch;
const realError = console.error;
let sent: { url: string; body: Record<string, unknown> }[] = [];
let logged: string[] = [];
let reply: () => Response;

beforeEach(() => {
  process.env.RESEND_API_KEY = "re_dummy";
  sent = [];
  logged = [];
  reply = () => Response.json({ id: "test" });
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    sent.push({ url: String(input), body: JSON.parse(String(init?.body)) });
    return reply();
  }) as typeof fetch;
  console.error = (...args: unknown[]) => void logged.push(args.map(String).join(" "));
});

afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realError;
});

async function post(body: unknown, ip: string) {
  const { POST } = await import("../app/api/contact/route");
  return POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "x-forwarded-for": ip },
      body: typeof body === "string" ? body : JSON.stringify(body),
    })
  );
}

test("route: a valid message is sent once, to our inbox only", async () => {
  const res = await post({ ...VALID, nom: "Marie\r\nBcc: x@example.com" }, "192.0.2.1");
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { success: true });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].url, "https://api.resend.com/emails");
  assert.notEqual(sent[0].body.to, VALID.email);
  assert.equal(sent[0].body.reply_to, VALID.email);
  assert.equal(
    sent[0].body.subject,
    "Nouveau message de Marie Bcc: x@example.com — Galerie d’essai"
  );
});

test("route: the e-mail field alone is a demo request", async () => {
  assert.equal((await post({ email: VALID.email }, "192.0.2.2")).status, 200);
  assert.equal(sent[0].body.subject, "Demande de démo — marie@example.com");
});

test("route: bad input is refused and nothing is sent", async () => {
  const ip = "192.0.2.3";
  for (const [body, status, code] of [
    ["{", 400, "invalid"],
    ["", 400, "invalid"],
    [{ ...VALID, email: "nope@" }, 400, "email"],
    [{ ...VALID, projet: "x".repeat(CONTACT_LIMITS.projet + 1) }, 400, "tooLong"],
    [{ ...VALID, projet: "x".repeat(MAX_BODY_BYTES) }, 413, "tooLong"],
  ] as const) {
    const res = await post(body, ip);
    assert.equal(res.status, status);
    assert.equal((await res.json()).code, code);
  }
  assert.equal(sent.length, 0);
});

test("route: a provider failure stays generic and logs no visitor data", async () => {
  const secret = `Invalid reply_to ${VALID.email}`;
  const failures = [
    () => Response.json({ name: "validation_error", message: secret }, { status: 422 }),
    () => {
      throw new Error(secret);
    },
  ];
  for (const failure of failures) {
    reply = failure;
    const res = await post(VALID, "192.0.2.4");
    assert.equal(res.status, 500);
    assert.doesNotMatch(await res.text(), /marie|reply_to/i);
  }
  assert.equal(logged.length, 2);
  assert.doesNotMatch(logged.join("\n"), /marie|reply_to|démo/i);
});

test("route: a missing API key gives the generic error", async () => {
  delete process.env.RESEND_API_KEY;
  const res = await post(VALID, "192.0.2.5");
  assert.equal(res.status, 500);
  assert.equal((await res.json()).code, "server");
  assert.equal(sent.length, 0);
});

test("route: the 11th request from one address gets a 429, others still pass", async () => {
  for (let i = 0; i < 10; i++) assert.equal((await post({}, "192.0.2.6")).status, 400);
  const res = await post(VALID, "192.0.2.6");
  assert.equal(res.status, 429);
  assert.ok(Number(res.headers.get("retry-after")) > 0);
  assert.equal((await post({}, "192.0.2.7")).status, 400);
  assert.equal(sent.length, 0);
});
