# Remodeling industry page and texting consent resource

Date: 2026-12-14

Status: Accepted

## Context

The marketing site already had industry pages for HVAC, plumbing, electrical, and other trades, plus answer-format resources under `/resources`. Remodeling was named in ICP and roofing copy but had no dedicated money page. Buyers evaluating missed-call text-back and AI calling also lacked a plain-English page on consent, opt-outs, A2P 10DLC, and AI voice rules, so those questions either went unanswered or sat inside short asides on money pages.

## Decision

- Add `/industries/remodeling` as a typed `Industry` entry in `apps/website/src/content/industries.ts`, rendered by the existing `/industries/[slug]` route with Service, FAQPage, and BreadcrumbList JSON-LD. Angle: estimate follow-up and design consult scheduling for owner-led remodelers (kitchens, baths, additions), plus fast inquiry response and missed-call recovery.
- Add `/resources/texting-ai-calls-consent-rules` as a typed `Resource` entry in `apps/website/src/content/resources.ts`, with Article, FAQPage, and BreadcrumbList JSON-LD. Angle: a contractor checklist citing verified FCC, FTC, CTIA, and The Campaign Registry sources, with an explicit not-legal-advice callout and no invented fines or case outcomes.
- Wire both pages through the existing `siteRoutes` inventory so sitemap.xml, llms.txt, Markdown alternates, and the industries hub stay in sync. Link remodeling from the footer Industries column. Link the consent resource from `/missed-call-text-back`, `/roofing/missed-call-recovery`, and related resource FAQs.

## Alternatives considered

- A standalone `/remodeling` hub like `/roofing`: deferred. Remodeling does not yet have multiple search-intent child pages, so the shared industries template is enough.
- Putting consent copy only on money pages: rejected. Buyers search those questions directly, and a dedicated resource keeps legal framing and citations out of conversion pages while still linking both ways.

## Consequences

- New industry and resource pages follow the same content-object pattern as HVAC and existing guides, so HTML, Markdown, and JSON-LD cannot drift apart.
- Copy must keep the site dash rule (no en or em dashes), avoid fake stats or testimonials, and only cite primary sources that resolve.
- `tests/agent-readiness.test.mjs` includes both new paths in `publicPages`.

## Revisit when

- Remodeling needs its own multi-page hub (for example separate consult-booking and estimate-follow-up intents).
- Messaging or AI-voice rules change enough that the consent resource needs a dated revision beyond a normal content update.
