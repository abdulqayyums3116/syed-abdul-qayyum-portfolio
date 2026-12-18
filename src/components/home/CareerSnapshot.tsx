import { ArrowRight, Briefcase } from 'lucide-react';
import { roles } from '@/content/experience';
import { Section, SectionHeader } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal } from '@/components/ui/Reveal';

const typeColor: Record<string, string> = {
  'Full-time': 'bg-cobalt-wash text-cobalt',
  Contract: 'bg-violet-wash text-violet',
  Teaching: 'bg-sun-wash text-amber-700',
  Internship: 'bg-signal-wash text-emerald-700',
};

export function CareerSnapshot() {
  const recent = roles.slice(0, 4);
  return (
    <Section tone="mist" labelledBy="career">
      <SectionHeader
        id="career"
        kicker="Experience"
        title="Where I've worked"
        action={
          <ButtonLink href="/experience" variant="secondary" icon={<ArrowRight className="h-4 w-4" aria-hidden />}>
            Full experience
          </ButtonLink>
        }
      />
      <ol className="relative space-y-5 before:absolute before:bottom-6 before:left-[1.35rem] before:top-6 before:w-0.5 before:bg-gradient-to-b before:from-cobalt before:via-violet before:to-aqua sm:before:left-[1.6rem]">
        {recent.map((r, i) => (
          <Reveal as="li" key={r.id} delay={i * 90} className="relative pl-14 sm:pl-16">
            <span className="absolute left-0 top-5 grid h-11 w-11 place-items-center rounded-2xl bg-paper text-cobalt shadow-soft ring-1 ring-line sm:h-[3.25rem] sm:w-[3.25rem]">
              <Briefcase className="h-5 w-5" aria-hidden />
            </span>
            <div className="card flex flex-col gap-2 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="font-display text-lg font-bold text-ink">{r.title}</p>
                <p className="text-slate">
                  {r.company} · {r.location}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                <span className="text-sm font-semibold tabular-nums text-ink">
                  {r.start} – {r.end}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${typeColor[r.type]}`}>{r.type}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
