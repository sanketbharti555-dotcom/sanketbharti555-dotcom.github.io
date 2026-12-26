export interface ToolItem {
  name: string;
  whyIUseIt: string;
  workflowFit: string;
  familiarity: 'Core Daily Tool' | 'Hands-On Project Use' | 'Foundational Exposure';
}

export interface ToolCategory {
  id: string;
  category: string;
  subtitle: string;
  tools: ToolItem[];
}

export const toolEcosystem: ToolCategory[] = [
  {
    id: 'ops-automation',
    category: 'Operations, Spreadsheets & Automation',
    subtitle: 'Turning fragmented records into auditable, low-friction daily workflows.',
    tools: [
      {
        name: 'Google Sheets & Microsoft Excel',
        whyIUseIt: 'Universal adoption across non-technical teams with fast iteration for structured ledgers and KPIs.',
        workflowFit: 'Serves as the operational layer for admissions, attendance, performance tracking, and automated reporting.',
        familiarity: 'Core Daily Tool',
      },
      {
        name: 'Google Apps Script',
        whyIUseIt: 'Zero-infrastructure automation directly inside Google Workspace.',
        workflowFit: 'Automates multi-tab syncs, scheduled summaries, form-to-sheet processing, and alert triggers.',
        familiarity: 'Core Daily Tool',
      },
      {
        name: 'Classplus (EdTech Platform)',
        whyIUseIt: 'Reliable third-party course delivery, test, and student app infrastructure.',
        workflowFit: 'Administered for course setup, student onboarding, homework workflows, and parent issue resolution.',
        familiarity: 'Core Daily Tool',
      },
      {
        name: 'WhatsApp Cloud API',
        whyIUseIt: 'Meets students and parents on the messaging channel they already check daily.',
        workflowFit: 'Powers automated lead capture and Google Sheets logging (TPC Bot).',
        familiarity: 'Hands-On Project Use',
      },
    ],
  },
  {
    id: 'dev-ai',
    category: 'Software Development, AI & Deployment',
    subtitle: 'Building custom APIs, multi-tenant systems, and practical LLM integrations.',
    tools: [
      {
        name: 'OpenRouter API & LLM Workflows',
        whyIUseIt: 'Unified model access for testing and integrating practical AI capabilities without vendor lock-in.',
        workflowFit: 'Connects AI-assisted drafting, summarization, and structured workflow tasks into operational tools.',
        familiarity: 'Hands-On Project Use',
      },
      {
        name: 'TypeScript, Node.js, NestJS & Next.js',
        whyIUseIt: 'End-to-end type safety and clean modular architecture for full-stack operational tools.',
        workflowFit: 'Used to build Company OS Core (multi-tenant ERP) and backend automation APIs.',
        familiarity: 'Hands-On Project Use',
      },
      {
        name: 'PostgreSQL (Prisma + RLS) & Redis (BullMQ)',
        whyIUseIt: 'Strict relational integrity, tenant isolation, and resilient background job queues.',
        workflowFit: 'Powers database-to-Sheets outbox mirroring and retryable background sync jobs.',
        familiarity: 'Hands-On Project Use',
      },
      {
        name: 'GitHub, GitHub Actions & Render / Vercel',
        whyIUseIt: 'Versioned source control and automated continuous deployment without manual server toil.',
        workflowFit: 'Hosts repositories, backend APIs, static portfolios, and automated build pipelines.',
        familiarity: 'Core Daily Tool',
      },
    ],
  },
  {
    id: 'marketing-seo',
    category: 'Digital Marketing, SEO & Web Management',
    subtitle: 'Measuring real search demand and structuring websites for discoverability.',
    tools: [
      {
        name: 'WordPress, Elementor & Rank Math SEO',
        whyIUseIt: 'Fast publishing and structured SEO control for institutional websites.',
        workflowFit: 'Manages pages, REST API content updates, clean slugs, and JSON-LD schema.',
        familiarity: 'Core Daily Tool',
      },
      {
        name: 'Google Search Console',
        whyIUseIt: 'Direct ground-truth telemetry on search impressions, clicks, CTR, and indexing.',
        workflowFit: 'Drives content refresh priorities and technical SEO fixes.',
        familiarity: 'Core Daily Tool',
      },
      {
        name: 'Google Ads, Meta (Facebook) Ads & YouTube Ads',
        whyIUseIt: 'Targeted local and digital acquisition for student enrollments and brand awareness.',
        workflowFit: 'Planned and monitored alongside organic content calendars.',
        familiarity: 'Hands-On Project Use',
      },
      {
        name: 'cPanel & Web Hosting Workflows',
        whyIUseIt: 'Direct visibility into live hosting environments, DNS, and deployment syncs.',
        workflowFit: 'Supports site maintenance, caching hygiene, and GitHub-to-server workflows.',
        familiarity: 'Hands-On Project Use',
      },
    ],
  },
  {
    id: 'media-production',
    category: 'Media, Studio & Visual Communication',
    subtitle: 'Producing clear educational videos, thumbnails, and structured brand visuals.',
    tools: [
      {
        name: 'OBS Studio',
        whyIUseIt: 'Reliable open-source live streaming and multi-scene studio recording.',
        workflowFit: 'Configured for live exam-solution sessions, faculty recordings, and clean downscale output.',
        familiarity: 'Core Daily Tool',
      },
      {
        name: 'Canva & Image Editing Tools',
        whyIUseIt: 'Fast turnaround for clean 2D educational graphics, thumbnails, and social assets.',
        workflowFit: 'Produces structured visual grids, course banners, and presentation decks.',
        familiarity: 'Core Daily Tool',
      },
      {
        name: 'Audacity & Video Editing Workflows',
        whyIUseIt: 'Clean audio leveling and practical video cuts for instructional clarity.',
        workflowFit: 'Polishes recorded lectures, reels, and promotional clips.',
        familiarity: 'Hands-On Project Use',
      },
    ],
  },
  {
    id: 'engineering-analytical',
    category: 'Civil Engineering & Analytical Foundations',
    subtitle: 'Grounded engineering methods that inform technical and infrastructure work.',
    tools: [
      {
        name: 'IRC Standards & Geometric Design Methods',
        whyIUseIt: 'Authoritative Indian road design standards ensuring structural and geometric safety.',
        workflowFit: 'Applied in highway alignment, sight-distance, and pavement thickness studies.',
        familiarity: 'Foundational Exposure',
      },
      {
        name: 'Geotechnical Testing (CBR, Proctor, Atterberg)',
        whyIUseIt: 'Empirical lab and field measurements for subgrade bearing reliability.',
        workflowFit: 'Used during B.E. major project and MPRRDA rural road QA/QC training.',
        familiarity: 'Foundational Exposure',
      },
    ],
  },
];
