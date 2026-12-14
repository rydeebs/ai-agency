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
        "Keep messages to people who called you first, honor anyone who replies STOP, and confirm your obligations with your provider or counsel. We set up opt-out handling as part of every build. For a plain-English checklist covering consent, opt-outs, quiet hours, A2P 10DLC, and AI voice rules, read [texting and AI call rules for contractors](/resources/texting-ai-calls-consent-rules).",
      ],
    },
    {
      heading: "Text-back or an AI receptionist?",
      paragraphs: [
        "Text-back reacts after a call is missed. An [AI receptionist answers](/resources/ai-receptionist-vs-answering-service) the call itself, asks your questions by voice, and can book a time or page the on-call tech. Text-back is quicker to set up and easy to measure, so many contractors start there.",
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
    {
      href: "/resources/texting-ai-calls-consent-rules",
      label: "Texting and AI call consent rules",
      description: "Consent, STOP handling, quiet hours, A2P 10DLC, and questions to ask a vendor.",
    },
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
        q: "Is it okay to auto-text missed callers?",
        a: "We keep texts limited to people who called you, honor STOP, and check A2P registration with your provider. Rules still depend on your facts, so review our [consent checklist](/resources/texting-ai-calls-consent-rules) and confirm obligations with your provider or counsel.",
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
        "[Missed-call text-back](/resources/stop-losing-revenue-from-missed-calls) sends a text after a call goes unanswered. An answering service picks up the call itself. Text-back is quicker to set up and a good first step. Answering is better when callers need to be triaged on the spot, such as after-hours emergencies, or when calls arrive in surges.",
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

export const contractorEstimateFollowUpContent: ServicePageContent = {
  path: "/estimate-follow-up",
  meta: {
    title: "Estimate Follow-Up Automation for Contractors | NewRevGen",
    description:
      "How contractors can follow up on every open estimate without more office staff: clear statuses, scheduled texts and emails, reply alerts, and owner approval.",
  },
  breadcrumbLabel: "Estimate follow-up",
  parent: servicesParent,
  eyebrow: "Contractors · Estimates",
  h1: "Estimate follow-up for contractors and home service companies",
  intro:
    "Estimate follow-up is the process of checking back with a customer after you send a quote until they sign, decline, or ask you to wait. NewRevGen sets up quote follow-up automation in the CRM or field-service software you already use, so every open estimate gets attention without the owner having to remember each one.",
  quickAnswers: [
    {
      q: "What is estimate follow-up software for contractors?",
      a: "It is any system that tracks each open quote and reminds the customer and your team on a schedule. For most contractors that is the CRM or field-service software they already pay for, such as Jobber, Housecall Pro, or ServiceTitan, set up with clear estimate statuses, automated messages, and alerts when a customer replies.",
    },
    {
      q: "What can quote follow-up automation do?",
      a: "It can send check-in texts and emails after a quote goes out, answer the questions customers usually ask, pause the moment a customer replies, alert the right person to call, and ask for a close reason when a quote is won or lost.",
    },
    {
      q: "How soon should a contractor follow up on an estimate?",
      a: "Confirm the estimate arrived soon after you send it, then follow up again within a few days with something useful. The exact timing depends on the trade and the size of the job, but every quote should follow the same schedule.",
    },
    {
      q: "Do I need new software to automate estimate follow-up?",
      a: "Usually not. Most field-service CRMs can run follow-up once statuses, owners, and messages are set up. We use what your current system does well and explain the tradeoffs before suggesting anything new.",
    },
  ],
  sections: [
    {
      heading: "Why contractor estimates go quiet",
      paragraphs: [
        "The estimator sends the quote and moves on to the next site visit. The office assumes the estimator will follow up, and the estimator assumes the office will. Meanwhile the customer is comparing bids, waiting on financing or an insurance answer, or simply busy. Without a set process, the quote sits until the customer hires someone else or forgets.",
      ],
    },
    {
      heading: "What estimate follow-up looks like by trade",
      paragraphs: [
        "The process is the same across trades. What changes is how long customers take to decide and what they ask before they sign.",
      ],
      bullets: [
        "HVAC: system replacement quotes often wait on financing, rebates, or a second opinion, so follow-up should answer those questions.",
        "Plumbing: water heater, repipe, and sewer line quotes can be urgent one week and forgotten the next, so the first follow-up should come quickly.",
        "Roofing: estimates can wait on an insurance decision, so those go to a slower check-in list.",
        "Electrical: panel upgrades, EV chargers, and generators often depend on permits and utility approval, so updates on those steps keep the job moving.",
        "Remodeling and larger projects: decisions take weeks, so a longer schedule with fewer, more useful touches works better.",
      ],
    },
    {
      heading: "Set up your CRM so every quote has a status",
      paragraphs: [
        "Automation only works when every estimate has a clear status, an owner, and a next follow-up date. Each status can then start the right next step on its own, such as a text, an email, or a task for the estimator.",
      ],
      bullets: [
        "Estimate sent",
        "Follow-up in progress",
        "Customer replied",
        "Waiting on financing, insurance, or permits",
        "Won",
        "Lost, with a reason",
        "On hold, with a check-in date",
      ],
    },
    {
      heading: "A follow-up schedule you can adapt",
      paragraphs: [
        "Fit the timing to your trade and season. What matters is that every quote gets the same steady attention.",
      ],
      steps: [
        "When the estimate is sent: confirm it arrived and offer to walk through it.",
        "A few days later: answer the questions customers usually ask, such as timeline, options, warranty, and financing if you offer it.",
        "About a week later: ask directly whether they have decided and what would help them decide.",
        "After that: move quiet quotes to a slower check-in list, and stop as soon as the customer asks you to.",
      ],
    },
    {
      heading: "What stays with a person",
      paragraphs: [
        "Routine reminders are safe to automate. Price changes, revised scopes, discounts, and large or commercial quotes are not. Those go to a person as a task or a draft to review, and the automated sequence stops the moment a customer replies.",
      ],
    },
    {
      heading: "Reopening old unsigned estimates",
      paragraphs: [
        "Most contractors have a backlog of quotes that were never marked won or lost. Those customers already asked for a price, so a short, honest check-in can find people who still need the work. We clean the list, remove anyone who declined or asked not to be contacted, and you review the list and the message before anything goes out.",
      ],
    },
  ],
  setup: {
    heading: "What NewRevGen sets up for estimate follow-up",
    intro:
      "We set up follow-up around how your company already sells, in the CRM you already pay for when it allows it.",
    items: [
      {
        title: "Estimate statuses and owners",
        text: "Clear stages for every quote, each with an owner and a next follow-up date.",
      },
      {
        title: "Scheduled follow-up",
        text: "Texts and emails on a schedule you approve, sent from your own number and email, with stop rules built in.",
      },
      {
        title: "Reply alerts",
        text: "Your team is alerted when a customer replies, asks a question, or is ready to book.",
      },
      {
        title: "Close-reason tracking",
        text: "A required reason when a quote is won or lost, so you can see why jobs close or do not.",
      },
      {
        title: "Old-estimate reactivation",
        text: "A cleaned list of old unsigned quotes, reviewed by you before any message is sent.",
      },
      {
        title: "Weekly open-estimate report",
        text: "One view of every open quote, its age, its value, and its next step.",
      },
    ],
    approvalNote:
      "You approve the follow-up messages and the schedule. Bulk reactivation messages go out only after you review the list.",
  },
  related: [
    {
      href: "/tools/estimate-follow-up-gap",
      label: "Estimate Follow-Up Gap Check",
      description: "See how much value is sitting in open estimates and how consistent follow-up is.",
    },
    {
      href: "/resources/follow-up-on-open-estimates",
      label: "Follow up on open estimates without more staff",
      description: "The step-by-step guide to statuses, owners, sequences, and a weekly review.",
    },
    {
      href: "/roofing/estimate-follow-up",
      label: "Estimate follow-up for roofers",
      description: "A roofing version, including estimates waiting on insurance.",
    },
    {
      href: "/industries/hvac",
      label: "AI for HVAC companies",
      description: "After-hours calls, open-estimate follow-up, and maintenance agreement renewals.",
    },
    {
      href: "/industries/electrical",
      label: "AI for electrical contractors",
      description: "Estimate follow-up, permit tracking, and customer updates for electricians.",
    },
    {
      href: "/answering-service-for-contractors",
      label: "Answering service for contractors",
      description: "Call answering and emergency routing for the calls that start every estimate.",
    },
  ],
  faq: {
    eyebrow: "FAQ",
    headline: "Questions contractors ask about estimate follow-up.",
    helperText: "Want to talk it through with a person?",
    helperLinkLabel: "Contact NewRevGen",
    items: [
      {
        q: "How many times should a contractor follow up on an estimate?",
        a: "Keep following up until the customer signs, declines, or asks you to stop, and make each message useful. A set schedule matters more than an exact count, because no quote then depends on someone remembering it.",
      },
      {
        q: "Should estimate follow-up be by text, email, or phone?",
        a: "Use a mix. Email works for the quote and its details, texts work for quick check-ins, and a phone call is best once the customer shows interest. The system handles the routine texts and emails and tells your team when to call.",
      },
      {
        q: "Can I automate estimate follow-up in Jobber, Housecall Pro, or ServiceTitan?",
        a: "Many field-service platforms include some follow-up features, and often they can run most of it. Whether they cover your process depends on how you track statuses and owners, so we start by mapping how quotes move today and use the built-in features before adding anything.",
      },
      {
        q: "Will automated follow-up annoy customers?",
        a: "Not if it is spaced out, relevant, and easy to stop. Every message should answer a question or ask a clear one, and anyone who asks to stop is removed right away.",
      },
      {
        q: "How do I know if my follow-up gap is costing me jobs?",
        a: "Count your open estimates and their total value. The free Estimate Follow-Up Gap Check walks through that math with your own numbers and scores how consistent your current follow-up is.",
      },
    ],
  },
  cta: {
    headlineLine1: "See what your open",
    headlineLine2: "estimates are worth.",
    description:
      "Answer a few questions about how many estimates you send, your average estimate value, and how you follow up today. In about 2 minutes, the free check estimates the value sitting in open estimates and shows where your follow-up process has gaps.",
    ctaLabel: "Run the free gap check",
    ctaHref: "/tools/estimate-follow-up-gap",
  },
  service: {
    name: "Estimate follow-up for contractors",
    serviceType: "Estimate and quote follow-up automation",
    description:
      "NewRevGen sets up estimate follow-up for contractors and home service companies in their existing CRM, including estimate statuses and owners, scheduled texts and emails with stop rules, reply alerts, close-reason tracking, old-estimate reactivation, and a weekly open-estimate report, with owner approval of every message.",
    audience: "Owner-led contractors and home service businesses",
  },
};
