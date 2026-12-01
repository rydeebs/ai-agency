import { buildTeamEmail, buildVisitorEmail } from "@/lib/report/email";
import { reportFilename } from "@/lib/report/model";
import { renderAssessmentReport } from "@/lib/report/render";
import { isToolSlug, sampleReportModel } from "@/lib/report/samples";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Development-only preview of the emailed assessment report, rendered from
 * fixed sample inputs. Returns 404 in production builds.
 *
 *   /dev/reports/revenue-leak-scorecard              the PDF
 *   /dev/reports/revenue-leak-scorecard?view=email   the visitor email HTML
 *   /dev/reports/revenue-leak-scorecard?view=team    the team copy text
 */
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (process.env.NODE_ENV === "production") {
    return new Response("Not found", { status: 404 });
  }
  const { slug } = await params;
  if (!isToolSlug(slug)) {
    return new Response("Unknown assessment", { status: 404 });
  }
  const model = sampleReportModel(slug);
  const view = new URL(request.url).searchParams.get("view");

  if (view === "email") {
    return new Response(buildVisitorEmail(model, { hasAttachment: true }).html, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }
  if (view === "team") {
    const team = buildTeamEmail(model, {
      email: "owner@example-roofing.com",
      websiteUrl: slug === "website-revenue-audit" ? "https://example-roofing.com" : undefined,
      benchmarkConsent: false,
      visitorDelivery: "emailed with PDF",
    });
    return new Response(`Subject: ${team.subject}\n\n${team.text}`, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const pdf = await renderAssessmentReport(model);
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${reportFilename(model)}"`,
      "Cache-Control": "no-store",
    },
  });
}
