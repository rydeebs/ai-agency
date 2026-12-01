# NewRevGen website

The public NewRevGen marketing and lead-generation website. It is a Next.js 16 App Router application using React 19, strict TypeScript, Tailwind CSS 4, and shadcn/ui conventions.

## Routes

- `/` — primary contractor and service-business landing page
- `/about` and `/contact` — company identity and contact trust routes
- `/operations` — operations-focused contractor landing page
- `/roofing` — roofing hub linking the four roofing service pages
- `/roofing/[slug]` — `ai-for-roofing-contractors`, `missed-call-recovery`, `estimate-follow-up`, and `storm-lead-response`; copy lives in `src/content/landing/roofing.ts`
- `/firms` — accounting and finance firm landing page
- `/101` — AI literacy and training landing page
- `/api/lead` — legacy lead-form endpoint; validates submissions without logging personally identifiable fields
- `/tools` — directory for the five public revenue operations tools
- `/tools/[slug]` — assessment, calculator, and website-audit experiences
- `/privacy` and `/terms` — legal routes linked from every result gate
- `/llms.txt` — agent-oriented site index and when-to-use guidance
- `/*.md` and `Accept: text/markdown` — authored Markdown representations of public pages
- `/api/tools/audit` — bounded public-page HTML audit with private-network blocking
- `/api/tools/submit` — validates and recalculates results before handing leads to Convex

## Structure

- `src/app` contains routes and metadata.
- `src/components` contains the main site's presentation components.
- `src/components/landing` contains reusable content-driven landing sections.
- `src/content/landing` contains copy and configuration for each vertical.
- `public` contains local image and video assets.
- `docs/research` preserves the original visual reverse-engineering notes.

## Commands

From the repository root:

```bash
npm run dev:website
npm run build --workspace=@newrevgen/website
npm run test --workspace=@newrevgen/website
npm run lint --workspace=@newrevgen/website
npm run typecheck --workspace=@newrevgen/website
```

The application began from an AI website-cloning template, so its hidden agent configuration and research files are retained for reference. Website-only Codex skills live in `.agents/skills`; website-only Claude skills live in `.claude/skills`. Product code lives in `src`; generated `.next` output and installed `node_modules` should not be edited.

## Lead-tool configuration

Set these values in the website deployment (for example, Vercel project environment variables):

| Variable | Purpose |
| --- | --- |
| `CRM_CONVEX_SITE_URL` | The CRM HTTP-actions origin, such as `https://example.convex.site` |
| `CONVEX_LEAD_INGEST_SECRET` | Shared bearer secret; must equal the CRM deployment's `WEBSITE_LEAD_INGEST_SECRET` |
| `RATE_LIMIT_SALT` | Optional secret used to hash request addresses for process-local abuse throttling |
| `TOOL_RESULTS_GATE_MODE` | `preview` (default) shows one useful result before the email gate and the complete report after submission; `email-only` shows no preview and delivers the complete result only by email |
| `SMTP_USER`, `SMTP_PASS` | The sending mailbox and its app password (Google Workspace by default). Used for the visitor's PDF report and the team copy, and for intake notes. `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` are optional overrides |
| `INTAKE_EMAIL_TO` | Team recipients for lead copies; defaults to `team@newrevgen.com`, comma-separated list allowed |
| `INTAKE_WEBHOOK_URL` | Optional Slack/Zapier-style webhook that also gets a short lead notification (never the PDF) |
| `REPORT_REPLY_TO` | Reply-to on the visitor's report email; defaults to `team@newrevgen.com` |
| `REPORT_DELIVERY_MODE` | Set to `outbox` to write every report email to disk instead of sending it (tests and local QA) |
| `REPORT_OUTBOX_DIR` | Outbox folder; defaults to `.report-outbox/` in the server's working directory |

### Emailed PDF reports

After the email gate, `/api/tools/submit` recalculates the result, renders a branded PDF with `@react-pdf/renderer` (`src/lib/report`), and emails it to the visitor with a short HTML message. The team gets the same PDF by email with the lead as reply-to, plus the optional webhook notification. When the CRM is configured the lead is also recorded there with `resultEmailDelivery: "website"`, so the CRM does not send its own text email; if the website could not email the visitor, the CRM sends its text result email as the fallback.

Locally, with no SMTP credentials, report emails (HTML, text, and the PDF) are written to `.report-outbox/` instead of being sent. Preview the sample report for any assessment in `npm run dev`:

- `/dev/reports/<tool-slug>` renders the PDF from fixed sample inputs
- `/dev/reports/<tool-slug>?view=email` shows the visitor email
- `/dev/reports/<tool-slug>?view=team` shows the team copy

These routes return 404 in production builds. Fonts (OFL, from Fontsource) and the logo are read from disk and listed in `outputFileTracingIncludes` in `next.config.ts`.

A submission fails closed when neither the website (SMTP) nor the CRM could deliver the report; the browser never receives the Convex URL or shared secret. The public-page audit accepts only HTTP(S), revalidates redirects and DNS, blocks private/local address ranges, limits response size and duration, and applies a process-local throttle. Add a platform-level rate limit in front of `/api/tools/*` for distributed production enforcement.

Result calculations are repeated on the server instead of trusting browser values. Only respondents who select the benchmark checkbox have the six comparable metrics saved for future aggregate reporting.
