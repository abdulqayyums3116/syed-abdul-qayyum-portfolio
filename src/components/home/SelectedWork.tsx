import { ArrowRight } from 'lucide-react';
import { featuredProjects } from '@/content/projects';
import { Section, SectionHeader } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { FeaturedCase } from './FeaturedCase';

export function SelectedWork() {
  const [lead, ...rest] = featuredProjects;
  return (
    <Section labelledBy="selected-work">
      <SectionHeader
        id="selected-work"
        title="Selected work"
        intro="Systems that are live for clients today. Each case study covers what I built and the stack behind it."
        action={
          <ButtonLink href="/projects" variant="secondary" icon={<ArrowRight className="h-4 w-4" aria-hidden />}>
            All projects
          </ButtonLink>
        }
      />
      <FeaturedCase project={lead} />
      <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2">
        {rest.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  );
}
