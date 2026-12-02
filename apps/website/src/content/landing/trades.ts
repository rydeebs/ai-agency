import type {
  CTAContent,
  QuestionAnswer,
  RelatedLink,
  ServicePageContent,
} from "@/components/landing/types";

/**
 * Answering-service pages for individual trades, served at
 * /industries/<trade>/answering-service. Each one is a child of its industry page.
 */

const tradesCta: CTAContent = {
  headlineLine1: "See where your calls",
  headlineLine2: "are slipping away.",
  description:
    "Answer 12 quick questions about how your office handles calls, web leads, and estimates. In about 3 minutes, you will see where jobs slip between the first call and a booked visit, and which gap to fix first.",
  ctaLabel: "Take the free assessment",
  ctaHref: "/tools/revenue-leak-scorecard",
};

function tradesFaq(headline: string, items: QuestionAnswer[]) {
  return {
    eyebrow: "FAQ",
    headline,
    helperText: "Want to talk it through with a person?",
    helperLinkLabel: "Contact NewRevGen",
    items,
  };
}

const relatedLinks = {
  missedCallTool: {
    href: "/tools/missed-call-calculator",
    label: "Missed-Call Revenue Calculator",
    description: "Model what unanswered calls may be costing you, using your own numbers.",
  },
  scorecard: {
    href: "/tools/revenue-leak-scorecard",
    label: "Booked-Revenue Leak Scorecard",
    description: "Score the path from first call to booked job in about 3 minutes.",
  },
  receptionistVsService: {
    href: "/resources/ai-receptionist-vs-answering-service",
    label: "AI receptionist vs answering service",
    description: "How the two compare, and when a mix of both makes sense.",
  },
  missedCalls: {
    href: "/resources/stop-losing-revenue-from-missed-calls",
    label: "Stop losing revenue from missed calls",
    description: "A practical guide to finding and fixing missed-call leaks.",
  },
  operations: {
    href: "/operations",
    label: "Contractors and service businesses",
    description: "Our systems for HVAC, plumbing, electrical, roofing, and other trades.",
  },
} satisfies Record<string, RelatedLink>;

