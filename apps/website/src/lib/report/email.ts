import { bookingUrl } from "@/lib/lead-tools/calculators";
import { siteUrl } from "@/lib/seo";
import { reportDisclaimer } from "./disclaimer";
import type { ReportModel } from "./model";
import { colors } from "./theme";

export interface EmailContent {
  subject: string;
  text: string;
  html: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const fontStack = "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const headingStack = "'Darker Grotesque', 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

/** Short, branded HTML email for the visitor. The PDF carries the full report. */
export function buildVisitorEmail(model: ReportModel, options: { hasAttachment: boolean }): EmailContent {
  const { result } = model;
  // Eyebrows read as names ("revenue-system scorecard"); titles are questions.
  const toolName = model.eyebrow.charAt(0).toLowerCase() + model.eyebrow.slice(1);
  const subject = `${model.company}: your NewRevGen ${model.toolSlug === "website-revenue-audit" ? "website assessment" : "assessment"} report`;
  const attachmentLine = options.hasAttachment
    ? "Your full report is attached as a PDF, with charts, your inputs, the top findings, and a build plan: what you can fix on your own this week and what we would build for you."
    : "Your full results are below.";
  const findingsText = options.hasAttachment
    ? ""
    : `\n\n${result.findings.map((finding, index) => `${index + 1}. ${finding.title}: ${finding.description}`).join("\n")}\n\nRecommended first workflow: ${result.nextAction}`;

  const text = [
    `Hi ${model.company} team,`,
    `Thanks for completing the ${toolName}.`,
    `${result.preview.label}: ${result.preview.value} (${result.preview.context})`,
    `${result.headline}${findingsText}`,
    attachmentLine,
    `Want to walk through it together? Book a time: ${bookingUrl}`,
    `Questions? Reply to this email or write to team@newrevgen.com.`,
    `${result.disclaimer} ${reportDisclaimer}`,
    "NewRevGen · AI revenue systems for owner-led service businesses",
  ].join("\n\n");

  const findingsHtml = options.hasAttachment
    ? ""
    : `<ol style="margin:0 0 16px;padding-left:20px;color:${colors.text};font-size:14px;line-height:22px;">${result.findings
        .map((finding) => `<li style="margin-bottom:8px;"><strong style="color:${colors.ink};">${escapeHtml(finding.title)}.</strong> ${escapeHtml(finding.description)}</li>`)
        .join("")}</ol><p style="margin:0 0 16px;font-size:14px;line-height:22px;color:${colors.ink};"><strong>Recommended first workflow:</strong> ${escapeHtml(result.nextAction)}</p>`;

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${colors.bodyBg};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(`${result.preview.label}: ${result.preview.value}. Your full report is attached.`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${colors.bodyBg};">
<tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${colors.white};border-radius:16px;overflow:hidden;font-family:${fontStack};">
<tr><td style="background:${colors.dark};padding:28px 32px 30px;">
<img src="${siteUrl}/images/logo.png" width="148" height="26" alt="NewRevGen" style="display:block;border:0;width:148px;height:auto;">
<p style="margin:30px 0 8px;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${colors.lime};">${escapeHtml(model.eyebrow)}</p>
<h1 style="margin:0;font-family:${headingStack};font-size:30px;line-height:32px;font-weight:600;color:${colors.white};">${escapeHtml(result.headline)}</h1>
</td></tr>
<tr><td style="padding:28px 32px 8px;">
<p style="margin:0 0 16px;font-size:15px;line-height:24px;color:${colors.ink};">Hi ${escapeHtml(model.company)} team,</p>
<p style="margin:0 0 20px;font-size:15px;line-height:24px;color:${colors.text};">Thanks for completing the ${escapeHtml(toolName)}.${escapeHtml(attachmentLine)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${colors.lime};border-radius:12px;margin:0 0 20px;">
<tr><td style="padding:18px 20px;">
<p style="margin:0;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:${colors.dark};">${escapeHtml(result.preview.label)}</p>
<p style="margin:6px 0 2px;font-family:${headingStack};font-size:30px;line-height:32px;font-weight:700;color:${colors.dark};">${escapeHtml(result.preview.value)}</p>
<p style="margin:0;font-size:13px;line-height:20px;color:${colors.dark};">${escapeHtml(result.preview.context)}</p>
</td></tr></table>
${findingsHtml}
<p style="margin:0 0 22px;font-size:15px;line-height:24px;color:${colors.text};">If you want help with the build plan, we can walk through it with you, check the assumptions against your real numbers, and tell you which build is worth doing first.</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:${colors.dark};border-radius:8px;">
<a href="${bookingUrl}" style="display:inline-block;padding:13px 22px;font-size:15px;font-weight:700;color:${colors.white};text-decoration:none;">Book a walkthrough</a>
</td></tr></table>
<p style="margin:22px 0 0;font-size:13px;line-height:20px;color:${colors.text};">Questions? Reply to this email or write to <a href="mailto:team@newrevgen.com" style="color:${colors.ink};">team@newrevgen.com</a>.</p>
</td></tr>
<tr><td style="padding:22px 32px 28px;">
<p style="margin:0;border-top:1px solid ${colors.line};padding-top:16px;font-size:11px;line-height:17px;color:#8A8D95;">${escapeHtml(result.disclaimer)} ${escapeHtml(reportDisclaimer)}</p>
<p style="margin:12px 0 0;font-size:11px;line-height:17px;color:#8A8D95;">NewRevGen · AI revenue systems for owner-led service businesses · <a href="${siteUrl}" style="color:#8A8D95;">newrevgen.com</a></p>
</td></tr>
</table>
</td></tr></table>
</body>
</html>`;

  return { subject, text, html };
}

/** Plain-text team copy. Contains contact details, so it is emailed, never logged. */
export function buildTeamEmail(
  model: ReportModel,
  lead: { email: string; websiteUrl?: string; benchmarkConsent: boolean; visitorDelivery: string },
): { subject: string; text: string } {
  const { result } = model;
  const lines = [
    `New assessment lead from ${model.company}`,
    `Assessment: ${model.toolTitle}`,
    `Email: ${lead.email}`,
    `Company: ${model.company}`,
    ...(lead.websiteUrl ? [`Website: ${lead.websiteUrl}`] : []),
    `Benchmark consent: ${lead.benchmarkConsent ? "yes" : "no"}`,
    `Visitor report: ${lead.visitorDelivery}`,
    "",
    `Headline: ${result.headline}`,
    ...result.metrics.map((metric) => `• ${metric.label}: ${metric.value}`),
    "",
    "Top findings:",
    ...result.findings.map((finding, index) => `${index + 1}. ${finding.title} (${finding.status === "pass" ? "solid" : "needs attention"})`),
    "",
    `Recommended first workflow: ${result.nextAction}`,
    "",
    "The visitor's PDF is attached. Reply to this email to reach the lead directly.",
  ];
  return {
    subject: `Assessment lead: ${model.company} (${model.toolTitle})`,
    text: lines.join("\n"),
  };
}
