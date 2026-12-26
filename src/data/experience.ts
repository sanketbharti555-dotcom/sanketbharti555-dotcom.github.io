export interface ExperienceItem {
  id: string;
  organization: string;
  designation: string;
  period: string;
  location: string;
  type: 'Leadership & Operations' | 'Engineering & Field' | 'Education & Entrepreneurship' | 'Independent Practice';
  summary: string;
  responsibilities: string[];
  challengesHandled: string[];
  methodsUsed: string[];
  toolsAndTech: string[];
  contributions: string[];
  verifiedAchievements: string[];
  skillsDeveloped: string[];
  professionalImpact: string;
}

export const experienceTimeline: ExperienceItem[] = [
  {
    id: 'prime-classes-lead',
    organization: 'The Prime Classes',
    designation: 'Technical Product Manager, Digital Operations Lead & HR Manager (COO-Track Scope)',
    period: 'Jan 2024 – Present',
    location: 'Gwalior, Madhya Pradesh',
    type: 'Leadership & Operations',
    summary:
      'Expanded from systems coordination into cross-functional institutional leadership covering EdTech product operations, digital marketing, content strategy, HR administration, and AI workflow automation.',
    responsibilities: [
      'Direct end-to-end EdTech operations and digital course product workflows on the Classplus platform from launch through ongoing delivery.',
      'Serve as Content & Social Media Lead managing publishing calendars, YouTube live sessions, studio production, and audience engagement.',
      'Manage HR coordination, employee relations, recruitment support, and cross-functional workflows across IT, academics, marketing, and support.',
      'Lead paid and organic digital marketing campaigns, WordPress website SEO improvements, and automated lead tracking.',
    ],
    challengesHandled: [
      'Bridging disconnected records across admissions, marketing, student identity, homework tracking, fees, and faculty reporting.',
      'Ensuring non-technical teams could adopt digital workflows reliably without slowing down daily academic operations.',
      'Maintaining instructional quality, factual accuracy, and consistent digital visibility across multiple competitive exam tracks.',
    ],
    methodsUsed: [
      'First-principles workflow mapping and cross-department SOP design',
      'Automated spreadsheet-based reporting and data validation',
      'Google Search Console telemetry and structured-data SEO audits',
      'Structured hiring demos and periodic instructional content reviews',
    ],
    toolsAndTech: [
      'Google Sheets',
      'Google Apps Script',
      'OpenRouter API',
      'Classplus',
      'WordPress & Rank Math SEO',
      'OBS Studio',
      'WhatsApp Cloud API',
      'GitHub & Render',
      'Canva',
    ],
    contributions: [
      'Designed a unified multi-department operational workflow linking admissions, student records, academic updates, and performance tracking.',
      'Built automated reporting scripts, WhatsApp Cloud API lead-tracking automation (TPC Bot), and structured JSON-LD SEO schema on theprimeclasses.com.',
      'Established studio production configurations and content calendars supporting regular YouTube sessions and exam-prep campaigns.',
    ],
    verifiedAchievements: [
      'Transitioned daily cross-department coordination from ad-hoc manual tracking to structured, auditable digital workflows.',
      'Deployed EducationalOrganization and LocalBusiness structured data plus Google Play app integration across core web pages.',
      'Progressed through expanding leadership mandates covering HR, Social Media Management, Digital Operations, and Technical Product Management.',
    ],
    skillsDeveloped: [
      'Technical Product Management',
      'Business & EdTech Operations',
      'AI & Workflow Automation',
      'HR Operations & Team Coordination',
      'SEO & Digital Marketing Strategy',
    ],
    professionalImpact:
      'Created operational clarity across academic, marketing, and administrative functions—enabling leadership to monitor execution and scale digital course offerings systematically.',
  },
  {
    id: 'prime-classes-ops',
    organization: 'The Prime Classes',
    designation: 'Assistant Operations & Systems Manager (Publication & Records)',
    period: 'Jan 2023 – Dec 2023',
    location: 'Gwalior, Madhya Pradesh',
    type: 'Leadership & Operations',
    summary:
      'Laid the structured data and operational foundation for the institute by migrating manual recordkeeping into organized digital systems.',
    responsibilities: [
      'Supported the transition from paper and manual recordkeeping to structured Google Sheets workflows.',
      'Coordinated academic records, publication schedules, and internal reporting visibility across teams.',
      'Assisted leadership with day-to-day operational troubleshooting and process standardization.',
    ],
    challengesHandled: [
      'High error rates and retrieval delays inherent in manual paper-based academic and administrative logs.',
      'Standardizing data entry habits across staff with varied digital familiarity.',
    ],
    methodsUsed: [
      'Structured spreadsheet schema design',
      'Process documentation and checklist-based verification',
      'Incremental staff onboarding',
    ],
    toolsAndTech: ['Google Sheets', 'Microsoft Excel', 'Google Workspace', 'Document Formatting Tools'],
    contributions: [
      'Built clean, standardized record templates that became the backbone for later Apps Script automation.',
      'Improved internal visibility into daily operational status and publication pipelines.',
    ],
    verifiedAchievements: [
      'Successfully moved core institutional tracking from manual registers to repeatable digital reporting—earning promotion to broader leadership scope in 2024.',
    ],
    skillsDeveloped: [
      'Operational Analysis',
      'Data Organization & Validation',
      'Process Documentation',
      'Stakeholder Communication',
    ],
    professionalImpact:
      'Established the data hygiene and process discipline required for the institute’s subsequent digital expansion.',
  },
  {
    id: 'tulip-internship',
    organization: 'TULIP (The Urban Learning Internship Program)',
    designation: 'Town Planning Intern',
    period: 'Jan 2022 – Mar 2022',
    location: 'Lucknow, Uttar Pradesh',
    type: 'Engineering & Field',
    summary:
      'Completed a structured urban and town planning internship applying civil engineering fundamentals to real-world civic planning workflows.',
    responsibilities: [
      'Supported town planning documentation, site-level observations, and municipal planning coordination tasks.',
      'Applied civil engineering and surveying principles to urban planning reference work.',
    ],
    challengesHandled: [
      'Translating academic civil engineering frameworks into practical public-sector planning constraints and multi-stakeholder timelines.',
    ],
    methodsUsed: ['Field observation', 'Technical documentation', 'Structured engineering analysis'],
    toolsAndTech: ['Engineering Surveying Principles', 'Technical Reporting', 'Spreadsheets'],
    contributions: [
      'Assisted planning workflows with organized field inputs and structured documentation.',
    ],
    verifiedAchievements: [
      'Completed formal 3-month TULIP Town Planning internship in Lucknow.',
    ],
    skillsDeveloped: ['Urban & Town Planning Exposure', 'Technical Reporting', 'Civic Coordination'],
    professionalImpact:
      'Strengthened real-world perspective on public infrastructure planning, compliance, and stakeholder coordination.',
  },
  {
    id: 'mprrda-training',
    organization: 'Madhya Pradesh Rural Road Development Authority (MPRRDA)',
    designation: 'Civil Engineering Field Trainee / Intern',
    period: 'Academic Engineering Field Training (2019–2020)',
    location: 'Madhya Pradesh',
    type: 'Engineering & Field',
    summary:
      'Hands-on field exposure in rural road construction, subgrade soil testing, pavement-layer quality assurance, and compliance reporting.',
    responsibilities: [
      'Assisted site inspection activities across rural road construction stages.',
      'Observed and supported subgrade soil evaluation, compaction measurements, and pavement-layer QA/QC checks.',
      'Prepared structured field compliance and inspection documentation.',
    ],
    challengesHandled: [
      'Reconciling theoretical IRC standards with real field variability in soil moisture, compaction, and site logistics.',
    ],
    methodsUsed: ['QA/QC field inspection', 'Soil & compaction verification', 'IRC standards reference'],
    toolsAndTech: ['CBR & Proctor Testing Methods', 'Atterberg Limits Analysis', 'Site Inspection Logs'],
    contributions: [
      'Supported accurate field quality logging and subgrade compliance observations.',
    ],
    verifiedAchievements: [
      'Completed verified rural road QA/QC field training directly complementing B.E. major and minor civil engineering projects.',
    ],
    skillsDeveloped: ['Civil Site Inspection', 'QA/QC Documentation', 'Soil & Pavement Evaluation'],
    professionalImpact:
      'Instilled the engineering verification mindset—checking ground truth rather than relying on paper assumptions—that now anchors my digital operations work.',
  },
  {
    id: 'funsics-founder',
    organization: 'Funsics',
    designation: 'Founder & Operations Manager',
    period: '2018 – 2021',
    location: 'Gwalior, Madhya Pradesh',
    type: 'Education & Entrepreneurship',
    summary:
      'Founded and operated an independent technical coaching initiative, managing teaching delivery, budgeting, logistics, and learner coordination.',
    responsibilities: [
      'Designed and delivered concept-first technical and physics instruction.',
      'Managed end-to-end operational logistics, fee/budget planning, scheduling, and student/parent communication.',
    ],
    challengesHandled: [
      'Balancing teaching quality with lean operational budgeting and student retention as a founder-operator.',
    ],
    methodsUsed: ['First-principles pedagogy', 'Lean resource management', 'Direct learner feedback loops'],
    toolsAndTech: ['Curriculum Planning', 'Budget Spreadsheets', 'Presentation & Teaching Aids'],
    contributions: [
      'Built an end-to-end coaching operation from scratch while completing engineering studies.',
    ],
    verifiedAchievements: [
      'Sustained multi-year operations (2018–2021) combining academic delivery with practical business ownership.',
    ],
    skillsDeveloped: ['Entrepreneurial Ownership', 'Budgeting & Logistics', 'Teaching & Mentoring'],
    professionalImpact:
      'Developed early full-ownership habits—learning how curriculum, operations, finance, and human trust depend on each other.',
  },
  {
    id: 'physics-teaching',
    organization: 'Private Tutoring & Formal Physics Instruction (incl. Theory of Physics)',
    designation: 'Physics Tutor & Assistant Physics Teacher',
    period: '2016 – 2022',
    location: 'Gwalior, Madhya Pradesh',
    type: 'Education & Entrepreneurship',
    summary:
      'Six years of physics instruction through home tutoring (from 2016) and formal classroom teaching (2022), focusing on conceptual clarity and analytical problem solving.',
    responsibilities: [
      'Taught Physics fundamentals, derivations, and numerical problem solving to secondary and competitive-track learners.',
      'Diagnosed individual conceptual gaps and adapted explanations to each student’s learning pace.',
    ],
    challengesHandled: [
      'Helping students move away from rote memorization toward logical first-principles reasoning.',
    ],
    methodsUsed: ['First-principles derivation', 'Visual & intuitive analogies', 'Diagnostic practice'],
    toolsAndTech: ['Structured Notes', 'Problem Sets', 'Classroom & 1-on-1 Mentoring'],
    contributions: [
      'Guided students through challenging physics concepts with structured analytical methods.',
    ],
    verifiedAchievements: [
      'Maintained 6 years of consistent teaching practice that directly shaped my communication and mentoring clarity.',
    ],
    skillsDeveloped: ['Physics Instruction', 'Communication & Empathy', 'Diagnostic Coaching'],
    professionalImpact:
      'Honed the ability to explain complex technical systems clearly to non-technical audiences—a core advantage in cross-functional leadership.',
  },
  {
    id: 'independent-digital',
    organization: 'Independent Digital & Social Media Practice',
    designation: 'Self-Employed Social Media & Marketing Specialist',
    period: 'Feb 2021 – Present',
    location: 'Gwalior, Madhya Pradesh',
    type: 'Independent Practice',
    summary:
      'Ongoing independent practice in social media strategy, content creation, video production, and digital marketing workflows.',
    responsibilities: [
      'Plan social media calendars, video production workflows, copywriting, and audience engagement initiatives.',
      'Experiment with AI tools, web automation, and digital growth techniques for practical business use cases.',
    ],
    challengesHandled: [
      'Keeping content output consistent and authentic without losing strategic focus or relying on generic templates.',
    ],
    methodsUsed: ['Content calendar systems', 'Audience retention review', 'Iterative creative testing'],
    toolsAndTech: ['WordPress', 'Canva', 'OBS Studio', 'Audacity', 'Meta / YouTube / Google Ads Concepts'],
    contributions: [
      'Built practical, repeatable content production and digital branding workflows.',
    ],
    verifiedAchievements: [
      'Sustained multi-year independent practice feeding directly into institutional digital growth roles.',
    ],
    skillsDeveloped: ['Social Media Strategy', 'Video Production & Editing', 'Copywriting', 'Self-Directed Execution'],
    professionalImpact:
      'Bridges operational management with hands-on creative execution and digital distribution.',
  },
];
