export type ProjectCategory = 'work' | 'side';

export interface ArchitectureStep {
  label: string;
  stage: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  company: string;
  summary: string;
  metric: string;
  tags: string[];
  architecture: ArchitectureStep[];
  before: string;
  after: string;
  problem: string;
  approach: string;
  impact: string;
  stack: string[];
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  metrics: string[];
  highlights: string[];
  logoType: 'linkedin' | 'kenvue' | 'r1' | 'infosys';
}

export interface StackGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  name: 'Shubham Jha',
  initials: 'SJ',
  role: 'AI & Automation Engineer',
  badge: 'AI & Automation Engineer · LinkedIn, Bengaluru',
  email: 'shubhamjha425@gmail.com',
  web3formsKey: '', // Get a free key at https://web3forms.com for silent background form delivery
  linkedinUrl: 'https://www.linkedin.com/in/shubhamjha19/',
  githubUrl: 'https://github.com/Shubhamjha01',
  careerStartYear: 2018,
  careerStartMonthIndex: 7, // August (0-indexed)
};

export function getExperienceDuration(): { short: string; long: string } {
  const now = new Date();
  let totalMonths =
    (now.getFullYear() - PROFILE.careerStartYear) * 12 +
    (now.getMonth() - PROFILE.careerStartMonthIndex);
  if (totalMonths < 0) totalMonths = 0;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const yearLabel = years === 1 ? 'yr' : 'yrs';
  const monthLabel = months === 1 ? 'mo' : 'mos';

  const short = months > 0 ? `${years}y ${months}m` : `${years}y`;
  const long =
    months > 0 ? `${years} ${yearLabel} ${months} ${monthLabel}` : `${years} ${yearLabel}`;

  return { short, long };
}

