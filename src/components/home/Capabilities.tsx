import Link from 'next/link';
import { ArrowUpRight, Bot, Code2, Database, Inbox, Layers, PenTool, Send, Server, Workflow, type LucideIcon } from 'lucide-react';
import { projects } from '@/content/projects';
import { hubServices } from '@/content/services';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

const tagsOf = (id: string) => hubServices.find((s) => s.id === id)?.tags ?? [];
const uses = (p: (typeof projects)[number], id: string) => p.services.some((t) => tagsOf(id).includes(t));

type Tool = { logo: string; name: string };
const tools: Record<'automation' | 'web' | 'design', Tool[]> = {
  automation: [
    { logo: 'n8n-mark', name: 'n8n' },
    { logo: 'make-mark', name: 'Make.com' },
    { logo: 'python-mark', name: 'Python' },
  ],
  web: [
    { logo: 'nextjs', name: 'Next.js' },
    { logo: 'react', name: 'React' },
    { logo: 'typescript', name: 'TypeScript' },
    { logo: 'django', name: 'Django' },
    { logo: 'postgresql', name: 'PostgreSQL' },
  ],
  design: [
    { logo: 'figma', name: 'Figma' },
    { logo: 'adobe-xd', name: 'Adobe XD' },
    { logo: 'tailwind', name: 'Tailwind' },
  ],
};

