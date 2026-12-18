import { Briefcase, GraduationCap, Laptop, Sparkles } from 'lucide-react';
import type { Role } from '@/types/content';
import { cn } from '@/lib/cn';
import { Reveal } from '@/components/ui/Reveal';

const typeStyle: Record<Role['type'], { icon: typeof Briefcase; badge: string; node: string }> = {
  'Full-time': { icon: Briefcase, badge: 'bg-cobalt-wash text-cobalt', node: 'from-cobalt to-violet' },
  Contract: { icon: Laptop, badge: 'bg-violet-wash text-violet', node: 'from-violet to-fuchsia-500' },
  Teaching: { icon: GraduationCap, badge: 'bg-sun-wash text-amber-700', node: 'from-sun to-orange-500' },
  Internship: { icon: Sparkles, badge: 'bg-signal-wash text-emerald-700', node: 'from-signal to-aqua' },
};

/** Career history, newest first. A gradient line ties the roles together because they are a sequence. */
export function Timeline({ roles }: { roles: Role[] }) {
  return (
    <ol className="relative before:absolute before:bottom-4 before:left-[1.45rem] before:top-4 before:w-0.5 before:bg-gradient-to-b before:from-cobalt before:via-violet before:to-aqua sm:before:left-[1.7rem]">
      {roles.map((r, i) => {
        const { icon: Icon, badge, node } = typeStyle[r.type];
        const current = r.end === 'Present';
        return (
          <Reveal as="li" key={r.id} delay={60} className="relative pb-8 pl-16 last:pb-0 sm:pl-20">
            <span
              aria-hidden
              className={cn(
                'absolute left-0 top-6 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-glow sm:h-14 sm:w-14',
                node,
              )}
            >
              <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              {current && <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-signal ring-2 ring-white animate-pulse-ring" />}
            </span>
            <div className="card p-6 transition-all duration-300 hover:shadow-lift sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold tabular-nums text-ink">
                  {r.start} – {r.end}
                </span>
                <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', badge)}>{r.type}</span>
                {current && <span className="rounded-full bg-signal-wash px-2.5 py-0.5 text-xs font-semibold text-emerald-700">Current role</span>}
              </div>
              <h3 className="mt-3 text-xl font-bold sm:text-2xl">{r.title}</h3>
              <p className="mt-1 font-medium text-slate">
                {r.company} · {r.location}
              </p>
              <p className="mt-4 max-w-prose text-ink-soft">{r.summary}</p>
              <ul className="mt-4 max-w-prose space-y-2.5 text-[0.97rem] text-slate">
                {r.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-cobalt to-violet" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {r.stack.map((s) => (
                  <li key={s} className="rounded-full bg-mist px-3 py-1 text-[0.78rem] font-medium text-ink-soft">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <span className="sr-only">Role {i + 1} of {roles.length}</span>
          </Reveal>
        );
      })}
    </ol>
  );
}
