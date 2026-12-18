import { BarChart3, Code2, Database, Palette, Users, Workflow } from 'lucide-react';
import type { SkillGroup } from '@/types/content';
import { Reveal } from '@/components/ui/Reveal';

const look = [
  { icon: Workflow, grad: 'from-violet to-fuchsia-500' },
  { icon: Code2, grad: 'from-cobalt to-aqua' },
  { icon: Database, grad: 'from-emerald-500 to-aqua' },
  { icon: Palette, grad: 'from-rose to-orange-400' },
  { icon: BarChart3, grad: 'from-sun to-orange-500' },
  { icon: Users, grad: 'from-ink-soft to-cobalt' },
];

export function SkillGroups({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {groups.map((g, i) => {
        const { icon: Icon, grad } = look[i % look.length];
        return (
          <Reveal key={g.name} delay={(i % 3) * 90}>
            <div className="card group h-full p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
              <div className="flex items-center gap-3">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-soft transition-transform duration-500 group-hover:-rotate-6 ${grad}`}>
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="text-xl font-bold">{g.name}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li key={s} className="rounded-full bg-mist px-3 py-1.5 text-[0.85rem] font-medium text-ink-soft transition-colors hover:bg-cobalt hover:text-white">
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
