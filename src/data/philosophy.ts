export interface PhilosophyStage {
  number: string;
  title: string;
  shortLabel: string;
  coreQuestion: string;
  summary: string;
  details: string[];
  caseStudyApplication: string;
}

export const philosophyStages: PhilosophyStage[] = [
  {
    number: '01',
    title: 'Understand',
    shortLabel: 'Deep Context',
    coreQuestion: 'What is the real objective, who is affected, and what constraints actually govern the situation?',
    summary: 'Understand the problem deeply before proposing any solution.',
    details: [
      'Clarify context, core objectives, stakeholders, operational constraints, and unspoken expectations.',
      'Listen to frontline users—not just top-level assumptions—to surface underlying needs.',
    ],
    caseStudyApplication:
      'At The Prime Classes, before digitizing operations, I mapped how admissions counselors, faculty, HR, and parents interacted daily and identified where manual registers caused delays and blind spots.',
  },
  {
    number: '02',
    title: 'Deconstruct',
    shortLabel: 'Root Causes',
    coreQuestion: 'Which parts are surface symptoms and which are structural root causes?',
    summary: 'Break complex problems into smaller, manageable components and separate symptoms from root causes.',
    details: [
      'Decompose cross-department friction into discrete data flows: intake, identity, attendance, fees, and reporting.',
      'Isolate bottlenecks that cascade downstream rather than patching isolated symptoms.',
    ],
    caseStudyApplication:
      'Separated "missed parent follow-ups" (symptom) from disconnected admission-to-student-record handoffs between Sales, Marketing, and Academics (root cause).',
  },
  {
    number: '03',
    title: 'Analyse',
    shortLabel: 'Evidence',
    coreQuestion: 'What do the actual records, dependencies, and patterns show?',
    summary: 'Examine available data, evidence, assumptions, dependencies, patterns, and possible consequences.',
    details: [
      'Audit historical records, error frequencies, handoff times, and recurring edge cases.',
      'Document every assumption explicitly so hidden dependencies do not break later.',
    ],
    caseStudyApplication:
      'Audited existing registers, spreadsheet formats, Classplus workflows, and staff handoff routines to identify duplicate entry points and inconsistent student identifiers.',
  },
  {
    number: '04',
    title: 'Explore',
    shortLabel: 'Options',
    coreQuestion: 'What conventional, unconventional, technical, and human-centred paths exist?',
    summary: 'Generate multiple possible solutions across process, people, and technology.',
    details: [
      'Compare off-the-shelf SaaS, spreadsheet-plus-script automation, custom web apps, and simple SOP changes.',
      'Avoid locking into the first workable idea before exploring leaner alternatives.',
    ],
    caseStudyApplication:
      'Evaluated buying an expensive custom ERP, keeping manual Excel sheets with stricter SOPs, or building a unified Google Sheets + Google Apps Script + Classplus operational bridge.',
  },
  {
    number: '05',
    title: 'Challenge Myself',
    shortLabel: 'Self-Critique',
    coreQuestion: 'Where could my own preferred solution fail, introduce bias, or create new friction?',
    summary: 'Actively question my own assumptions, biases, blind spots, contradictions, and failure points.',
    details: [
      'Stress-test every proposal with constructive self-criticism: What happens when internet drops, staff forget a step, or formats change?',
      'Eliminate over-engineered ideas that look impressive on paper but fail under daily workload.',
    ],
    caseStudyApplication:
      'Challenged the impulse to build a complex standalone app immediately—recognizing that non-technical staff already knew spreadsheets and a steep UI change would stall adoption.',
  },
  {
    number: '06',
    title: 'Rational Evaluation',
    shortLabel: 'Trade-Offs',
    coreQuestion: 'Which option delivers the best balance of effectiveness, cost, time, feasibility, and sustainability?',
    summary: 'Compare candidate solutions objectively across 9 practical criteria.',
    details: [
      'Score options on Effectiveness, Accuracy, Cost, Time, Feasibility, Scalability, Available Resources, Risk, and Long-Term Sustainability.',
      'Choose the solution with the highest real-world return per unit of complexity.',
    ],
    caseStudyApplication:
      'Selected Google Sheets + Apps Script + automated reporting for immediate zero-license-cost rollout, while later architecting Company OS Core (NestJS + two-way Sheets sync) for multi-tenant scalability.',
  },
  {
    number: '07',
    title: 'Human Perspective',
    shortLabel: 'People First',
    coreQuestion: 'How will real people feel, behave, and interact with this change under daily pressure?',
    summary: 'Consider human emotions, behaviour, psychology, accessibility, motivation, and communication.',
    details: [
      'Design clear labels, minimal clicks, and transparent accountability so staff see the tool as help rather than surveillance.',
      'Communicate the "why" clearly to build genuine buy-in across teams.',
    ],
    caseStudyApplication:
      'Structured input tabs around each team’s natural daily language and trained staff incrementally, ensuring smooth adoption across counselors, faculty, and support teams.',
  },
  {
    number: '08',
    title: 'Technology Integration',
    shortLabel: 'Smart Tech',
    coreQuestion: 'Where do AI, automation, APIs, or digital tools add genuine leverage?',
    summary: 'Apply technology, AI, automation, and engineering principles only where they create meaningful value.',
    details: [
      'Automate repetitive data sync, lead routing, reporting summaries, and error validation.',
      'Keep human judgment in charge of sensitive academic, HR, and parent communication.',
    ],
    caseStudyApplication:
      'Integrated Google Apps Script triggers, OpenRouter API workflows, and WhatsApp Cloud API lead tracking (TPC Bot) to automate repetitive reporting and lead capture.',
  },
  {
    number: '09',
    title: 'Execute',
    shortLabel: 'Action',
    coreQuestion: 'How do we convert the chosen strategy into clear, measurable, step-by-step execution?',
    summary: 'Translate the selected solution into practical, structured, accountable action.',
    details: [
      'Roll out in controlled phases with clear ownership, documentation, and fallback procedures.',
      'Track concrete milestones instead of vague progress updates.',
    ],
    caseStudyApplication:
      'Deployed unified admission-to-student-record workflows, teacher/student performance tracking, and scheduled reporting across Sales, Marketing, and Academic teams.',
  },
  {
    number: '10',
    title: 'Measure & Improve',
    shortLabel: 'Iterate',
    coreQuestion: 'What actually happened after launch, what broke, and how do we refine it?',
    summary: 'Evaluate results, collect feedback, learn from mistakes, and continuously refine the system.',
    details: [
      'Monitor error logs, staff feedback, turnaround times, and real outcomes.',
      'Turn operational lessons into stronger next-generation architectures.',
    ],
    caseStudyApplication:
      'Continuous operational audits revealed edge cases in manual sheet edits—directly inspiring the validated two-way sync and Sync Errors logging built into Company OS Core.',
  },
];

export const philosophyCaseStudy = {
  badge: 'Verified Real-World Case Study',
  title: 'Unifying Multi-Department EdTech Operations at The Prime Classes',
  context:
    'Transitioning a multi-department coaching and EdTech institute from fragmented manual recordkeeping to connected, automated operational workflows across Sales, Marketing, HR, and Academics.',
  criteriaEvaluated: [
    'Effectiveness',
    'Accuracy',
    'Cost',
    'Time',
    'Feasibility',
    'Scalability',
    'Available Resources',
    'Risk',
    'Long-Term Sustainability',
  ],
};
