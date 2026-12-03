import type { ServicePageContent } from "@/components/landing/types";

const servicesParent = { path: "/operations", label: "Contractors" };

const faqHelper = {
  eyebrow: "FAQ",
  helperText: "Want to talk it through with a person?",
  helperLinkLabel: "Contact NewRevGen",
};

export const outboundAutomationContent: ServicePageContent = {
  path: "/outbound-automation",
  meta: {
    title: "Automated Outbound for Contractors | NewRevGen",
    description:
      "Outbound automation for contractors: reopen old estimates and past customers, reach commercial buyers by email, and book appointments, with owner approval.",
  },
  breadcrumbLabel: "Outbound automation",
  parent: servicesParent,
  eyebrow: "Contractors · Outbound",
  h1: "Automated outbound for contractors and service companies",
  intro:
    "Outbound automation means reaching out first instead of waiting for the phone to ring: checking back with past customers, reopening estimates that never closed, and contacting commercial buyers who could send repeat work. NewRevGen sets up outbound for contractors on the CRM, email, and phone number you already use, and you approve the list and the wording before anything goes out.",
  quickAnswers: [
    {
      q: "What is automated outbound for a contractor?",
      a: "It is a set of scheduled texts, emails, and call tasks that reach people who are likely to need your work: past customers due for service, homeowners with unsigned estimates, and commercial buyers such as property managers. The system builds the lists, sends the routine messages, and alerts your team when someone replies.",
    },
    {
      q: "Who should a contractor reach out to first?",
      a: "Start with people who already know you. Past customers and old unsigned estimates usually answer more often than strangers, and you already have permission to contact most of them. Commercial outreach to new buyers comes after that list is working.",
    },
    {
      q: "Can AI make outbound calls for my company?",
      a: "An AI voice agent can call people who asked to hear from you, such as a lead who filled out a form or a customer who requested a callback. Federal rules treat AI voices as artificial, so they need the person's prior consent. Cold outreach to new commercial buyers runs by email, with your team calling the people who reply.",
    },
    {
      q: "Do I need new software for outbound?",
      a: "Usually not. Most of the lists already live in your CRM or field-service software, and the messages go out from your own email and business number. We add a tool only when your current systems cannot do the job, and we explain the tradeoff first.",
    },
  ],
  sections: [
    {
      heading: "Start with the customers you already have",
      paragraphs: [
        "Most contractors have years of past customers and unsigned estimates sitting in their CRM. That list is the cheapest place to find work, because those people already called you once. A short, honest check-in finds homeowners who are due for maintenance, who put a project off, or who need a second job done.",
        "This is often called database reactivation. We clean the list first, remove anyone who declined or asked not to be contacted, and group people by what they need, so each message is relevant to that person.",
      ],
    },
    {
      heading: "Commercial outreach for roofing, paving, and other trades",
      paragraphs: [
        "Commercial work comes from a small number of buyers who send repeat jobs. Outbound helps you reach them on a steady schedule instead of when someone finds time.",
      ],
      bullets: [
        "Roofing: property managers, HOAs, churches, and facility managers who need inspections, repairs, and replacement bids.",
        "Paving and sealcoating: property managers, HOAs, retail centers, and general contractors who plan parking lot work each season.",
        "HVAC and plumbing: property managers and small commercial owners who need service agreements and a dependable after-hours vendor.",
        "Electrical: general contractors, builders, and facility managers with tenant improvements, EV chargers, and generator projects.",
        "Septic, excavation, and waste: builders, municipalities, and property managers with recurring or seasonal work.",
      ],
    },
    {
      heading: "How the outreach is built",
      paragraphs: [
        "Each commercial contact gets a short, specific email based on their role, their property type, and a real problem your trade solves. Replies pause the sequence at once and go to the right person on your team to call back.",
      ],
      steps: [
        "Build the list from your own records and public business information, and remove anyone who should not be contacted.",
        "Write a short sequence for each group, and you approve the wording.",
        "Send in small daily batches from your own domain, with opt-out handling built in.",
        "Alert your team the moment someone replies, and log every reply in the CRM.",
        "Review results each week and drop the messages that are not working.",
      ],
    },
    {
      heading: "Booking appointments from leads who raised their hand",
      paragraphs: [
        "Outbound also covers the leads who already asked for help but never booked: a web form with no reply, a missed call, or an old estimate. An AI appointment setter or a scheduled text can follow up, answer the basic questions, and offer times on your calendar. Anything unusual goes to a person.",
      ],
    },
    {
      heading: "What stays with a person",
      paragraphs: [
        "You approve every list and every message before it goes out. Pricing, bids, and commercial negotiations stay with your team. Anyone who asks to stop is removed right away, and the system keeps a record of who was contacted and when.",
      ],
    },
  ],
  setup: {
    heading: "What NewRevGen sets up for outbound",
    intro:
      "We start with the list closest to booked work and add commercial outreach once it is running.",
    items: [
      {
        title: "Past-customer reactivation",
        text: "A cleaned list of past customers and unsigned estimates, grouped by what each person needs.",
      },
      {
        title: "Commercial prospect lists",
        text: "Property managers, HOAs, builders, and facility managers in your service area, matched to your trade.",
      },
      {
        title: "Email and text sequences",
        text: "Short sequences you approve, sent from your own domain and number, with opt-outs built in.",
      },
      {
        title: "Appointment setting",
        text: "Follow-up that offers times on your calendar to leads who asked for help, with hand-off to a person.",
      },
      {
        title: "Reply alerts",
        text: "Your team is alerted the moment someone replies, and every reply is logged in your CRM.",
      },
      {
        title: "Weekly outbound report",
        text: "Who was contacted, who replied, and which jobs came from each list.",
      },
    ],
    approvalNote:
      "Nothing goes out until you approve the list and the wording. AI voice calls go only to people who gave consent to be contacted.",
  },
  related: [
    {
      href: "/estimate-follow-up",
      label: "Estimate follow-up for contractors",
      description: "Scheduled follow-up on every open quote, including old unsigned estimates.",
    },
    {
      href: "/automated-texts-and-emails",
      label: "Automated texts and emails",
      description: "Reminders, review requests, and renewal messages for the customers you already have.",
    },
    {
      href: "/custom-reporting",
      label: "Custom reporting for contractors",
      description: "See which lists and messages turn into booked jobs.",
    },
    {
      href: "/industries/paving",
      label: "AI for paving companies",
      description: "Busy-season estimate requests, open-bid follow-up, and sealcoating reminders for past customers.",
    },
    {
      href: "/roofing",
      label: "AI for roofing contractors",
      description: "Every NewRevGen page for owner-led roofing companies.",
    },
    {
      href: "/tools/revenue-leak-scorecard",
      label: "Revenue Leak Scorecard",
      description: "Find where leads and booked work slip through today.",
    },
  ],
  faq: {
    ...faqHelper,
    headline: "Questions contractors ask about outbound.",
    items: [
      {
        q: "Is it legal to text past customers?",
        a: "Texting rules depend on the kind of message and the consent you have. Service updates to existing customers are treated differently from marketing texts. We review how each contact was collected, keep an opt-out on every message, and send marketing texts only to people who agreed to receive them. Ask your attorney if you are unsure about your situation.",
      },
      {
        q: "Will outbound emails land in spam?",
        a: "Small daily batches from a properly set up domain, written to one person about one problem, rarely look like spam. We set up the sending domain correctly, keep volumes low, and stop sending to anyone who does not engage.",
      },
      {
        q: "How is this different from buying leads?",
        a: "Bought leads are usually shared with several contractors at once. Outbound reaches people you choose, starting with your own past customers, and the replies come only to you.",
      },
      {
        q: "Can outbound work for a small roofing or paving company?",
        a: "Yes. A small company often has the most to gain, because nobody has time to call through old estimates or reach property managers each season. The system handles the routine messages, and the owner or estimator handles the replies.",
      },
      {
        q: "How do I know if outbound is working?",
        a: "Track replies, booked appointments, and closed jobs from each list. The weekly report shows those numbers, so you can keep the lists and messages that bring in work and drop the rest.",
      },
    ],
  },
  cta: {
    headlineLine1: "Find the work already",
    headlineLine2: "in your CRM.",
    description:
      "Tell us how many past customers and open estimates you have and how you reach out today. We will show you which list to start with and what the first sequence would say.",
    ctaLabel: "Talk to NewRevGen",
    ctaHref: "/contact",
  },
  service: {
    name: "Outbound automation for contractors",
    serviceType: "Outbound sales and customer reactivation automation",
    description:
      "NewRevGen sets up outbound for contractors and service companies, including past-customer and old-estimate reactivation, commercial prospect lists and email sequences, appointment setting for leads who opted in, reply alerts, and a weekly outbound report, with owner approval of every list and message.",
    audience: "Owner-led contractors and service businesses",
  },
};

