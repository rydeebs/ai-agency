import type { CTAContent, RelatedLink, ServicePageContent } from "@/components/landing/types";

/**
 * Service pages that apply across trades, served at the site root,
 * such as /missed-call-text-back.
 */

const servicesParent = { path: "/operations", label: "Contractors" };

const servicesCta: CTAContent = {
  headlineLine1: "See what missed calls",
  headlineLine2: "may be costing you.",
  description:
    "Enter your own call volume, booking rate, and average job value. The free calculator shows a range of revenue that may be slipping through unanswered calls, so you can decide whether text-back is worth setting up.",
  ctaLabel: "Try the free calculator",
  ctaHref: "/tools/missed-call-calculator",
};

const relatedLinks = {
  missedCallTool: {
    href: "/tools/missed-call-calculator",
    label: "Missed-Call Revenue Calculator",
    description: "Model what unanswered calls may be costing you, using your own numbers.",
  },
  missedCallsGuide: {
    href: "/resources/stop-losing-revenue-from-missed-calls",
    label: "Stop losing revenue from missed calls",
    description: "The full recovery process: text-back, routing, a callback queue, and reporting.",
  },
  hvac: {
    href: "/industries/hvac/answering-service",
    label: "HVAC answering service",
    description: "Call answering and on-call paging for heating and cooling companies.",
  },
  plumbing: {
    href: "/industries/plumbing/answering-service",
    label: "Plumbing answering service",
    description: "Call answering and emergency triage for plumbing companies.",
  },
  roofing: {
    href: "/roofing/missed-call-recovery",
    label: "Missed-call recovery for roofers",
    description: "Text-back, leak flagging, and callbacks for roofing companies.",
  },
  receptionistVsService: {
    href: "/resources/ai-receptionist-vs-answering-service",
    label: "AI receptionist vs answering service",
    description: "When to answer the call live instead of texting back.",
  },
} satisfies Record<string, RelatedLink>;

