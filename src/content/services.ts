import { projects } from './projects';

export type ServiceId = 'automation' | 'web' | 'growth' | 'ai' | 'design' | 'leadership';

export interface HubService {
  id: ServiceId;
  title: string;
  short: string;
  /** Project service tags that count toward this service. Empty for services not measured by projects. */
  tags: string[];
  /** A result taken from the project write-ups, never an estimate. */
  outcome: string;
  /** One headline figure for the showcase, taken from a project write-up. */
  stat: { value: string; label: string };
  /** Results shown in the showcase, each from a project write-up or the resume. */
  results: string[];
  /** Project slugs to show as examples, best first. */
  examples: string[];
  /** One line on what the service covers. */
  blurb: string;
  /** Four small metric tiles for the showcase. Every value comes from a project write-up or the resume. */
  tiles: { value: string; label: string }[];
  /** For services not measured by project tags: bars to show instead of the tag breakdown. */
  bars?: { label: string; value: number }[];
  /** Caption for those bars. */
  barsLabel?: string;
}

/** The six services shown in the home page ecosystem. Outcomes come from projects.ts and the resume. */
export const hubServices: HubService[] = [
  {
    id: 'automation',
    title: 'Business automation',
    short: 'Automation',
    tags: ['Business automation', 'Lead generation', 'CRM', 'Content publishing', 'Recruitment', 'Customer communication'],
    outcome: 'New leads get a first reply in 3 seconds, and candidate shortlisting went from days to minutes.',
    stat: { value: '3 sec', label: 'first reply to every new lead' },
    blurb: 'CRMs, lead handling, follow-ups, reports and hiring run on their own with n8n, Make.com and custom code.',
    results: [
      'New leads at a med spa get a first reply in 3 seconds, then a 14-day nurture sequence.',
      'Candidate shortlisting cut from days to minutes with an n8n hiring workflow.',
      'Every website enquiry becomes a ClickUp task in real time, with no manual entry.',
      'Excel records update themselves, started and stopped from one React control panel.',
    ],
    examples: ['harmony-med-spa-automation', 'jobvizion-recruitment-dashboard', 'modern-law-automation'],
    tiles: [{ value: '3 sec', label: 'first reply to new leads' }, { value: '14', label: 'day nurture, fully automatic' }, { value: '21', label: 'articles posted by pipeline' }, { value: '0', label: 'manual entries per enquiry' }],
  },
  {
    id: 'web',
    title: 'Full stack development',
    short: 'Web apps',
    tags: ['Web development', 'Mobile app', 'Landing page', 'Dashboards', 'Website maintenance'],
    outcome: 'A college management system runs live on web and mobile for 7 user roles.',
    stat: { value: '7', label: 'user roles on one live web and mobile system' },
    blurb: 'Web apps, mobile apps, dashboards and websites, built end to end and kept running after launch.',
    results: [
      'A college management system runs live on web and mobile for 7 user roles.',
      'A dealership CRM takes finance applications, runs soft credit checks and books visits.',
      '8 marketing data sources brought into one dashboard for a Shopify brand.',
      'A therapy platform where patients follow exercises and therapists track progress and billing.',
    ],
    examples: ['concordia-college-management-system', 'tristate-auto-crm', 'energybits'],
    tiles: [{ value: '7', label: 'user roles, one live system' }, { value: '8', label: 'data sources, one dashboard' }, { value: '3', label: 'staff roles in a dealer CRM' }, { value: '2', label: 'platforms, web and mobile' }],
  },
  {
    id: 'growth',
    title: 'SEO, AEO, GEO and marketing',
    short: 'Growth',
    tags: ['SEO', 'AEO', 'GEO', 'Digital marketing', 'Advertising', 'Email marketing', 'Analytics & reporting'],
    outcome: '21 search-optimised articles published for one clinic, and brand mentions tracked across 4 AI assistants.',
    stat: { value: '21', label: 'search-optimised articles for one clinic' },
    blurb: 'SEO, AEO and GEO, email marketing, ads and reporting, so customers find the business on Google and in AI assistants.',
    results: [
      '21 SEO, AEO and GEO articles published for a med spa through an automated pipeline.',
      'Brand visibility tracked across 4 AI assistants for a Shopify brand.',
      'Blog creation and publishing for a law firm runs on a schedule, optimised for search and AI answers.',
      'Marketing analytics collected and reported automatically for three clients.',
    ],
    examples: ['harmony-med-spa', 'energybits', 'modern-law-automation'],
    tiles: [{ value: '21', label: 'SEO, AEO, GEO articles' }, { value: '4', label: 'AI assistants tracked' }, { value: '7', label: 'projects with SEO work' }, { value: '3', label: 'clients with auto reports' }],
  },
  {
    id: 'ai',
    title: 'AI and LLM integration',
    short: 'AI',
    tags: ['AI integration'],
    outcome: 'AI scores CVs to rank the 5 strongest candidates and drafts a reply to every new email.',
    stat: { value: 'Top 5', label: 'candidates ranked by AI from every CV' },
    blurb: 'LLMs and the Claude API put to work inside real workflows: reading, scoring, writing and replying.',
    results: [
      'AI reads CVs from Google Drive, scores them and ranks the 5 strongest candidates.',
      'Every new email gets an AI-drafted reply and summary, with a WhatsApp alert.',
      'A Claude-powered engine finds SEO, AEO and GEO gaps and drafts articles for Shopify.',
      'Candidates get live eligibility scores and skill-match percentages on TalentFlow.',
    ],
    examples: ['jobvizion-recruitment-dashboard', 'email-whatsapp-assistant', 'energybits-automation'],
    tiles: [{ value: 'Top 5', label: 'candidates ranked from CVs' }, { value: '1', label: 'AI draft per new email' }, { value: '4', label: 'AI assistants monitored' }, { value: '2', label: 'hiring tools with AI scoring' }],
  },
  {
    id: 'design',
    title: 'UI/UX design',
    short: 'Design',
    tags: ['UI/UX design', 'Design system', 'Prototyping', 'App design', 'Web design'],
    outcome: 'Design systems and prototypes for 4 products, from fintech to remote therapy.',
    stat: { value: '4', label: 'products designed, from fintech to remote therapy' },
    blurb: 'Design systems, app and website designs and clickable prototypes in Figma.',
    results: [
      'A mobile design system and prototype for rewards, payments, gifting and community groups.',
      'Dashboards and patient portal prototypes for a remote therapeutic monitoring product.',
      'A student loan app that shows balances, payment schedules and repayment plans clearly.',
      'A website design that explains a technical product and leads visitors to enquire.',
    ],
    examples: ['meade-rewards-app-design', 'kenetics-design-system', 'student-loan-app-design'],
    tiles: [{ value: '4', label: 'products designed' }, { value: '2', label: 'design systems' }, { value: '2', label: 'mobile app designs' }, { value: '1', label: 'website design' }],
  },
  {
    id: 'leadership',
    title: 'Leadership and delivery',
    short: 'Delivery',
    tags: [],
    outcome: 'Leads a delivery team, runs client projects from first call to launch and taught a two-month AI automation course.',
    stat: { value: '2 months', label: 'AI automation course designed and taught' },
    blurb: 'Client projects run from the first call to launch, plus teaching others to build automation.',
    results: [
      'Runs client projects from the first call to launch and support.',
      'Designed and taught a 2-month course on n8n, Make.com and real-world automation.',
      'Helped students set up freelancing profiles and earn from automation skills.',
      'Built Java applications with global remote teams to support LLM training at Turing.',
    ],
    examples: [],
    tiles: [{ value: '4+', label: 'years building and leading' }, { value: '9', label: 'months as team lead' }, { value: '2', label: 'month course taught' }, { value: '3', label: 'companies worked with' }],
    barsLabel: 'Months in each role',
    bars: [
      { label: 'Full stack and automation engineer', value: 24 },
      { label: 'Team lead', value: 9 },
      { label: 'LLM Java developer', value: 4 },
      { label: 'AI automation instructor', value: 3 },
      { label: 'AI video annotation', value: 3 },
    ],
  },
];

/** Number of projects that used each service, counted from the project list. */
export function serviceCounts() {
  return hubServices.map((s) => ({
    ...s,
    count: s.tags.length ? projects.filter((p) => p.services.some((t) => s.tags.includes(t))).length : null,
  }));
}
