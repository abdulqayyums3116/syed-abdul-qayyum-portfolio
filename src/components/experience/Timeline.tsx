import type { Role } from '@/types/content';
import { TagList } from '@/components/ui/Tag';

/** Career history, newest first. A vertical line ties the roles together because they are a sequence. */
export function Timeline({ roles }: { roles: Role[] }) {
  return (
    <ol className="relative border-l border-line">
      {roles.map((r) => (
        <li key={r.id} className="relative pb-14 pl-8 last:pb-0 sm:pl-10">
          <span
            aria-hidden
            className={
              r.end === 'Present'
                ? 'absolute -left-[0.4rem] top-1.5 h-3 w-3 rounded-full bg-cobalt ring-4 ring-cobalt-wash'
                : 'absolute -left-[0.3rem] top-2 h-2.5 w-2.5 rounded-full bg-paper ring-2 ring-line'
            }
          />
          <div className="grid gap-2 lg:grid-cols-[12rem_1fr] lg:gap-10">
            <div className="text-[0.92rem] text-slate">
              <p className="tabular-nums">
                {r.start} – {r.end}
              </p>
              <p className="mt-0.5">{r.type}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">{r.title}</h3>
              <p className="mt-0.5 text-slate">
                {r.company} · {r.location}
              </p>
              <p className="mt-4 max-w-prose">{r.summary}</p>
              <ul className="mt-4 max-w-prose space-y-2.5 text-[0.97rem] text-slate">
                {r.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-slate-soft" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <TagList items={r.stack} className="mt-5" />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
