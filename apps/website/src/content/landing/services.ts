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
        "Once callbacks happen reliably, adding live answering for after-hours or peak-season calls is a natural next step. The contractor answering service page linked below shows how that works.",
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
    {
      href: "/answering-service-for-contractors",
      label: "Answering service for contractors",
      description: "Live call answering and emergency routing across trades.",
    },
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

export const contractorAnsweringServiceContent: ServicePageContent = {
  path: "/answering-service-for-contractors",
  meta: {
    title: "Answering Service for Contractors | NewRevGen",
    description:
      "How an answering service for contractors should handle after-hours, overflow, and emergency calls by trade, and what NewRevGen sets up on your current number.",
  },
  breadcrumbLabel: "Answering service",
  parent: servicesParent,
  eyebrow: "Contractors · Call answering",
  h1: "Answering service for contractors and home service companies",
  intro:
    "An answering service for contractors picks up the calls your office cannot take: after hours, on weekends, while the crew is on a job, and when every line is busy. NewRevGen sets up AI call answering on the number your customers already call. It asks the questions your trade needs, sends real emergencies to the person on call, and logs every call in your CRM with a next step.",
  quickAnswers: [
    {
      q: "What does a contractor answering service do?",
      a: "It answers calls nobody on your team can take, collects the caller's name, number, address, and what they need, and follows your rules for what happens next. Emergencies go to the on-call person. Quotes and routine requests are logged for the office to book. Every call ends with a record in your CRM.",
    },
    {
      q: "AI receptionist or a live answering service?",
      a: "A live service puts a person on the line, usually reading your script, and is often billed by the minute or by the call. An AI receptionist answers every call at once, even when several come in together, and writes the details straight into your CRM. Many contractors use AI for overflow and after hours, with a handoff to a person when a caller asks for one.",
    },
    {
      q: "Do I need a new phone number?",
      a: "Usually not. Calls can forward to the answering service when nobody picks up or after hours, so customers keep calling the number on your trucks and your Google profile.",
    },
    {
      q: "What drives the cost?",
      a: "Call volume, how long calls run, after-hours coverage, whether it books jobs or only takes messages, and how much it needs to connect to your CRM and dispatch. NewRevGen scopes the setup after a short call, based on your call volume and the tools you already run.",
    },
  ],
  sections: [
    {
      heading: "Why contractors miss calls",
      paragraphs: [
        "Most contractor offices are small. The owner is on a job site, the techs are in crawl spaces and on roofs, and the one person in the office is on another line. Calls also bunch up: the first heat wave, a hard freeze, or a storm can bring a day's worth of calls in an hour, and many come in after the office closes.",
        "A caller who reaches voicemail often calls the next company on the list. An answering service is worth it when the calls you miss include new customers, and your phone log can tell you how many that is.",
      ],
    },
    {
      heading: "What every call should capture",
      paragraphs: [
        "The goal is a record the office can act on without calling back to ask again.",
      ],
      bullets: [
        "Name, callback number, and the service address.",
        "New or existing customer, and any service agreement on file.",
        "What is wrong or what they want, in the caller's own words.",
        "Whether it is urgent, using the questions you choose for your trade.",
        "How they found you, so you know which ads and listings bring calls.",
        "The best time to reach them, and whether a text is fine.",
      ],
    },
    {
      heading: "What it asks, by trade",
      paragraphs: [
        "A generic script treats every call the same. A contractor answering service should know what counts as an emergency in your trade.",
      ],
      bullets: [
        "HVAC: heating or cooling, what the system is doing, and whether anyone in the home is at risk from the heat or cold. Gas smells and carbon monoxide alarms get safety steps first.",
        "Plumbing: whether water is leaking right now, where, and whether the caller can shut it off. Sewage backups and no water go to the on-call plumber.",
        "Roofing: active leak, storm damage, or an estimate request, plus the address and roof type, so leaks are flagged ahead of quotes.",
        "Electrical: whether power is out, whether there is a burning smell, sparking, or heat at a panel or outlet, and whether it is a project or a repair. Safety hazards get the caller pointed to 911 or the utility first.",
        "Other trades, such as septic, restoration, and propane delivery, follow the same pattern with your own questions and your own definition of urgent.",
      ],
    },
    {
      heading: "How emergencies reach the person on call",
      paragraphs: ["You set the rules once, and every call follows them."],
      steps: [
        "Safety first. Callers who describe a hazard are told what to do right away, such as leaving the home or calling 911 or the utility.",
        "Calls that meet your definition of an emergency page the on-call person with the address and details.",
        "If the page is not acknowledged within the time you choose, it goes to a backup and then the owner.",
        "Everything else is logged in your CRM for the office to book first thing.",
        "The caller gets a text confirming what happens next.",
      ],
    },
    {
      heading: "Answering service or missed-call text-back?",
      paragraphs: [
        "Missed-call text-back sends a text after a call goes unanswered. An answering service picks up the call itself. Text-back is quicker to set up and a good first step. Answering is better when callers need to be triaged on the spot, such as after-hours emergencies, or when calls arrive in surges.",
        "Many contractors run both: AI answers after hours and overflow, and anyone who hangs up before reaching it gets a text.",
      ],
    },
  ],
  setup: {
    heading: "What NewRevGen sets up for contractor calls",
    intro:
      "We build on the phone number and CRM you already use, then test the whole path from a ringing phone to a booked job or a paged tech.",
    items: [
      {
        title: "AI call answering on your number",
        text: "Answers after-hours and overflow calls in your company's name and asks the questions your trade needs.",
      },
      {
        title: "Emergency rules by trade",
        text: "Your definition of an emergency written into the call flow, with safety steps first.",
      },
      {
        title: "On-call paging and escalation",
        text: "Emergencies page the on-call person, and unacknowledged pages move to a backup and then the owner.",
      },
      {
        title: "Missed-call text-back",
        text: "Anyone who hangs up before reaching anyone gets a text right away asking what they need.",
      },
      {
        title: "CRM logging",
        text: "Every call, transcript, and reply is logged against the customer in ServiceTitan, Jobber, Housecall Pro, or the CRM you run.",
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
    relatedLinks.hvac,
    relatedLinks.plumbing,
    {
      href: "/roofing/ai-for-roofing-contractors",
      label: "AI for roofing contractors",
      description: "Call answering, leak flagging, and lead follow-up for roofing companies.",
    },
    {
      href: "/industries/electrical",
      label: "AI for electrical contractors",
      description: "Estimate follow-up, permit tracking, and customer updates for electricians.",
    },
    {
      href: "/missed-call-text-back",
      label: "Missed-call text-back",
      description: "An automatic text to every caller you could not answer.",
    },
    relatedLinks.receptionistVsService,
  ],
  faq: {
    eyebrow: "FAQ",
    headline: "Questions contractors ask about answering services.",
    helperText: "Want to talk it through with a person?",
    helperLinkLabel: "Contact NewRevGen",
    items: [
      {
        q: "Can it book jobs in my CRM?",
        a: "Yes, when your CRM allows it. Many field-service CRMs can take a booking or a job request from outside. If yours cannot, calls are logged as leads with every detail so the office can book them in one step.",
      },
      {
        q: "Will it sound like my company?",
        a: "It answers in your company's name and follows a script you approve. You can change the greeting, the questions, and the wording at any time.",
      },
      {
        q: "What happens if a caller wants a person?",
        a: "It hands off. You choose where: the on-call person for emergencies, a message for the office for everything else, or a live answering service if you keep one for that.",
      },
      {
        q: "Does it work for small contractors?",
        a: "Yes. It is often most useful for owner-led companies with one person in the office, where every call the owner misses on a job site goes to voicemail.",
      },
      {
        q: "How do I know it is working?",
        a: "Each call ends with an outcome you can see: booked, paged, logged for a callback, or not a fit. The morning report lists them, so you can check what came in overnight.",
      },
    ],
  },
  cta: {
    headlineLine1: "See where your calls",
    headlineLine2: "are slipping away.",
    description:
      "Answer 12 quick questions about how your office handles calls, web leads, and estimates. In about 3 minutes, you will see where jobs slip between the first call and a booked visit, and which gap to fix first.",
    ctaLabel: "Take the free assessment",
    ctaHref: "/tools/revenue-leak-scorecard",
  },
  service: {
    name: "Answering service for contractors",
    serviceType: "AI call answering and emergency routing",
    description:
      "NewRevGen sets up AI call answering for contractors and home service companies on their existing number, including trade-specific intake questions, emergency rules, on-call paging and escalation, missed-call text-back, CRM logging, and a morning call report, with owner approval of the call script and every automated message.",
    audience: "Owner-led contractors and home service businesses",
  },
};
