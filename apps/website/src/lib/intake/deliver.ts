import { randomUUID } from "node:crypto";
import { sendMail, teamRecipients, type OutgoingAttachment } from "@/lib/mail/smtp";
import { formatIntake, type IntakeSubmission } from "./schema";

export type DeliveryResult =
  | { ok: true; submissionId: string }
  | { ok: false; reason: "not_configured" | "failed" };

export interface TeamMessage {
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  /** Email only; attachments are never forwarded to the webhook. */
  attachments?: OutgoingAttachment[];
  source: string;
  payload: Record<string, unknown>;
}

/**
 * Email through the team's own mailbox over SMTP (see `@/lib/mail/smtp`:
 * SMTP_USER + SMTP_PASS). INTAKE_EMAIL_TO defaults to team@newrevgen.com and
 * accepts a comma-separated list. In development without SMTP the message is
 * written to the local outbox instead.
 */
async function sendEmail(message: TeamMessage): Promise<boolean | null> {
  const outcome = await sendMail(
    {
      fromName: "NewRevGen website",
      to: teamRecipients(),
      subject: message.subject,
      text: message.text,
      html: message.html,
      replyTo: message.replyTo,
      attachments: message.attachments,
    },
    `team-${message.source}`,
  );
  return outcome === null ? null : true;
}

/** Slack/Zapier/Make-style webhook; body carries a Slack-compatible `text`. */
async function sendWebhook(message: TeamMessage, submissionId: string): Promise<boolean | null> {
  const webhookUrl = process.env.INTAKE_WEBHOOK_URL;
  if (!webhookUrl) return null;
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.INTAKE_WEBHOOK_SECRET) {
    headers.Authorization = `Bearer ${process.env.INTAKE_WEBHOOK_SECRET}`;
  }
  const response = await fetch(webhookUrl, {
    method: "POST",
    signal: AbortSignal.timeout(10_000),
    headers,
    body: JSON.stringify({
      text: `${message.subject}\n\n${message.text}`,
      submissionId,
      source: message.source,
      receivedAt: new Date().toISOString(),
      ...message.payload,
    }),
  });
  if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
  return true;
}

/**
 * Sends a message to the team by every configured channel (email and/or
 * webhook). Succeeds when at least one channel accepts it. Never logs the
 * content: it contains contact details.
 */
export async function sendToTeam(message: TeamMessage): Promise<DeliveryResult> {
  const submissionId = randomUUID();
  const outcomes = await Promise.allSettled([
    sendEmail(message),
    sendWebhook(message, submissionId),
  ]);
  const configured = outcomes.filter((o) => !(o.status === "fulfilled" && o.value === null));
  if (configured.length === 0) {
    console.warn("[intake] delivery not configured; set SMTP_USER + SMTP_PASS and/or INTAKE_WEBHOOK_URL");
    return { ok: false, reason: "not_configured" };
  }
  outcomes.forEach((o, i) => {
    if (o.status === "rejected") {
      console.error("[intake] delivery channel failed", {
        submissionId,
        channel: i === 0 ? "email" : "webhook",
        message: o.reason instanceof Error ? o.reason.message : "Unknown error",
      });
    }
  });
  const delivered = outcomes.some((o) => o.status === "fulfilled" && o.value === true);
  if (!delivered) return { ok: false, reason: "failed" };
  console.info("[intake] delivered", { submissionId, source: message.source });
  return { ok: true, submissionId };
}

export async function deliverIntake(
  intake: IntakeSubmission,
  extra: { source: string; transcript?: string },
): Promise<DeliveryResult> {
  const summary = formatIntake(intake);
  return sendToTeam({
    subject: `New intake: ${intake.company} (${intake.name})`,
    text: extra.transcript
      ? `${summary}\n\n--- Conversation ---\n${extra.transcript}`
      : summary,
    replyTo: intake.email,
    source: extra.source,
    payload: { intake, transcript: extra.transcript },
  });
}

/** Notes from a conversation where the visitor never shared contact details. */
export async function deliverAnonymousNotes(extra: {
  source: string;
  transcript: string;
}): Promise<DeliveryResult> {
  return sendToTeam({
    subject: "Website conversation (no contact details left)",
    text: `The visitor ended the conversation without sharing contact details.\n\n--- Conversation ---\n${extra.transcript}`,
    source: extra.source,
    payload: { transcript: extra.transcript },
  });
}
