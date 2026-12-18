import { Code2, PenTool, Workflow } from 'lucide-react';
import { Section, SectionHeader } from '@/components/ui/Section';
import { TagList } from '@/components/ui/Tag';

const capabilities = [
  {
    icon: Workflow,
    title: 'AI automation',
    body: 'Lead intake, CRM updates, content pipelines and reporting that run on their own. I design the workflow, connect the APIs and add LLM steps where they help.',
    tools: ['n8n', 'Make.com', 'Claude API', 'Webhooks', 'Twilio', 'Airtable'],
  },
  {
    icon: Code2,
    title: 'Full stack development',
    body: 'Role-based web apps, dashboards and APIs, from database design to deployment. Comfortable owning a product end to end or leading the team that builds it.',
    tools: ['Next.js', 'React', 'TypeScript', 'Django', 'FastAPI', 'PostgreSQL'],
  },
  {
    icon: PenTool,
    title: 'UI/UX design',
    body: 'Wireframes, user flows and prototypes in Figma, turned into responsive, accessible interfaces without losing detail on the way to code.',
    tools: ['Figma', 'Adobe XD', 'Design systems', 'Tailwind CSS'],
  },
];

export function Capabilities() {
  return (
    <Section tone="mist" labelledBy="capabilities">
      <SectionHeader id="capabilities" title="What I do" intro="The three kinds of work I do most, often on the same project." />
      <div className="grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line md:grid-cols-3">
        {capabilities.map(({ icon: Icon, title, body, tools }) => (
          <div key={title} className="flex flex-col bg-paper p-6 sm:p-8">
            <Icon className="h-6 w-6 text-cobalt" aria-hidden />
            <h3 className="mt-5 text-xl font-semibold">{title}</h3>
            <p className="mt-3 flex-1 text-[0.97rem] text-slate">{body}</p>
            <TagList items={tools} className="mt-6" />
          </div>
        ))}
      </div>
    </Section>
  );
}
