import { ArrowRight } from 'lucide-react';
import { roles } from '@/content/experience';
import { Section, SectionHeader } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';

export function CareerSnapshot() {
  const recent = roles.slice(0, 4);
  return (
    <Section labelledBy="career">
      <SectionHeader
        id="career"
        title="Where I've worked"
        action={
          <ButtonLink href="/experience" variant="secondary" icon={<ArrowRight className="h-4 w-4" aria-hidden />}>
            Full experience
          </ButtonLink>
        }
      />
      <ul className="divide-y divide-line border-y border-line">
        {recent.map((r) => (
          <li key={r.id} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-6">
            <span className="text-[0.9rem] tabular-nums text-slate">
              {r.start} – {r.end}
            </span>
            <span>
              <span className="font-medium">{r.title}</span>
              <span className="text-slate"> at {r.company}</span>
            </span>
            <span className="text-[0.9rem] text-slate">{r.type}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
