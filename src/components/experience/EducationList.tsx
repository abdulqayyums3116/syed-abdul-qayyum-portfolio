import type { Education } from '@/types/content';

export function EducationList({ items }: { items: Education[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((e) => (
        <li key={e.degree} className="rounded-2xl bg-paper p-6 ring-1 ring-line">
          <p className="text-[0.9rem] tabular-nums text-slate">{e.years}</p>
          <h3 className="mt-2 text-lg font-semibold">{e.degree}</h3>
          <p className="mt-1 text-slate">
            {e.institution}, {e.location}
          </p>
          {e.grade && <p className="mt-3 text-[0.92rem] font-medium text-ink">{e.grade}</p>}
        </li>
      ))}
    </ul>
  );
}
