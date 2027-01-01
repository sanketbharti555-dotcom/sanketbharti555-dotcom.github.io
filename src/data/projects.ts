export interface ProjectItem {
  id: string;
  title: string;
  category: 'Software & Architecture' | 'Operations & Automation' | 'Digital Growth & SEO' | 'Civil Engineering' | 'Entrepreneurship';
  status: 'Completed' | 'Ongoing' | 'Academic';
  tagline: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  constraints: string[];
  role: string;
  researchAndAnalysis: string;
  alternativesConsidered: string[];
  decisionMakingProcess: string;
  implementation: string;
  toolsAndTech: string[];
  challenges: string[];
  solutions: string[];
  results: string[];
  lessonsLearned: string[];
  futureImprovements: string[];
  featured?: boolean;
  repoUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  relatedSkillIds: string[];
}

export const projectsList: ProjectItem[] = [
  {
    id: 'adarsh-saraswati-school-website',
    title: '100% Free Dynamic School Website & Custom CMS',
    category: 'Software & Architecture',
    status: 'Completed',
    featured: true,
    tagline:
      'Bilingual (Hindi & English) dynamic school website and 21-section custom CMS built for Adarsh Saraswati Shiksha Mandir Junior High School on zero-additional-cost cloud infrastructure.',
    overview:
      'Designed and developed a production bilingual school website (17 public pages) paired with a 21-section custom content management system for Adarsh Saraswati Shiksha Mandir Junior High School (Kalpi, Jalaun, Uttar Pradesh). Built on a zero-additional-cost cloud stack combining Cloudflare Workers, Firebase Authentication, Google Apps Script, Google Sheets (28-tab structured database), Google Drive, and GitHub Actions.',
    problemStatement:
      'Local schools often face a difficult trade-off between expensive annual hosting/CMS subscriptions and static brochures that staff cannot update independently for admissions, notices, gallery photos, or career applications.',
    objectives: [
      'Deliver a fast, responsive, mobile-first bilingual (Hindi & English) school website with 17 public pages.',
      'Provide a 21-section custom CMS and drag-and-drop page builder so school staff can manage content without recurring hosting fees.',
      'Digitize online admission registration, enquiries, and career applications with photo/resume uploads, automated PDF acknowledgements, and email automation.',
    ],
    constraints: [
      'Zero additional recurring cloud or server hosting budget — must operate strictly on reliable free-tier cloud infrastructure.',
      'Strict privacy boundaries: private school repository, student records, admin credentials, and internal documents must never be exposed publicly.',
      'Must remain intuitive for school staff while supporting both Hindi and English audiences on mobile networks.',
    ],
    role: 'Full Stack Developer',
    researchAndAnalysis:
      'Mapped the complete public and administrative lifecycle of a Junior High School—from bilingual parent discovery and notice updates to admission registration, enquiry tracking, gallery curation, blog/SEO metadata, and teacher career applications.',
    alternativesConsidered: [
      'Paid WordPress or SaaS school ERP hosting (introduces recurring annual server, plugin, and maintenance costs).',
      'Purely static HTML site without a CMS (requires a developer for every notice, photo, or content update).',
    ],
    decisionMakingProcess:
      'Architected a decoupled zero-cost serverless stack: static frontend assets deployed via GitHub Actions to Cloudflare Workers, Firebase Authentication for admin access control, Google Apps Script as the serverless API/automation layer, a 28-tab Google Sheets workbook as the structured database, and Google Drive for organized media, photo, and resume storage.',
    implementation:
      'Implemented 17 public bilingual pages (Homepage, About, Academics, Online Registration, Enquiry, Photo Gallery, Notices, Careers, FAQ, Blog, Contact, and supporting pages), a 21-section custom CMS with drag-and-drop page builder, Firebase Authentication, Google Apps Script backend connected to a 28-tab Google Sheets database and Google Drive folders, automated PDF acknowledgement generation, email automation, SEO/blog management, and automated GitHub Actions deployment to Cloudflare Workers.',
    toolsAndTech: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Cloudflare Workers',
      'Firebase Authentication',
      'Google Apps Script',
      'Google Sheets API',
      'Google Drive API',
      'GitHub Actions',
      'Google Antigravity',
    ],
    challenges: [
      'Coordinating dynamic CMS updates, file uploads (photos and resumes), PDF acknowledgements, and email automation entirely within free-tier serverless limits.',
      'Maintaining clean bilingual (Hindi & English) UX consistency across 17 public pages and responsive mobile viewports.',
      'Ensuring strict separation between public-facing approved school assets and private administrative/applicant records.',
    ],
    solutions: [
      'Structured a normalized 28-tab Google Sheets schema paired with Google Drive folder routing and Apps Script automation for admissions, enquiries, and careers.',
      'Implemented a bilingual toggle and mobile-first UI with sticky mobile actions (Call, WhatsApp, Register) and Cloudflare Workers edge delivery.',
      'Secured administrative workflows behind Firebase Authentication while serving only approved public content on the live site.',
    ],
    results: [
      'Verified in production: Live bilingual public website deployed on Cloudflare Workers with accessible Homepage, Photo Gallery, Online Registration, Careers, Enquiry, Notices, and responsive mobile views.',
      'Implemented across the full stack: 17 public pages, 21-section custom CMS with drag-and-drop page builder, Firebase Authentication, 28-tab Google Sheets database, Google Drive upload routing, automated PDF acknowledgements, email automation, and GitHub Actions CI/CD (end-to-end production traffic metrics are intentionally not fabricated).',
    ],
    lessonsLearned: [
      'Thoughtful free-tier cloud composition (Cloudflare Workers + Firebase Auth + Google Workspace APIs + GitHub Actions) can replace costly traditional hosting for small institutions when data boundaries are designed cleanly.',
      'Separating implemented architecture from production-verified surface checks keeps engineering documentation honest and auditable.',
    ],
    futureImprovements: [
      'Add automated end-to-end regression tests for bilingual forms, file uploads, and PDF acknowledgement flows.',
      'Connect a custom school domain on Cloudflare once procured by the institution and expand structured SEO schema.',
    ],
    liveUrl: 'https://website-schoolbysanket.a-s-s-s-samiti.workers.dev/',
    caseStudyUrl: '/projects/adarsh-saraswati/',
    relatedSkillIds: [
      'github-deployment',
      'workflow-automation',
      'google-sheets-apps-script',
      'technical-product-management',
      'seo',
      'software-testing',
    ],
  },
  {
    id: 'company-os-core',
    title: 'Company OS — Core Platform (Multi-Tenant Microkernel ERP)',
    category: 'Software & Architecture',
    status: 'Ongoing',
    tagline: 'Multi-tenant SaaS ERP combining NestJS, PostgreSQL RLS, BullMQ, and validated two-way Google Sheets sync.',
    overview:
      'A modular microkernel SaaS platform ("Controlled Lego / ISS" architecture) designed so growing organizations can manage employees, departments, roles, products, students, and notices while staying synchronized with familiar Google Sheets workflows.',
    problemStatement:
      'Small and mid-sized organizations struggle between fragile standalone spreadsheets and rigid enterprise ERPs that staff resist using.',
    objectives: [
      'Support strict multi-tenant data isolation across multiple organizations.',
      'Enforce a guided 4-step Organization Setup Wizard before unlocking core modules.',
      'Enable reliable, validated two-way synchronization between PostgreSQL and Google Sheets without silent data corruption.',
    ],
    constraints: [
      'Google Sheets API rate limits (HTTP 429) during burst updates.',
      'Need to prevent invalid manual spreadsheet edits from corrupting relational database integrity.',
      'Modular plugin architecture required so future vertical modules plug into one core engine.',
    ],
    role: 'Architect & Full-Stack Builder',
    researchAndAnalysis:
      'Analyzed real operational friction observed in daily EdTech management—specifically how teams prefer spreadsheet views for quick scanning while leadership needs relational integrity and audit trails.',
    alternativesConsidered: [
      'Pure spreadsheet + Apps Script suite (hits concurrency and relational integrity limits across multiple tenants).',
      'Database-only web ERP (creates adoption friction for teams reliant on Google Drive/Sheets exports).',
    ],
    decisionMakingProcess:
      'Chose a hybrid architecture: PostgreSQL 16 with Prisma + Row-Level Security (RLS) as the authoritative source of truth, paired with an Outbox + BullMQ debounced queue for DB → Sheets mirroring and whitelisted, row-hash-diffed Sheets → DB sync.',
    implementation:
      'Built as a TypeScript monorepo (`apps/api` in NestJS, `apps/web` in Next.js 14 + Tailwind CSS, `packages/plugin-sdk`) with Email/Password + Google OAuth 2.0, automatic Google Drive folder provisioning (`Company OS Data – <Org Name>`), exponential backoff on HTTP 429, DB-wins conflict resolution, and automatic reversion + logging to a `Sync Errors` tab.',
    toolsAndTech: ['TypeScript', 'NestJS', 'Next.js 14', 'PostgreSQL 16', 'Prisma ORM', 'Redis & BullMQ', 'Tailwind CSS', 'Google Drive & Sheets API', 'Docker Compose'],
    challenges: [
      'Preventing infinite sync loops and API throttling during batch edits.',
      'Handling invalid user edits in Google Sheets gracefully without breaking the queue.',
    ],
    solutions: [
      'Implemented row-hash diffing, debounced BullMQ jobs with `batchUpdate`, and exponential backoff.',
      'Added whitelisted editable columns, active Employee email validation, and automatic cell reversion with explicit `Sync Errors` logging.',
    ],
    results: [
      'Public open-source core repository with live deployment preview on Vercel.',
      'Working multi-tenant setup gate (`OrgSetupGuard`), automatic Drive folder creation, and core platform engines.',
    ],
    lessonsLearned: [
      'Data sync reliability depends more on clear conflict-resolution rules and error visibility than on raw sync speed.',
      'Enforcing onboarding gates upfront eliminates downstream configuration bugs.',
    ],
    futureImprovements: [
      'Expand domain plugin modules (attendance, fee ledger, CRM) atop the Plugin SDK.',
      'Add automated end-to-end integration test coverage for sync edge cases.',
    ],
    repoUrl: 'https://github.com/sanketbharti555-dotcom/company-os-core',
    liveUrl: 'https://company-os-core.vercel.app',
    relatedSkillIds: ['workflow-automation', 'technical-product-management', 'systems-thinking', 'github-deployment'],
  },
  {
    id: 'hikvision-cloud-attendance-bridge',
    title: 'End-to-End Hikvision Cloud Attendance Platform (IoT Bridge + Cloudflare D1 Employee & Admin Apps)',
    category: 'Operations & Automation',
    status: 'Completed',
    featured: true,
    tagline:
      '3-part private-by-design attendance suite: Hikvision HTTPS cloud bridge → Google Sheets → Cloudflare Pages/Workers/D1 Employee Portal & Admin App with two-way sync at $0/month.',
    overview:
      'Designed and deployed an automated IoT-to-cloud attendance pipeline that captures real-time biometric punch events from a LAN-connected Hikvision access control machine and logs them directly into Google Sheets. Engineered to run 24x7 within free cloud tiers while preparing structured logs for downstream PostgreSQL web-app synchronization.',
    problemStatement:
      'Traditional biometric attendance workflows require manual USB/CSV exports or keeping a dedicated office PC powered on 24x7 on the local LAN—while inbound polling from the cloud requires risky router port forwarding and paid static IPs.',
    objectives: [
      'Eliminate manual CSV/Excel attendance downloads and remove any dependency on a local office laptop.',
      'Ingest live biometric events over HTTPS without static IPs, port forwarding, or recurring server charges ($0/month).',
      'Prevent Hikvision offline-buffer retransmission queues from flooding live attendance sheets with historical backlog records.',
    ],
    constraints: [
      'Strict $0/month operating budget (Render 750 free instance hours/month + Google Apps Script free tier).',
      'Must handle varying Hikvision payload formats (JSON, Multipart Form-Data event_log, and XML) reliably.',
      'Private workplace credentials, device IPs, and production endpoints must remain isolated from public repositories.',
    ],
    role: 'IoT Integration & Cloud Automation Engineer',
    researchAndAnalysis:
      'Evaluated Hikvision outbound HTTP Listening (HTTPS:443 Push) vs. inbound ISAPI polling and ISUP TCP protocols, mapped hardware subEventType codes (Face 75, Fingerprint 38, Door Unlock 104, Card 1, Failed Auth 76/39), and analyzed Render free-tier spin-down and build-minute limits.',
    alternativesConsidered: [
      'Inbound ISAPI polling with router port forwarding and a paid static IP (higher cost and network exposure).',
      '24x7 local PC bridge script running on office LAN (single point of failure whenever the laptop sleeps or disconnects).',
    ],
    decisionMakingProcess:
      'Selected a push-based middleware architecture: Hikvision HTTP Listening (HTTPS:443) → Node.js/Express/Multer cloud bridge on Render Free Tier → Google Apps Script Web App → Google Sheets, paired with a 10-minute Apps Script time-driven keep-alive trigger to avoid 15-minute free-tier spin-downs.',
    implementation:
      'Architected as 3 interlinked repositories: (1) hikvision-cloud-attendance-bridge (Express + Multer + Axios HTTPS push bridge with strict MIN_PUNCH_DATE filtering and 10-min Apps Script keep-alive into Google Sheet ATTENDANCE_LOGS), (2) hikvision-attendance-local (Cloudflare Pages + Workers + private D1 employee dashboard with hourly Cron sync, pre-computed daily summaries, and active-employee access control), and (3) hikvision-attendance-admin (Cloudflare Workers + shared private D1 admin app with per-employee rules, holidays, performance rankings, and two-way correction write-back to Google Sheets).',
    toolsAndTech: [
      'Node.js',
      'Express',
      'Multer',
      'Axios',
      'Hikvision HTTP Listening (HTTPS)',
      'Render Free Tier',
      'Google Apps Script',
      'Google Sheets',
      'Cloudflare Workers & Pages',
      'Cloudflare D1 (SQLite)',
      'PostgreSQL (Sync Architecture)',
    ],
    challenges: [
      'Hikvision offline event retransmission flushed months of historical backlog records when HTTP Listening was first enabled.',
      'Falling back to current server time on malformed packets initially allowed old buffered records to bypass date filters.',
      'Render free web services spin down after 15 minutes of inactivity, risking dropped or delayed punches.',
    ],
    solutions: [
      'Implemented strict server-side timestamp gating (`!punchTime || punchTime < MIN_PUNCH_DATE`) without server-clock fallback.',
      'Added a 10-minute Google Apps Script `keepRenderAwake()` time-driven trigger to maintain 24x7 availability within the 750 free monthly hours.',
      'Published a sanitized, environment-driven open-source template repository keeping all workplace endpoints and credentials private.',
    ],
    results: [
      'Verified live end-to-end attendance logging from physical Hikvision hardware through Render to Google Sheets at $0/month recurring cost.',
      'Eliminated manual attendance exports and local PC dependency with remote `curl` and dummy-punch testability.',
      'Interlinked full 3-repository suite on GitHub: hikvision-cloud-attendance-bridge, hikvision-attendance-local (Employee Portal), and hikvision-attendance-admin (Admin Web App).',
    ],
    lessonsLearned: [
      'Always returning HTTP 200 OK from IoT webhook receivers prevents embedded hardware from entering infinite retry loops.',
      'Strict timestamp validation without silent defaults is essential when dealing with hardware offline-buffer queues.',
    ],
    futureImprovements: [
      'Enable automated midnight First-IN / Last-OUT consolidation and scheduled sync into PostgreSQL for web-app dashboards.',
      'Add optional Door Unlock (`104`) filtering and split IST Date/Time columns directly in the Apps Script transformer.',
    ],
    repoUrl: 'https://github.com/sanketbharti555-dotcom/hikvision-cloud-attendance-bridge',
    relatedSkillIds: [
      'workflow-automation',
      'google-sheets-apps-script',
      'github-deployment',
      'software-testing',
      'business-operations',
    ],
  },
  {
    id: 'desktop-hands-antigravity',
    title: 'Desktop Hands for Antigravity (0-Pixel Windows MCP Server & Offline Voice Pill)',
    category: 'Operations & Automation',
    status: 'Completed',
    featured: true,
    tagline:
      'Open-source Windows MCP server (26 tools) and floating offline Telegram TinyASR voice pill (Alt+S) that turns Google Antigravity into a zero-extra-API-key desktop automation agent.',
    overview:
      'Built a lightweight local Model Context Protocol (MCP) server and PySide6 floating voice pill enabling Google Antigravity to operate Windows apps and browsers with zero separate API keys. Introduces a Fastest-First 3-tier automation ladder (OS/API → Windows UI Automation text/delta/click-verify → compact 1024px JPEG fallback) plus local recipe memory (learned_tasks.json) to cut token consumption and preserve user focus.',
    problemStatement:
      'Vision-based desktop agents typically require separate paid LLM API keys, steal mouse focus while the user is working, and send full-resolution PNG screenshots on every step—driving up latency, RAM footprint, and token usage on modest 8 GB Windows laptops.',
    objectives: [
      'Connect Windows desktop automation directly to Google Antigravity via MCP with ₹0 in extra API keys.',
      'Eliminate unnecessary screenshots by reading, waiting, clicking, and verifying through Windows UI Automation text and delta snapshots first.',
      'Provide a dual-mode (Silent Background vs. Live Cursor) floating voice pill with 100% offline Hindi/English/Hinglish speech recognition via Telegram TinyASR.',
      'Package a safe one-click Windows installer (setup-antigravity.cmd) that backs up mcp_config.json and keeps personal data strictly gitignored.',
    ],
    constraints: [
      'Target hardware: 8 GB RAM Windows 11 laptop (Intel i3-1115G4) with ₹0 extra API budget.',
      'Must never store API keys, personal URLs, screenshots, or learned task recipes inside Git history.',
      'Must preserve OS/app permissions and require human confirmation before irreversible external actions.',
    ],
    role: 'Creator & Automation Architect',
    researchAndAnalysis:
      'Analyzed token drivers across multi-step browser automation tasks (social DM triage, WhatsApp Web self-chat, LinkedIn navigation, and daily website checks). Found that full PNG captures, repetitive UI chrome text, and trial-and-error navigation across React apps were the dominant token and latency bottlenecks.',
    alternativesConsidered: [
      'Standalone vision-only GUI agents (require extra paid API keys and burn vision tokens on every click).',
      'Always-foreground mouse automation (disrupts active work and fails when tabs shift).',
      'Cloud-synced runtime caches (adds background RAM and sync latency compared to sub-millisecond local JSON files).',
    ],
    decisionMakingProcess:
      'Adopted a local-first, Fastest-First escalation ladder: route simple commands locally in 0 LLM credits (<0.3 s), perform compound web/app verification through UIA text/delta/right-pane scans, save reusable step recipes in private local memory (task_memory.py), and fall back to compact 1024px JPEGs only when structured verification cannot confirm state.',
    implementation:
      'Developed mcp_server.py (26 FastMCP tools including uia_read_delta, uia_wait_for with split-pane left_min_pct scanning, uia_click_and_verify, remember_task/recall_task, and compact JPEG PrintWindow capture), voice_pill.py (PySide6 + Alt+S global hotkey + Bg/Live toggle + local router + turn counter), smart_compactor.py, task_memory.py (with secret scrubbing), zero_cost_checks.py, and setup-antigravity.cmd / install_mcp.py.',
    toolsAndTech: [
      'Python 3.12',
      'Model Context Protocol (MCP)',
      'Windows UI Automation',
      'Win32 SendInput',
      'PySide6',
      'Telegram TinyASR (Offline CPU)',
      'comtypes',
      'pywin32',
      'Pillow',
      'Git',
    ],
    challenges: [
      'React web apps (WhatsApp Web, Instagram) sometimes ignore background UIA Invoke clicks or share generic labels like "New chat" across browser tabs.',
      'Full-window UIA text dumps capped at 8,000 characters could truncate right-pane sent messages on long chat lists.',
      'Preparing a public GitHub release without leaking personal paths, learned recipes, screenshots, or compiled binaries.',
    ],
    solutions: [
      'Added explicit window-title guards, SW_MAXIMIZE (3) bounded pointer fallback inside uia_click_and_verify(), and split-pane left_min_pct scanning in uia_wait_for().',
      'Built smart_compactor.py to strip repetitive UI noise and return only changed delta lines since the previous snapshot.',
      'Added strict .gitignore rules, secret-regex scrubbing in task_memory.py, MIT licensing, and NOTICE.md attributions for upstream TinyASR and Freefall projects.',
    ],
    results: [
      'Measured lightweight idle RAM footprint: 56.2 MB for voice_pill.py and 36.0 MB for mcp_server.py on an 8 GB RAM Windows 11 laptop.',
      'Reduced background capture payload by 76% (221,373 B PNG → 52,484 B compact 1024px JPEG) when visual fallback is required.',
      'Verified 0-screenshot end-to-end tasks (LinkedIn profile open & verification in 1 step; Notepad 413-char application letter typing & UIA check).',
      'Published cleanly as a public MIT-licensed repository with 26 MCP tools, 1-click installer, and 15 discoverability topics.',
    ],
    lessonsLearned: [
      'Text-first UIA verification and split-pane scoping deliver massive token savings and faster execution than screenshot loops.',
      'Visual fallback remains valuable strictly as the final safety check when UIA cannot confirm a live state change.',
      'Local disk JSON caches (2.5 KB) outperform cloud-synced storage for runtime memory on low-RAM machines.',
    ],
    futureImprovements: [
      'Bundle minimal standalone Win32 helpers to remove the external freefall_src dependency.',
      'Add an optional Android ADB companion MCP server (mobile-hands) for 0-pixel mobile XML UI automation.',
      'Support user-configurable voice command aliases inside config.json.',
    ],
    repoUrl: 'https://github.com/sanketbharti555-dotcom/desktop-hands-antigravity',
    relatedSkillIds: [
      'ai-llm-integration',
      'workflow-automation',
      'technical-product-management',
      'software-testing',
      'github-deployment',
    ],
  },
  {
    id: 'freefall-tinyasr-windows',
    title: 'Freefall + Telegram TinyASR for Windows (Offline CPU Speech Integration)',
    category: 'Software & Architecture',
    status: 'Completed',
    featured: true,
    tagline:
      'Experimental open-source Windows modification adding 100% offline, CPU-only Telegram TinyASR (Hindi, English & Auto-Detect) speech recognition to Freefall—with zero CUDA, PyTorch, or ONNX Runtime.',
    overview:
      'Built an independent community modification on top of upstream Freefall (MIT) and Freefall for Windows (MIT) that integrates official Telegram TinyASR (Apache-2.0) via a native Rust cdylib (tinyasr.dll, C API ABI v10) and Python ctypes. Enables completely local Hindi and English speech recognition on standard Windows x64 CPUs while preserving all upstream copyrights, licenses, and user API credentials.',
    problemStatement:
      'Running accurate Hindi and English local speech-to-text inside Windows desktop voice assistants typically requires heavy GPU/CUDA stacks, PyTorch, ONNX Runtime, or cloud STT calls that increase latency, download size, and privacy exposure.',
    objectives: [
      'Integrate official Telegram TinyASR INT4 Zipformer models (hi-mr-ur, en-ru-uk), Silero VAD, and TinyLID directly into Freefall for Windows with zero GPU or heavy ML framework dependencies.',
      'Expose tinyasr:hi, tinyasr:en, and tinyasr:auto seamlessly inside Freefall CLI, onboarding, and Windows desktop settings.',
      'Provide safe Windows EXE packaging, credential-preserving install/rollback scripts, and strict MIT + Apache-2.0 redistribution compliance.',
    ],
    constraints: [
      'Must run 100% offline on CPU (zero network sockets during audio transcription) and match native C API ABI v10.',
      'Must strictly preserve all upstream Freefall (MIT) and Telegram TinyASR (Apache-2.0) licenses, copyright notices, and Section 4(b)/(d) attribution rules.',
      'Must never bundle model weights, API keys, local settings, caches, or virtual environments in Git.',
    ],
    role: 'Open-Source Integrator & Windows Systems Engineer',
    researchAndAnalysis:
      'Evaluated Telegram TinyASR C API headers (tinyasr.h, tinylid.h), Rust cdylib compilation on Windows x64, Hugging Face model pack structures (hi-mr-ur.tzf.gz, en-ru-uk.tzf.gz, silero_vad.onnx.gz, tinylid.bin.gz), and Freefall Windows PyInstaller packaging.',
    alternativesConsidered: [
      'Cloud speech-to-text APIs (adds ongoing API cost, network latency, and sends raw microphone audio off-device).',
      'Heavy local Whisper/PyTorch/ONNX Runtime builds (significantly larger binaries and higher RAM/GPU requirements on standard Windows laptops).',
    ],
    decisionMakingProcess:
      'Compiled upstream Telegram TinyASR as a native Windows DLL (crate-type cdylib) and bound it directly via Python standard-library ctypes (tinyasr_backend.py), keeping audio strictly local while linking users to official Hugging Face model downloads.',
    implementation:
      'Implemented src/freefall/audio/tinyasr_backend.py and unit tests (tests/test_tinyasr.py), registered tinyasr:hi / tinyasr:en / tinyasr:auto across local_speech.py, stt.py, cli.py, and the Windows desktop app UI (onboarding, settings, config_store), updated Freefall-Windows-x64.spec and build-exe.ps1 for standalone packaging, and authored BUILD_TINYASR.md, MODIFICATIONS.md, NOTICE, and safe PowerShell/CMD install, status-check, and rollback scripts.',
    toolsAndTech: [
      'Python 3.12 (ctypes)',
      'Rust (cdylib / C API)',
      'Telegram TinyASR',
      'Silero VAD & TinyLID',
      'PyInstaller (Windows x64)',
      'PowerShell',
      'MIT & Apache-2.0 Licensing',
    ],
    challenges: [
      'Bridging Rust C API (ABI v10) into a frozen Windows PyInstaller executable without breaking existing Freefall audio pipelines.',
      'Ensuring safe in-place upgrades on Windows without overwriting user settings.json or Windows Credential Manager API keys.',
      'Maintaining clean open-source attribution and secret hygiene across upstream MIT and Apache-2.0 codebases.',
    ],
    solutions: [
      'Built a self-contained ctypes loader with environment overrides (FREEFALL_TINYASR_DIR, FREEFALL_TINYASR_DLL, FREEFALL_TINYASR_THREADS) and user-writable %LOCALAPPDATA% model staging.',
      'Created automated install-tinyasr.ps1, rollback-freefall.ps1, and check-freefall-status.cmd utilities with SHA-256 verification and automatic original-EXE backup.',
      'Added full NOTICE, MODIFICATIONS.md, verbatim TINYASR-LICENSE.txt, and strict .gitignore excluding keys, settings, .venv, and model weights.',
    ],
    results: [
      'Published clean, secret-scanned experimental open-source repository (freefall-tinyasr-windows) with full upstream MIT + Apache-2.0 attribution and Windows UI screenshots.',
      'Enabled 100% offline CPU Hindi, English, and Auto-Detect transcription specs inside Freefall for Windows without GPU or PyTorch dependencies.',
    ],
    lessonsLearned: [
      'Binding compact Rust C-API libraries via Python ctypes keeps Windows desktop AI tooling fast, lightweight, and dependency-free.',
      'Explicit MODIFICATIONS.md and NOTICE documentation makes derivative open-source integrations trustworthy and easy for others to fork and audit.',
    ],
    futureImprovements: [
      'Publish signed/checksummed experimental Windows x64 Pre-Release binaries with verified hardware latency benchmarks.',
      'Add one-click in-app Hugging Face model download and SHA-256 verification inside the Windows onboarding flow.',
    ],
    repoUrl: 'https://github.com/sanketbharti555-dotcom/freefall-tinyasr-windows',
    relatedSkillIds: [
      'ai-llm-integration',
      'workflow-automation',
      'github-deployment',
      'software-testing',
      'technical-product-management',
    ],
  },
  {
    id: 'slide-maker-backend',
    title: 'AI Slide & Document Generator Backend API',
    category: 'Software & Architecture',
    status: 'Completed',
    tagline: 'Node.js & Express backend service for automated PowerPoint (.pptx) and Word (.docx) document generation.',
    overview:
      'A dedicated REST backend API built to parse uploaded source documents (PDF and DOCX) and programmatically generate structured presentation decks and formatted Word documents.',
    problemStatement:
      'Creating repetitive educational slide decks, mock test presentations, and formatted handouts manually consumes hours of staff and faculty time.',
    objectives: [
      'Accept source text or uploaded PDF/DOCX files securely.',
      'Generate downloadable `.pptx` slides and `.docx` documents programmatically.',
      'Protect API endpoints with standard security headers and rate limiting.',
    ],
    constraints: [
      'Must remain lightweight and deployable on low-cost Node.js hosting such as Render.',
      'Must handle file uploads safely without memory exhaustion or abuse.',
    ],
    role: 'Backend Developer',
    researchAndAnalysis:
      'Reviewed document generation libraries in the Node.js ecosystem to balance layout control, server memory footprint, and ease of maintenance.',
    alternativesConsidered: [
      'Manual slide creation in PowerPoint / Canva (slow for high-volume academic packs).',
      'Headless browser screenshot pipelines (heavier server RAM requirements).',
    ],
    decisionMakingProcess:
      'Selected native Node.js libraries (`pptxgenjs`, `docx`, `pdf-parse`, `mammoth`) behind Express with `helmet`, `cors`, `multer`, and `express-rate-limit` for fast, predictable server-side generation.',
    implementation:
      'Structured cleanly into `routes`, `controllers`, `services`, `middleware`, and `utils` with environment-based configuration (`.env.example`) and request logging (`morgan`).',
    toolsAndTech: ['Node.js', 'Express.js', 'JavaScript', 'PptxGenJS', 'docx', 'pdf-parse', 'Mammoth', 'Helmet', 'Multer'],
    challenges: [
      'Normalizing inconsistent text extracted from varied PDF and Word source files.',
      'Securing public generation endpoints against excessive requests.',
    ],
    solutions: [
      'Separated parsing utilities from document builders and enforced rate limiting + Helmet security headers.',
    ],
    results: [
      'Clean, modular open-source Node.js backend repository ready for frontend or AI-workflow integration.',
    ],
    lessonsLearned: [
      'Modular separation between input parsers and output builders makes adding new templates straightforward.',
    ],
    futureImprovements: [
      'Add schema validation (Zod/Joi) and automated unit tests for template rendering.',
    ],
    repoUrl: 'https://github.com/sanketbharti555-dotcom/slide-maker-backend',
    relatedSkillIds: ['ai-llm-integration', 'workflow-automation', 'github-deployment', 'software-testing'],
  },
  {
    id: 'unified-edtech-workflow',
    title: 'Unified Multi-Department EdTech Operations System',
    category: 'Operations & Automation',
    status: 'Ongoing',
    tagline: 'Connected Sales, Marketing, HR, and Academic workflows using Google Sheets, Apps Script, OpenRouter API & Classplus.',
    overview:
      'An end-to-end operational backbone designed at The Prime Classes to unify admission intake, student identity records, academic/homework updates, fee coordination, and teacher/student performance tracking.',
    problemStatement:
      'Fragmented manual registers and siloed departmental updates caused duplicated effort, delayed parent communication, and low visibility for leadership.',
    objectives: [
      'Establish a single connected data flow from initial inquiry to enrolled student tracking.',
      'Automate recurring operational summaries and lead capture (including WhatsApp Cloud API bot integration).',
      'Keep interfaces intuitive for non-technical administrative and academic staff.',
    ],
    constraints: [
      'Zero tolerance for disrupting ongoing daily classes and admissions during rollout.',
      'Budget-conscious environment requiring maximum value from accessible tools.',
    ],
    role: 'Operations & Systems Lead',
    researchAndAnalysis:
      'Shadowed daily handoffs between marketing, admissions counselors, faculty, and support staff to map every recurring data entry and friction point.',
    alternativesConsidered: [
      'Maintaining disconnected manual registers (unscalable and error-prone).',
      'Purchasing a high-cost legacy ERP (slow onboarding and low team fit).',
    ],
    decisionMakingProcess:
      'Prioritized practical adoption: combined Google Sheets + Google Apps Script automation with Classplus for course delivery and OpenRouter API for AI-assisted workflows.',
    implementation:
      'Built structured multi-tab data workflows, automated reporting scripts, WhatsApp Cloud API lead-logging (`TPC Bot`), and standardized SOPs across departments.',
    toolsAndTech: ['Google Sheets', 'Google Apps Script', 'OpenRouter API', 'Classplus', 'WhatsApp Cloud API', 'Process Mapping'],
    challenges: [
      'Preventing accidental formula overwrites and inconsistent naming across multiple staff editors.',
      'Aligning academic, marketing, and HR stakeholders around shared definitions.',
    ],
    solutions: [
      'Added structured input templates, validation rules, clear ownership boundaries, and periodic review checkpoints.',
    ],
    results: [
      'Replaced ad-hoc manual tracking with unified cross-department visibility and repeatable daily reporting.',
      'Provided the real-world requirements that later shaped the Company OS Core software architecture.',
    ],
    lessonsLearned: [
      'Workflow adoption succeeds when tools match how teams actually work, supported by clear training rather than top-down mandates.',
    ],
    futureImprovements: [
      'Gradually transition mature modules into dedicated multi-tenant web interfaces with automated audit logs.',
    ],
    relatedSkillIds: ['business-operations', 'edtech-operations', 'workflow-automation', 'google-sheets-apps-script', 'hr-management'],
  },
  {
    id: 'edtech-seo-digital-growth',
    title: 'WordPress Technical SEO, Structured Data & Studio Content Engine',
    category: 'Digital Growth & SEO',
    status: 'Ongoing',
    tagline: 'Data-backed SEO audits, JSON-LD schema deployment, and OBS studio production workflows for EdTech growth.',
    overview:
      'A combined web-visibility and content-production initiative improving search presence on `theprimeclasses.com`, cleaning up URL structures, deploying structured schema, and standardizing YouTube live/recorded studio pipelines.',
    problemStatement:
      'Duplicate blog slugs, outdated local business metadata, and inconsistent content production limited organic discoverability and conversion clarity.',
    objectives: [
      'Improve organic CTR and search indexing using Google Search Console insights.',
      'Deploy accurate `EducationalOrganization` and `LocalBusiness` JSON-LD structured data.',
      'Standardize studio video production and multi-platform social calendars.',
    ],
    constraints: [
      'Live production WordPress site with active Elementor/ElementsKit templates requiring careful non-breaking edits.',
      'Small production team balancing daily live classes with promotional content.',
    ],
    role: 'Digital Marketing, Content & Web Operations Lead',
    researchAndAnalysis:
      'Audited Google Search Console queries, WordPress REST API post slugs, schema markup gaps, and YouTube viewer retention patterns.',
    alternativesConsidered: [
      'Relying purely on paid ads without fixing underlying organic SEO and landing-page clarity.',
      'Full theme rebuild (high risk of breaking live Elementor layouts).',
    ],
    decisionMakingProcess:
      'Adopted targeted, low-risk incremental improvements: clean up duplicate posts via REST API, deploy verified JSON-LD schema, integrate Play Store app links, and standardize OBS studio presets.',
    implementation:
      'Cleaned duplicate RIMC posts and slugs, deployed structured JSON-LD schema covering 6 core courses, integrated official Play Store app badges, and configured OBS Studio + content calendars for YouTube and social channels.',
    toolsAndTech: ['WordPress', 'Rank Math SEO', 'Google Search Console', 'JSON-LD Schema', 'OBS Studio', 'Canva', 'YouTube & Meta Ads'],
    challenges: [
      'Read-only plugin header/footer templates requiring hybrid REST API + visual editor workflows.',
      'Balancing factual academic accuracy with engaging digital presentation.',
    ],
    solutions: [
      'Documented safe edit boundaries, verified live cache flushes (WP Super Cache), and instituted periodic video/content accuracy audits.',
    ],
    results: [
      'Cleaner URL hygiene, live rich structured data markup, and consistent multi-channel publishing workflows.',
    ],
    lessonsLearned: [
      'Technical SEO hygiene and authentic educational clarity compound far better than clickbait tactics.',
    ],
    futureImprovements: [
      'Expand dedicated Student Corner resource hubs (PYQs and exam updates) and track cohort-level organic conversion.',
    ],
    liveUrl: 'https://theprimeclasses.com/',
    relatedSkillIds: ['seo', 'digital-marketing', 'wordpress', 'video-production', 'content-strategy'],
  },
  {
    id: 'soil-subgrade-stabilization',
    title: 'Soil Engineering Analysis & Subgrade Stabilization',
    category: 'Civil Engineering',
    status: 'Academic',
    tagline: 'B.E. Civil Engineering Major Project evaluating soil bearing capacity via CBR, Atterberg limits, and Proctor compaction tests.',
    overview:
      'An experimental geotechnical engineering investigation assessing weak subgrade soils and evaluating practical stabilization methods to improve pavement load-bearing reliability.',
    problemStatement:
      'Weak, moisture-sensitive subgrade soils lead to premature pavement rutting, cracking, and costly road maintenance.',
    objectives: [
      'Characterize soil index properties and compaction behaviour accurately.',
      'Evaluate subgrade bearing strength using California Bearing Ratio (CBR) testing.',
      'Compare practical stabilization strategies for rural and highway roadbeds.',
    ],
    constraints: [
      'Laboratory testing schedules and strict adherence to standard geotechnical testing procedures.',
    ],
    role: 'B.E. Civil Engineering Project Researcher',
    researchAndAnalysis:
      'Conducted laboratory analysis covering Atterberg limits (liquid/plastic limits), Proctor compaction curves (OMC/MDD), and CBR strength evaluation.',
    alternativesConsidered: [
      'Full soil replacement (costly for long rural corridors).',
      'In-situ mechanical or additive subgrade stabilization.',
    ],
    decisionMakingProcess:
      'Evaluated engineering effectiveness alongside material availability and lifecycle durability—an early example of cost-vs-performance trade-off analysis.',
    implementation:
      'Executed standardized lab tests, plotted moisture-density and load-penetration curves, and compiled structured engineering findings.',
    toolsAndTech: ['Soil Mechanics Lab Apparatus', 'CBR Testing', 'Proctor Compaction', 'Atterberg Limits', 'Technical Reporting'],
    challenges: [
      'Maintaining consistent sample preparation and moisture control across test trials.',
    ],
    solutions: [
      'Followed disciplined measurement checklists and cross-verified calculations.',
    ],
    results: [
      'Completed B.E. (Hons.) Major Project contributing to 7.77/10 CGPA.',
    ],
    lessonsLearned: [
      'Small foundational defects compound into major structural failures—a principle that applies equally to business systems.',
    ],
    futureImprovements: [
      'Combine laboratory soil datasets with digital GIS/spreadsheet QA dashboards for field engineers.',
    ],
    relatedSkillIds: ['structural-civil-engineering', 'analytical-problem-solving', 'market-technical-research'],
  },
  {
    id: 'highway-geometric-design',
    title: 'Highway Geometric Design & Traffic Flow Study',
    category: 'Civil Engineering',
    status: 'Academic',
    tagline: 'B.E. Civil Engineering Minor Project covering road alignment, sight distance, and IRC pavement thickness estimation.',
    overview:
      'A quantitative transportation engineering study designing safe highway geometry and estimating pavement thickness in alignment with Indian Roads Congress (IRC) standards.',
    problemStatement:
      'Improper road curvature, inadequate sight distance, or under-designed pavement layers directly compromise road safety and service life.',
    objectives: [
      'Compute horizontal/vertical alignment parameters and stopping/overtaking sight distances.',
      'Estimate pavement thickness using IRC design references.',
    ],
    constraints: [
      'Must satisfy safety tolerances and IRC geometric design standards simultaneously.',
    ],
    role: 'B.E. Civil Engineering Student Designer',
    researchAndAnalysis:
      'Studied IRC geometric guidelines, traffic volume assumptions, and sight-distance equations.',
    alternativesConsidered: [
      'Different design speeds and curve radii balancing safety margins with land/construction constraints.',
    ],
    decisionMakingProcess:
      'Applied rational engineering trade-offs prioritizing safety sight-distance envelopes and IRC compliance.',
    implementation:
      'Completed alignment calculations, sight-distance tables, and pavement thickness estimation report.',
    toolsAndTech: ['IRC Standards', 'Engineering Surveying Concepts', 'Highway Geometry Calculations', 'Technical Documentation'],
    challenges: [
      'Ensuring multi-step geometric calculations stayed internally consistent across segments.',
    ],
    solutions: [
      'Structured calculations into clear step-by-step verification tables.',
    ],
    results: [
      'Completed B.E. Minor Project strengthening quantitative design and QA/QC foundation.',
    ],
    lessonsLearned: [
      'Clear standards and mathematical verification remove ambiguity from complex multi-variable designs.',
    ],
    futureImprovements: [
      'Model traffic and geometric parameters dynamically using automated spreadsheet calculators.',
    ],
    relatedSkillIds: ['engineering-surveying', 'structural-civil-engineering', 'analytical-problem-solving'],
  },
  {
    id: 'funsics-coaching-venture',
    title: 'Funsics — Independent Technical Coaching Initiative',
    category: 'Entrepreneurship',
    status: 'Completed',
    tagline: 'Founded and operated a concept-driven technical & physics coaching centre (2018–2021).',
    overview:
      'An independent educational venture built and run alongside engineering studies, combining conceptual physics teaching with full operational, financial, and learner-coordination ownership.',
    problemStatement:
      'Students often struggled with rote memorization in physics and technical subjects without intuitive conceptual foundations.',
    objectives: [
      'Deliver clear, derivation-based physics and technical coaching.',
      'Manage sustainable operations, scheduling, and learner satisfaction independently.',
    ],
    constraints: [
      'Bootstrapped student-founder budget and time balanced alongside B.E. coursework.',
    ],
    role: 'Founder & Operations Manager',
    researchAndAnalysis:
      'Identified recurring conceptual bottlenecks among local secondary and technical students through direct diagnostic mentoring.',
    alternativesConsidered: [
      'Passive textbook lecturing vs. interactive first-principles derivation sessions.',
    ],
    decisionMakingProcess:
      'Prioritized clarity, approachable communication, and lean fixed overhead.',
    implementation:
      'Ran regular coaching batches, handled budgeting, study materials, and parent/student coordination from 2018 to 2021.',
    toolsAndTech: ['Curriculum Design', 'Operational Budgeting', 'Teaching & Mentoring', 'Learner Coordination'],
    challenges: [
      'Wearing every operational hat simultaneously—teaching, administration, and outreach.',
    ],
    solutions: [
      'Created repeatable lesson structures and simple operational routines.',
    ],
    results: [
      'Operated consistently for three years, building practical leadership and empathy skills.',
    ],
    lessonsLearned: [
      'Strong delivery creates organic trust, while clear operational routines keep quality sustainable.',
    ],
    futureImprovements: [
      'Digital hybrid delivery and automated parent progress reporting—lessons later applied in EdTech leadership.',
    ],
    relatedSkillIds: ['teaching-mentoring', 'business-operations', 'interpersonal-psychology', 'physics-analytical'],
  },
];