function ToolRow({ items }: { items: Tool[] }) {
  return (
    <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
      {items.map((t) => (
        <li key={t.name} className="inline-flex items-center gap-1.5 rounded-full bg-paper py-1 pl-1.5 pr-3 text-[0.8rem] font-medium text-ink-soft ring-1 ring-line">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/logos/${t.logo}.webp`} alt="" className="h-4 w-4 object-contain" loading="lazy" />
          {t.name}
        </li>
      ))}
    </ul>
  );
}

function PanelHead({ icon: Icon, grad, title, count, unit }: { icon: LucideIcon; grad: string; title: string; count: number; unit: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${grad} text-white shadow-soft`}>
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <h3 className="min-w-0 flex-1 text-xl font-bold sm:text-2xl">{title}</h3>
      <span className="shrink-0 text-right leading-none">
        <span className="font-display text-2xl font-bold text-ink">{count}</span>
        <span className="block text-[0.72rem] font-semibold text-slate">{unit}</span>
      </span>
    </div>
  );
}

/**
 * The three skills as a bento grid. Each panel has a small live picture of the work (a workflow passing data
 * along, a stack of layers, a wireframe turning into a finished screen) instead of a paragraph, and the fourth
 * panel shows how often automation and full stack work land on the same project.
 */
export function Capabilities() {
  const auto = projects.filter((p) => uses(p, 'automation'));
  const web = projects.filter((p) => uses(p, 'web'));
  const design = projects.filter((p) => uses(p, 'design'));
  const both = projects.filter((p) => uses(p, 'automation') && uses(p, 'web'));
  const bothExamples = [...both].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))).slice(0, 3);

  const flow: { icon: LucideIcon; label: string }[] = [
    { icon: Inbox, label: 'New lead' },
    { icon: Bot, label: 'AI step' },
    { icon: Database, label: 'CRM' },
    { icon: Send, label: 'Follow-up' },
  ];

  return (
    <Section labelledBy="capabilities">
      <SectionHeader id="capabilities" kicker="How I work" title="Three skills, often on the same project" center />
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Automation */}
        <Reveal className="lg:col-span-7">
          <div className="card flex h-full flex-col overflow-hidden p-6 sm:p-8">
            <PanelHead icon={Workflow} grad="from-violet to-fuchsia-500" title="AI automation" count={auto.length} unit="projects" />
            <p className="mt-3 text-slate">Leads, CRM updates, content and reports that run on their own.</p>
            <div className="cap-flow relative mt-7 flex flex-1 flex-col justify-center rounded-2xl bg-violet-wash/60 px-3 py-6 ring-1 ring-violet/10 sm:px-6">
              <div aria-hidden className="relative">
              <span className="absolute left-[12.5%] right-[12.5%] top-[1.2rem] h-0.5 bg-violet/15 sm:top-[1.45rem]">
                <i className="cap-packet" />
                <i className="cap-packet" style={{ animationDelay: '-1.4s' }} />
              </span>
              <ol className="relative grid grid-cols-4">
                {flow.map((f, k) => (
                  <li key={f.label} className="flex flex-col items-center gap-2 text-center">
                    <span
                      className="cap-node grid h-10 w-10 place-items-center rounded-xl bg-paper text-violet shadow-soft ring-1 ring-violet/15 sm:h-12 sm:w-12"
                      style={{ animationDelay: `${k * 0.7}s` }}
                    >
                      <f.icon className="h-5 w-5" />
                    </span>
                    <span className="text-[0.72rem] font-semibold text-ink-soft sm:text-xs">{f.label}</span>
                  </li>
                ))}
              </ol>
              </div>
              <dl className="mt-6 grid grid-cols-3 gap-2">
                {[
                  { v: '3 sec', l: 'first reply' },
                  { v: '14 days', l: 'of follow-ups' },
                  { v: '0', l: 'manual entries' },
                ].map((k) => (
                  <div key={k.l} className="flex flex-col-reverse justify-end rounded-xl bg-paper/90 px-2 py-2.5 text-center ring-1 ring-violet/10 sm:px-3">
                    <dt className="text-[0.7rem] font-medium leading-snug text-slate sm:text-xs">{k.l}</dt>
                    <dd className="whitespace-nowrap font-display text-base font-bold text-violet sm:text-xl">{k.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <ToolRow items={tools.automation} />
          </div>
        </Reveal>

        {/* Full stack */}
        <Reveal delay={90} className="lg:col-span-5">
          <div className="card flex h-full flex-col overflow-hidden p-6 sm:p-8">
            <PanelHead icon={Code2} grad="from-cobalt to-aqua" title="Full stack development" count={web.length} unit="projects" />
            <p className="mt-3 text-slate">Web apps, dashboards and APIs, from database to launch.</p>
            <div aria-hidden className="mt-7 grid gap-2">
              {[
                { icon: Layers, label: 'Interface', meta: 'Next.js, React', cls: 'from-cobalt to-sky-400' },
                { icon: Server, label: 'API', meta: 'Node.js, Django', cls: 'from-violet to-cobalt' },
                { icon: Database, label: 'Database', meta: 'PostgreSQL', cls: 'from-ink-soft to-slate' },
              ].map((l, k) => (
                <div
                  key={l.label}
                  className="cap-layer flex items-center gap-3 rounded-xl bg-snow px-3 py-2.5 ring-1 ring-line"
                  style={{ marginLeft: `${k * 6}%`, marginRight: `${(2 - k) * 6}%`, animationDelay: `${k * 0.35}s` }}
                >
                  <span className={`grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br ${l.cls} text-white`}>
                    <l.icon className="h-4 w-4" />
                  </span>
                  <span className="flex-1 text-sm font-semibold text-ink">{l.label}</span>
                  <span className="text-xs text-slate">{l.meta}</span>
                </div>
              ))}
            </div>
            <ToolRow items={tools.web} />
          </div>
        </Reveal>

        {/* Design */}
        <Reveal delay={60} className="lg:col-span-5">
          <div className="card flex h-full flex-col overflow-hidden p-6 sm:p-8">
            <PanelHead icon={PenTool} grad="from-rose to-orange-400" title="UI/UX design" count={design.length} unit="products" />
            <p className="mt-3 text-slate">Wireframes and prototypes in Figma, built into real screens.</p>
            <div aria-hidden className="relative mt-7 h-36 overflow-hidden rounded-2xl bg-snow ring-1 ring-line">
              {/* Wireframe */}
              <div className="absolute inset-0 p-4">
                <div className="h-3 w-1/3 rounded bg-line" />
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="h-14 rounded-lg border-2 border-dashed border-line" />
                  <div className="h-14 rounded-lg border-2 border-dashed border-line" />
                  <div className="h-14 rounded-lg border-2 border-dashed border-line" />
                </div>
                <div className="mt-3 h-2.5 w-2/3 rounded bg-line" />
                <div className="mt-2 h-2.5 w-1/2 rounded bg-line" />
              </div>
              {/* Finished screen, wiped in over the wireframe */}
              <div className="cap-wipe absolute inset-0 bg-paper p-4">
                <div className="h-3 w-1/3 rounded bg-gradient-to-r from-rose to-orange-400" />
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="h-14 rounded-lg bg-gradient-to-br from-rose/80 to-orange-300" />
                  <div className="h-14 rounded-lg bg-gradient-to-br from-violet/80 to-cobalt/70" />
                  <div className="h-14 rounded-lg bg-gradient-to-br from-signal/80 to-aqua/70" />
                </div>
                <div className="mt-3 h-2.5 w-2/3 rounded bg-ink/80" />
                <div className="mt-2 h-2.5 w-1/2 rounded bg-slate-soft/60" />
              </div>
              <span className="cap-scan absolute inset-y-0 w-0.5 bg-rose shadow-[0_0_12px_#f43f5e]" />
            </div>
            <ToolRow items={tools.design} />
          </div>
        </Reveal>

        {/* Overlap */}
        <Reveal delay={120} className="lg:col-span-7">
          <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-cobalt-wash via-paper to-violet-wash p-6 ring-1 ring-line sm:p-8">
            <div className="grid flex-1 items-center gap-6 sm:grid-cols-[1fr_1.1fr]">
              <svg viewBox="0 0 200 130" className="cap-venn mx-auto w-full max-w-[18rem]" role="img" aria-label={`${auto.length} automation projects and ${web.length} full stack projects, ${both.length} of them both`}>
                <circle cx="78" cy="65" r="56" className="cap-venn-a" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" strokeWidth="1.5" />
                <circle cx="122" cy="65" r="56" className="cap-venn-b" fill="rgba(47,91,255,0.16)" stroke="#2f5bff" strokeWidth="1.5" />
                <text x="48" y="62" textAnchor="middle" className="fill-violet font-display text-[20px] font-bold">{auto.length - both.length}</text>
                <text x="48" y="78" textAnchor="middle" className="fill-slate text-[8px] font-semibold">automation</text>
                <text x="100" y="64" textAnchor="middle" className="fill-ink font-display text-[26px] font-bold">{both.length}</text>
                <text x="100" y="80" textAnchor="middle" className="fill-ink text-[8px] font-bold">both</text>
                <text x="152" y="62" textAnchor="middle" className="fill-cobalt font-display text-[20px] font-bold">{web.length - both.length}</text>
                <text x="152" y="78" textAnchor="middle" className="fill-slate text-[8px] font-semibold">full stack</text>
              </svg>
              <div>
                <p className="font-display text-display-md font-bold leading-none">
                  {both.length}
                  <span className="text-xl text-slate"> of {projects.length}</span>
                </p>
                <p className="mt-2 font-semibold text-ink-soft">projects needed automation and full stack together.</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {bothExamples.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="inline-flex items-center gap-1 rounded-full bg-paper px-3 py-1 text-[0.8rem] font-semibold text-ink ring-1 ring-line transition-colors hover:ring-cobalt"
                >
                  {p.title}
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