export const PROJECTS: Record<ProjectCategory, ProjectItem[]> = {
  work: [
    {
      id: 'unified-pricing',
      title: 'Unified Pricing Platform',
      company: 'LinkedIn',
      summary:
        'Early-adopter Power Apps Code Apps platform built with GitHub Copilot CLI, featuring human-in-the-loop Salesforce case creation for ~$1.5B in annual renewals and JBAs (800-900 reps, 3,000+ hrs/yr saved).',
      metric: '$1.5B Deal Flow · 3,000+ Hrs/Yr',
      tags: ['Power Apps Code Apps', 'Salesforce API', 'GitHub Copilot CLI'],
      architecture: [
        {
          label: 'Custom Connectors',
          stage: 'Ingest',
          detail:
            'Custom connectors pulling historical spend, account growth rates, and deal metadata from LinkedIn internal databases.',
        },
        {
          label: 'Dataverse + Code Apps',
          stage: 'Platform',
          detail:
            'Built 0→1 in 3 months using Power Apps Code Apps, GitHub Copilot CLI, Dataverse tables, adaptive rate cards, and RBAC.',
        },
        {
          label: 'Salesforce Case + HITL',
          stage: 'Approve',
          detail:
            'Salesforce API integration auto-creates a Salesforce case on JBA quote/deal creation, alerting Deal Desk for human-in-the-loop approval.',
        },
        {
          label: 'Teams + Copilot Agent',
          stage: 'Support',
          detail:
            'In-app Teams support funnel paired with a Copilot Studio agent to debug urgent production issues fast.',
        },
      ],
      before:
        'Disconnected workflows across Pricing, Deal Desk, and Sales reps with 3,000+ hours of manual effort each year.',
      after:
        'Unified launchpad for 800-900 global reps handling ~$1.5B in renewals and JBAs with automated Salesforce case creation and Teams + Copilot support.',
      problem:
        'LinkedIn Pricing, Deal Desk, and Sales reps operated across fragmented tools to build yearly renewals and Joint Business Agreements (JBAs), costing thousands of manual hours and slowing Deal Desk handoffs.',
      approach:
        'Shipped 0→1 in 3 months by leveraging AI tools like GitHub Copilot CLI alongside Power Apps Code Apps, Dataverse, and custom connectors. Added a Salesforce API integration for human-in-the-loop Salesforce case creation when a JBA quote or deal is submitted, plus an in-app Teams support funnel and Copilot Studio agent.',
      impact:
        'Supports ~$1.5B in annual revenue across 800-900 global representatives, saves 3,000+ hours annually, and unifies Pricing, Deal Desk, and Sales on one launchpad.',
      stack: [
        'Power Apps Code Apps',
        'Dataverse',
        'Salesforce API',
        'Custom Connectors',
        'GitHub Copilot CLI',
        'Microsoft Copilot Studio',
        'Microsoft Teams',
        'Power Automate',
        'RBAC',
      ],
    },
    {
      id: 'revenue-leakage',
      title: 'Revenue Leakage Guardrail',
      company: 'LinkedIn',
      summary:
        'Pure-play Dynamics 365 lifecycle automation across ~56,000 accounts with a custom utilization connector pre-populating Month 10 opportunities and Month 12 cases.',
      metric: '$50M TAM Protected · 4h Saved/Acct',
      tags: ['Dynamics 365', 'Custom Connectors', 'Power Automate'],
      architecture: [
        {
          label: 'Utilization Connector',
          stage: 'Fetch',
          detail:
            'Custom connector pulling account utilization metrics from backend data tables across ~56,000 accounts.',
        },
        {
          label: 'Month 10: D365 Opp',
          stage: 'Create',
          detail:
            'Auto-creates renewal/true-up opportunities in Dynamics 365 pre-populated with utilization data and notifies the rep.',
        },
        {
          label: 'Month 12: Alerts + Case',
          stage: 'Escalate',
          detail:
            'Sends Month 12 alerts and auto-creates Dynamics 365 cases pre-filled with utilization metrics for renewal or upsell.',
        },
        {
          label: '$50M TAM Protected',
          stage: 'Outcome',
          detail: 'Zero manual lookups across systems, saving ~4 hours per account.',
        },
      ],
      before:
        'Reps had to track renewals across hundreds of accounts, jump between multiple systems for utilization metrics, and manually create Dynamics opportunities and Month 12 cases (~4 hrs/account).',
      after:
        'End-to-end Dynamics 365 automation pre-populating utilization metrics into Month 10 opportunities and Month 12 cases across ~56,000 accounts.',
      problem:
        'Sales reps manage hundreds or thousands of accounts each quarter and lose track of renewals or true-ups. Previously, they had to pull utilization metrics from multiple backend systems and manually create Dynamics opportunities and Month 12 cases.',
      approach:
        'Built a custom connector to fetch account utilization metrics from backend data tables and integrated it into an end-to-end Dynamics 365 pipeline. At Month 10, it auto-creates pre-populated opportunities; at Month 12, it triggers alerts and creates pre-filled Dynamics cases.',
      impact:
        'Protected ~$50M in Total Addressable Market (TAM) across ~56,000 key accounts while eliminating multi-system lookups and saving ~4 hours per account.',
      stack: ['Dynamics 365', 'Custom Connectors', 'Power Automate', 'Azure Function Apps', 'SQL'],
    },
    {
      id: 'healthcare-rpa-ehr',
      title: 'EHR Chart Acquisition & Identity Automation',
      company: 'R1 RCM',
      summary:
        'Built unattended A360, Python, and REST API pipelines processing 96K charts/quarter and 1,400 daily identity records 24x7.',
      metric: '~35 FTE Value · >96% Success',
      tags: ['Automation Anywhere', 'Python', 'EHR / REST'],
      architecture: [
        {
          label: 'EHR & Identity Queues',
          stage: 'Trigger',
          detail: 'Scheduled 24x7 intake of ~1,400 daily identity requests and quarterly chart batches.',
        },
        {
          label: 'A360 + Python Engine',
          stage: 'Execute',
          detail: 'Unattended A360 bots paired with Python, REST APIs, and SQL state tracking.',
        },
        {
          label: 'Shared RPA Framework',
          stage: 'Guardrail',
          detail: 'Standardized logging, retry policies, exception handling, and config management.',
        },
        {
          label: '96K Charts / Qtr',
          stage: 'Outcome',
          detail: '>96% unattended success rate delivering ~35 FTE combined quarterly value.',
        },
      ],
      before:
        'Manual EHR chart acquisition & identity provisioning with 12 to 15 hrs of boilerplate setup per new bot.',
      after:
        '24x7 unattended pipelines (~35 FTE total value) built on a reusable SDLC RPA framework.',
      problem:
        'High-volume healthcare identity management and EHR chart acquisition took constant manual effort, and every new bot project repeated the same logging, config, and error-handling setup.',
      approach:
        'Built 24x7 unattended Identity Management bots (~1,400 records/day) and Medical Records Chart Acquisition pipelines (A360 + Python + REST + SQL), backed by a shared internal RPA framework.',
      impact:
        'Processed 96,000 charts/quarter (~25 FTE value) and ~1,400 daily identity records at >96% success (~10 FTE/quarter), while cutting developer setup time by 12 to 15 hours per project.',
      stack: [
        'Automation Anywhere A360',
        'Python',
        'REST APIs',
        'SQL',
        'EHR Integrations',
        'RPA Framework',
      ],
    },
    {
      id: 'sre-toil',
      title: 'SRE Toil Reduction & Intelligent Automation',
      company: 'Kenvue',
      summary:
        'Led intelligent automation and Site Reliability Engineering toil reduction across enterprise GCC operations.',
      metric: 'Lead Engineer · GCC',
      tags: ['SRE', 'Python', 'Airflow'],
      architecture: [
        {
          label: 'Incident Telemetry',
          stage: 'Observe',
          detail: 'Ingested operational alerts, runbook triggers, and repetitive ticket queues.',
        },
        {
          label: 'Python / Airflow DAGs',
          stage: 'Orchestrate',
          detail: 'Scheduled and event-driven DAGs running automated diagnostics and remediation.',
        },
        {
          label: 'Self-Healing Bots',
          stage: 'Remediate',
          detail: 'Automated triage and recovery workflows backed by Jenkins and Terraform.',
        },
        {
          label: 'Reduced Toil',
          stage: 'Outcome',
          detail: 'Consistent incident response and higher automation coverage across GCC.',
        },
      ],
      before:
        'High-volume manual runbooks and repetitive ticket triage taking up engineering hours.',
      after: 'Automated orchestration & self-healing scripts across GCC operations.',
      problem:
        'High-volume operational tickets, manual runbooks, and repetitive incident triage took up significant engineering capacity.',
      approach:
        'Built a suite of self-healing scripts, automated orchestration pipelines, and triage bots tied to SRE reliability metrics.',
      impact:
        'Cut operational toil, improved incident response consistency, and scaled automation practices across the Global Capability Center.',
      stack: ['Python', 'Airflow DAGs', 'Jenkins', 'Terraform', 'Automation Anywhere', 'UiPath'],
    },
    {
      id: 'doc-assembly',
      title: 'Document Assembly & ROI Tracking Bots',
      company: 'Infosys',
      summary:
        'Unattended automation bots that cut document packaging cycles from weeks to 2 to 3 hours, paired with ROI tracking bots.',
      metric: 'Weeks → 2-3 Hours',
      tags: ['Unattended RPA', 'ROI Analytics', 'Enterprise'],
      architecture: [
        {
          label: 'Source Docs',
          stage: 'Collect',
          detail: 'Multi-source enterprise document retrieval via Microsoft Graph API and SQL.',
        },
        {
          label: 'Unattended RPA Bot',
          stage: 'Assemble',
          detail: 'Automated validation, formatting, and high-volume package compilation.',
        },
        {
          label: 'Packaged Output',
          stage: 'Deliver',
          detail: 'Client-ready packages delivered in 2 to 3 hours instead of weeks.',
        },
        {
          label: 'ROI Telemetry',
          stage: 'Measure',
          detail: 'Automated dashboards tracking hours saved and cycle compression.',
        },
      ],
      before: 'Manual document assembly taking weeks with no live ROI visibility.',
      after: '2 to 3 hour automated packaging cycles paired with live ROI tracking bots.',
      problem:
        'Manual assembly of high-volume client document packages took weeks of error-prone work, and stakeholders lacked clear visibility into automation ROI.',
      approach:
        'Built unattended bots for end-to-end document packaging alongside ROI tracking bots reporting time and cost savings.',
      impact:
        'Compressed document assembly cycles from weeks down to 2 to 3 hours and gave stakeholders clear ROI metrics.',
      stack: ['Automation Anywhere', 'UiPath', 'Python', 'SQL', 'Microsoft Graph API'],
    },
  ],
  side: [
    {
      id: 'cashflow-tracker',
      title: 'Personal Finance Cashflow Tracker',
      company: 'Personal Build · Render',
      summary:
        'React app hosted on Render to log, categorize, and analyze monthly cash inflows and outflows.',
      metric: 'Live on Render',
      tags: ['React', 'Render', 'Analytics'],
      architecture: [
        {
          label: 'Quick Entry UI',
          stage: 'Capture',
          detail: 'Fast transaction logging with smart category defaults.',
        },
        {
          label: 'Smart Categorizer',
          stage: 'Classify',
          detail: 'Separates recurring expenses, discretionary spend, and savings inflows.',
        },
        {
          label: 'Persistent Store',
          stage: 'Store',
          detail: 'Reliable state persistence for month-over-month tracking.',
        },
        {
          label: 'Monthly Charts',
          stage: 'Analyze',
          detail: 'Visual cashflow breakdowns for monthly financial reviews.',
        },
      ],
      before: 'Cluttered budgeting apps hiding simple monthly inflow vs outflow numbers.',
      after: 'Fast personal tracker built for quick monthly financial reviews.',
      problem:
        'Generic budgeting apps felt cluttered and did not give a clean monthly inflow vs outflow snapshot.',
      approach:
        'Built a lightweight React web app hosted on Render, focused on fast entry, tagging, and clear monthly summaries.',
      impact:
        'Used regularly for monthly reviews to track savings rate, recurring expenses, and category trends.',
      stack: ['React', 'Tailwind CSS', 'Data Visualization', 'Render'],
      liveUrl: 'https://shubham-finance.onrender.com/',
    },
    {
      id: 'ai-agents',
      title: 'AI Agent Experiments',
      company: 'Ongoing R&D',
      summary:
        'Prototypes exploring autonomous workflows with Microsoft Copilot Studio, Python, and LLM tool-calling pipelines.',
      metric: 'Ongoing',
      tags: ['AI Agents', 'Copilot Studio', 'LLMs'],
      architecture: [
        {
          label: 'Unstructured Input',
          stage: 'Ingest',
          detail: 'Ambiguous emails, operational requests, and multi-format documents.',
        },
        {
          label: 'LLM Planner',
          stage: 'Reason',
          detail: 'Intent extraction and multi-step tool selection with structured schemas.',
        },
        {
          label: 'Deterministic Tool API',
          stage: 'Execute',
          detail: 'Typed Python and Graph API calls for reliable system updates.',
        },
        {
          label: 'Action / Guardrail',
          stage: 'Verify',
          detail: 'Human-in-the-loop checkpoints and schema validation before final commit.',
        },
      ],
      before: 'Rigid rule-based automations breaking on unstructured inputs.',
      after: 'Tool-calling agents pairing LLM reasoning with deterministic API actions.',
      problem:
        'Traditional rule-based automations struggle with ambiguous inputs, unstructured emails, and multi-step routing.',
      approach:
        'Testing tool-calling LLM agents that pair reasoning with deterministic API actions using Copilot Studio and Python.',
      impact:
        'Produces reusable patterns that feed directly into production enterprise automation work.',
      stack: ['Microsoft Copilot Studio', 'Python', 'LLM Tool-Calling', 'Robocorp'],
    },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'linkedin',
    company: 'LinkedIn',
    role: 'AI & Automation Engineer (IC2), GTM Ops / Central Ops Tech · Bengaluru',
    period: 'Feb 2026 - Present',
    current: true,
    logoType: 'linkedin',
    metrics: ['$1.5B Deal Flow', '3,000+ Hrs/Yr Saved', '$50M TAM Protected', '56K Accounts'],
    highlights: [
      'Shipped the Unified Pricing Platform 0→1 in 3 months using Power Apps Code Apps, GitHub Copilot CLI, Dataverse, custom connectors, and Salesforce API human-in-the-loop case creation, supporting ~$1.5B in annual renewals/JBAs for 800-900 global reps (3,000+ hrs/yr saved).',
      'Built Dynamics 365 Revenue Leakage Guardrails across ~56,000 accounts (Month 10 opportunity creation, Month 12 alerts + case creation), protecting $50M TAM and saving ~4 hrs/account.',
    ],
  },
  {
    id: 'kenvue',
    company: 'Kenvue',
    role: 'Lead Engineer, Intelligent Automation & SRE Toil Reduction',
    period: 'Sep 2024 - Jan 2026',
    logoType: 'kenvue',
    metrics: ['Lead Engineer', 'SRE Toil Reduction', 'Airflow + Terraform'],
    highlights: [
      'Led intelligent automation and SRE toil-reduction initiatives across enterprise GCC operations.',
      'Built self-healing Python scripts, Airflow DAGs, Jenkins/Terraform pipelines, and triage bots.',
    ],
  },
  {
    id: 'r1',
    company: 'R1 RCM',
    role: 'Senior Software Engineer',
    period: 'Feb 2021 - Sep 2024',
    logoType: 'r1',
    metrics: ['~35 FTE Value', '96K Charts/Qtr', '1,400/Day · >96%', '12-15 Hrs Saved'],
    highlights: [
      'Developed 24x7 unattended Identity Management automation on Automation Anywhere A360 (~1,400 records/day, >96% success rate, ~10 FTE savings/quarter).',
      'Architected Medical Records Chart Acquisition (A360 + Python + REST APIs + SQL) processing 96,000 records/quarter with secure EHR integrations (~25 FTE value).',
      'Built an internal RPA framework (logging, exception handling, config mgmt) cutting dev setup time by 12 to 15 hours/project and standardizing SDLC practices.',
      'Owned end-to-end bot lifecycle: requirements, design docs, UAT, deployment, hypercare, incident triage, and runbooks.',
    ],
  },
  {
    id: 'infosys',
    company: 'Infosys',
    role: 'System Engineer',
    period: 'Aug 2018 - Feb 2021',
    logoType: 'infosys',
    metrics: ['Weeks → 2-3 Hrs', 'Unattended RPA', 'ROI Tracking'],
    highlights: [
      'Built unattended document assembly and ROI tracking bots, compressing packaging cycles from weeks to 2 to 3 hours.',
    ],
  },
];

