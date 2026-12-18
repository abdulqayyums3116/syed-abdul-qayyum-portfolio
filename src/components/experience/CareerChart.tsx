import type { Role } from '@/types/content';
import { Reveal } from '@/components/ui/Reveal';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FIRST_YEAR = 2022;
const LAST_YEAR = 2026;
const SPAN = (LAST_YEAR - FIRST_YEAR + 1) * 12;

/** Months since January of the first year; "Present" counts up to the end of the chart. */
const toIndex = (v: string, end = false) => {
  if (v === 'Present') return SPAN;
  const [m, y] = v.split(' ');
  return (Number(y) - FIRST_YEAR) * 12 + MONTHS.indexOf(m) + (end ? 1 : 0);
};

const bar: Record<Role['type'], string> = {
  'Full-time': 'from-cobalt to-violet',
  Contract: 'from-violet to-fuchsia-500',
  Teaching: 'from-sun to-orange-500',
  Internship: 'from-signal to-aqua',
};

/** Every role on one time axis, so overlaps and the steady line of work read at a glance. Oldest at the bottom. */
export function CareerChart({ roles }: { roles: Role[] }) {
  const years = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);
  const months = (r: Role) => toIndex(r.end, true) - toIndex(r.start);
  return (
    <Reveal className="card overflow-hidden p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold sm:text-2xl">Career at a glance</h2>
          <p className="mt-1 text-sm text-slate">Each bar is one role, placed on the months it ran.</p>
        </div>
        <ul className="flex flex-wrap gap-3 text-xs font-semibold text-slate">
          {(Object.keys(bar) as Role['type'][]).map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${bar[t]}`} aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 overflow-x-auto pb-2">
        <div className="min-w-[38rem]">
          <div className="grid grid-cols-[8.5rem_1fr] sm:grid-cols-[12.5rem_1fr] gap-3">
            <span />
            <div className="relative grid grid-cols-5 text-xs font-semibold tabular-nums text-slate">
              {years.map((y) => (
                <span key={y} className="border-l border-line pl-1.5">
                  {y}
                </span>
              ))}
            </div>
          </div>
          <ul className="mt-2 space-y-2.5">
            {roles.map((r, i) => {
              const left = (toIndex(r.start) / SPAN) * 100;
              const width = (months(r) / SPAN) * 100;
              const current = r.end === 'Present';
              return (
                <li key={r.id} className="grid grid-cols-[8.5rem_1fr] sm:grid-cols-[12.5rem_1fr] items-center gap-3">
                  <span className="line-clamp-2 text-[0.8rem] font-semibold leading-tight text-ink-soft" title={r.title}>
                    {r.title.split(',')[0]}
                  </span>
                  <span className="relative block h-9 rounded-xl bg-[repeating-linear-gradient(90deg,#eef2fc_0,#eef2fc_calc(20%-1px),#e3e8f4_calc(20%-1px),#e3e8f4_20%)]">
                    <span
                      className={`grow-x absolute inset-y-1 flex items-center justify-end rounded-lg bg-gradient-to-r px-2 text-[0.72rem] font-bold text-white shadow-soft ${bar[r.type]}`}
                      style={{ left: `${left}%`, width: `${width}%`, '--sd': `${150 + (roles.length - 1 - i) * 120}ms` } as React.CSSProperties}
                    >
                      <span className="whitespace-nowrap">{months(r) >= 4 ? `${months(r)} mo` : ''}</span>
                      {current && <span className="absolute -right-1 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-signal ring-2 ring-white animate-pulse-ring" />}
                    </span>
                    <span className="sr-only">
                      {r.title}, {r.start} to {r.end}, {months(r)} months
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}
