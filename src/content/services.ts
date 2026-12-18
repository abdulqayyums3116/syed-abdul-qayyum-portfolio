export type ServiceId = 'automation' | 'web' | 'growth' | 'ai' | 'design' | 'leadership';

export interface HubService {
  id: ServiceId;
  title: string;
  /** Short name for the diagram and tabs. */
  short: string;
  /** Project service tags that belong to this service. Empty for services not measured by projects. */
  tags: string[];
  /** The headline result, shown large on the card. Taken from a project write-up or the resume. */
  headline: { value: string; label: string };
  /** One short line on what clients get. */
  outcome: string;
  /** Three more results. Every value comes from a project write-up or the resume, never an estimate. */
  tiles: { value: string; label: string }[];
  /** Project slugs to show as examples, best first. */
  examples: string[];
  /** For leadership: months in each role, from the experience timeline. */
  bars?: { label: string; value: number }[];
}

/** The six services shown on the home page, each with the results it produced. Figures come from projects.ts and experience.ts. */
export const hubServices: HubService[] = [
  {
    id: 'automation',
    short: 'Automation',
    title: 'Business automation',
    tags: ['Business automation', 'Lead generation', 'CRM', 'Content publishing', 'Recruitment', 'Customer communication'],
    headline: { value: '3 sec', label: 'first reply to every new lead' },
    outcome: 'Leads answered, followed up and logged without anyone touching them.',
    tiles: [
      { value: '14 days', label: 'of follow-ups, fully automatic' },
      { value: 'Minutes', label: 'to shortlist candidates, not days' },
      { value: '0', label: 'manual entries per enquiry' },
    ],
    examples: ['harmony-med-spa-automation', 'jobvizion-recruitment-dashboard', 'clickup-lead-capture'],
  },
  {
    id: 'ai',
    short: 'AI',
    title: 'AI and LLM integration',
    tags: ['AI integration'],
    headline: { value: 'Top 5', label: 'candidates ranked by AI from every CV' },
    outcome: 'AI that reads, scores and writes inside real business workflows.',
    tiles: [
      { value: 'Every', label: 'new email gets an AI draft reply' },
      { value: '4', label: 'AI assistants checked for the brand' },
      { value: 'Live', label: 'skill-match scores for applicants' },
    ],
    examples: ['jobvizion-recruitment-dashboard', 'email-whatsapp-assistant', 'energybits-automation'],
  },
  {
    id: 'web',
    short: 'Web apps',
    title: 'Full stack development',
    tags: ['Web development', 'Mobile app', 'Landing page', 'Dashboards', 'Website maintenance'],
    headline: { value: '7', label: 'user roles live on web and mobile' },
    outcome: 'Products that are live and used every day, not just demos.',
    tiles: [
      { value: '8', label: 'data sources in one dashboard' },
      { value: '2', label: 'platforms, web and mobile' },
      { value: '3', label: 'staff roles in a dealership CRM' },
    ],
    examples: ['concordia-college-management-system', 'tristate-auto-crm', 'energybits'],
  },
  {
    id: 'growth',
    short: 'Growth',
    title: 'SEO, AEO, GEO and marketing',
    tags: ['SEO', 'AEO', 'GEO', 'Digital marketing', 'Advertising', 'Email marketing', 'Analytics & reporting'],
    headline: { value: '21', label: 'search-optimised articles for one clinic' },
    outcome: 'Businesses found on Google and in AI answers.',
    tiles: [
      { value: '4', label: 'AI assistants tracked for mentions' },
      { value: '0', label: 'manual steps from draft to publish' },
      { value: '3', label: 'clients with automatic reports' },
    ],
    examples: ['harmony-med-spa', 'energybits-automation', 'modern-law-automation'],
  },
  {
    id: 'design',
    short: 'Design',
    title: 'UI/UX design',
    tags: ['UI/UX design', 'Design system', 'Prototyping', 'App design', 'Web design'],
    headline: { value: '4', label: 'products designed, fintech to therapy' },
    outcome: 'From wireframe to a clickable prototype that developers can build.',
    tiles: [
      { value: '2', label: 'design systems' },
      { value: '2', label: 'mobile app designs' },
      { value: '1', label: 'website built to win enquiries' },
    ],
    examples: ['meade-rewards-app-design', 'kenetics-design-system', 'student-loan-app-design'],
  },
  {
    id: 'leadership',
    short: 'Delivery',
    title: 'Leadership and delivery',
    tags: [],
    headline: { value: '4+', label: 'years building and leading' },
    outcome: 'Projects run from the first call to launch, and others taught to build.',
    tiles: [
      { value: '9', label: 'months leading a delivery team' },
      { value: '2', label: 'month automation course taught' },
      { value: '3', label: 'companies worked with' },
    ],
    examples: [],
    bars: [
      { label: 'Full stack and automation engineer', value: 24 },
      { label: 'Team lead', value: 9 },
      { label: 'LLM Java developer', value: 4 },
      { label: 'AI automation instructor', value: 3 },
      { label: 'AI video annotation', value: 3 },
    ],
  },
];