export const dataEntryAutomationContent: ServicePageContent = {
  path: "/data-entry-automation",
  meta: {
    title: "Data Entry Automation for Contractors | NewRevGen",
    description:
      "Automate data entry for contractors: leads into the CRM, supplier invoices into accounting, and job paperwork filed, with a person approving record changes.",
  },
  breadcrumbLabel: "Data entry automation",
  parent: servicesParent,
  eyebrow: "Contractors · Data entry",
  h1: "Data entry automation for contractors and service companies",
  intro:
    "Data entry automation moves information from emails, forms, PDFs, and photos into the systems where it belongs without someone retyping it. NewRevGen sets it up for contractors and service companies on the CRM, accounting, and job management software they already use, with a person checking anything that changes a customer, job, or financial record.",
  quickAnswers: [
    {
      q: "What can be automated in a contractor's data entry?",
      a: "New leads from web forms, emails, and calls into the CRM; supplier invoices and receipts into the accounting system; job notes, photos, and measurements into the job record; and permits, insurance certificates, and inspection documents filed with the right job.",
    },
    {
      q: "How does automated data entry work?",
      a: "The system reads each document or message, pulls out the fields you need, such as the customer name, address, invoice total, or job number, and fills them into the right system. Anything it is unsure about goes to a review list instead of being entered.",
    },
    {
      q: "Is automated data entry better than outsourcing it?",
      a: "Outsourcing moves the typing to someone else, but the work, the delay, and the errors stay. Automation removes most of the typing, works the moment a document arrives, and sends only the unclear items to a person, who can be on your team or not.",
    },
    {
      q: "Do I need new software?",
      a: "Usually not. We connect the tools you already use, such as your CRM, QuickBooks or another accounting system, your email, and shared drives, and only suggest something new when a connection is not possible.",
    },
  ],
  sections: [
    {
      heading: "Where office time goes in a contractor's business",
      paragraphs: [
        "In most contractors' offices, someone copies the same information from one place to another all day. A lead comes in by email and gets typed into the CRM. A supplier invoice arrives as a PDF and gets keyed into accounting. A technician texts photos and notes that someone has to attach to the job. Each step is small, but together they take hours a week and cause most of the errors in customer and job records.",
      ],
    },
    {
      heading: "What data entry automation looks like by trade",
      paragraphs: [
        "The documents change from trade to trade, but the pattern is the same: read it, check it, file it.",
      ],
      bullets: [
        "Roofing: insurance scopes, adjuster emails, measurement reports, and material orders filed with the right claim and job.",
        "Paving: takeoffs, material tickets, and plant invoices matched to each job for job costing.",
        "HVAC and plumbing: equipment model and serial numbers, warranty registrations, and service agreement details entered into the customer record.",
        "Electrical: permits, inspection results, and utility paperwork tracked against each job.",
        "Propane and fuel delivery: delivery tickets, tank readings, and customer account changes entered into the delivery system.",
      ],
    },
    {
      heading: "Supplier invoices and receipts",
      paragraphs: [
        "Invoice processing is one of the clearest places to start. The system reads each supplier invoice or receipt, matches it to the vendor and the job, and prepares the entry in your accounting system. A person approves the entry before it posts, so nothing changes your books without a review.",
      ],
    },
    {
      heading: "Leads and customer records",
      paragraphs: [
        "Every new lead, whether it comes from a web form, an email, a call transcript, or a referral, is entered into the CRM once with the same fields filled in. Duplicates are flagged instead of created, and the right person is assigned to follow up.",
      ],
    },
    {
      heading: "What stays with a person",
      paragraphs: [
        "Reading and filling in fields is safe to automate. Approving payments, changing prices, merging or deleting customer records, and anything the system is not sure about stays with a person. Every automated entry is logged, so you can see what was entered, where it came from, and who approved it.",
      ],
    },
  ],
  setup: {
    heading: "What NewRevGen sets up for data entry",
    intro:
      "We start with the single most repeated task in your office and add more once it is running reliably.",
    items: [
      {
        title: "Lead intake into the CRM",
        text: "Leads from forms, emails, and calls entered once with the same fields, with duplicates flagged.",
      },
      {
        title: "Invoice and receipt processing",
        text: "Supplier invoices read, matched to the job, and prepared in accounting for your approval.",
      },
      {
        title: "Job paperwork filing",
        text: "Photos, notes, permits, and insurance documents filed with the right job automatically.",
      },
      {
        title: "Review list",
        text: "Anything unclear goes to one list for a person to check, instead of being guessed.",
      },
      {
        title: "System connections",
        text: "Your CRM, accounting, email, and shared drives connected so information moves on its own.",
      },
      {
        title: "Entry log",
        text: "A record of every automated entry, its source, and who approved it.",
      },
    ],
    approvalNote:
      "A person approves any entry that changes your books or merges customer records. Nothing is deleted automatically.",
  },
  related: [
    {
      href: "/resources/connect-crm-dispatch-accounting",
      label: "Connect your CRM, dispatch, and accounting",
      description: "How to make the systems you already pay for share information.",
    },
    {
      href: "/custom-reporting",
      label: "Custom reporting for contractors",
      description: "Clean data turns into reports the owner actually reads.",
    },
    {
      href: "/custom-software",
      label: "Custom software for contractors",
      description: "Custom tools when off-the-shelf software does not fit how you work.",
    },
    {
      href: "/industries/propane-fuel-delivery",
      label: "AI for propane and fuel delivery",
      description: "Will-call orders, tank monitoring alerts, and accurate account notes for fuel suppliers.",
    },
    {
      href: "/resources/what-to-automate-first",
      label: "What to automate first",
      description: "How to pick the first workflow worth automating.",
    },
    {
      href: "/firms",
      label: "AI for accounting firms",
      description: "Data entry and document handling for accounting and finance firms.",
    },
  ],
  faq: {
    ...faqHelper,
    headline: "Questions about automating data entry.",
    items: [
      {
        q: "How accurate is automated data entry?",
        a: "It depends on how clean and consistent the documents are. Typed invoices and web forms are read reliably, while handwriting and blurry photos are harder. That is why anything the system is unsure about goes to a person instead of being entered.",
      },
      {
        q: "Can it enter supplier invoices into QuickBooks?",
        a: "Yes, in most setups. The system reads the invoice, matches the vendor and job, and prepares the entry. A person approves it before it posts.",
      },
      {
        q: "What happens to my data?",
        a: "Your documents and records stay in your own systems. We connect only the accounts each workflow needs, limit access to what it uses, and keep a log of every automated change.",
      },
      {
        q: "Will this replace my office staff?",
        a: "The goal is to take the retyping off their plate so they can spend time on customers, scheduling, and collections. Most companies use the time saved to handle more work with the same team.",
      },
      {
        q: "Where should a contractor start?",
        a: "Start with the task your office repeats most often, which is usually lead intake or supplier invoices. Measure how long it takes today, automate it, and compare.",
      },
    ],
  },
  cta: {
    headlineLine1: "Stop retyping the",
    headlineLine2: "same information.",
    description:
      "Tell us which documents and messages your office handles every day and where they end up. We will show you which one to automate first and how the review step would work.",
    ctaLabel: "Talk to NewRevGen",
    ctaHref: "/contact",
  },
  service: {
    name: "Data entry automation for contractors",
    serviceType: "Data entry and document processing automation",
    description:
      "NewRevGen automates data entry for contractors and service companies, including lead intake into the CRM, supplier invoice and receipt processing into accounting, job paperwork filing, a review list for unclear items, system connections, and an entry log, with human approval of record changes.",
    audience: "Owner-led contractors and service businesses",
  },
};

