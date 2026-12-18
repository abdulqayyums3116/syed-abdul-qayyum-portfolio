import { BarChart3, Code2, Database, Palette, Users, Workflow } from 'lucide-react';
import type { SkillGroup } from '@/types/content';
import { Reveal } from '@/components/ui/Reveal';

const look = [
  { icon: Workflow, grad: 'from-violet to-fuchsia-500', wash: 'from-violet-wash' },
  { icon: Code2, grad: 'from-cobalt to-aqua', wash: 'from-cobalt-wash' },
  { icon: Database, grad: 'from-emerald-500 to-aqua', wash: 'from-signal-wash' },
  { icon: Palette, grad: 'from-rose to-orange-400', wash: 'from-rose-wash' },
  { icon: BarChart3, grad: 'from-sun to-orange-500', wash: 'from-sun-wash' },
  { icon: Users, grad: 'from-ink-soft to-cobalt', wash: 'from-mist' },
];

/** Skills that have a logo in public/logos show it; the rest stay as plain tags. */
const logoFor: Record<string, string> = {
  n8n: 'n8n-mark',
  'Make.com': 'make-mark',
  'Next.js': 'nextjs',
  React: 'react',
  TypeScript: 'typescript',
  JavaScript: 'javascript',
  'Tailwind CSS': 'tailwind',
  Vite: 'vite',
  'HTML & CSS': 'html',
  Django: 'django',
  'Node.js': 'nodejs-mark',
  Python: 'python-mark',
  PostgreSQL: 'postgresql',
  Figma: 'figma',
  'Adobe XD': 'adobe-xd',
  'Git & GitHub': 'github',
  Vercel: 'vercel',
};

export function SkillGroups({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {groups.map((g, i) => {
        const { icon: Icon, grad, wash } = look[i % look.length];
        const withLogo = g.skills.filter((s) => logoFor[s]);
        const plain = g.skills.filter((s) => !logoFor[s]);
        return (
          <Reveal key={g.name} delay={(i % 3) * 90}>
            <div className={`group relative h-full overflow-hidden rounded-3xl bg-gradient-to-b ${wash} to-paper p-7 shadow-soft ring-1 ring-line transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift`}>
              <div className="flex items-center gap-3">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-soft transition-transform duration-500 group-hover:-rotate-6 ${grad}`}>
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl font-bold">{g.name}</h3>
                  <p className="text-xs font-semibold text-slate">{g.skills.length} skills</p>
                </div>
              </div>
              {withLogo.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-3">
                  {withLogo.map((s, k) => (
                    <li key={s} className="tool-bob flex w-16 flex-col items-center gap-1.5" style={{ '--i': k + i } as React.CSSProperties}>
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-paper shadow-soft ring-1 ring-line">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/logos/${logoFor[s]}.webp`} alt="" className="h-7 w-7 object-contain" loading="lazy" />
                      </span>
                      <span className="text-center text-[0.72rem] font-semibold leading-tight text-ink-soft">{s}</span>
                    </li>
                  ))}
                </ul>
              )}
              <ul className="mt-5 flex flex-wrap gap-2">
                {plain.map((s) => (
                  <li key={s} className="rounded-full bg-paper px-3 py-1.5 text-[0.82rem] font-medium text-ink-soft ring-1 ring-line transition-colors hover:bg-ink hover:text-white">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
