// End-to-end checks for the emailed assessment PDF. Runs against the
// production build (`npm run build` first) with REPORT_DELIVERY_MODE=outbox,
// so every email the server would send is written to a temp folder instead.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { after, before, test } from "node:test";

const websiteRoot = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const nextBin = path.resolve(websiteRoot, "../../node_modules/next/dist/bin/next");

const submissions = {
  "revenue-leak-scorecard": {
    monthlyLeads: 150,
    missedCallHandling: "0.3",
    averageJobValue: 4500,
    responseTime: "0.4",
    openEstimateCount: 28,
    openEstimateValue: 185000,
    followUpCadence: "0.35",
    crmCompleteness: "0.6",
    afterHoursCoverage: "0",
    opportunityOwnership: "0.5",
    sourceTracking: "0.75",
    ownerIndependence: "0.35",
  },
  "missed-call-calculator": {
    callsPerMonth: 420,
    missedCallPercentage: 22,
    salesOpportunityPercentage: 45,
    bookingRate: 35,
    averageJobValue: 3500,
    grossMarginRange: "25-35",
  },
  "estimate-follow-up-gap": {
    estimatesPerMonth: 40,
    averageEstimateSize: 6800,
    currentCloseRate: 32,
    open7To13: 9,
    open14To29: 12,
    open30Plus: 15,
    followUpCount: "0.35",
    ownerAndNextAction: false,
  },
  "seller-independence-check": {
    missedCallRecovery: "0.35",
    estimateFollowUp: "0.7",
    afterHoursRouting: "0",
    crmOwnership: "0.7",
    processDocumentation: "0.35",
    credentialDocumentation: "0",
    exceptionHandling: "0.35",
    managementReporting: "0.7",
  },
};

let baseUrl;
let server;
let serverOutput = "";
let outbox;

async function availablePort() {
  const socket = net.createServer();
  socket.listen(0, "127.0.0.1");
  await once(socket, "listening");
  const { port } = socket.address();
  socket.close();
  await once(socket, "close");
  return port;
}

async function waitForServer(url) {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error(`Next.js exited before startup:\n${serverOutput}`);
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      // Not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Timed out waiting for Next.js:\n${serverOutput}`);
}

