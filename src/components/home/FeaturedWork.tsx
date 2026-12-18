import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { featuredProjects, projects } from '@/content/projects';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectCard } from '@/components/projects/ProjectCard';

export function FeaturedWork() {
  const items = featuredProjects.slice(0, 6);
  return (
    <Section tone="mist" labelledBy="featured-work">
      <SectionHeader
        id="featured-work"
        kicker="Selected work"
        title="Projects running for real clients"
        intro="Web apps, CRMs and automations that law firms, clinics, colleges and online stores use every day. Hover a card to see it move."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => {
          const wide = i === 0 || i === 5;
          return (
            <Reveal key={p.slug} delay={(i % 3) * 90} className={wide ? 'lg:col-span-2' : undefined}>
              <ProjectCard project={p} priority={i < 2} size={wide ? 'wide' : 'default'} />
            </Reveal>
          );
        })}
        <Reveal delay={180}>
          <Link
            href="/projects"
            className="group relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden rounded-3xl bg-brand p-8 text-white shadow-glow transition-transform duration-500 hover:-translate-y-1.5"
          >
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/15 soft-blob transition-transform duration-700 group-hover:scale-125" />
            <div aria-hidden className="dot-grid absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
            <p className="relative font-display text-6xl font-bold">{projects.length}</p>
            <div className="relative">
              <p className="font-display text-2xl font-bold">See every project</p>
              <p className="mt-2 text-white/80">Full stack apps, Make.com and n8n automation, and UI/UX design.</p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-transform group-hover:translate-x-1">
                Open all projects
                <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </div>
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