export const TECH_STACK: StackGroup[] = [
  {
    label: 'AI, Agents & Low-Code',
    items: [
      'Microsoft Copilot Studio',
      'Power Apps',
      'Power Automate',
      'Dataverse',
      'Microsoft Graph API',
      'GitHub Copilot CLI',
    ],
  },
  {
    label: 'Automation & Engineering',
    items: [
      'Python',
      'Robocorp',
      'Automation Anywhere (A360 · Master Certified)',
      'UiPath',
      'SQL',
      'REST APIs',
    ],
  },
  {
    label: 'Enterprise Platforms & Infrastructure',
    items: [
      'Salesforce',
      'Dynamics 365 (D365)',
      'Azure Function Apps',
      'Airflow DAGs',
      'Jenkins',
      'Terraform',
    ],
  },
];

export const ACTIVITY_MILESTONES = [
  'Shipped adaptive rate card sync',
  'Refactored D365 retry pipeline',
  'Deployed Copilot Studio agent v2',
  'Automated 1.2k account audits',
  'Cut Airflow DAG runtime by 28%',
  'Updated RBAC policy matrix',
  'Logged personal cashflow metrics',
  'Reviewed PR for Graph API wrapper',
  'Zero-downtime Terraform apply',
  'Documented ROI telemetry flow',
  'Hardened A360 exception framework',
  'Validated EHR REST API contract',
];

