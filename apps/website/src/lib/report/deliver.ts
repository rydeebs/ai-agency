import { sendToTeam } from "@/lib/intake/deliver";
import { sendMail, type MailOutcome, type OutgoingAttachment } from "@/lib/mail/smtp";
import { buildTeamEmail, buildVisitorEmail } from "./email";
import { reportFilename, type ReportModel } from "./model";
import { renderAssessmentReport } from "./render";

export interface ReportDeliveryOutcome {
  /**
   * How the visitor's report went out: SMTP, the local dev outbox, null when
   * no mail channel is configured, or "failed" when SMTP rejected it.
   */
  visitor: MailOutcome | "failed";
  /** Whether the team copy reached at least one configured channel. */
  teamNotified: boolean;
  /** False when PDF rendering failed and a text-only email was sent instead. */
  pdfAttached: boolean;
}

/**
 * Renders the PDF, emails it to the visitor, and sends the team a copy
 * (email with the PDF, plus the optional webhook notification). Failures are
 * reported in the outcome, not thrown. Never logs contact details or answers.
 */
export async function deliverAssessmentReport(args: {
  model: ReportModel;
  email: string;
  websiteUrl?: string;
  benchmarkConsent: boolean;
}): Promise<ReportDeliveryOutcome> {
  const { model } = args;

  let attachment: OutgoingAttachment | undefined;
  try {
    const pdf = await renderAssessmentReport(model);
    attachment = { filename: reportFilename(model), content: pdf, contentType: "application/pdf" };
  } catch (reason) {
    console.error("[report] PDF render failed; sending text-only result", {
      toolSlug: model.toolSlug,
      message: reason instanceof Error ? reason.message : "Unknown error",
    });
  }

  const visitorEmail = buildVisitorEmail(model, { hasAttachment: Boolean(attachment) });
  let visitor: ReportDeliveryOutcome["visitor"];
  try {
    visitor = await sendMail(
      {
        fromName: "NewRevGen",
        to: args.email,
        subject: visitorEmail.subject,
        text: visitorEmail.text,
        html: visitorEmail.html,
        replyTo: process.env.REPORT_REPLY_TO ?? "team@newrevgen.com",
        attachments: attachment ? [attachment] : undefined,
      },
      `visitor-${model.toolSlug}`,
    );
  } catch (reason) {
    visitor = "failed";
    console.error("[report] visitor email failed", {
      toolSlug: model.toolSlug,
      message: reason instanceof Error ? reason.message : "Unknown error",
    });
  }

  const team = buildTeamEmail(model, {
    email: args.email,
    websiteUrl: args.websiteUrl,
    benchmarkConsent: args.benchmarkConsent,
    visitorDelivery:
      visitor === null || visitor === "failed"
        ? "NOT emailed by the website (CRM fallback, if configured)"
        : attachment
          ? "emailed with PDF"
          : "emailed as text (PDF render failed)",
  });
  let teamNotified = false;
  try {
    const delivery = await sendToTeam({
      subject: team.subject,
      text: team.text,
      replyTo: args.email,
      attachments: attachment ? [attachment] : undefined,
      source: "newrevgen.com/tools",
      payload: {
        kind: "assessment",
        toolSlug: model.toolSlug,
        company: model.company,
        email: args.email,
        websiteUrl: args.websiteUrl,
        headline: model.result.headline,
        preview: model.result.preview,
      },
    });
    teamNotified = delivery.ok;
  } catch (reason) {
    console.error("[report] team notification failed", {
      message: reason instanceof Error ? reason.message : "Unknown error",
    });
  }

  return { visitor, teamNotified, pdfAttached: Boolean(attachment) };
}
