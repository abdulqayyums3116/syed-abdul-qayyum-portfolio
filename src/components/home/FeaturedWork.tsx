import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categoryLabels, categoryOrder, featuredProjects, projects } from '@/content/projects';
import { categoryStyle } from '@/lib/categories';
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
            className="group flex h-full min-h-[18rem] flex-col rounded-3xl bg-paper p-7 shadow-soft ring-1 ring-line transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-lift"
          >
            <p className="text-sm font-semibold text-slate">More work</p>
            <p className="mt-1 font-display text-2xl font-bold leading-tight text-ink">
              {projects.length} projects across four kinds of work
            </p>

            <div className="mt-6 flex h-2.5 overflow-hidden rounded-full bg-mist" aria-hidden>
              {categoryOrder.map((c) => (
                <span
                  key={c}
                  className={`${categoryStyle[c].dot} h-full border-r-2 border-white last:border-r-0`}
                  style={{ width: `${(projects.filter((p) => p.category === c).length / projects.length) * 100}%` }}
                />
              ))}
            </div>
            <ul className="mt-5 space-y-3">
              {categoryOrder.map((c) => {
                const S = categoryStyle[c];
                return (
                  <li key={c} className="flex items-center gap-3 text-[0.95rem]">
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-white ${S.dot}`}>
                      <S.icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="flex-1 font-medium text-ink-soft">{categoryLabels[c]}</span>
                    <span className="font-display font-bold text-ink">{projects.filter((p) => p.category === c).length}</span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto pt-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-cobalt">
                Open all projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </div>
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