export const missedCallTextBackContent: ServicePageContent = {
  path: "/missed-call-text-back",
  meta: {
    title: "Missed Call Text Back for Contractors | NewRevGen",
    description:
      "How missed-call text-back works for contractors and service businesses, what the first text should say, and what NewRevGen sets up on your current number.",
  },
  breadcrumbLabel: "Missed-call text-back",
  parent: servicesParent,
  eyebrow: "Contractors · Missed calls",
  h1: "Missed-call text-back for contractors and service businesses",
  intro:
    "Missed-call text-back sends an automatic text to anyone who calls your business and does not reach a person. NewRevGen sets it up on the number your customers already call, writes the reply into your CRM, assigns a callback to someone on your team, and reports which missed callers were reached and booked.",
  quickAnswers: [
    {
      q: "What is missed-call text-back?",
      a: "It is an automatic text sent within moments of a call nobody answered. The text names your company, says you saw the call, and asks what the caller needs. Their reply goes to your team and your CRM, so the conversation keeps going instead of ending in a voicemail.",
    },
    {
      q: "Do I need new software or a new phone number?",
      a: "Usually not. Many business phone systems and call-tracking tools can trigger a text on a missed call, and many field-service CRMs can receive the reply. We check what your current setup can do before adding anything.",
    },
    {
      q: "What should the first text say?",
      a: "Your company name, that you missed the call, and one question the caller can answer in a few words. For example: \"Hi, this is [your company]. Sorry we missed your call. Is this about a repair, a new system, or an existing appointment?\" Skip prices and arrival times.",
    },
    {
      q: "Is missed-call text-back enough on its own?",
      a: "It buys time. It does not book the job. The text needs a named person to follow up, a reminder if nobody does, and a way to see which callers were reached. Without those, the leak moves one step later.",
    },
  ],
  sections: [
    {
      heading: "How missed-call text-back works",
      paragraphs: ["The whole loop, from an unanswered call to a booked job, looks like this:"],
      steps: [
        "A call rings out, goes to voicemail, or comes in after hours.",
        "Your phone system flags it as missed and triggers a text to the caller within a minute.",
        "The caller replies with what they need. The reply is logged against their record in your CRM.",
        "The conversation goes to the right person by time of day and request type, such as emergencies to the on-call tech and estimate requests to the office.",
        "A callback task is created with a due time. If it is not done in time, the owner gets a reminder.",
        "Each missed call ends with an outcome: reached, booked, not a fit, or no response.",
      ],
    },
    {
      heading: "What to text back, by trade",
      paragraphs: [
        "The best first text asks the one question that decides what happens next. You approve the wording, and it can change by time of day.",
      ],
      bullets: [
        "HVAC: \"Is your heat or air not working right now, or is this about a tune-up or a quote?\"",
        "Plumbing: \"Is water leaking right now? If so, reply LEAK and we will call you first.\"",
        "Roofing: \"Is this about an active leak, storm damage, or a roof estimate?\"",
        "Electrical: \"Is power out to part of your home, or is this about a project or quote?\"",
        "After hours: \"We are closed until 7 a.m. Reply with your address and what you need, and we will call you first thing. For an emergency, reply URGENT.\"",
      ],
    },
    {
      heading: "Texting rules to sort out before you turn it on",
      paragraphs: [
        "In the US, carriers expect businesses that text customers from a local number to register that number for business texting, often called A2P 10DLC registration, through their phone or texting provider. Unregistered business texts can be filtered or blocked, so we check this first.",
        "Keep messages to people who called you first, honor anyone who replies STOP, and confirm your obligations with your provider or counsel. We set up opt-out handling as part of every build.",
      ],
    },
    {
      heading: "Text-back or an AI receptionist?",
      paragraphs: [
        "Text-back reacts after a call is missed. An AI receptionist answers the call itself, asks your questions by voice, and can book a time or page the on-call tech. Text-back is quicker to set up and easy to measure, so many contractors start there.",
        "Once callbacks happen reliably, adding live answering for after-hours or peak-season calls is a natural next step. The HVAC and plumbing answering service pages linked below show how that works.",
      ],
    },
  ],
  setup: {
    heading: "What NewRevGen sets up for missed calls",
    intro:
      "We build on the phone number and CRM you already use, then test every step from an unanswered call to a logged callback.",
    items: [
      {
        title: "Text-back on your current number",
        text: "An immediate text to every caller you could not answer, during business hours and after.",
      },
      {
        title: "Texting registration check",
        text: "We confirm your number is registered for business texting, or walk you through it with your provider.",
      },
      {
        title: "Replies routed by request",
        text: "Emergencies go to the on-call person. Quotes and routine requests go to the office.",
      },
      {
        title: "Callback tasks and reminders",
        text: "Each missed call gets an owner and a due time, with a reminder to the owner if it slips.",
      },
      {
        title: "CRM logging",
        text: "Every missed call, text, and reply is recorded against the customer in ServiceTitan, Jobber, Housecall Pro, or the CRM you run.",
      },
      {
        title: "Missed-call report",
        text: "A weekly view of missed calls, how fast each one got a reply, and how many were reached and booked.",
      },
    ],
    approvalNote:
      "You approve every automated text before it goes live, and you can change the wording at any time. Opt-out requests are honored automatically.",
  },
  related: [
    relatedLinks.missedCallTool,
    relatedLinks.missedCallsGuide,
    relatedLinks.hvac,
    relatedLinks.plumbing,
    relatedLinks.roofing,
    relatedLinks.receptionistVsService,
  ],
  faq: {
    eyebrow: "FAQ",
    headline: "Questions contractors ask about text-back.",
    helperText: "Want to talk it through with a person?",
    helperLinkLabel: "Contact NewRevGen",
    items: [
      {
        q: "How fast should the text go out?",
        a: "Within a minute of the missed call. The caller may already be dialing the next company, so a text that arrives while they still have their phone in hand is the one that gets a reply.",
      },
      {
        q: "Will it text vendors, spam callers, or existing customers?",
        a: "It can skip numbers you choose, such as vendors, suppliers, and your own team. Existing customers usually still get the text, worded so it makes sense for them too.",
      },
      {
        q: "Does it work with a landline or a call-tracking number?",
        a: "It often does, because call-tracking numbers and many VoIP systems can send a missed-call event. If your system cannot, we explain the options, such as forwarding unanswered calls to a number that can text, before changing anything.",
      },
      {
        q: "What happens when the caller texts back?",
        a: "The reply lands in your CRM or a shared inbox your team already watches, and the assigned person is notified. If nobody responds in the time you set, the owner gets a reminder.",
      },
      {
        q: "How do I know it is working?",
        a: "Track each missed call to an outcome. We set up a simple weekly view of missed calls, reply rate, time to first response, and booked jobs from missed callers.",
      },
    ],
  },
  cta: servicesCta,
  service: {
    name: "Missed-call text-back for contractors",
    serviceType: "Missed-call text-back and callback tracking",
    description:
      "NewRevGen sets up missed-call text-back for contractors and service businesses on their existing number, including texting registration checks, reply routing, callback tasks and reminders, CRM logging, and a missed-call report, with owner approval of every automated message.",
    audience: "Owner-led contractors and service businesses",
  },
};