export const hvacAnsweringServiceContent: ServicePageContent = {
  path: "/industries/hvac/answering-service",
  meta: {
    title: "HVAC Answering Service with AI Call Triage | NewRevGen",
    description:
      "How an HVAC answering service should handle after-hours and peak-season calls, what to ask callers, and how emergencies reach your on-call tech.",
  },
  breadcrumbLabel: "Answering service",
  parent: { path: "/industries/hvac", label: "HVAC" },
  eyebrow: "HVAC · Call answering",
  h1: "HVAC answering service for after-hours and peak-season calls",
  intro:
    "An HVAC answering service picks up when your office cannot, such as after hours, on weekends, and during heat waves and cold snaps when every line is busy. NewRevGen sets up AI call answering on your current number that collects the address, equipment, and symptoms, sends real emergencies to your on-call tech, and logs every call in your field-service CRM for the morning.",
  quickAnswers: [
    {
      q: "What does an HVAC answering service do?",
      a: "It answers calls your team cannot take, collects the caller's name, address, equipment, and what is wrong, and decides what happens next using your rules. Emergencies such as no heat in freezing weather go to the on-call technician. Routine requests such as tune-ups are logged for the office to book. Every call ends up in your CRM with a next step.",
    },
    {
      q: "Is an answering service worth it for an HVAC company?",
      a: "It depends on how many calls you miss and what a booked call is worth to you. Count the unanswered calls in your phone log for a typical month, estimate how many were new customers, then apply your booking rate and average ticket. Our free Missed-Call Revenue Calculator does that math with your own numbers.",
    },
    {
      q: "AI receptionist or a live answering service for HVAC?",
      a: "A live service puts a person on the line, usually reading a script, and is billed by the minute or by the call. An AI receptionist answers every call at once, even when ten come in together, and writes the details straight into your CRM. Many HVAC companies use AI for overflow and after hours, with a clear handoff to a person for anything sensitive.",
    },
    {
      q: "What drives the cost of an HVAC answering service?",
      a: "Call volume, how long calls run, whether it books appointments or only takes messages, after-hours coverage, and how much it has to connect to your CRM and dispatch board. NewRevGen scopes the setup after a short call, so the price reflects your call volume and the tools you already run.",
    },
  ],
  sections: [
    {
      heading: "Why HVAC calls are hard to answer",
      paragraphs: [
        "HVAC demand arrives in spikes. The first hot week of summer or the first hard freeze can bring a wave of calls in a single day, and many of them come in after the office closes. Techs are in attics and on rooftops, the dispatcher is on another line, and a homeowner with no cooling calls the next company on the list.",
        "A generic answering service helps only if it can tell a no-heat call in January from a request for a spring tune-up. Without that, your on-call tech gets woken up for routine work, or a real emergency waits until morning.",
      ],
    },
    {
      heading: "What a good HVAC answering service asks on every call",
      paragraphs: [
        "The questions decide whether the morning crew can act on the call without calling back to ask again.",
      ],
      bullets: [
        "Name, callback number, and the service address.",
        "New customer or existing customer, and whether they have a maintenance agreement.",
        "Heating or cooling, and what the system is doing: not running, blowing warm air, short cycling, leaking, or making noise.",
        "Equipment type and rough age if the caller knows it.",
        "Whether anyone in the home is at risk from the heat or cold, such as infants, older adults, or someone with a medical condition.",
        "The best time to reach them and whether a text is fine.",
      ],
    },
    {
      heading: "How emergencies should reach your on-call tech",
      paragraphs: [
        "You set the rules once, and the system follows them on every call. A typical setup looks like this:",
      ],
      steps: [
        "Safety first. A caller who reports a gas smell or a carbon monoxide alarm is told to leave the home and call the gas utility or 911, then the call is flagged for your on-call tech.",
        "No heat or no cooling during extreme temperatures, or when someone vulnerable is in the home, pages the on-call tech with the address and details.",
        "Everything else, such as noises, tune-ups, quotes, and thermostat questions, is logged in the CRM for the office to book first thing.",
        "If the on-call tech does not acknowledge the page within the time you choose, the system tries the backup and then the owner.",
        "The caller gets a text confirming what happens next, so they are not left wondering whether anyone got the message.",
      ],
    },
    {
      heading: "AI, a live service, or both?",
      paragraphs: [
        "A live answering service is a good fit if your callers expect a human voice for every call and your volume is steady. An AI receptionist is a better fit for sudden surges, because it never puts a caller on hold, and for after-hours calls that need to be triaged and logged the same way every time.",
        "Many HVAC companies end up with a mix. AI answers overflow and after-hours calls, and anything it cannot handle goes to a person. Whichever you choose, the details belong in your CRM.",
      ],
    },
  ],
  setup: {
    heading: "What NewRevGen sets up for HVAC calls",
    intro:
      "We build on the phone number and field-service CRM you already use, then test the whole path from ringing phone to a booked visit or a paged tech.",
    items: [
      {
        title: "AI call answering on your number",
        text: "Answers after-hours and overflow calls, collects the details above, and sounds like your company.",
      },
      {
        title: "Emergency triage rules",
        text: "Your definition of an emergency, written into the call flow, with gas and CO safety steps first.",
      },
      {
        title: "On-call paging and escalation",
        text: "Emergencies page the on-call tech, and unacknowledged pages move to a backup and then the owner.",
      },
      {
        title: "Missed-call text-back",
        text: "Anyone who hangs up before reaching anyone gets a text right away asking what they need.",
      },
      {
        title: "CRM logging",
        text: "Every call, transcript, and reply is logged against the customer in ServiceTitan, Housecall Pro, FieldEdge, or the CRM you run.",
      },
      {
        title: "Morning call report",
        text: "One list of overnight calls, what each caller needed, and which ones still need a callback.",
      },
    ],
    approvalNote:
      "You approve the call script, the emergency rules, and every automated text before anything goes live, and you can change them at any time.",
  },
  related: [
    relatedLinks.missedCallTool,
    {
      href: "/industries/hvac",
      label: "AI for HVAC contractors",
      description: "After-hours intake, estimate follow-up, and maintenance agreement renewals.",
    },
    relatedLinks.receptionistVsService,
    relatedLinks.missedCalls,
    relatedLinks.scorecard,
    relatedLinks.operations,
  ],
  faq: tradesFaq("Questions HVAC owners ask us.", [
    {
      q: "Can the answering service book appointments in my CRM?",
      a: "Yes, when your CRM allows it. Many field-service CRMs can take a booking or a job request from outside. If yours cannot, calls are logged as leads with every detail so your office can book them in one step.",
    },
    {
      q: "Do I need a new phone number?",
      a: "Usually not. Calls can forward to the AI receptionist when nobody answers or after hours, so customers keep calling the number they already know. If your phone system cannot do that, we explain the options before changing anything.",
    },
    {
      q: "Will it handle a surge during a heat wave?",
      a: "Yes. An AI receptionist answers every call at once, so a spike in calls does not mean callers on hold or a full voicemail box. The office sees the calls sorted by urgency instead of in the order they came in.",
    },
    {
      q: "What happens if a caller wants a person?",
      a: "It hands off. You choose where: the on-call tech for emergencies, a message for the office for everything else, or a live answering service if you keep one for that.",
    },
    {
      q: "How do I know it is working?",
      a: "You get a simple view of calls answered, emergencies paged, callbacks completed, and visits booked from after-hours calls, pulled from your phone system and CRM.",
    },
  ]),
  cta: tradesCta,
  service: {
    name: "HVAC answering service",
    serviceType: "AI call answering and triage for HVAC contractors",
    description:
      "NewRevGen sets up AI call answering for HVAC contractors on their existing number, including after-hours and overflow call intake, emergency triage and on-call paging, missed-call text-back, and logging in their field-service CRM, with owner approval of scripts and rules.",
    audience: "Owner-led HVAC contractors",
  },
};

export const tradeAnsweringServicePages: ServicePageContent[] = [hvacAnsweringServiceContent];

export function getTradeAnsweringServicePage(industrySlug: string) {
  return tradeAnsweringServicePages.find(
    (page) => page.path === `/industries/${industrySlug}/answering-service`,
  );
}
