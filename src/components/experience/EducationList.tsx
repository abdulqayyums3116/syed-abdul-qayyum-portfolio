import Link from 'next/link';
import { BookOpen, GraduationCap, Presentation } from 'lucide-react';
import type { Education } from '@/types/content';
import { roles } from '@/content/experience';
import { recognition } from '@/content/recognition';
import { Reveal } from '@/components/ui/Reveal';

const yearsOf = (range: string) => {
  const [a, b] = range.split(/\s*[–-]\s*/).map(Number);
  return Array.from({ length: b - a + 1 }, (_, i) => a + i);
};

/** A year-by-year track whose dots light up in order once the card is in view. */
function YearTrack({ range, color }: { range: string; color: string }) {
  const years = yearsOf(range);
  return (
    <ol aria-hidden className="relative mt-7 flex justify-between">
      <span className="absolute inset-x-2 top-[0.45rem] h-0.5 rounded-full bg-line" />
      <span className="grow-x absolute inset-x-2 top-[0.45rem] h-0.5 rounded-full" style={{ background: color, '--sd': '200ms' } as React.CSSProperties} />
      {years.map((y, i) => (
        <li key={y} className="relative flex flex-col items-center gap-1.5">
          <span className="step-dot h-[0.95rem] w-[0.95rem] rounded-full ring-2 ring-white" style={{ '--c': color, '--sd': `${300 + i * 260}ms` } as React.CSSProperties} />
          <span className="text-[0.75rem] font-semibold tabular-nums text-slate">{y}</span>
        </li>
      ))}
    </ol>
  );
}

/** GPA as a ring that draws itself: 3.42 of 4.0 fills 85.5% of the circle. */
function GpaRing({ grade }: { grade: string }) {
  const m = grade.match(/([\d.]+)\s*\/\s*([\d.]+)/);
  if (!m) return null;
  const pct = (Number(m[1]) / Number(m[2])) * 100;
  return (
    <div className="relative grid h-36 w-36 shrink-0 place-items-center sm:h-40 sm:w-40">
      <svg viewBox="0 0 120 120" aria-hidden className="absolute inset-0 -rotate-90">
        <defs>
          <linearGradient id="gpa-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2f5bff" />
            <stop offset="1" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="50" fill="none" stroke="#e3e8f4" strokeWidth="10" />
        <circle cx="60" cy="60" r="50" fill="none" stroke="url(#gpa-grad)" strokeWidth="10" strokeLinecap="round" pathLength={100} className="ring-arc" style={{ '--pct': pct.toFixed(1) } as React.CSSProperties} />
      </svg>
      <div className="text-center">
        <p className="font-display text-4xl font-bold tabular-nums tracking-tight">{m[1]}</p>
        <p className="text-sm font-medium text-slate">GPA out of {m[2]}</p>
      </div>
    </div>
  );
}

/**
 * Education as a short journey: college, then the degree, then teaching the same skills to others.
 * The degree gets the large card because it is what recruiters check first.
 */
export function EducationList({ items }: { items: Education[] }) {
  const [degree, ...earlier] = items;
  const course = roles.find((r) => r.id === 'concordia-instructor');
  const earnedThere = recognition.filter((r) => r.issuer.includes(degree.institution));

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Reveal className="card relative flex flex-col overflow-hidden p-7 sm:p-9 lg:col-span-2 lg:row-span-2">
        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-cobalt/20 to-violet/20 soft-blob" />
        <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand text-white shadow-glow">
              <GraduationCap className="h-7 w-7" aria-hidden />
            </span>
            <p className="mt-6 text-sm font-semibold tabular-nums text-cobalt">{degree.years}</p>
            <h3 className="mt-1 font-display text-2xl font-bold leading-tight sm:text-3xl">{degree.degree}</h3>
            <p className="mt-2 text-lg text-slate">
              {degree.institution}, {degree.location}
            </p>
          </div>
          {degree.grade && <GpaRing grade={degree.grade} />}
        </div>
        <div className="relative">
          <YearTrack range={degree.years} color="#2f5bff" />
        </div>
        {earnedThere.length > 0 && (
          <div className="relative mt-auto pt-8">
            <p className="text-sm font-semibold text-slate">Recognised while studying there</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {earnedThere.map((r) => (
                <li key={r.title} className="inline-flex items-center gap-2 rounded-full bg-paper py-1 pl-1 pr-3 text-[0.82rem] font-semibold text-ink-soft shadow-soft ring-1 ring-line">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.image} alt="" className="h-7 w-7 rounded-full object-cover" loading="lazy" />
                  {r.title.replace('Certificate of Appreciation, ', '')}
                  {r.date && <span className="font-medium text-slate">{r.date}</span>}
                </li>
              ))}
            </ul>
            <Link href="/about#recognition" className="mt-4 inline-flex self-start text-sm font-semibold text-cobalt link-underline">
              See the certificates
            </Link>
          </div>
        )}
      </Reveal>

      {earlier.map((e, i) => (
        <Reveal key={e.degree} delay={90 + i * 90} className="card relative overflow-hidden p-7">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-signal to-aqua text-white shadow-soft">
            <BookOpen className="h-6 w-6" aria-hidden />
          </span>
          <p className="mt-5 text-sm font-semibold tabular-nums text-emerald-700">{e.years}</p>
          <h3 className="mt-1 font-display text-xl font-bold leading-snug">{e.degree}</h3>
          <p className="mt-1 text-slate">
            {e.institution}, {e.location}
          </p>
          <YearTrack range={e.years} color="#10b981" />
        </Reveal>
      ))}

      {course && (
        <Reveal delay={200} className="relative overflow-hidden rounded-3xl bg-ink p-7 text-white shadow-lift">
          <div aria-hidden className="map-grid absolute inset-0 opacity-60" />
          <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-sun to-orange-500 text-white shadow-soft">
            <Presentation className="h-6 w-6" aria-hidden />
          </span>
          <p className="relative mt-5 text-sm font-semibold tabular-nums text-sun">
            {course.start} – {course.end}
          </p>
          <h3 className="relative mt-1 font-display text-xl font-bold leading-snug text-white">Then I taught it: AI automation course</h3>
          <p className="relative mt-1 text-white/70">
            {course.company}, {course.location.split(',')[0]}. Two months on n8n, Make.com and real client workflows.
          </p>
        </Reveal>
      )}
    </div>
  );
}
