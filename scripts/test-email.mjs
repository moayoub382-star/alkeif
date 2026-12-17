// End-to-end test of the form → email path, with no real mail account.
//
//   npm run build && npm run test:email
//
// Starts a local SMTP catcher, runs the production server against it, posts
// to each form API and checks what actually arrived. Then checks the two
// failure modes: SMTP server down, and email env vars missing. Nothing is
// sent over the internet.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { SMTPServer } from "smtp-server";
import { simpleParser } from "mailparser";

const NEXT_BIN = createRequire(import.meta.url).resolve("next/dist/bin/next");
const stopped = new WeakSet();

const SMTP_PORT = 2525;
const NOTIFY = "staff@alkeif.test";
const FROM = "ALKEIF Website <site@alkeif.test>";
const GUEST = "guest@example.org";
const XSS = `<script>alert("x")</script><img src=x onerror=alert(1)>`;

const received = [];
let failures = 0;
const check = (ok, label) => {
  console.log(`${ok ? "✓" : "✗"} ${label}`);
  if (!ok) failures++;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function startSmtp() {
  const server = new SMTPServer({
    authOptional: false,
    allowInsecureAuth: true,
    disabledCommands: ["STARTTLS"],
    onAuth: (auth, _session, cb) =>
      auth.username === "test-user" && auth.password === "test-pass" ? cb(null, { user: "test" }) : cb(new Error("bad auth")),
    onData: (stream, _session, cb) => {
      simpleParser(stream)
        .then((mail) => {
          received.push(mail);
          cb();
        })
        .catch(cb);
    },
  });
  return new Promise((resolve) => server.listen(SMTP_PORT, "127.0.0.1", () => resolve(server)));
}

function startNext(port, env) {
  let log = "";
  // Run Next's CLI with this same node binary — no npx/shell wrapper, so
  // killing `child` really stops the server (on Windows, killing an npx
  // wrapper leaves the server running and holding the port).
  const child = spawn(process.execPath, [NEXT_BIN, "start", "-H", "127.0.0.1", "-p", String(port)], {
    env: { ...process.env, ...env },
  });
  child.on("exit", (code) => {
    if (code && code !== 0 && !stopped.has(child)) console.error(`next start on ${port} exited with ${code}:\n${log}`);
  });
  child.stdout.on("data", (d) => (log += d));
  child.stderr.on("data", (d) => (log += d));
  return { child, getLog: () => log };
}

function stopNext(child) {
  stopped.add(child);
  child.kill();
}

async function waitFor(url) {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      /* not up yet */
    }
    await sleep(1000);
  }
  throw new Error(`server at ${url} did not start`);
}

let ipCounter = 1;
async function post(base, path, body) {
  const res = await fetch(base + path, {
    method: "POST",
    headers: { "content-type": "application/json", "x-real-ip": `10.9.0.${ipCounter++}` },
    body: JSON.stringify(body),
  });
  return { status: res.status, json: await res.json().catch(() => null) };
}

const nextWeek = new Date(Date.now() + 7 * 86400_000).toISOString().slice(0, 10);
const reservation = { date: nextWeek, time: "21:00", partySize: 4, name: `Sam ${XSS}`, phone: "+1 702 555 0100", email: GUEST, notes: `Window seat please\n${XSS}`, locale: "en" };
const contact = { name: "Lina", email: GUEST, phone: "", subject: "General", message: `Hello!\n${XSS}`, locale: "en" };
const privateDining = { name: "Omar", company: "Acme", email: GUEST, phone: "7025550101", eventType: "Birthday", preferredDate: "Flexible", guestCount: "20", budget: "", details: XSS, contactMethod: "Email", locale: "en" };

const smtpEnv = {
  TRUSTED_IP_HEADER: "x-real-ip",
  SMTP_HOST: "127.0.0.1",
  SMTP_PORT: String(SMTP_PORT),
  SMTP_SECURE: "false",
  SMTP_USER: "test-user",
  SMTP_PASS: "test-pass",
  EMAIL_FROM: FROM,
  NOTIFY_EMAIL: NOTIFY,
};