export const customReportingContent: ServicePageContent = {
  path: "/custom-reporting",
  meta: {
    title: "Custom Reporting and Dashboards for Contractors | NewRevGen",
    description:
      "Custom reporting for contractors: an owner dashboard, a morning report, and job costing built from ServiceTitan, Jobber, Housecall Pro, or QuickBooks data.",
  },
  breadcrumbLabel: "Custom reporting",
  parent: servicesParent,
  eyebrow: "Contractors · Reporting",
  h1: "Custom reporting and dashboards for contractors",
  intro:
    "Custom reporting pulls the numbers a contractor cares about out of the systems they already use and puts them in one place, on a schedule, without anyone building a spreadsheet by hand. NewRevGen sets up automated reports and owner dashboards from your CRM, phone system, field-service software, and accounting data.",
  quickAnswers: [
    {
      q: "What should a contractor's owner dashboard show?",
      a: "The few numbers that predict booked work and profit: calls answered and missed, new leads and how fast they got a reply, estimates sent and their total value, close rate, jobs booked, revenue, and gross margin by job type. Everything else can sit one click away.",
    },
    {
      q: "What is automated reporting?",
      a: "Automated reporting means the numbers are pulled from your systems and delivered on a schedule, such as a morning email or a weekly summary, instead of someone exporting and formatting them each time.",
    },
    {
      q: "Can you build reports from ServiceTitan, Jobber, or QuickBooks?",
      a: "Yes, in most cases. We connect to the systems you already use, combine their data where it helps, and build the report around the questions you ask every week. When a system does not allow a connection, we explain the options first.",
    },
    {
      q: "Why not just use the reports built into my software?",
      a: "Built-in reports work well inside one system. They fall short when the answer needs data from two places, such as calls from the phone system and booked jobs from the CRM, or job revenue from the CRM and costs from accounting.",
    },
  ],
  sections: [
    {
      heading: "Why contractors fly blind",
      paragraphs: [
        "Most owners can tell you roughly how busy they are, but not how many calls were missed last week, how many estimates are still open, or which job types make money. The numbers exist, but they are spread across the phone system, the CRM, and the accounting software, and pulling them together takes time nobody has.",
      ],
    },
    {
      heading: "Reports that fit each trade",
      paragraphs: [
        "Every contractor needs the basics. Each trade also has a few numbers to watch closely.",
      ],
      bullets: [
        "Roofing: leads by source, inspections booked, estimates waiting on insurance, and storm-season response times.",
        "Paving: bids sent and won by season, material and crew cost per job, and margin by job type.",
        "HVAC: missed calls during heat waves and cold snaps, replacement estimates open, and maintenance agreement renewals due.",
        "Plumbing: emergency call volume after hours, average ticket, and callbacks.",
        "Electrical: jobs waiting on permits or inspections, and estimates open by job type.",
        "Propane and fuel delivery: deliveries completed, accounts due, and call volume during cold snaps.",
      ],
    },
    {
      heading: "Job costing reports",
      paragraphs: [
        "Job costing compares what each job brought in with what it cost in labor, materials, and subcontractors. When the CRM and the accounting system are connected, the report updates on its own, so you can see which job types and crews make money without rebuilding a spreadsheet each month.",
      ],
    },
    {
      heading: "Alerts when a number changes",
      paragraphs: [
        "Some numbers matter the moment they change. Alerts tell the right person right away, for example when calls go unanswered for an hour, a large estimate has had no follow-up in a week, or a lead has waited too long for a reply.",
      ],
    },
    {
      heading: "What the setup includes",
      steps: [
        "Agree on the questions you need answered each day, week, and month.",
        "Connect the systems that hold those numbers, and check the data for gaps.",
        "Build the dashboard and the scheduled reports, and review them with you.",
        "Adjust after a few weeks of use, removing anything nobody reads.",
      ],
      paragraphs: [],
      closing:
        "A report is only useful if the person it is for reads it. We keep each report short and change it until it fits how you run the business.",
    },
  ],
  setup: {
    heading: "What NewRevGen sets up for reporting",
    intro: "We build the reports around the questions you already ask, from the systems you already use.",
    items: [
      {
        title: "Owner dashboard",
        text: "Calls, leads, estimates, booked jobs, revenue, and margin in one view.",
      },
      {
        title: "Morning report",
        text: "Yesterday's missed calls and new leads, plus the follow-ups still open, delivered by email each morning.",
      },
      {
        title: "Weekly summary",
        text: "Trends by lead source, job type, and team member, with the open estimates that need attention.",
      },
      {
        title: "Job costing",
        text: "Revenue against labor, materials, and subcontractor costs for each job and job type.",
      },
      {
        title: "Alerts",
        text: "A message to the right person when a number crosses a line you set.",
      },
      {
        title: "System connections",
        text: "Your phone system, CRM, field-service software, and accounting connected into one data source.",
      },
    ],
    approvalNote: "You decide what each report shows and who receives it. Reports read your data and do not change it.",
  },
  related: [
    {
      href: "/data-entry-automation",
      label: "Data entry automation",
      description: "Clean, complete records are what make reports accurate.",
    },
    {
      href: "/resources/connect-crm-dispatch-accounting",
      label: "Connect your CRM, dispatch, and accounting",
      description: "How to make the systems you already pay for share information.",
    },
    {
      href: "/tools/missed-call-calculator",
      label: "Missed Call Calculator",
      description: "Estimate the revenue exposed by unanswered calls.",
    },
    {
      href: "/tools/estimate-follow-up-gap",
      label: "Estimate Follow-Up Gap Check",
      description: "See how much value is sitting in open estimates.",
    },
    {
      href: "/industries/hvac",
      label: "AI for HVAC companies",
      description: "After-hours calls, open-estimate follow-up, and maintenance agreement renewals.",
    },
    {
      href: "/custom-software",
      label: "Custom software for contractors",
      description: "Custom tools and portals when reporting alone is not enough.",
    },
  ],
  faq: {
    ...faqHelper,
    headline: "Questions about contractor reporting.",
    items: [
      {
        q: "What KPIs should a contractor track?",
        a: "Start with calls answered and missed, lead response time, estimates sent and their value, close rate, jobs booked, average ticket, revenue, and gross margin. Add trade-specific numbers, such as maintenance agreement renewals for HVAC or bids won by season for paving, once the basics are in place.",
      },
      {
        q: "Where does the dashboard live?",
        a: "Wherever you will look at it. That can be a dashboard tool you already use, a shared spreadsheet that updates on its own, or a scheduled email. We pick the simplest option that you will actually open.",
      },
      {
        q: "Can reports combine data from different systems?",
        a: "Yes. That is usually the main reason to build custom reports, for example matching calls from the phone system with booked jobs in the CRM, or job revenue with costs from accounting.",
      },
      {
        q: "How long does it take to set up?",
        a: "A first morning report or owner dashboard can often be running within a few weeks once we have access to the systems. Job costing takes longer when the accounting data needs cleanup first.",
      },
      {
        q: "Will reporting change any of my data?",
        a: "No. Reports read your data. If we find gaps or errors, we show you where so you can decide how to fix them.",
      },
    ],
  },
  cta: {
    headlineLine1: "Know your numbers",
    headlineLine2: "every morning.",
    description:
      "Tell us which systems you use and the questions you wish you could answer each week. We will show you what a first owner dashboard or morning report would include.",
    ctaLabel: "Talk to NewRevGen",
    ctaHref: "/contact",
  },
  service: {
    name: "Custom reporting for contractors",
    serviceType: "Custom reporting, dashboards, and alerts",
    description:
      "NewRevGen builds custom reporting for contractors and service companies, including an owner dashboard, a morning report, weekly summaries, job costing, and alerts, from the phone system, CRM, field-service software, and accounting data they already use.",
    audience: "Owner-led contractors and service businesses",
  },
};

