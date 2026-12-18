import { GraduationCap } from 'lucide-react';
import type { Education } from '@/types/content';
import { Reveal } from '@/components/ui/Reveal';

export function EducationList({ items }: { items: Education[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {items.map((e, i) => (
        <Reveal as="li" key={e.degree} delay={i * 90} className="card group relative overflow-hidden p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
          <div aria-hidden className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-cobalt/20 to-violet/20 soft-blob transition-transform duration-500 group-hover:scale-125" />
          <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white shadow-glow">
            <GraduationCap className="h-6 w-6" aria-hidden />
          </span>
          <p className="relative mt-5 text-sm font-semibold tabular-nums text-cobalt">{e.years}</p>
          <h3 className="relative mt-1 text-xl font-bold">{e.degree}</h3>
          <p className="relative mt-1 text-slate">
            {e.institution}, {e.location}
          </p>
          {e.grade && <p className="relative mt-4 inline-flex rounded-full bg-signal-wash px-3 py-1 text-sm font-semibold text-emerald-700">{e.grade}</p>}
        </Reveal>
      ))}
    </ul>
  );
}
