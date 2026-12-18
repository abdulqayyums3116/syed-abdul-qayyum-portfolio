import type { Project, ProjectCategory } from '@/types/content';

export const categoryLabels: Record<ProjectCategory, string> = {
  automation: 'AI automation',
  web: 'Web apps & sites',
  design: 'UI/UX design',
};

const video = (slug: string, caption: string) => ({
  kind: 'video' as const,
  src: `/media/${slug}.mp4`,
  poster: `/media/${slug}.jpg`,
  caption,
});

const image = (file: string, caption: string) => ({
  kind: 'image' as const,
  src: `/work/${file}`,
  caption,
});

/**
 * Case studies, ordered by how strongly they show Abdul's own work.
 * Facts come from the resume (public/resume) and the previous site's project copy.
 */
export const projects: Project[] = [
  {
    slug: 'harmony-med-spa',
    title: 'Patient growth system for a med spa',
    client: 'Harmony Med Spa · Sarasota, Florida',
    category: 'automation',
    featured: true,
    summary:
      'A lead-to-booking system that answers every new enquiry within 3 seconds and nurtures it for 14 days, run from a custom CRM dashboard.',
    role: 'Full stack & automation engineer',
    context:
      'Harmony Med Spa is a full-service medical spa offering lasers, injectables, facials and wellness treatments. Leads came in from ads and the website, and response speed decided whether they booked.',
    contributions: [
      'Architected the patient growth system end to end: Google Ads, treatment-specific landing pages, CRM lead capture and online booking.',
      'Built speed-to-lead SMS and email automation that replies to every new lead in about 3 seconds, followed by a 14-day nurture campaign.',
      'Built a custom CRM dashboard that brings leads, campaigns, Google Ads, Google Analytics, blog publishing and the Google Business Profile into one place.',
      'Connected PatientNow booking to the lead funnel so enquiries flow straight into appointments.',
      'Wrote Make.com scenarios that upload pages and publish blog content automatically, and produced 21 SEO, AEO and GEO articles.',
    ],
    outcomes: ['3-second first response to new leads', '14-day automated nurture sequence', '21 search-optimised articles published'],
    stack: ['Next.js', 'Make.com', 'CRM', 'Twilio SMS', 'Email automation', 'Google Ads', 'GA4', 'PatientNow', 'SEO / AEO / GEO'],
    media: [
      video('harmony-site', 'Harmony Med Spa website'),
      video('harmony-make', 'Make.com scenarios behind the content pipeline'),
    ],
    links: [{ label: 'Visit harmonymedspafl.com', href: 'https://www.harmonymedspafl.com/' }],
  },
  {
    slug: 'energybits-marketing-intelligence',
    title: 'Marketing intelligence platform & AI content engine',
    client: 'ENERGYbits · Shopify brand',
    category: 'automation',
    featured: true,
    summary:
      'One dashboard for eight marketing data sources, plus an AI content engine that finds search gaps, drafts articles and publishes them to Shopify.',
    role: 'Full stack & automation engineer',
    context:
      "ENERGYbits sells spirulina and chlorella algae tablets through a Shopify store. Its marketing data was spread across many tools, and content production couldn't keep up with search demand.",
    contributions: [
      'Built a Next.js and Airtable platform that combines Google Search Console, GA4, Google Ads, Meta Ads, Klaviyo, Criteo, Vibe and Northbeam in one dashboard, with KPI cards, filters, CSV export and drill-downs.',
      'Engineered Make.com pipelines with an AI content engine on the Claude API that detects SEO, AEO and GEO gaps, recommends keywords, drafts blog articles with images and publishes them to Shopify.',
      'Added tracking of brand mentions across ChatGPT, Perplexity, Gemini and Claude, so the team can see how AI search answers talk about the brand.',
      'Shipped role-based access, inline content editing and a full audit log for the marketing team.',
    ],
    outcomes: ['8 data sources in one dashboard', 'Articles drafted and published without manual work', 'Brand visibility tracked across 4 AI assistants'],
    stack: ['Next.js', 'Airtable', 'Make.com', 'Claude API', 'Shopify', 'GA4', 'Search Console', 'Meta Ads', 'Klaviyo'],
    media: [
      video('energybits-store', 'ENERGYbits store and content'),
      video('energybits-make', 'Make.com content and CRM scenarios'),
    ],
    links: [{ label: 'Visit energybits.com', href: 'https://energybits.com/' }],
  },
  {
    slug: 'concordia-college-management-system',
    title: 'College management system, web and mobile',
    client: 'Concordia College · Canal Campus, Lahore',
    category: 'web',
    featured: true,
    summary:
      'A role-based system for the whole student lifecycle, from admission and fees to results, delivered as a Next.js web app and a Flutter mobile app.',
    role: 'Full stack developer (Next.js web & Flutter mobile)',
    context:
      'The college ran admissions, fee collection, timetables and results by hand across several offices. It needed one system with strict separation of duties.',
    contributions: [
      'Built role-scoped dashboards for seven roles: Admin, Admission Office, Accountant, Academic Office, Teacher, Student and Parent.',
      'Designed fee handling where the base fee is locked once finalised, with challans, 3–4 instalment splits, extra charges and auto-generated student logins.',
      'Built the monthly test pipeline: date sheet, subject-wise marks entry by teachers, review by the academic office, then automatic result-card generation.',
      'Added timetables, attendance, announcements and view-only portals for students and parents.',
      'Delivered both the web app and the mobile app into live production.',
    ],
    outcomes: ['7 user roles with non-overlapping permissions', 'Live in production on web and mobile'],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Flutter', 'Dart', 'REST APIs', 'PostgreSQL'],
    media: [video('concordia', 'Walkthrough of the management system')],
    links: [{ label: 'Visit the college site', href: 'https://www.concordiacollegecanalcampus.com/' }],
  },
  {
    slug: 'tristate-auto-crm',
    title: 'Dealership CRM with credit checks and scheduling',
    client: 'TriState Auto Sales',
    category: 'web',
    featured: true,
    summary:
      'A CRM that takes a financing application, runs a soft credit check, grades the applicant and books the visit, with email and SMS along the way.',
    role: 'Full stack developer',
    context:
      'The dealership handled vehicle financing applications, credit evaluation and appointment booking through separate manual steps.',
    contributions: [
      'Built a multi-step financing application with real-time validation and SMS opt-in.',
      'Integrated the 700Credit API for automatic soft credit pulls, with tier grading based on credit score, financials and employment.',
      'Built an admin dashboard with Manager, Admin and Staff roles covering applications, meetings, visit tracking and two-way SMS chat.',
      'Built a scheduling engine with templates, rules and a drag-and-drop notification calendar, with email through SendGrid and SMS through Twilio.',
      'Encrypted sensitive data, used session-based authentication with CSRF protection and served everything over HTTPS.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Django', 'Django REST Framework', 'PostgreSQL', 'SendGrid', 'Twilio', '700Credit API'],
    media: [video('tristate-crm', 'Application, dashboard and scheduling walkthrough')],
    links: [{ label: 'Visit tristateautosales.com', href: 'https://www.tristateautosales.com/' }],
  },
  {
    slug: 'jobvizion-recruitment-dashboard',
    title: 'AI recruitment dashboard',
    client: 'JobVizion',
    category: 'automation',
    featured: true,
    summary:
      'An n8n workflow that goes from a job posting to a ranked shortlist of the five strongest candidates, with live LinkedIn data and AI CV scoring.',
    role: 'Automation engineer',
    context: 'Screening candidates for executive roles took recruiters days of manual reading and comparison.',
    contributions: [
      'Built n8n hiring workflows that run from job requirements to shortlisting without manual steps.',
      'Added AI checks that validate the role, compare salary ranges and write plain-language job summaries.',
      'Built CV processing that reads CVs from Google Drive, scores them and ranks candidates.',
      'Built a dashboard showing job postings, applications, hiring trends and role distribution from LinkedIn data.',
    ],
    outcomes: ['Shortlisting cut from days to minutes'],
    stack: ['n8n', 'LinkedIn data', 'Google Drive API', 'LLMs', 'PostgreSQL'],
    media: [video('jobvizion', 'JobVizion dashboard and workflow')],
  },
  {
    slug: 'modern-law',
    title: 'Law firm website and growth automation',
    client: 'Modern Law · Arizona family law firm',
    category: 'automation',
    summary:
      'A WordPress site for a 20-attorney family law firm, plus Make.com scenarios that run its CRM, content and reporting.',
    role: 'Web developer & automation engineer',
    context:
      'Modern Law has offices across Phoenix, Scottsdale, Mesa, Gilbert, Peoria, Tucson and Yuma, and needed its website and marketing to turn visitors into consultations.',
    contributions: [
      'Built the WordPress and Elementor site with practice-area pages, an attorney directory, consultation booking and free calculators for child support, spousal maintenance and property.',
      'Built Make.com scenarios for legal lead intake into the CRM, client follow-ups and lead routing.',
      'Automated blog creation and publishing with SEO, AEO and GEO optimisation.',
      'Automated collection and reporting of marketing analytics.',
    ],
    stack: ['WordPress', 'Elementor', 'Make.com', 'CRM automation', 'Webhooks', 'Google Analytics', 'SEO / AEO / GEO'],
    media: [video('modern-law-site', 'Modern Law website'), video('modern-law-make', 'Make.com automation scenarios')],
    links: [{ label: 'Visit mymodernlaw.com', href: 'https://mymodernlaw.com/' }],
  },
  {
    slug: 'email-whatsapp-assistant',
    title: 'AI email assistant with WhatsApp alerts',
    client: 'Internal workflow',
    category: 'automation',
    summary: 'Every new Gmail message gets an AI-drafted reply and a short summary, and a WhatsApp alert says the draft is waiting.',
    role: 'Automation engineer',
    context: 'Replies were slow and messages were missed because every email needed to be read and answered by hand.',
    contributions: [
      'Triggered an n8n workflow on every new Gmail message.',
      'Used an LLM to draft a professional reply and save it as a Gmail draft for review.',
      'Summarised the original email so it can be read at a glance.',
      'Sent a WhatsApp alert when a draft is ready.',
    ],
    stack: ['n8n', 'Gmail API', 'WhatsApp API', 'LLMs'],
    media: [video('email-whatsapp', 'Workflow demo')],
  },
  {
    slug: 'talentflow',
    title: 'Recruitment platform for candidates and hiring teams',
    client: 'TalentFlow',
    category: 'automation',
    summary: 'Candidates apply and are scored in real time; hiring teams see eligibility scores, skill-match percentages and live LinkedIn job data.',
    role: 'Automation engineer',
    context: 'Recruiters wanted faster and fairer screening with clear scoring that candidates and teams could both trust.',
    contributions: [
      'Built automated candidate evaluation with eligibility scores and skill-match percentages.',
      'Pulled live job data from LinkedIn into the platform.',
      'Added AI-based validation and an analytics dashboard for hiring teams.',
    ],
    stack: ['n8n', 'LinkedIn data', 'LLMs', 'PostgreSQL'],
    media: [video('talentflow', 'TalentFlow walkthrough')],
  },
  {
    slug: 'excel-automation',
    title: 'Self-updating Excel workflows',
    client: 'Internal workflow',
    category: 'automation',
    summary: 'A React control panel and Node.js backend that start and stop n8n workflows which keep Excel sheets up to date.',
    role: 'Full stack & automation engineer',
    context: 'A team spent hours updating the same Excel records by hand.',
    contributions: [
      'Built a React interface to monitor, start and stop each workflow.',
      'Built the Node.js backend that controls the n8n workflows.',
      'Automated the Excel updates in n8n so the sheet refreshes itself with accurate data.',
    ],
    stack: ['React', 'Node.js', 'n8n', 'Excel'],
    media: [video('excel-automation', 'Workflow demo')],
  },
  {
    slug: 'clickup-lead-capture',
    title: 'Website lead capture into ClickUp',
    client: 'CodeSquad.ai',
    category: 'automation',
    summary: 'Every website enquiry becomes a ClickUp task in real time, with no manual entry.',
    role: 'Automation engineer',
    context: 'Leads from the website form were copied into the project board by hand, and some were missed.',
    contributions: [
      'Received form submissions through an n8n webhook.',
      'Cleaned and shaped the data in a code node.',
      'Created a ClickUp task for each lead so it appears on the board immediately.',
    ],
    stack: ['n8n', 'Webhooks', 'ClickUp API', 'JavaScript'],
    media: [video('clickup-leads', 'Workflow demo')],
  },
  {
    slug: 'signal',
    title: 'Research publishing site for an intelligence firm',
    client: 'Signal Independent Corporate Intelligence',
    category: 'web',
    summary: 'A WordPress site that publishes investigations, proxy recommendations and company timelines for a corporate research firm.',
    role: 'Web developer (WordPress & automation)',
    context:
      'Signal researches public-company governance and proxy votes, and needed a site that organises investigations, company profiles and research updates.',
    contributions: [
      'Built the site structure for Platform, Proxy Intelligence, Research, Investigations and company profiles with timelines.',
      'Set up email subscriptions for proxy recommendations and research updates.',
      'Automated publishing so new research is organised as it goes live.',
    ],
    stack: ['WordPress', 'Elementor', 'Automation', 'SEO'],
    media: [video('signal-law', 'Site walkthrough')],
    links: [{ label: 'Visit signallawgroup.com', href: 'https://www.signallawgroup.com/' }],
  },
  {
    slug: 'kenetics',
    title: 'Remote therapy monitoring platform',
    client: 'Kenetics',
    category: 'web',
    summary: 'A web platform where patients follow assigned exercises and therapists monitor progress, billing and scheduling.',
    role: 'Junior full stack developer',
    context: 'Therapists needed one place to assign programmes, follow patient progress and handle admin.',
    contributions: [
      'Built the patient portal with exercise tracking and progress reports.',
      'Built therapist dashboards for monitoring activity, assigning programmes, billing and scheduling.',
      'Built the marketing landing page for the platform.',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    media: [image('kenetics-app.png', 'Kenetics web app'), image('kenetics-landing.png', 'Kenetics landing page')],
    links: [
      { label: 'Open the web app', href: 'http://d26f1dm6kt7m07.cloudfront.net/' },
      { label: 'Open the landing page', href: 'https://kenetics.netlify.app/' },
    ],
  },
  {
    slug: 'gaeilgeoir-ai',
    title: 'Irish language learning platform',
    client: 'Gaeilgeoir.AI',
    category: 'web',
    summary: 'Gamified, AI-assisted lessons for learning Irish, with quizzes, video lessons, progress tracking and subscriptions.',
    role: 'Junior full stack developer',
    context: 'Learners of Irish, including Leaving Cert students, needed practice built around everyday conversation.',
    contributions: [
      'Built lesson, quiz and video lesson screens with progress tracking.',
      'Built the free trial and subscription flow.',
      'Worked across the React front end and the Node.js, Express and MongoDB back end.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    media: [image('gaeilgeoir.png', 'Gaeilgeoir.AI')],
    links: [{ label: 'Visit learn.gaeilgeoir.ai', href: 'https://learn.gaeilgeoir.ai/' }],
  },
  {
    slug: 'psiadirondack',
    title: 'Generative engine optimisation platform',
    client: 'PsiAdirondack Intelligence',
    category: 'web',
    summary: 'A platform front end for publishing brand content across the web and tracking how often AI search tools cite it.',
    role: 'Junior full stack developer',
    context: 'Businesses wanted to know how visible they are in AI-generated answers, and to improve it.',
    contributions: [
      'Built the React interface for multi-platform publishing, the content CRM and analytics views.',
      'Built dashboards for visibility, citations and engagement.',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
    media: [image('psiadirondack.png', 'PsiAdirondack Intelligence')],
    links: [{ label: 'Open the site', href: 'https://psiadirondack.netlify.app/' }],
  },
  {
    slug: 'healthcare-and-fintech-landing-pages',
    title: 'Landing pages for fintech and dental clients',
    client: 'Meade Rewards · Frontline Dental',
    category: 'web',
    summary: 'Responsive marketing pages for a fintech platform and an AI dental care brand, built from design to code.',
    role: 'Front-end developer',
    context: 'Two early-stage products needed fast, clear landing pages to explain the offer.',
    contributions: [
      'Turned the designs into responsive HTML, CSS and Bootstrap pages.',
      'Structured each page around the product features and the sign-up action.',
    ],
    stack: ['HTML5', 'CSS3', 'Bootstrap'],
    media: [image('meade-rewards-landing.png', 'Meade Rewards landing page'), image('frontline-dental.png', 'Frontline Dental landing page')],
    links: [
      { label: 'Open Meade Rewards', href: 'https://codesquad-ai.github.io/MEADE-REWARDS/' },
      { label: 'Open Frontline Dental', href: 'https://codesquad-ai.github.io/Frontline-Dental/' },
    ],
  },
  {
    slug: 'meade-rewards-app-design',
    title: 'Loyalty and payments mobile app',
    client: 'Meade Rewards',
    category: 'design',
    summary: 'A mobile design system and prototype for rewards, payments, gifting, community groups and funding.',
    role: 'UI/UX designer',
    context: 'Meade Rewards needed one consistent app experience across many financial and community features.',
    contributions: [
      'Designed the key flows: payments and gifting, billing, community groups, hire-a-grad and capital funding.',
      'Built a modular component library and an interactive Figma prototype.',
    ],
    stack: ['Figma', 'Adobe XD', 'Design systems', 'Prototyping'],
    media: [image('meade-rewards-ui.png', 'Meade Rewards app screens')],
    links: [{ label: 'Open in Figma', href: 'https://www.figma.com/design/XQSfq5BXFL8nfKmKIvutep/Meade-Rewards?node-id=0-1&p=f&t=F4HUqqWozfatkif1-0' }],
  },
  {
    slug: 'kenetics-design-system',
    title: 'Therapy platform design system',
    client: 'Kenetics',
    category: 'design',
    summary: 'Dashboards and patient portal prototypes for a remote therapeutic monitoring product.',
    role: 'UI/UX designer',
    context: 'The product team needed a scalable design system before building the web platform.',
    contributions: [
      'Designed therapist dashboards and patient portal flows for exercise tracking, consultations, billing and reports.',
      'Built a reusable design system and responsive layouts in Figma.',
    ],
    stack: ['Figma', 'Adobe XD', 'Design systems'],
    media: [image('kenetics-ui.png', 'Kenetics design screens')],
    links: [{ label: 'Open in Figma', href: 'https://www.figma.com/design/x25QyUv8FeuKda74LRGb49/KENETICS?node-id=232-74&p=f&t=BVhbI3xN50lRSehK-0' }],
  },
  {
    slug: 'vacuum-elevators-website-design',
    title: 'Home elevator website design',
    client: 'Vacuumelevators.com',
    category: 'design',
    summary: 'A website design that explains a technical product simply and leads visitors from learning to enquiring.',
    role: 'UI/UX designer',
    context: 'Homeowners and architects found vacuum elevator specifications hard to compare.',
    contributions: [
      'Designed product, comparison, safety and support sections in a clear order.',
      'Used strong visuals and simple navigation to build trust.',
    ],
    stack: ['Figma'],
    media: [image('vacuum-elevators-ui.png', 'Vacuum Elevators website design')],
    links: [{ label: 'Open in Figma', href: 'https://www.figma.com/design/JG3oRHZeVi00TYxPpzp8B5/WEBSITE-%7C-Vacuumelevators.com?node-id=7-30686&p=f&t=j5fbKJAOBE91ajQi-0' }],
  },
  {
    slug: 'student-loan-app-design',
    title: 'Student loan banking app',
    client: 'Concept project',
    category: 'design',
    summary: 'An app design that helps students track loan balances, payment schedules and repayment plans without stress.',
    role: 'UI/UX designer',
    context: 'Loan information is complex, and students often avoid looking at it.',
    contributions: [
      'Designed dashboards with clear metrics for balances and schedules.',
      'Used a calm visual style and simple navigation for financial data.',
    ],
    stack: ['Figma'],
    media: [image('student-loan-ui.png', 'Student loan app screens')],
    links: [{ label: 'Open in Figma', href: 'https://www.figma.com/design/47OQbq69k2BB78KSp846jO/Student-Loan-Banking-App?node-id=0-1&p=f&t=OzzkK3H750V4ZYFM-0' }],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category?: ProjectCategory) {
  return category ? projects.filter((p) => p.category === category) : projects;
}