export const automatedMessagesContent: ServicePageContent = {
  path: "/automated-texts-and-emails",
  meta: {
    title: "Automated Texts and Emails for Contractors | NewRevGen",
    description:
      "Automated texts and emails for contractors: appointment reminders, on-my-way texts, review requests, renewals, and payment reminders you approve.",
  },
  breadcrumbLabel: "Automated texts and emails",
  parent: servicesParent,
  eyebrow: "Contractors · Customer messages",
  h1: "Automated texts and emails for contractors",
  intro:
    "Automated texts and emails send the routine messages your office sends by hand today, at the right moment and from your own number and email address. NewRevGen sets them up for contractors and service companies in the CRM or field-service software you already use, and you approve every message before it goes live.",
  quickAnswers: [
    {
      q: "Which messages should a contractor automate?",
      a: "The ones that go out the same way every time: appointment confirmations and reminders, on-my-way texts, job-complete messages, review requests, maintenance and renewal reminders, and payment reminders. Missed-call texts and estimate follow-up fit here too.",
    },
    {
      q: "How do automated text messages for a business work?",
      a: "A change in your CRM, such as a job being scheduled, a technician heading out, or an invoice going unpaid, starts a message. The message is sent from your business number or email, and replies go to your team.",
    },
    {
      q: "Do automated texts annoy customers?",
      a: "Not when they are useful and expected. Customers want to know when the technician is coming and whether the appointment is still on. Marketing texts are different and should go only to people who agreed to receive them.",
    },
    {
      q: "Do I need new software?",
      a: "Usually not. Most field-service platforms, such as ServiceTitan, Jobber, and Housecall Pro, can send many of these messages once they are set up. We use what you have and add a tool only when it cannot do the job.",
    },
  ],
  sections: [
    {
      heading: "The messages your office sends by hand",
      paragraphs: [
        "Every day someone confirms tomorrow's appointments, texts customers that the crew is running late, asks happy customers for a review, and reminds others that an invoice is due. Each message takes a minute, but together they take hours a week, and the ones that get skipped cost you reviews, renewals, and cash flow.",
      ],
    },
    {
      heading: "Messages to automate, in order",
      steps: [
        "Appointment confirmations and reminder texts, which cut no-shows and reschedules.",
        "On-my-way and running-late texts, which cut the calls asking where the technician is.",
        "Job-complete messages with a review request, sent while the experience is fresh.",
        "Maintenance and renewal reminders, so agreements and seasonal service do not depend on someone pulling a list.",
        "Payment reminders for unpaid invoices, polite and on a fixed schedule.",
      ],
      paragraphs: [],
      closing: "Start with the first one or two, make sure they run reliably, and add the rest one at a time.",
    },
    {
      heading: "What it looks like by trade",
      paragraphs: [
        "The timing and wording change by trade, and that matters to customers.",
      ],
      bullets: [
        "HVAC: seasonal tune-up reminders and maintenance agreement renewals before the busy season.",
        "Plumbing: appointment windows, arrival texts, and water heater service reminders.",
        "Roofing: inspection confirmations, insurance-claim status updates, and review requests after the job.",
        "Paving and sealcoating: weather delay notices, cure-time instructions, and reminders when it is time to reseal.",
        "Propane and fuel delivery: delivery notices, account reminders, and payment reminders.",
        "Septic: pump-out reminders on the schedule each customer needs.",
      ],
    },
    {
      heading: "Review requests that follow the rules",
      paragraphs: [
        "Review requests work best when they go out soon after the job, ask once, and link straight to your Google profile. Every customer gets the same request. Sending requests only to customers you expect to be happy goes against Google's review policies, so we do not set it up that way.",
      ],
    },
    {
      heading: "What stays with a person",
      paragraphs: [
        "You approve every message and the schedule it follows. Replies go to your team, and anything about pricing, complaints, or disputes is handled by a person. Anyone who replies stop stops getting texts.",
      ],
    },
  ],
  setup: {
    heading: "What NewRevGen sets up for automated messages",
    intro: "We set up messages around how your company already works, in the software you already pay for when it allows it.",
    items: [
      {
        title: "Appointment reminders",
        text: "Confirmations and reminders sent at the times you choose, with easy rescheduling.",
      },
      {
        title: "On-my-way texts",
        text: "Arrival and running-late messages started from the technician's status.",
      },
      {
        title: "Review requests",
        text: "One request after every completed job, linked straight to your Google profile.",
      },
      {
        title: "Renewal and service reminders",
        text: "Maintenance, tune-up, pump-out, and reseal reminders on each customer's schedule.",
      },
      {
        title: "Payment reminders",
        text: "Polite reminders for unpaid invoices on a fixed schedule.",
      },
      {
        title: "Opt-outs and logging",
        text: "Stop requests honored right away, and every message logged in the customer record.",
      },
    ],
    approvalNote: "You approve the wording and timing of every message before it goes live, and you can change it at any time.",
  },
  related: [
    {
      href: "/missed-call-text-back",
      label: "Missed-call text-back",
      description: "An automatic text to every caller you could not answer.",
    },
    {
      href: "/estimate-follow-up",
      label: "Estimate follow-up for contractors",
      description: "Scheduled follow-up on every open quote until the customer decides.",
    },
    {
      href: "/outbound-automation",
      label: "Outbound automation",
      description: "Reach past customers and commercial buyers on a steady schedule.",
    },
    {
      href: "/industries/septic-excavation-well-drilling",
      label: "AI for septic, excavation, and well drilling",
      description: "Pump-out reminders, emergency call triage, and faster inspection reports.",
    },
    {
      href: "/industries/plumbing",
      label: "AI for plumbing companies",
      description: "Call answering, emergency triage, and follow-up on open estimates for plumbers.",
    },
    {
      href: "/custom-reporting",
      label: "Custom reporting for contractors",
      description: "See which messages lead to reviews, renewals, and payments.",
    },
  ],
  faq: {
    ...faqHelper,
    headline: "Questions about automated texts and emails.",
    items: [
      {
        q: "Will the texts come from my business number?",
        a: "Yes, in most setups. Messages go out from your business number or email, so customers recognize you and their replies come back to your team.",
      },
      {
        q: "Are automated texts legal?",
        a: "Service messages about a customer's own appointment or account are treated differently from marketing texts. We keep an opt-out on every text, honor stop requests right away, and send marketing messages only to people who agreed to receive them. Ask your attorney if you are unsure about your situation.",
      },
      {
        q: "Can customers reply to automated texts?",
        a: "Yes. Replies go to your team in the CRM or your messaging inbox, and the automated sequence pauses when a customer replies.",
      },
      {
        q: "How do I get more Google reviews?",
        a: "Ask every customer once, soon after the job, with a direct link to your Google profile. Automating the request keeps it from being skipped on a busy day.",
      },
      {
        q: "What should I automate first?",
        a: "Appointment reminders or missed-call text-back are usually the best start, because they are simple to set up and easy to measure.",
      },
    ],
  },
  cta: {
    headlineLine1: "Send the right message",
    headlineLine2: "every time.",
    description:
      "Tell us which messages your office sends by hand today and which software you use. We will show you which ones to automate first and what each message would say.",
    ctaLabel: "Talk to NewRevGen",
    ctaHref: "/contact",
  },
  service: {
    name: "Automated texts and emails for contractors",
    serviceType: "Customer messaging automation",
    description:
      "NewRevGen sets up automated texts and emails for contractors and service companies, including appointment reminders, on-my-way texts, review requests, renewal and service reminders, and payment reminders, with opt-out handling and owner approval of every message.",
    audience: "Owner-led contractors and service businesses",
  },
};