export interface ActivityCell {
  id: number;
  level: 0 | 1 | 2 | 3 | 4;
  note: string;
  weeksAgo: number;
}

export function generateActivityGrid(cols = 30, rows = 7): ActivityCell[] {
  const total = cols * rows;
  const cells: ActivityCell[] = [];
  for (let i = 0; i < total; i++) {
    const hash = ((i * 2654435761) >>> 0) % 100;
    const level: 0 | 1 | 2 | 3 | 4 =
      hash < 32 ? 0 : hash < 58 ? 1 : hash < 78 ? 2 : hash < 91 ? 3 : 4;
    const note = ACTIVITY_MILESTONES[i % ACTIVITY_MILESTONES.length];
    const weeksAgo = cols - Math.floor(i / rows);
    cells.push({ id: i, level, note, weeksAgo });
  }
  return cells;
}

export function getAskResponse(query: string): string {
  const q = query.toLowerCase();

  if (q.includes('linkedin') || q.includes('pricing') || q.includes('d365') || q.includes('tam') || q.includes('salesforce')) {
    return `At <strong>LinkedIn</strong> (GTM Ops / Central Ops Tech, Bengaluru), Shubham built the <strong>Unified Pricing Platform</strong> 0→1 in 3 months using Power Apps Code Apps, GitHub Copilot CLI, Dataverse, custom connectors, Salesforce API human-in-the-loop case creation, and a Teams + Copilot Studio support agent, supporting ~$1.5B in annual renewals/JBAs for 800-900 global reps (3,000+ hrs/yr saved). He also built a pure-play <strong>Dynamics 365 Revenue Leakage Guardrail</strong> across ~56,000 accounts automating Month 10 opportunity creation and Month 12 notifications + case creation (~$50M TAM protected, ~4 hrs saved/account).`;
  }

  if (
    q.includes('r1') ||
    q.includes('ehr') ||
    q.includes('chart') ||
    q.includes('a360') ||
    q.includes('fte') ||
    q.includes('framework')
  ) {
    return `At <strong>R1 RCM</strong> (Senior Software Engineer), Shubham built 24x7 unattended <strong>Identity Management</strong> bots (~1,400 records/day, &gt;96% success, ~10 FTE/qtr), architected <strong>Medical Records Chart Acquisition</strong> (A360 + Python + REST + SQL, 96,000 records/qtr, ~25 FTE value), and created an <strong>internal RPA framework</strong> cutting dev setup time by 12 to 15 hours per project.`;
  }

  if (q.includes('kenvue') || q.includes('sre') || q.includes('airflow') || q.includes('toil')) {
    return `At <strong>Kenvue</strong>, Shubham served as Lead Engineer for Intelligent Automation &amp; SRE Toil Reduction, building Python orchestration scripts, Airflow DAGs, self-healing workflows, Jenkins/Terraform pipelines, and RPA bots across GCC operations.`;
  }

  if (q.includes('infosys') || q.includes('doc') || q.includes('roi')) {
    return `At <strong>Infosys</strong>, Shubham built unattended document assembly and ROI tracking bots that cut high-volume document packaging cycles from weeks down to 2 to 3 hours.`;
  }

  if (
    q.includes('stack') ||
    q.includes('skill') ||
    q.includes('tech') ||
    q.includes('tool') ||
    q.includes('python')
  ) {
    return `<strong>AI &amp; Low-Code:</strong> Copilot Studio, Power Apps, Power Automate, Dataverse, Graph API, GitHub Copilot CLI.<br/><strong>Engineering &amp; RPA:</strong> Python, Robocorp, Automation Anywhere A360 (Master Certified), UiPath, SQL, REST APIs.<br/><strong>Cloud &amp; SRE:</strong> Salesforce, Dynamics 365, Azure Functions, Airflow DAGs, Jenkins, Terraform.`;
  }

  if (q.includes('email') || q.includes('contact') || q.includes('hire') || q.includes('reach')) {
    return `You can connect with Shubham on <a href="${PROFILE.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="underline text-emerald-600 dark:text-emerald-400">LinkedIn</a> or copy his email (<code>${PROFILE.email}</code>) using the <strong>Copy Email</strong> button.`;
  }

  return `<ul class="list-disc pl-4 space-y-1.5">
    <li><strong>$50M TAM Protected</strong> at LinkedIn across ~56,000 accounts via automated Dynamics 365 renewal/true-up guardrails (saving ~4 hrs/account).</li>
    <li><strong>~35 FTE Value</strong> at R1 RCM via 24x7 EHR Chart Acquisition (96K/qtr) &amp; Identity bots (1.4K/day, &gt;96% success).</li>
    <li><strong>Weeks → 2-3 Hours</strong> document assembly compression at Infosys + SRE toil reduction at Kenvue.</li>
  </ul>`;
}