// ── 1. Happy path against the local SMTP catcher ───────────────────────────
const smtp = await startSmtp();
const A = "http://127.0.0.1:3101";
const serverA = startNext(3101, smtpEnv);
try {
  await waitFor(`${A}/en`);
  console.log("\n— Sending through local SMTP —");

  for (const [label, path, body] of [
    ["reservation", "/api/reservations", reservation],
    ["contact", "/api/contact", contact],
    ["private-dining", "/api/private-dining", privateDining],
  ]) {
    const before = received.length;
    const r = await post(A, path, body);
    check(r.status === 200, `${label}: API answered 200 (got ${r.status} ${JSON.stringify(r.json)})`);
    await sleep(300);
    const mail = received[before];
    check(received.length === before + 1, `${label}: exactly one email arrived`);
    if (!mail) continue;
    if (label === "reservation") check(r.json.status === "pending" && mail.text.includes(r.json.confirmationNumber), "pending request ID matches inbox");
    if (label === "private-dining") check(mail.text.includes(r.json.referenceNumber), "event reference matches inbox");
    check(mail.to?.text === NOTIFY, `${label}: sent to NOTIFY_EMAIL`);
    check(mail.replyTo?.value?.[0]?.address === GUEST, `${label}: Reply-To is the guest`);
    check(mail.from?.text?.includes("site@alkeif.test"), `${label}: From is EMAIL_FROM`);
    check(!mail.html.includes("<script>") && !/<img[^>]*onerror/i.test(mail.html), `${label}: HTML contains no raw guest markup`);
    check(mail.html.includes("&lt;script&gt;"), `${label}: guest markup is escaped in HTML`);
    check(!/[\r\n]/.test(mail.subject), `${label}: subject is a single line`);
    console.log(`    subject: ${mail.subject}`);
  }

  console.log("\n— Honeypot —");
  const before = received.length;
  for (const headers of [
    { "content-type": "text/plain" },
    { "content-type": "application/json", "sec-fetch-site": "cross-site" },
  ]) {
    const response = await fetch(A + "/api/contact", {
      method: "POST", headers, body: JSON.stringify(contact),
    });
    check(response.status === 400 && received.length === before, "unsafe submission refused");
  }
  for (const [path, body, status] of [
    ["/api/contact", { ...contact, phone: "invalid" }, 422],
    ["/api/contact", { ...contact, email: "a,b@example.org" }, 422],
    ["/api/contact", { ...contact, subject: "unknown" }, 422],
    ["/api/contact", { ...contact, message: "x".repeat(50000) }, 400],
    ["/api/private-dining", { ...privateDining, preferredDate: "2001-01-01" }, 422],
    ["/api/private-dining", { ...privateDining, guestCount: -1 }, 400],
    ["/api/reservations", { ...reservation, time: "08:00" }, 422],
    ["/api/reservations", { ...reservation, partySize: 13 }, 400],
    ["/api/reservations", { ...reservation, date: "2001-01-01" }, 422],
  ]) {
    const response = await post(A, path, body);
    check(response.status === status && received.length === before, path + " rejects invalid input without sending (" + status + ")");
  }
  for (let i = 0; i < 6; i++) {
    const response = await fetch(A + "/api/contact", {
      method: "POST", headers: { "content-type": "application/json", "x-real-ip": "192.0.2.10" }, body: "{}",
    });
    check(response.status === (i < 5 ? 422 : 429), "rate limit attempt " + (i + 1));
  }
  const hp = await post(A, "/api/contact", { ...contact, website: "http://spam.example" });
  await sleep(300);
  check(hp.status === 200 && received.length === before, "filled honeypot: fake 200 and no email sent");

  console.log("\n— SMTP server down —");
  await new Promise((r) => smtp.close(r));
  const down = await post(A, "/api/contact", contact);
  check(down.status === 500, `contact with SMTP down → 500 (got ${down.status})`);
  check((down.json?.error ?? "").includes("(702) 640-9999"), "error message gives the guest the phone number to call");
  await sleep(300);
  check(/\[email\] contact: NOT SENT — SMTP error/.test(serverA.getLog()), "server log records the SMTP failure");
} finally {
  stopNext(serverA.child);
}

// ── 2. Missing configuration ────────────────────────────────────────────────
const B = "http://127.0.0.1:3102";
const blankEnv = Object.fromEntries(Object.keys(smtpEnv).map((k) => [k, ""]));
const serverB = startNext(3102, blankEnv);
try {
  await waitFor(`${B}/en`);
  console.log("\n— Email env vars missing —");
  const r = await post(B, "/api/reservations", reservation);
  check(r.status === 500, `reservation with no SMTP config → 500, never a fake success (got ${r.status})`);
  await sleep(300);
  check(/\[email\] reservation: NOT SENT — Email is not configured: missing environment variable\(s\) SMTP_HOST/.test(serverB.getLog()), "server log names the missing variables");
} finally {
  stopNext(serverB.child);
}

console.log(failures === 0 ? "\nAll email checks passed." : `\n${failures} check(s) FAILED.`);
process.exit(failures === 0 ? 0 : 1);