export const customSoftwareContent: ServicePageContent = {
  path: "/custom-software",
  meta: {
    title: "Custom Software and CRM Builds for Contractors | NewRevGen",
    description:
      "Custom software for contractors and service companies: custom CRMs, customer portals, internal tools, and AI agents built when off-the-shelf tools do not fit.",
  },
  breadcrumbLabel: "Custom software",
  parent: servicesParent,
  eyebrow: "Contractors · Custom builds",
  h1: "Custom software and CRM builds for contractors",
  intro:
    "Custom software is a tool built for the way one company works, instead of a product built for every company. NewRevGen builds custom CRMs, customer portals, internal tools, and AI agents for contractors and service companies when the software they already pay for cannot do the job, and connects them to the systems they keep.",
  quickAnswers: [
    {
      q: "When does a contractor need custom software?",
      a: "When the work depends on a spreadsheet, a whiteboard, or one person's memory because no product fits, or when two systems you rely on cannot share information. If an off-the-shelf tool covers most of the need, we will usually recommend setting that up instead.",
    },
    {
      q: "What is a custom CRM?",
      a: "A custom CRM tracks customers, jobs, and follow-up the way your company actually works, with the fields, stages, and screens you need. For some companies it replaces a CRM that never fit. For others it sits beside their field-service software and handles what that software cannot.",
    },
    {
      q: "What kinds of custom AI solutions do you build?",
      a: "AI agents that answer questions from your own documents and job history, draft replies and estimates for a person to review, sort incoming email and documents, and pull information from one system into another. Each one is built around a specific task and keeps a person in charge of decisions.",
    },
    {
      q: "Do I own what you build?",
      a: "Ownership and hosting are agreed before the build starts and written into the scope. Your data stays yours either way.",
    },
  ],
  sections: [
    {
      heading: "When off-the-shelf software is not enough",
      paragraphs: [
        "Most contractors should start with the software they already pay for, set up properly. Custom software makes sense when a workflow is central to how you make money and no product handles it well, or when the workarounds cost more time than a build would.",
      ],
      bullets: [
        "A process lives in a spreadsheet that several people edit and nobody trusts.",
        "Two systems you depend on do not share information, so someone retypes it.",
        "Customers call to ask for status updates that a portal could show them.",
        "The owner is the only person who knows how a key task gets done.",
      ],
    },
    {
      heading: "What we build",
      paragraphs: [
        "Every build starts with one workflow and a clear way to tell whether it works.",
      ],
      bullets: [
        "Custom CRMs for companies whose sales process does not fit a standard pipeline, such as commercial roofing bids or multi-phase paving projects.",
        "Customer portals where homeowners, property managers, or general contractors can see job status, documents, and invoices.",
        "Internal tools for scheduling, dispatch boards, takeoffs, material ordering, and inspection checklists.",
        "AI agents that answer staff questions from your manuals and past jobs, or draft estimates and replies for review.",
        "Integrations that connect your CRM, accounting, phone system, and supplier portals.",
      ],
    },
    {
      heading: "Examples by trade",
      paragraphs: [
        "These are the kinds of tools contractors ask for. Each one is scoped after a call.",
      ],
      bullets: [
        "Roofing: a commercial bid tracker with property manager portals, or an insurance claim tracker that follows each job from inspection to supplement.",
        "Paving: a bid and takeoff tool that turns measurements into material and crew estimates.",
        "HVAC and plumbing: a maintenance agreement tool that tracks visits, renewals, and equipment history.",
        "Propane and fuel delivery: a route and tank-level view built from delivery tickets and customer accounts.",
        "Waste and moving: a dispatch board that shows crews, trucks, and jobs on one screen.",
      ],
    },
    {
      heading: "How a build works",
      steps: [
        "Map the workflow as it runs today and agree on what the tool must do.",
        "Write a short scope with what will be built, what it connects to, and how success will be measured.",
        "Build a working first version, and test it with the people who will use it.",
        "Roll it out, train the team, and adjust based on real use.",
        "Keep it running, or hand it over, as agreed in the scope.",
      ],
      paragraphs: [],
      closing:
        "We keep builds small at first. A working tool for one workflow is worth more than a large system that is never finished.",
    },
  ],
  setup: {
    heading: "What NewRevGen builds",
    intro: "We build around one workflow at a time and connect each tool to the systems you keep.",
    items: [
      {
        title: "Custom CRMs",
        text: "Customer, job, and follow-up tracking with the stages and fields your company uses.",
      },
      {
        title: "Customer portals",
        text: "Job status, documents, and invoices for homeowners, property managers, or GCs.",
      },
      {
        title: "Internal tools",
        text: "Dispatch boards, takeoff tools, checklists, and ordering screens for your team.",
      },
      {
        title: "AI agents",
        text: "Assistants that answer from your own documents and draft work for a person to review.",
      },
      {
        title: "Integrations",
        text: "Connections between your CRM, accounting, phone system, and supplier portals.",
      },
      {
        title: "Ongoing support",
        text: "Fixes, changes, and monitoring after launch, or a clean hand-over to your team.",
      },
    ],
    approvalNote: "Scope, ownership, and hosting are agreed in writing before anything is built. AI agents draft work; a person approves it.",
  },
  related: [
    {
      href: "/data-entry-automation",
      label: "Data entry automation",
      description: "Move information between systems without retyping it.",
    },
    {
      href: "/custom-reporting",
      label: "Custom reporting for contractors",
      description: "Owner dashboards and reports from the systems you already use.",
    },
    {
      href: "/resources/what-a-practical-ai-pilot-looks-like",
      label: "What a practical AI pilot looks like",
      description: "How to scope a small first project and measure it.",
    },
    {
      href: "/industries/waste-moving-logistics",
      label: "AI for waste, moving, and logistics",
      description: "Faster quotes, dispatch changes, and automatic customer status updates.",
    },
    {
      href: "/operations",
      label: "Systems for contractors",
      description: "Every system NewRevGen sets up for contractors and field-service companies.",
    },
    {
      href: "/outbound-automation",
      label: "Outbound automation",
      description: "Reach past customers and commercial buyers on a steady schedule.",
    },
  ],
  faq: {
    ...faqHelper,
    headline: "Questions about custom software.",
    items: [
      {
        q: "How much does custom software cost?",
        a: "It depends on what the tool must do and what it connects to. We scope each build after a call and give you a fixed scope before any work starts. Small, focused tools cost far less than full platforms, which is one reason we start small.",
      },
      {
        q: "Should I build a custom CRM or use ServiceTitan, Jobber, or Housecall Pro?",
        a: "If one of those products fits your work, use it and set it up well. A custom CRM makes sense when your sales process, such as commercial bids or multi-phase projects, does not fit their pipelines, or when you need something they cannot do beside them.",
      },
      {
        q: "How long does a custom build take?",
        a: "A focused tool for one workflow can often be in use within weeks. Larger systems are built in stages, with a working piece delivered at each stage.",
      },
      {
        q: "Will it work with my current software?",
        a: "Connecting to the systems you keep is part of every build. When a system does not allow a connection, we tell you before the build starts.",
      },
      {
        q: "Who maintains it after launch?",
        a: "We can keep it running and make changes as your business changes, or hand it over to your team or another developer with documentation. That is agreed in the scope.",
      },
    ],
  },
  cta: {
    headlineLine1: "Have a tool",
    headlineLine2: "in mind?",
    description:
      "Tell us what you are trying to do, what you use today, and where it falls short. We will tell you whether a custom build makes sense or whether your current software can do it.",
    ctaLabel: "Talk to NewRevGen",
    ctaHref: "/contact",
  },
  service: {
    name: "Custom software for contractors",
    serviceType: "Custom software, CRM, and AI agent development",
    description:
      "NewRevGen builds custom software for contractors and service companies, including custom CRMs, customer portals, internal tools, AI agents, and integrations with existing systems, scoped in writing before each build.",
    audience: "Owner-led contractors and service businesses",
  },
};

export const serviceLinePages: ServicePageContent[] = [
  outboundAutomationContent,
  dataEntryAutomationContent,
  customReportingContent,
  automatedMessagesContent,
  customSoftwareContent,
];
