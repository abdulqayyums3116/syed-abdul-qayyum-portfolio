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
}

/** The six services shown in the home page ecosystem. Outcomes come from projects.ts and the resume. */
export const hubServices: HubService[] = [
  {
    id: 'automation',
    title: 'Business automation',
    short: 'Automation',
    tags: ['Business automation', 'Lead generation', 'CRM', 'Content publishing', 'Recruitment', 'Customer communication'],
    outcome: 'New leads get a first reply in 3 seconds, and candidate shortlisting went from days to minutes.',
  },
  {
    id: 'web',
    title: 'Full stack development',
    short: 'Web apps',
    tags: ['Web development', 'Mobile app', 'Landing page', 'Dashboards', 'Website maintenance'],
    outcome: 'A college management system runs live on web and mobile for 7 user roles.',
  },
  {
    id: 'growth',
    title: 'SEO, AEO, GEO and marketing',
    short: 'Growth',
    tags: ['SEO', 'AEO', 'GEO', 'Digital marketing', 'Advertising', 'Email marketing', 'Analytics & reporting'],
    outcome: '21 search-optimised articles published for one clinic, and brand mentions tracked across 4 AI assistants.',
  },
  {
    id: 'ai',
    title: 'AI and LLM integration',
    short: 'AI',
    tags: ['AI integration'],
    outcome: 'AI scores CVs to rank the 5 strongest candidates and drafts a reply to every new email.',
  },
  {
    id: 'design',
    title: 'UI/UX design',
    short: 'Design',
    tags: ['UI/UX design', 'Design system', 'Prototyping', 'App design', 'Web design'],
    outcome: 'Design systems and prototypes for 4 products, from fintech to remote therapy.',
  },
  {
    id: 'leadership',
    title: 'Leadership and delivery',
    short: 'Delivery',
    tags: [],
    outcome: 'Leads a delivery team, runs client projects from first call to launch and taught a two-month AI automation course.',
  },
];

/** Number of projects that used each service, counted from the project list. */
export function serviceCounts() {
  return hubServices.map((s) => ({
    ...s,
    count: s.tags.length ? projects.filter((p) => p.services.some((t) => s.tags.includes(t))).length : null,
  }));
}
