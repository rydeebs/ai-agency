import type { Industry } from "./types";

/**
 * Industry pages rendered at /industries/[slug].
 * Copy rules: no invented numbers, results, prices, or claims. Lead with the
 * outcome and the manual work removed. Name vendors only as examples.
 */
export const industries: Industry[] = [
  {
    slug: "hvac",
    name: "HVAC contractors",
    metaTitle: "AI for HVAC Contractors: Calls, Agreements, Follow-Up",
    metaDescription:
      "How AI helps HVAC contractors answer after-hours calls, renew maintenance agreements, follow up on open estimates, and get through seasonal peaks without chaos.",
    eyebrow: "Industries / HVAC",
    h1: "Answer every HVAC call and keep maintenance agreements renewing, even in peak season.",
    summary:
      "NewRevGen helps HVAC contractors use AI to answer and route after-hours calls, follow up on open replacement estimates, and keep maintenance agreement renewals on schedule. The systems work inside your existing field-service CRM and phone system, so your office spends less time chasing callbacks and more time booking work during heat waves and cold snaps.",
    painPoints: [
      "Calls stack up during heat waves and cold snaps, and some callers hang up and try the next company.",
      "After-hours calls go to voicemail or an [answering service](/answering-service-for-contractors) that cannot tell a no-heat emergency from a tune-up request.",
      "Replacement estimates go out and then sit with no consistent follow-up.",
      "Maintenance agreement renewals and [seasonal tune-up reminders](/automated-texts-and-emails) depend on someone remembering to pull a list.",
      "Customer history is split between the CRM, the phone system, and technician notes.",
    ],
    workflows: [
      {
        title: "After-hours call intake and triage",
        description:
          "An AI receptionist answers after hours, collects the address, equipment, and symptoms, and separates no-heat or no-cool emergencies from routine requests. Emergencies go to the on-call tech; routine requests land in the CRM for the morning. See how our [HVAC answering service](/industries/hvac/answering-service) handles triage and on-call paging.",
      },
      {
        title: "Missed-call text-back",
        description:
          "When the office cannot pick up during a peak day, the caller gets a text right away asking what they need, and the reply is logged against the customer record. More on how [missed-call text-back](/missed-call-text-back) works.",
      },
      {
        title: "Replacement estimate follow-up",
        description:
          "Open system replacement quotes get a follow-up cadence based on estimate status. Drafts are reviewed by your team before they go out in the early stages.",
      },
      {
        title: "Maintenance agreement renewals",
        description:
          "Agreements nearing renewal are flagged, and customers get reminders to schedule their seasonal tune-up. Your office sees who has not responded instead of building the list by hand.",
      },
      {
        title: "Owner dashboard",
        description:
          "One view of calls answered, calls missed, open estimates, and agreement renewals, pulled from the systems you already use.",
      },
    ],
    systems: [
      "Field-service CRM (such as ServiceTitan, FieldEdge, or Housecall Pro)",
      "Phone system and call tracking",
      "Dispatch board",
      "Accounting software",
      "Shared inbox",
      "Spreadsheets for agreements or tune-up lists",
    ],
    firstSteps: [
      "Walk through how calls, estimates, and agreement renewals are handled today, including after hours.",
      "Pick one workflow closest to revenue, usually after-hours intake or estimate follow-up.",
      "Build it on your current CRM and phone system, with your team approving customer-facing messages at first.",
      "Measure the result, then expand to the next workflow once it proves useful.",
    ],
    faqs: [
      {
        q: "Can AI answer after-hours HVAC calls?",
        a: "Yes. An AI receptionist can answer after-hours calls, collect the address, equipment type, and symptoms, and decide whether the call is an emergency for the on-call technician or a routine request for the morning. The escalation rules are set by you, and every call is logged in your CRM so nothing depends on a voicemail being checked.",
      },
      {
        q: "How do HVAC companies use AI to renew maintenance agreements?",
        a: "AI can watch agreement dates in your field-service CRM, flag customers coming up for renewal, and send tune-up and renewal reminders on a schedule. Your office gets a list of who has not responded, so follow-up calls go to the right people instead of the whole customer base.",
      },
      {
        q: "Will AI replace my HVAC dispatcher or CSRs?",
        a: "No. NewRevGen builds systems that take repetitive chase work off your office, such as missed-call text-backs, estimate reminders, and renewal lists. Your dispatchers and CSRs still make scheduling decisions and handle customers, and consequential actions keep a human approval step.",
      },
      {
        q: "Does this work with ServiceTitan or Housecall Pro?",
        a: "NewRevGen builds around the field-service CRM you already run, such as ServiceTitan, FieldEdge, or Housecall Pro, along with your phone system and accounting software. The goal is to connect the tools you have rather than add another one your team has to learn.",
      },
      {
        q: "What should an HVAC company automate first?",
        a: "Start with the leak closest to revenue: usually after-hours and peak-season calls that go unanswered, or replacement estimates that never get a second touch. A focused pilot on one of those can often go live in 2-4 weeks once access and scope are confirmed.",
      },
    ],
    relatedTools: ["/tools/missed-call-calculator", "/tools/estimate-follow-up-gap", "/tools/revenue-leak-scorecard"],
    relatedResources: [
      "stop-losing-revenue-from-missed-calls",
      "ai-receptionist-vs-answering-service",
      "follow-up-on-open-estimates",
    ],
    parent: "/operations",
  },
  {
    slug: "plumbing",
    name: "Plumbing contractors",
    metaTitle: "AI for Plumbing Companies: Emergency Call Triage",
    metaDescription:
      "How AI helps plumbing companies triage emergency vs scheduled calls, text back missed callers, follow up on open estimates, and keep dispatch accurate.",
    eyebrow: "Industries / Plumbing",
    h1: "Sort emergency plumbing calls from routine work before they reach the dispatch board.",
    summary:
      "NewRevGen helps plumbing companies use AI to answer every call, separate emergencies like active leaks and backups from scheduled work, and follow up on open estimates for larger jobs. It runs on your existing phone system and field-service CRM, so dispatch gets cleaner information and fewer callers slip away to the next plumber.",
    painPoints: [
      "Emergency calls and routine requests arrive on the same line and get handled in the same order.",
      "Missed calls during busy hours often mean the customer calls another plumber.",
      "Intake notes are inconsistent, so techs arrive without key details like shutoff status or access.",
      "Estimates for repipes, water heaters, and sewer work go out with no steady follow-up.",
      "The office re-types job details between the phone, the CRM, and the dispatch board.",
    ],
    workflows: [
      {
        title: "Emergency vs scheduled call triage",
        description:
          "An AI receptionist asks the right questions (active leak, no water, sewage backup, shutoff located) and routes true emergencies to the on-call plumber while booking routine work into open slots. See how our [plumbing answering service](/industries/plumbing/answering-service) handles it.",
      },
      {
        title: "Missed-call text-back",
        description:
          "Callers who reach voicemail get a text asking what is going on, and their answers are attached to the job record for the office. More on how [missed-call text-back](/missed-call-text-back) works.",
      },
      {
        title: "Structured intake to the CRM",
        description:
          "Call details are captured in a consistent format and written to the field-service CRM, so dispatch is not working from scribbled notes.",
      },
      {
        title: "Open estimate follow-up",
        description:
          "Larger quotes such as water heater replacements or repipes get a follow-up cadence. Your team reviews the messages before they send during the pilot.",
      },
      {
        title: "Review requests after completed jobs",
        description:
          "Completed jobs trigger a review request at the right time, with a check so unhappy customers reach the office first.",
      },
    ],
    systems: [
      "Field-service CRM (such as Jobber, Housecall Pro, or ServiceTitan)",
      "Phone system",
      "Dispatch board",
      "Accounting software",
      "Shared inbox",
      "Spreadsheets",
    ],
    firstSteps: [
      "Map how calls are answered, triaged, and handed to dispatch today.",
      "Define what counts as an emergency for your company and who gets paged.",
      "Launch one workflow, usually call triage or missed-call text-back, with human approval on customer-facing messages.",
      "Review the call logs with your team and adjust before expanding.",
    ],
    faqs: [
      {
        q: "Can AI tell the difference between an emergency plumbing call and a routine one?",
        a: "Yes, when you define the rules. An AI receptionist can ask about active leaks, sewage backups, loss of water, and whether the shutoff has been found, then route emergencies to your on-call plumber and book routine work normally. You decide the escalation rules, and every call is logged for review.",
      },
      {
        q: "What happens when a plumbing company misses a call?",
        a: "Often the customer calls the next plumber on the list. A missed-call text-back sends the caller a message right away so the conversation stays with your company, and the office sees the reply in the CRM. Use the [missed-call calculator](/tools/missed-call-calculator) to estimate what those calls are worth to you.",
      },
      {
        q: "Will an AI receptionist book jobs directly on my schedule?",
        a: "It can, within limits you set. Many plumbing companies start by having the AI collect details and propose a slot while a dispatcher confirms it. Once the rules are proven, routine bookings can go straight to the schedule while emergencies and unusual requests still go to a person.",
      },
      {
        q: "How do plumbers use AI for estimate follow-up?",
        a: "AI can track [open estimates](/resources/follow-up-on-open-estimates) in your CRM and send reminders on a set schedule until the customer accepts, declines, or asks a question. Early on, your team approves each message before it goes out, and replies are routed back to the right person.",
      },
    ],
    relatedTools: ["/tools/missed-call-calculator", "/tools/estimate-follow-up-gap", "/tools/revenue-leak-scorecard"],
    relatedResources: [
      "stop-losing-revenue-from-missed-calls",
      "ai-receptionist-vs-answering-service",
      "connect-crm-dispatch-accounting",
    ],
    parent: "/operations",
  },
  {
    slug: "electrical",
    name: "Electrical contractors",
    metaTitle: "AI for Electrical Contractors: Estimates and Permits",
    metaDescription:
      "How AI helps electrical contractors follow up on estimates, track permits and inspections, update customers, and cut repeat data entry in the office.",
    eyebrow: "Industries / Electrical",
    h1: "Keep electrical estimates, permits, and inspections moving without the office chasing every step.",
    summary:
      "NewRevGen helps electrical contractors use AI to follow up on open estimates, track permit and inspection status, and keep customers updated without manual chasing. The workflows connect your CRM, scheduling, and shared inbox, so jobs like panel upgrades and EV charger installs move from quote to final inspection with fewer dropped handoffs.",
    painPoints: [
      "Estimates for panel upgrades, service changes, and generator or EV charger installs sit without follow-up.",
      "Permit applications and inspection dates are tracked in someone's head or a side spreadsheet.",
      "Customers call the office asking where their job stands because nobody sent an update.",
      "Inspection results and corrections are not always recorded back in the job record.",
      "Job details get re-entered between the CRM, the schedule, and accounting.",
    ],
    workflows: [
      {
        title: "Estimate follow-up",
        description:
          "Open quotes get a follow-up cadence tied to estimate status, with drafts reviewed by your team before they send in the early stages.",
      },
      {
        title: "Permit and inspection tracker",
        description:
          "Each job's permit status, inspection date, and result is tracked in one place, with alerts when a permit is waiting or an inspection needs to be scheduled.",
      },
      {
        title: "Customer status updates",
        description:
          "Customers get plain updates when the permit is filed, work is scheduled, and inspection is booked, so fewer calls come into the office asking for status.",
      },
      {
        title: "Inbound lead intake and routing",
        description:
          "Calls, web forms, and emails are captured with job type and address, then routed to the right estimator instead of sitting in a shared inbox.",
      },
      {
        title: "Job record cleanup",
        description:
          "Inspection outcomes, change orders, and notes are written back to the CRM so the job history is complete when billing or warranty questions come up. Record changes are reviewed before they are applied.",
      },
    ],
    systems: [
      "Field-service CRM (such as ServiceTitan, Jobber, or ServiceFusion)",
      "Scheduling or dispatch board",
      "Shared inbox",
      "Phone system",
      "Accounting software",
      "Spreadsheets for permit and inspection tracking",
    ],
    firstSteps: [
      "Walk through a typical job from inquiry to final inspection and note where it stalls.",
      "Choose one workflow, often estimate follow-up or the permit and inspection tracker.",
      "Build it on your current tools, with human approval for customer messages and record changes.",
      "Review results with your team before adding the next workflow.",
    ],
    faqs: [
      {
        q: "Can AI track electrical permits and inspections?",
        a: "AI can keep a running tracker of each job's permit status, inspection date, and result, and alert your office when something is waiting or overdue. It works from the information your team and the permit office provide, and it keeps the job record in your CRM up to date. It does not replace the permit filing itself or your judgment on code questions.",
      },
      {
        q: "How do electrical contractors follow up on estimates with AI?",
        a: "AI can watch open estimates in your CRM and send reminders on a schedule until the customer responds. Messages can be tailored to the job type, such as a panel upgrade or EV charger install, and your team approves them before they go out while the workflow is new.",
      },
      {
        q: "Can AI send customers job status updates automatically?",
        a: "Yes. When a permit is filed, work is scheduled, or an inspection is booked, the customer can get a short update by text or email. Most contractors start with updates reviewed by the office, then let routine ones send automatically once they trust the wording.",
      },
      {
        q: "What should an electrical contractor automate first?",
        a: "Start with whatever stalls most often between quote and payment. For many electrical shops that is [estimate follow-up](/estimate-follow-up) or tracking permits and inspections. The [estimate follow-up gap tool](/tools/estimate-follow-up-gap) can help you see how many quotes are going quiet.",
      },
    ],
    relatedTools: ["/tools/estimate-follow-up-gap", "/tools/revenue-leak-scorecard", "/tools/website-revenue-audit"],
    relatedResources: ["follow-up-on-open-estimates", "connect-crm-dispatch-accounting", "what-to-automate-first"],
    parent: "/operations",
  },
  {
    slug: "remodeling",
    name: "Remodeling contractors",
    metaTitle: "AI for Remodeling Contractors: Estimates and Consults",
    metaDescription:
      "How AI helps remodelers answer new inquiries fast, recover missed calls, book design consults, and follow up on open estimates over long decision cycles.",
    eyebrow: "Industries / Remodeling",
    h1: "Book design consults faster and keep open remodeling estimates moving through long decision cycles.",
    summary:
      "NewRevGen helps owner-led remodelers (kitchens, baths, additions) use AI to answer new inquiries quickly, recover missed calls, book design consults, and follow up on open estimates while homeowners take weeks to decide. The workflows run on your current CRM and phone system, so the office spends less time chasing callbacks and more time getting projects onto the calendar.",
    painPoints: [
      "Website and phone inquiries for kitchens, baths, and additions wait while the owner is on a job site.",
      "Missed calls during estimates or installs often mean the homeowner books a consult with someone else.",
      "Design consults are booked by hand across email, texts, and a shared calendar.",
      "Open estimates sit for weeks with no steady follow-up while the homeowner compares quotes.",
      "Project notes, selections, and who owns the next step live in the estimator's head or a text thread.",
    ],
    workflows: [
      {
        title: "Fast response to new inquiries",
        description:
          "Calls, web forms, and emails get an immediate acknowledgment, a few qualifying questions (project type, address, timeline), and an assigned owner in the CRM so nothing sits in a shared inbox.",
      },
      {
        title: "Missed-call text-back",
        description:
          "When the office cannot pick up, the caller gets a text asking whether they need a design consult, an estimate, or a question on an existing project, and the reply is logged for follow-up. More on how [missed-call text-back](/missed-call-text-back) works.",
      },
      {
        title: "Design consult booking",
        description:
          "Qualified leads can book a consult against open calendar slots you define, or request times that your team confirms, so scheduling does not depend on phone tag.",
      },
      {
        title: "Open estimate follow-up",
        description:
          "Kitchen, bath, and addition quotes get a follow-up cadence suited to longer decision cycles, with drafts reviewed by your team before they send early on. See [how to follow up on open estimates](/resources/follow-up-on-open-estimates).",
      },
      {
        title: "Project and selection notes in one place",
        description:
          "Homeowner questions, selections, and next steps are written back to the job record so anyone in the office can answer without calling the owner on a job site.",
      },
    ],
    systems: [
      "CRM or field-service software (such as Jobber, Housecall Pro, or Buildertrend)",
      "Phone system and business texting",
      "Website contact forms",
      "Shared calendar for consults",
      "Accounting software",
      "Spreadsheets for open estimates and selections",
    ],
    firstSteps: [
      "Walk through how a remodeling lead moves from first inquiry to consult to signed estimate today.",
      "Pick one workflow closest to revenue, usually missed-call recovery or estimate follow-up.",
      "Build it on your current CRM and phone system, with your team approving customer-facing messages at first.",
      "Measure booked consults and estimate outcomes, then expand to consult booking or project notes.",
    ],
    faqs: [
      {
        q: "Can AI help a remodeling company book design consults?",
        a: "Yes. AI can answer new inquiries, collect project type and address, and offer consult times from the calendar rules you set, or queue requests for your team to confirm. Pricing and scope stay with your estimator.",
      },
      {
        q: "How should remodelers follow up on open estimates?",
        a: "Give every open kitchen, bath, or addition quote a status, an owner, and a follow-up schedule that matches a longer decision cycle. Automation sends the routine check-ins; your team handles price questions and revised scopes. The [estimate follow-up gap tool](/tools/estimate-follow-up-gap) helps you see how many quotes are going quiet.",
      },
      {
        q: "What happens when a remodeler misses a call from a homeowner?",
        a: "Often the homeowner calls the next company on the list. A missed-call text-back keeps the conversation with you, asks what they need, and creates a callback task in your CRM. Use the [missed-call calculator](/tools/missed-call-calculator) with your own numbers.",
      },
      {
        q: "Will AI replace my remodeling office manager or estimator?",
        a: "No. NewRevGen builds systems that take repetitive chase work off your office, such as first replies, consult reminders, and estimate follow-up. Your team still runs consults, pricing, and selections, and consequential messages keep a human approval step.",
      },
      {
        q: "What should a remodeling company automate first?",
        a: "Start with the leak closest to booked work: usually slow replies to new inquiries and missed calls, or open estimates that never get a second touch. A focused pilot can often go live in 2-4 weeks once access and scope are confirmed. See [what to automate first](/resources/what-to-automate-first).",
      },
    ],
    relatedTools: ["/tools/estimate-follow-up-gap", "/tools/missed-call-calculator", "/tools/revenue-leak-scorecard"],
    relatedResources: [
      "follow-up-on-open-estimates",
      "stop-losing-revenue-from-missed-calls",
      "texting-ai-calls-consent-rules",
    ],
    parent: "/operations",
  },
  {
    slug: "propane-fuel-delivery",
    name: "Propane and fuel delivery companies",
    metaTitle: "AI for Propane and Fuel Delivery: Will-Call and Tanks",
    metaDescription:
      "How AI helps propane and fuel dealers handle will-call orders, tank monitoring alerts, delivery scheduling, account notes, and heavy seasonal call volume.",
    eyebrow: "Industries / Propane & fuel delivery",
    h1: "Handle will-call orders, tank alerts, and peak-season calls without burying the office.",
    summary:
      "NewRevGen helps propane and fuel delivery companies use AI to take will-call orders, turn tank monitoring alerts into scheduled deliveries, and keep account notes accurate across the office and drivers. The workflows sit on top of your delivery and billing systems, so the office keeps up during cold-weather demand without adding manual re-entry.",
    painPoints: [
      "Will-call customers phone in orders during cold snaps, and the lines back up.",
      "Tank monitoring alerts arrive in one place while delivery scheduling happens in another.",
      "Automatic-delivery and will-call customers need different handling, and mix-ups cause runouts or wasted trips.",
      "Account notes like gate codes, tank location, and payment terms live with one dispatcher or driver.",
      "Seasonal demand means the same questions about delivery timing and account balances get answered over and over.",
    ],
    workflows: [
      {
        title: "Will-call order intake",
        description:
          "Customers can call or text an order, and an AI receptionist confirms the account, tank, and delivery address, then queues the order for dispatch review instead of leaving it on a voicemail.",
      },
      {
        title: "Tank monitoring alert to delivery queue",
        description:
          "Low-level alerts from tank monitors are matched to the right account and added to the delivery queue, with a dispatcher approving the route before anything is scheduled.",
      },
      {
        title: "Automatic vs will-call account handling",
        description:
          "Each account's delivery type, last fill, and notes are kept consistent, so automatic customers are not asked to call in and will-call customers get reminders before they run low.",
      },
      {
        title: "Account notes and driver handoff",
        description:
          "Gate codes, tank locations, hazards, and access notes are captured from calls and emails and attached to the account, so any driver has what they need. Changes to account records are reviewed before they are saved.",
      },
      {
        title: "Common question handling",
        description:
          "Routine questions about delivery windows, account balances, and service requests are answered from your own account data, with anything unusual routed to a person.",
      },
    ],
    systems: [
      "Delivery scheduling or dispatch software",
      "Tank monitoring platform",
      "Billing and accounting software",
      "Phone system",
      "Shared inbox",
      "Spreadsheets for routes and account notes",
    ],
    firstSteps: [
      "Walk through how will-call orders, tank alerts, and automatic deliveries flow today.",
      "Pick one workflow, often will-call intake or tank-alert routing ahead of the heating season.",
      "Build it on your current delivery and billing systems, with dispatchers approving schedule changes and customer messages at first.",
      "Track how it handles real volume, then extend to account notes or routine questions.",
    ],
    faqs: [
      {
        q: "Can AI take propane will-call orders?",
        a: "Yes. An AI receptionist can answer will-call calls or texts, confirm the customer's account and delivery address, and add the order to your delivery queue for a dispatcher to approve. That keeps orders from piling up on voicemail when phones are busy in cold weather.",
      },
      {
        q: "How can propane companies use tank monitoring data with AI?",
        a: "AI can take low-level alerts from your tank monitors, match each one to the right customer account, and place it in the delivery queue with the account's notes attached. A dispatcher still approves the route, but nobody has to copy alerts from one screen to another.",
      },
      {
        q: "Will AI change our delivery routes on its own?",
        a: "Not unless you want it to. In NewRevGen's approach, AI prepares the order list and flags priorities, and your dispatcher approves schedule and route changes. Consequential actions like changing a delivery or a customer record keep a human approval step.",
      },
      {
        q: "How do fuel dealers handle seasonal call spikes?",
        a: "The main lever is taking routine work off the phones: will-call orders, delivery-window questions, and balance inquiries. AI can handle those from your account data and pass anything unusual to staff, so your office spends peak-season time on the calls that need a person.",
      },
    ],
    relatedTools: ["/tools/missed-call-calculator", "/tools/revenue-leak-scorecard", "/tools/seller-independence-check"],
    relatedResources: [
      "stop-losing-revenue-from-missed-calls",
      "connect-crm-dispatch-accounting",
      "reduce-owner-dependence-before-selling",
    ],
    parent: "/operations",
  },
  {
    slug: "septic-excavation-well-drilling",
    name: "Septic, excavation, and well drilling companies",
    metaTitle: "AI for Septic, Excavation, and Well Drilling Firms",
    metaDescription:
      "How AI helps septic, excavation, and well drilling companies send pump-out reminders, triage emergencies, draft inspection reports, and follow up on quotes.",
    eyebrow: "Industries / Septic, excavation & well",
    h1: "Keep pump-outs recurring, emergencies routed, and inspection reports moving for real estate deadlines.",
    summary:
      "NewRevGen helps septic, excavation, and well drilling companies use AI to schedule recurring pump-out reminders, triage emergency calls like backups and no-water situations, and speed up inspection reports needed for real estate transactions. The workflows use your existing scheduling and billing tools, cutting repeat office work while your team keeps approval over reports and customer messages.",
    painPoints: [
      "Pump-out reminders depend on someone pulling a list of customers who are due.",
      "Emergency calls about backups or no water compete with routine scheduling on the same line.",
      "Inspection reports for home sales are written by hand while agents and buyers wait on closing dates.",
      "Quotes for system installs, repairs, excavation, or new wells go out with no steady follow-up.",
      "Site history like tank location, depth, and past service is scattered across paper, photos, and memory.",
    ],
    workflows: [
      {
        title: "Recurring pump-out reminders",
        description:
          "Customers due for service are pulled from your records and [sent reminders to book](/automated-texts-and-emails), and the office sees who has not responded instead of building the list by hand.",
      },
      {
        title: "Emergency call triage",
        description:
          "An AI receptionist asks about backups, alarms, and loss of water, then routes true emergencies to whoever is on call and books routine work normally.",
      },
      {
        title: "Inspection report drafting for real estate transactions",
        description:
          "Field notes and photos are turned into a draft report in your format, which your inspector reviews and signs off before it goes to the agent or buyer.",
      },
      {
        title: "Real estate contact coordination",
        description:
          "Requests from agents, buyers, and sellers are logged with property and closing details, and status updates go out after your team approves them.",
      },
      {
        title: "Site history lookup",
        description:
          "Past service records, tank or well details, and notes are organized by property address, so anyone in the office can answer questions without asking the owner.",
      },
    ],
    systems: [
      "Scheduling or field-service CRM (such as Jobber or ServiceFusion)",
      "Phone system",
      "Accounting software",
      "Shared inbox",
      "Spreadsheets for service history",
      "Photo and document storage",
    ],
    firstSteps: [
      "Review how pump-out reminders, emergency calls, and inspection reports are handled today.",
      "Choose one workflow, often recurring reminders or inspection report drafting.",
      "Build it on your current tools, with your team approving reports and customer-facing messages.",
      "Measure what changes, then add the next workflow.",
    ],
    faqs: [
      {
        q: "Can AI send septic pump-out reminders automatically?",
        a: "Yes. AI can identify customers who are due based on your service records, send reminders to book, and show your office who has not responded. The reminder schedule follows the rules you set, and the wording is approved by your team before it goes live.",
      },
      {
        q: "Can AI write septic inspection reports for home sales?",
        a: "AI can turn your inspector's field notes and photos into a draft report in your company's format. The inspector reviews, edits, and signs off before anything goes to an agent or buyer, so the professional judgment stays with your team while the typing and formatting get faster.",
      },
      {
        q: "How should a septic company handle emergency calls after hours?",
        a: "An AI receptionist can answer after hours, ask whether there is a backup, alarm, or other urgent problem, and page the on-call person for true emergencies. Routine requests are logged for the morning so they do not wake anyone up, and every call is recorded for review.",
      },
      {
        q: "Does AI work for excavation and well drilling quotes?",
        a: "Yes. Quotes for excavation, new wells, or system installs can be tracked from first inquiry through acceptance, with follow-up reminders sent on a schedule. Your team approves the messages early on and handles the site-specific questions.",
      },
    ],
    relatedTools: ["/tools/missed-call-calculator", "/tools/estimate-follow-up-gap", "/tools/revenue-leak-scorecard"],
    relatedResources: [
      "what-to-automate-first",
      "stop-losing-revenue-from-missed-calls",
      "what-a-practical-ai-pilot-looks-like",
    ],
    parent: "/operations",
  },
  {
    slug: "restoration",
    name: "Restoration companies",
    metaTitle: "AI for Restoration Companies: Intake and Claims Docs",
    metaDescription:
      "How AI helps water, fire, and mold restoration companies run 24/7 emergency intake, organize insurance documentation, and keep adjusters and owners updated.",
    eyebrow: "Industries / Restoration",
    h1: "Answer every emergency call and keep insurance documentation organized from first call to final invoice.",
    summary:
      "NewRevGen helps restoration companies use AI to answer emergency calls around the clock, capture loss details and insurance information at intake, and organize documentation and adjuster communication for each job. The workflows run on your existing job management and phone systems, so project managers spend less time assembling files and chasing status updates.",
    painPoints: [
      "Water and fire losses happen at all hours, and a [missed call](/missed-call-text-back) usually goes to a competitor.",
      "Intake details like cause of loss, affected areas, and carrier information are collected inconsistently.",
      "Photos, moisture readings, and notes are spread across phones, apps, and email.",
      "Adjuster requests and status questions pile up in project managers' inboxes.",
      "Property owners call the office for updates because there is no regular status message.",
    ],
    workflows: [
      {
        title: "24/7 emergency intake",
        description:
          "An AI receptionist answers every call, collects the address, type of loss, when it started, and carrier and policy details, and pages the on-call crew lead for active emergencies.",
      },
      {
        title: "Insurance documentation assembly",
        description:
          "Photos, readings, and field notes are organized by job and room, so the claim file is ready for the estimator and adjuster instead of being assembled at the end.",
      },
      {
        title: "Adjuster communication tracking",
        description:
          "Adjuster emails and requests are logged against the right job, with open requests flagged. Drafted replies are approved by the project manager before they are sent.",
      },
      {
        title: "Property owner status updates",
        description:
          "Owners get plain updates at key milestones such as mitigation started, drying check, and reconstruction scheduled, reviewed by your team before they go out early on.",
      },
      {
        title: "Job file and record cleanup",
        description:
          "Intake data, notes, and documents are written back to your job management system, with record changes reviewed so the file stays accurate.",
      },
    ],
    systems: [
      "Restoration job management or field-service CRM",
      "Phone system and after-hours line",
      "Photo and moisture documentation apps",
      "Estimating software",
      "Shared inbox",
      "Accounting software",
    ],
    firstSteps: [
      "Walk through how emergency calls, intake, and documentation work today, including nights and weekends.",
      "Pick one workflow, usually 24/7 intake or documentation assembly.",
      "Build it on your current tools, with project managers approving adjuster and customer messages.",
      "Review real jobs with your team, then expand to status updates or record cleanup.",
    ],
    faqs: [
      {
        q: "Can AI answer restoration emergency calls 24/7?",
        a: "Yes. An AI receptionist can answer water, fire, and mold calls at any hour, collect the address, type of loss, and insurance details, and page your on-call crew lead for active emergencies. Every call is logged to your job system, so the morning team starts with complete intake instead of a voicemail.",
      },
      {
        q: "How can AI help with insurance documentation for restoration jobs?",
        a: "AI can organize photos, moisture readings, and field notes by job and room as they come in, so the claim file is assembled during the job rather than at the end. Your estimators and project managers still review everything before it goes to the carrier.",
      },
      {
        q: "Should AI communicate directly with insurance adjusters?",
        a: "In NewRevGen's approach, AI drafts and tracks adjuster communication, but a project manager approves messages before they are sent. That keeps the record organized and response times consistent while a person stays accountable for what the carrier receives.",
      },
      {
        q: "What should a restoration company automate first?",
        a: "Most restoration companies start with 24/7 intake, because a missed emergency call is usually a lost job. Documentation assembly is often next because it reduces end-of-job scrambling. A focused pilot can often go live in 2-4 weeks once access and scope are confirmed.",
      },
    ],
    relatedTools: ["/tools/missed-call-calculator", "/tools/revenue-leak-scorecard", "/tools/website-revenue-audit"],
    relatedResources: [
      "stop-losing-revenue-from-missed-calls",
      "ai-receptionist-vs-answering-service",
      "what-a-practical-ai-pilot-looks-like",
    ],
    parent: "/operations",
  },
  {
    slug: "waste-moving-logistics",
    name: "Waste, moving, and logistics companies",
    metaTitle: "AI for Waste, Moving, and Logistics Companies",
    metaDescription:
      "How AI helps waste hauling, moving, and logistics companies send quotes faster, handle dispatch changes, and keep customers updated on job status.",
    eyebrow: "Industries / Waste, moving & logistics",
    h1: "Quote faster, handle schedule changes cleanly, and keep customers updated without the phone ringing all day.",
    summary:
      "NewRevGen helps waste, moving, and logistics companies use AI to turn inbound requests into quotes faster, manage scheduling and dispatch changes, and send customers status updates automatically. The workflows connect your phone, inbox, dispatch, and billing tools, so the office spends less time re-entering orders and answering where-is-my-truck calls.",
    painPoints: [
      "Quote requests for dumpsters, moves, or loads arrive by phone, form, and email and get answered at different speeds.",
      "Quotes need details like volume, access, dates, and addresses that the office collects by hand.",
      "Schedule and route changes are communicated by phone and text, and the dispatch board falls behind.",
      "Customers call to ask when the truck will arrive or when a container will be picked up.",
      "Orders are re-entered between the inbox, dispatch, and billing.",
    ],
    workflows: [
      {
        title: "Quote request intake",
        description:
          "Inbound requests are captured with the details your team needs to price the job, such as addresses, dates, volume, and access notes, and a draft quote is prepared for review before it is sent.",
      },
      {
        title: "Quote follow-up",
        description:
          "Quotes that have not been accepted get a follow-up on a schedule, with replies routed to the right salesperson.",
      },
      {
        title: "Scheduling and dispatch change handling",
        description:
          "Customer reschedules, swaps, and pickup requests are logged and queued for the dispatcher, who approves changes before the board and routes are updated.",
      },
      {
        title: "Customer status updates",
        description:
          "Customers get updates when a job is scheduled, a truck is on the way, or a container is due for pickup, which cuts down on status calls.",
      },
      {
        title: "Order to billing handoff",
        description:
          "Completed jobs are [passed to accounting](/data-entry-automation) with the right details attached, so invoices are not rebuilt from notes. Record changes are reviewed before they post.",
      },
    ],
    systems: [
      "Dispatch or routing software",
      "CRM (such as HubSpot or Pipedrive)",
      "Phone system and web forms",
      "Shared inbox",
      "Accounting and billing software",
      "Spreadsheets for schedules and rates",
    ],
    firstSteps: [
      "Map how a request becomes a quote, a scheduled job, and an invoice today.",
      "Pick one workflow, often quote intake or customer status updates.",
      "Build it on your current dispatch and billing tools, with dispatchers approving schedule changes and staff approving customer messages at first.",
      "Measure what changes, then expand to the next handoff.",
    ],
    faqs: [
      {
        q: "Can AI send quotes for dumpster rentals or moving jobs?",
        a: "AI can collect the details needed to price a job, such as addresses, dates, volume, and access, and prepare a draft quote from your own rates. Your team reviews and approves the quote before it goes to the customer, especially while the workflow is new.",
      },
      {
        q: "How can logistics companies handle schedule and route changes with AI?",
        a: "AI can capture reschedule, swap, and pickup requests from calls, texts, and emails and queue them for the dispatcher with the job details attached. The dispatcher approves each change before the board or route is updated, so nothing moves without a person signing off.",
      },
      {
        q: "Can AI reduce where-is-my-truck calls?",
        a: "Yes. Automatic status messages when a job is scheduled, a truck is on the way, or a pickup is due answer the most common question before the customer has to call. The messages pull from your dispatch data, so they stay accurate when plans change.",
      },
      {
        q: "What should a waste or moving company automate first?",
        a: "Start where requests stall most. For many companies that is quote intake, because slow quotes lose jobs, or customer status updates, because those calls take up office time all day. See [what to automate first](/resources/what-to-automate-first) for a simple way to choose.",
      },
    ],
    relatedTools: ["/tools/revenue-leak-scorecard", "/tools/missed-call-calculator", "/tools/seller-independence-check"],
    relatedResources: ["what-to-automate-first", "connect-crm-dispatch-accounting", "what-a-practical-ai-pilot-looks-like"],
    parent: "/operations",
  },
  {
    slug: "paving",
    name: "Paving and sealcoating companies",
    metaTitle: "AI for Paving and Sealcoating Companies",
    metaDescription:
      "How AI helps paving and sealcoating companies answer estimate requests, follow up on bids, reschedule around weather, and bring back repeat sealcoat customers.",
    eyebrow: "Industries / Paving & sealcoating",
    h1: "Answer every estimate request, follow up on every bid, and keep crews booked through the season.",
    summary:
      "NewRevGen helps paving and sealcoating companies use AI to capture estimate requests during the busy season, follow up on open bids, reschedule jobs when weather moves the calendar, and remind past customers when their lot or driveway is due for sealcoating. It runs on the tools you already use, and your team approves pricing and customer messages.",
    painPoints: [
      "Estimate requests pile up in voicemail and web forms while the owner is out measuring jobs.",
      "Bids for driveways, parking lots, and commercial work go out with no steady follow-up.",
      "Rain delays mean calling every affected customer and reshuffling crews by hand.",
      "Past sealcoating and striping customers are never reminded when they are due again.",
      "Property manager and HOA contacts, site notes, and photos are scattered across texts and email.",
    ],
    workflows: [
      {
        title: "Estimate request intake",
        description:
          "Calls, texts, and web forms are answered right away, the job address, surface type, and rough size are collected, and a site visit is proposed so the request does not sit until the evening.",
      },
      {
        title: "Bid follow-up",
        description:
          "Every open bid gets a follow-up schedule you set, with replies flagged for a person, so commercial and residential quotes stop going quiet after the first send.",
      },
      {
        title: "Weather rescheduling",
        description:
          "When a job has to move for rain or temperature, affected customers are told the new plan after your team confirms it, instead of the office calling each one.",
      },
      {
        title: "Repeat sealcoating and striping reminders",
        description:
          "[Past customers are reminded](/outbound-automation) on the cycle you choose that their driveway or lot is due for sealcoating, crack filling, or restriping, and replies come back to the office as leads.",
      },
      {
        title: "Commercial account organization",
        description:
          "Property manager and HOA contacts, site photos, past work, and open bids are kept together by property, so anyone in the office can answer a question without the owner.",
      },
    ],
    systems: [
      "Estimating or field-service CRM (such as Jobber or Housecall Pro)",
      "Phone system and business texting",
      "Website contact forms",
      "Accounting software",
      "Spreadsheets for bids and past customers",
      "Photo storage for site visits",
    ],
    firstSteps: [
      "Review how estimate requests, bids, and weather delays are handled today.",
      "Choose one workflow, often estimate request intake or bid follow-up.",
      "Build it on your current tools, with your team approving prices and customer messages.",
      "Measure what changes, then add the next workflow.",
    ],
    faqs: [
      {
        q: "Can AI answer estimate requests for a paving company?",
        a: "Yes. An AI receptionist or text assistant can answer calls and web forms, collect the address, surface type, and rough size of the job, and offer a time for a site visit. Pricing stays with your estimator, who reviews the site before a number goes out.",
      },
      {
        q: "How should a paving company follow up on bids?",
        a: "Give every open bid a follow-up schedule and let the system send the reminders, with any reply routed to a person. Commercial bids often need more touches over a longer window than driveways, so the schedule can differ by job type. See [how to follow up on open estimates](/resources/follow-up-on-open-estimates).",
      },
      {
        q: "Can AI help reschedule paving jobs around weather?",
        a: "It can handle the messages. When your team decides a job has to move, the system notifies each affected customer with the new plan and collects confirmations, so the office is not stuck making every call on a rain day. The decision about when to pave stays with you.",
      },
      {
        q: "Can AI bring back past sealcoating customers?",
        a: "Yes. Past jobs can be pulled from your records and customers reminded on the cycle you set that they are due for sealcoating, crack filling, or restriping. Replies come back to the office as new leads, and your team approves the wording before anything goes out.",
      },
    ],
    relatedTools: ["/tools/estimate-follow-up-gap", "/tools/missed-call-calculator", "/tools/revenue-leak-scorecard"],
    relatedResources: ["follow-up-on-open-estimates", "stop-losing-revenue-from-missed-calls", "what-to-automate-first"],
    parent: "/operations",
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