function submit(body, ip) {
  return fetch(`${baseUrl}/api/tools/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Forwarded-For": ip },
    body: JSON.stringify(body),
  });
}

async function outboxMessages() {
  const dirs = await readdir(outbox).catch(() => []);
  return Promise.all(
    dirs.sort().map(async (dir) => {
      const folder = path.join(outbox, dir);
      const files = await readdir(folder);
      const meta = JSON.parse(await readFile(path.join(folder, "message.json"), "utf8"));
      const html = files.includes("message.html") ? await readFile(path.join(folder, "message.html"), "utf8") : "";
      const text = await readFile(path.join(folder, "message.txt"), "utf8");
      const pdfs = await Promise.all(
        files.filter((file) => file.endsWith(".pdf")).map((file) => readFile(path.join(folder, file))),
      );
      return { dir, meta, html, text, pdfs };
    }),
  );
}

before(async () => {
  outbox = await mkdtemp(path.join(os.tmpdir(), "nrg-report-outbox-"));
  const port = await availablePort();
  baseUrl = `http://127.0.0.1:${port}`;
  const env = {
    ...process.env,
    NEXT_TELEMETRY_DISABLED: "1",
    REPORT_DELIVERY_MODE: "outbox",
    REPORT_OUTBOX_DIR: outbox,
  };
  // Keep the test hermetic: never reach a real CRM, SMTP server, or webhook.
  for (const key of ["CRM_CONVEX_SITE_URL", "CONVEX_LEAD_INGEST_SECRET", "SMTP_USER", "SMTP_PASS", "INTAKE_WEBHOOK_URL"]) {
    delete env[key];
  }
  server = spawn(process.execPath, [nextBin, "start", "--hostname", "127.0.0.1", "--port", String(port)], {
    cwd: websiteRoot,
    env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  server.stdout.on("data", (chunk) => (serverOutput += chunk));
  server.stderr.on("data", (chunk) => (serverOutput += chunk));
  await waitForServer(baseUrl);
});

after(async () => {
  if (server && server.exitCode === null) {
    server.kill("SIGTERM");
    await once(server, "exit");
  }
  if (outbox) await rm(outbox, { recursive: true, force: true });
});

test("each calculator emails the visitor a branded PDF and the team a copy", async () => {
  let ip = 1;
  for (const [toolSlug, answers] of Object.entries(submissions)) {
    const before = (await outboxMessages()).length;
    const response = await submit(
      { toolSlug, answers, email: `owner+${toolSlug}@example.com`, company: "Example Roofing Co.", benchmarkConsent: false },
      `198.51.100.${ip++}`,
    );
    assert.equal(response.status, 200, `${toolSlug}: ${await response.clone().text()}`);
    const body = await response.json();
    assert.equal(body.result.toolSlug, toolSlug);
    assert.ok(body.result.visuals, `${toolSlug} result carries chart data`);

    const messages = (await outboxMessages()).slice(before);
    const visitor = messages.find((message) => message.meta.to === `owner+${toolSlug}@example.com`);
    const team = messages.find((message) => message.dir.includes("team-"));
    assert.ok(visitor, `${toolSlug}: visitor email written`);
    assert.ok(team, `${toolSlug}: team copy written`);

    // The visitor email is short branded HTML with the PDF attached.
    assert.equal(visitor.pdfs.length, 1);
    assert.match(visitor.meta.attachments[0], /^NewRevGen-.+-Example-Roofing-Co\.pdf$/);
    assert.match(visitor.html, /Book a walkthrough/);
    assert.match(visitor.html, /not a guarantee of revenue, savings, valuation, or performance/);
    assert.doesNotMatch(visitor.html + visitor.text, /[–—]/, "no en or em dashes in email copy");

    const pdf = visitor.pdfs[0];
    assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
    const raw = pdf.toString("latin1");
    const pages = raw.match(/\/Type\s*\/Page\b/g) ?? [];
    assert.ok(pages.length >= 2 && pages.length <= 4, `${toolSlug}: ${pages.length} pages`);
    assert.match(raw, /DarkerGrotesque/, "heading font embedded");
    assert.match(raw, /DMSans/, "body font embedded");
    assert.match(raw, /calendar\.app\.google/, "booking link present");

    // The team gets the same PDF, with the lead's address as reply-to.
    assert.equal(team.meta.replyTo, `owner+${toolSlug}@example.com`);
    assert.equal(team.pdfs.length, 1);
    assert.match(team.text, /Assessment:/);
  }
});

test("invalid answers are rejected with a 400 and nothing is emailed", async () => {
  const before = (await outboxMessages()).length;
  const response = await submit(
    {
      toolSlug: "missed-call-calculator",
      answers: { ...submissions["missed-call-calculator"], callsPerMonth: -5 },
      email: "owner@example.com",
      company: "Example Roofing Co.",
    },
    "198.51.100.50",
  );
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /Check the answer/);
  assert.equal((await outboxMessages()).length, before);
});

test("the honeypot short-circuits without sending email", async () => {
  const before = (await outboxMessages()).length;
  const response = await submit(
    {
      toolSlug: "missed-call-calculator",
      answers: submissions["missed-call-calculator"],
      email: "owner@example.com",
      company: "Example Roofing Co.",
      website_confirm: "https://spam.example",
    },
    "198.51.100.51",
  );
  assert.equal(response.status, 200);
  assert.equal((await outboxMessages()).length, before);
});

test("the sample report preview route is not served in production", async () => {
  const response = await fetch(`${baseUrl}/dev/reports/revenue-leak-scorecard`);
  assert.equal(response.status, 404);
});
