import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";

/**
 * Shared SMTP plumbing for the website. Mail goes out through the team's own
 * mailbox (Google Workspace by default): SMTP_USER is the sending address and
 * SMTP_PASS is an app password. SMTP_HOST, SMTP_PORT, and SMTP_SECURE are
 * optional overrides.
 */
export function smtpConfigured(): boolean {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

export function createSmtpTransport() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;
  const port = Number(process.env.SMTP_PORT ?? 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.gmail.com",
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: { user, pass },
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

/** INTAKE_EMAIL_TO defaults to team@newrevgen.com and accepts a comma-separated list. */
export function teamRecipients(): string[] {
  return (process.env.INTAKE_EMAIL_TO ?? "team@newrevgen.com")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
}

export interface OutgoingAttachment {
  filename: string;
  content: Buffer;
  contentType: string;
}

export interface OutgoingMail {
  fromName: string;
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  attachments?: OutgoingAttachment[];
}

export type MailOutcome = "smtp" | "outbox" | null;

/** REPORT_DELIVERY_MODE=outbox forces the outbox even when SMTP is set (tests, local QA). */
function outboxForced(): boolean {
  return process.env.REPORT_DELIVERY_MODE === "outbox";
}

/**
 * Local outbox: when SMTP is not configured outside production, messages are
 * written to `.report-outbox/` (or REPORT_OUTBOX_DIR) instead of being sent,
 * so the full flow can be tested without credentials. Production builds use
 * it only when REPORT_DELIVERY_MODE=outbox is set explicitly.
 */
export function outboxEnabled(): boolean {
  return outboxForced() || (process.env.NODE_ENV !== "production" && !smtpConfigured());
}

function outboxDir(): string {
  return path.resolve(process.cwd(), process.env.REPORT_OUTBOX_DIR ?? ".report-outbox");
}

async function writeToOutbox(mail: OutgoingMail, label: string): Promise<void> {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const dir = path.join(outboxDir(), `${stamp}-${label.replace(/[^a-z0-9-]/gi, "-")}`);
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, "message.json"),
    JSON.stringify(
      {
        to: mail.to,
        subject: mail.subject,
        replyTo: mail.replyTo,
        attachments: mail.attachments?.map((item) => item.filename) ?? [],
      },
      null,
      2,
    ),
  );
  await writeFile(path.join(dir, "message.txt"), mail.text);
  if (mail.html) await writeFile(path.join(dir, "message.html"), mail.html);
  for (const attachment of mail.attachments ?? []) {
    await writeFile(path.join(dir, path.basename(attachment.filename)), attachment.content);
  }
  console.info("[mail] written to local outbox", { dir });
}

/**
 * Sends through SMTP when configured, writes to the local outbox in
 * development, and returns null when neither is available. Throws when SMTP
 * rejects the message. Never logs message content.
 */
export async function sendMail(mail: OutgoingMail, label: string): Promise<MailOutcome> {
  const transport = outboxForced() ? null : createSmtpTransport();
  if (transport) {
    await transport.sendMail({
      from: { name: mail.fromName, address: process.env.SMTP_USER as string },
      to: mail.to,
      subject: mail.subject,
      text: mail.text,
      ...(mail.html ? { html: mail.html } : {}),
      ...(mail.replyTo ? { replyTo: mail.replyTo } : {}),
      ...(mail.attachments ? { attachments: mail.attachments } : {}),
    });
    return "smtp";
  }
  if (outboxEnabled()) {
    await writeToOutbox(mail, label);
    return "outbox";
  }
  return null;
}
