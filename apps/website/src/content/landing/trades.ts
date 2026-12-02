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
  contractorHub: {
    href: "/answering-service-for-contractors",
    label: "Answering service for contractors",
    description: "How call answering works across trades, from roofing to electrical.",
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
    relatedLinks.contractorHub,
    {
      href: "/industries/plumbing/answering-service",
      label: "Plumbing answering service",
      description: "Call answering and emergency triage for plumbing companies.",
    },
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

export const plumbingAnsweringServiceContent: ServicePageContent = {
  path: "/industries/plumbing/answering-service",
  meta: {
    title: "Plumbing Answering Service with AI Call Triage | NewRevGen",
    description:
      "How a plumbing answering service should sort active leaks and backups from routine work, what to ask every caller, and what NewRevGen sets up.",
  },
  breadcrumbLabel: "Answering service",
  parent: { path: "/industries/plumbing", label: "Plumbing" },
  eyebrow: "Plumbing · Call answering",
  h1: "Plumbing answering service that sorts emergencies from routine calls",
  intro:
    "A plumbing answering service picks up when your office cannot, such as after hours, on weekends, and when every plumber is under a sink. NewRevGen sets up AI call answering on your current number that asks whether water is still running, routes burst pipes and sewage backups to your on-call plumber, books routine work, and logs every call in your field-service CRM.",
  quickAnswers: [
    {
      q: "What does a plumbing answering service do?",
      a: "It answers the calls your team cannot take, collects the address and what is happening, and follows your rules for what comes next. Active leaks, burst pipes, sewage backups, and no water go to the on-call plumber. Dripping faucets, running toilets, and estimate requests are logged or booked for the office. Every call lands in your CRM with a next step.",
    },
    {
      q: "Is an AI answering service worth it for a plumbing company?",
      a: "It is worth it when you are losing calls you would have booked. Pull a month of call logs, count the calls nobody answered, estimate how many were new jobs, and apply your booking rate and average ticket. Our free Missed-Call Revenue Calculator runs that math with your own numbers, so you can compare it with what the service would cost.",
    },
    {
      q: "AI receptionist or a live answering service for plumbers?",
      a: "A live service puts a person on the phone, usually reading your script and billing by the minute or call. An AI receptionist answers every call at once, asks the same triage questions every time, and writes the answers straight into your CRM. Many plumbing companies use AI after hours and for overflow, with a handoff to a person when a caller asks for one.",
    },
    {
      q: "What should a plumbing answering service ask a caller?",
      a: "Whether water is still running and where, whether they have found and closed the main shutoff, whether it is one fixture or several, whether sewage is involved, the address and access details, and whether they own the property or need a landlord's approval. Those answers decide whether the call is an emergency.",
    },
  ],
  sections: [
    {
      heading: "Why plumbing calls need triage",
      paragraphs: [
        "Plumbing calls range from a dripping faucet to water coming through a ceiling. Both can arrive at 9 p.m. on the same line. An answering service that only takes a message treats them the same, so either your on-call plumber gets woken up for a running toilet or a burst pipe waits until morning and the customer calls someone else.",
        "Good triage asks a few plain questions and acts on the answers the same way on every call, including the busy Monday after a holiday weekend.",
      ],
    },
    {
      heading: "What to ask on every plumbing call",
      paragraphs: [
        "These answers let your on-call plumber or the morning dispatcher act without calling back to ask again.",
      ],
      bullets: [
        "Name, callback number, and the service address, plus gate codes, pets, or other access notes.",
        "Is water still running right now, and where is it going: ceiling, floor, basement, or outside?",
        "Have they found the main water shutoff, and is it closed?",
        "One fixture or several? Several drains backing up at once often points to the main line.",
        "Is sewage involved?",
        "For a water heater, is it gas or electric, and is it leaking or not heating?",
        "Do they own the property, or does a landlord or property manager need to approve the work?",
      ],
    },
    {
      heading: "How emergencies should reach your on-call plumber",
      paragraphs: ["You set the rules once, and the system follows them on every call. A common setup:"],
      steps: [
        "Safety first. A caller who smells gas near a water heater is told to leave and call the gas utility or 911, and the call is flagged for your on-call plumber.",
        "Water still running that the caller cannot stop is talked through finding the main shutoff, if they can reach it safely, while the on-call plumber is paged.",
        "Sewage backups, burst pipes, and no water to the property page the on-call plumber with the address and answers.",
        "Routine requests such as slow drains, dripping faucets, running toilets, and estimates are logged or booked into open slots for the office.",
        "If the on-call plumber does not acknowledge the page in the time you choose, it goes to the backup and then the owner, and the caller gets a text saying what happens next.",
      ],
    },
    {
      heading: "AI, a live service, or both?",
      paragraphs: [
        "A live service suits callers who want a person every time and a steady call volume. An AI receptionist suits surges and after-hours calls, because it never puts a caller on hold and asks the same triage questions every time.",
        "Many plumbing companies use both. AI answers overflow and after-hours calls, and any caller who asks for a person gets one. Either way, the answers should land in your CRM so dispatch is not working from a voicemail.",
      ],
    },
  ],
  setup: {
    heading: "What NewRevGen sets up for plumbing calls",
    intro:
      "We build on the phone number and field-service CRM you already use, then test the whole path from a ringing phone to a booked job or a paged plumber.",
    items: [
      {
        title: "AI call answering on your number",
        text: "Answers after-hours and overflow calls, asks the triage questions above, and sounds like your company.",
      },
      {
        title: "Emergency triage rules",
        text: "Your definition of an emergency, written into the call flow, with gas safety and shutoff guidance first.",
      },
      {
        title: "On-call paging and escalation",
        text: "Emergencies page the on-call plumber, and unacknowledged pages move to a backup and then the owner.",
      },
      {
        title: "Missed-call text-back",
        text: "Anyone who hangs up before reaching anyone gets a text right away asking what is going on.",
      },
      {
        title: "CRM logging",
        text: "Every call, transcript, and reply is logged against the customer in Jobber, Housecall Pro, ServiceTitan, or the CRM you run.",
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
      href: "/industries/plumbing",
      label: "AI for plumbing companies",
      description: "Emergency triage, structured intake, estimate follow-up, and review requests.",
    },
    {
      href: "/industries/hvac/answering-service",
      label: "HVAC answering service",
      description: "Call answering and on-call paging for heating and cooling companies.",
    },
    relatedLinks.receptionistVsService,
    relatedLinks.missedCalls,
    relatedLinks.contractorHub,
  ],
  faq: tradesFaq("Questions plumbing owners ask us.", [
    {
      q: "Can it book jobs straight into Jobber or Housecall Pro?",
      a: "Yes, when your CRM allows outside bookings or job requests. If it does not, each call is logged as a lead with every answer attached, so your office can book it in one step.",
    },
    {
      q: "Do I need a new phone number?",
      a: "Usually not. Calls can forward to the AI receptionist when nobody answers or after hours, so customers keep calling the number they know. If your phone system cannot do that, we explain the options before changing anything.",
    },
    {
      q: "Will it quote prices to callers?",
      a: "Only what you tell it to. Many plumbing companies have it share a service call fee or say that a plumber will confirm pricing on site, and leave job pricing to the team.",
    },
    {
      q: "What happens if a caller wants a person?",
      a: "It hands off to wherever you choose: the on-call plumber for emergencies, a message for the office, or a live answering service if you keep one.",
    },
    {
      q: "How do I know it is working?",
      a: "You get a simple view of calls answered, emergencies paged, callbacks completed, and jobs booked from after-hours calls, pulled from your phone system and CRM.",
    },
  ]),
  cta: tradesCta,
  service: {
    name: "Plumbing answering service",
    serviceType: "AI call answering and triage for plumbing companies",
    description:
      "NewRevGen sets up AI call answering for plumbing companies on their existing number, including after-hours and overflow call intake, emergency triage and on-call paging, missed-call text-back, and logging in their field-service CRM, with owner approval of scripts and rules.",
    audience: "Owner-led plumbing companies",
  },
};

export const tradeAnsweringServicePages: ServicePageContent[] = [
  hvacAnsweringServiceContent,
  plumbingAnsweringServiceContent,
];

export function getTradeAnsweringServicePage(industrySlug: string) {
  return tradeAnsweringServicePages.find(
    (page) => page.path === `/industries/${industrySlug}/answering-service`,
  );
}
