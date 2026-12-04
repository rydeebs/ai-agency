import { NextResponse } from "next/server";
import { clientKey, consumeRateLimit } from "@/lib/lead-tools/rate-limit";
import { sendMail, teamRecipients } from "@/lib/mail/smtp";

export const runtime = "nodejs";

/**
 * Lead form on /automationagent (the field-to-CRM agent demo page).
 * Emails each validated lead to the team inbox through the site's SMTP
 * settings. Nothing is stored, and message content is never logged.
 */

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const crmOptions = new Set([
  "AccuLynx", "JobNimbus", "Leap", "Roofr", "ServiceTitan", "Jobber", "Housecall Pro",
  "HubSpot", "Salesforce", "Pipedrive", "GoHighLevel", "Other", "No CRM yet",
]);
const teamSizes = new Set(["1–3", "4–10", "11–25", "26–50", "50+"]);

interface AgentLead {
  name: string;
  email: string;
  company: string;
  phone: string;
  crm: string;
  pms: string;
  message: string;
  cta: string;
}

/** A visitor-correctable input problem; its message is safe to return. */
class InputError extends Error {}

function text(value: unknown, max: number, singleLine = true): string {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") throw new InputError("Invalid submission.");
  const trimmed = value.trim().slice(0, max);
  return singleLine ? trimmed.replace(/[\r\n]+/g, " ") : trimmed;
}

function parseLead(body: Record<string, unknown>): AgentLead {
  const lead: AgentLead = {
    name: text(body.name, 120),
    email: text(body.email, 254).toLowerCase(),
    company: text(body.company, 120),
    phone: text(body.phone, 40),
    crm: text(body.crm, 40),
    pms: text(body.pms, 10),
    message: text(body.message, 2000, false),
    cta: text(body.cta, 80),
  };
  if (!lead.name || !lead.company || !emailPattern.test(lead.email)) {
    throw new InputError("Please fill in the required fields.");
  }
  if (!crmOptions.has(lead.crm) || !teamSizes.has(lead.pms)) {
    throw new InputError("Please choose your CRM and team size.");
  }
  return lead;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export async function POST(request: Request) {
  const rate = consumeRateLimit({
    namespace: "automation-agent-lead",
    key: clientKey(request),
    limit: 5,
    windowMs: 60 * 60 * 1000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } },
    );
  }

  let lead: AgentLead;
  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
    // Honeypot: bots fill the hidden field; report success and drop it.
    if (typeof body.website_confirm === "string" && body.website_confirm.length > 0) {
      return NextResponse.json({ ok: true });
    }
    lead = parseLead(body);
  } catch (error) {
    const message = error instanceof InputError ? error.message : "Invalid submission.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const body = [
    "New lead from newrevgen.com/automationagent.",
    "",
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Company: ${lead.company}`,
    `Phone: ${lead.phone || "(not given)"}`,
    `CRM: ${lead.crm}`,
    `Project managers: ${lead.pms}`,
    `Button clicked: ${lead.cta || "(unknown)"}`,
    "",
    "Message:",
    lead.message || "(none)",
  ].join("\n");

  try {
    const outcome = await sendMail(
      {
        fromName: "NewRevGen automation agent page",
        to: teamRecipients(),
        replyTo: lead.email,
        subject: `Automation agent lead: ${lead.company} (${lead.crm}, ${lead.pms} PMs)`,
        text: body,
      },
      "automation-agent-lead",
    );
    if (!outcome) {
      console.error("[automation-agent-lead] no mail channel configured");
      return NextResponse.json({ error: "The form is not available right now." }, { status: 503 });
    }
    console.info("[automation-agent-lead] delivered", { channel: outcome, crm: lead.crm, pms: lead.pms });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[automation-agent-lead] send failed", {
      message: error instanceof Error ? error.message : "Unknown error",
    });
    return NextResponse.json({ error: "Could not send. Please try again." }, { status: 502 });
  }
}
