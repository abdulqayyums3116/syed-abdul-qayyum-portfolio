import { Code2, PenTool, Workflow } from 'lucide-react';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

const capabilities = [
  {
    icon: Workflow,
    grad: 'from-violet to-fuchsia-500',
    glow: 'group-hover:shadow-[0_30px_60px_-25px_rgba(124,58,237,0.55)]',
    title: 'AI automation',
    body: 'Lead intake, CRM updates, content pipelines and reporting that run on their own. I design the workflow, connect the APIs and add LLM steps where they help.',
    tools: ['n8n', 'Make.com', 'Claude API', 'Webhooks', 'Twilio', 'Airtable'],
  },
  {
    icon: Code2,
    grad: 'from-cobalt to-aqua',
    glow: 'group-hover:shadow-[0_30px_60px_-25px_rgba(47,91,255,0.55)]',
    title: 'Full stack development',
    body: 'Role-based web apps, dashboards and APIs, from database design to deployment. I can own a product end to end or lead the team that builds it.',
    tools: ['Next.js', 'React', 'TypeScript', 'Django', 'FastAPI', 'PostgreSQL'],
  },
  {
    icon: PenTool,
    grad: 'from-rose to-orange-400',
    glow: 'group-hover:shadow-[0_30px_60px_-25px_rgba(244,63,94,0.5)]',
    title: 'UI/UX design',
    body: 'Wireframes, user flows and prototypes in Figma, turned into responsive, accessible interfaces without losing detail on the way to code.',
    tools: ['Figma', 'Adobe XD', 'Design systems', 'Tailwind CSS'],
  },
];

export function Capabilities() {
  return (
    <Section labelledBy="capabilities">
      <SectionHeader id="capabilities" kicker="What I do" title="Three skills, often on the same project" center />
      <div className="grid gap-6 md:grid-cols-3">
        {capabilities.map(({ icon: Icon, grad, glow, title, body, tools }, i) => (
          <Reveal key={title} delay={i * 110}>
            <div className={`group card relative flex h-full flex-col overflow-hidden p-8 transition-all duration-500 hover:-translate-y-2 ${glow}`}>
              <div aria-hidden className={`absolute -right-20 -top-20 h-48 w-48 rounded-full bg-gradient-to-br ${grad} opacity-10 soft-blob transition-opacity duration-500 group-hover:opacity-30`} />
              <span className={`relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${grad} text-white shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`}>
                <Icon className="h-7 w-7" aria-hidden />
              </span>
              <h3 className="relative mt-6 text-2xl font-bold">{title}</h3>
              <p className="relative mt-3 flex-1 text-slate">{body}</p>
              <ul className="relative mt-6 flex flex-wrap gap-1.5">
                {tools.map((t) => (
                  <li key={t} className="rounded-full bg-mist px-3 py-1 text-[0.8rem] font-medium text-ink-soft">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
