import type { SkillGroup } from '@/types/content';

/** Grouped as on the resume. No percentage bars: recruiters read them as arbitrary. */
export const skillGroups: SkillGroup[] = [
  {
    name: 'AI & automation',
    skills: ['n8n', 'Make.com', 'LLM integration', 'Claude API', 'Prompt engineering', 'Generative AI', 'CRM automation', 'Marketing automation', 'Webhooks & APIs'],
  },
  {
    name: 'Front end',
    skills: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'shadcn/ui', 'Material UI', 'Vite', 'HTML & CSS'],
  },
  {
    name: 'Back end & data',
    skills: ['Django', 'FastAPI', 'Node.js', 'NestJS', 'Python', 'Java', 'PostgreSQL', 'REST APIs', 'Airtable', 'Supabase'],
  },
  {
    name: 'Design',
    skills: ['Figma', 'Adobe XD', 'Wireframing', 'Prototyping', 'Design systems', 'Responsive design'],
  },
  {
    name: 'Growth',
    skills: ['SEO', 'AEO', 'GEO', 'Google Ads', 'Google Analytics', 'Content strategy'],
  },
  {
    name: 'Leadership & delivery',
    skills: ['Team leadership', 'Project management', 'Client communication', 'Mentoring', 'Code review', 'QA testing', 'Git & GitHub', 'Vercel', 'Netlify'],
  },
];
