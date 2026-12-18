import Link from 'next/link';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import type { Project } from '@/types/content';
import { cn } from '@/lib/cn';
import { ProjectCover } from './ProjectCover';
import { CategoryChip } from './CategoryChip';

type Props = { project: Project; priority?: boolean; headingLevel?: 'h2' | 'h3'; size?: 'default' | 'wide'; className?: string };

export function ProjectCard({ project, priority, headingLevel: Heading = 'h3', size = 'default', className }: Props) {
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-3xl bg-paper shadow-soft ring-1 ring-line/80 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift hover:ring-cobalt/30',
        className,
      )}
    >
      {/* Media grows to fill the card when a taller neighbour stretches the row, so no blank space is left. */}
      <div className="relative flex min-h-0 flex-[1_1_auto] flex-col">
        <div aria-hidden className={cn('aspect-[16/10] w-full', size === 'wide' && 'lg:aspect-[16/8.4]')} />
        <ProjectCover project={project} priority={priority} className="!absolute inset-0 !aspect-auto" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/35 to-transparent" />
        <CategoryChip category={project.category} className="absolute left-4 top-4 bg-white/95 shadow-sm" />
        {project.media[0].kind === 'video' && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-1 text-[0.7rem] font-medium text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-rose" aria-hidden />
            Live demo
          </span>
        )}
      </div>
      <div className="flex flex-col p-6">
        <p className="text-[0.82rem] font-medium text-slate">{project.client}</p>
        <Heading className={cn('mt-1 font-bold leading-snug tracking-tight', size === 'wide' ? 'text-2xl' : 'text-xl')}>
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 text-[0.95rem] text-slate">{project.summary}</p>
        {project.outcomes?.[0] && (
          <p className="mt-3 inline-flex items-start gap-2 self-start rounded-xl bg-signal-wash px-3 py-1.5 text-[0.82rem] font-semibold text-ink-soft">
            <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal" aria-hidden />
            {project.outcomes[0]}
          </p>
        )}
        <div className="flex items-end justify-between gap-4 pt-5">
          <ul className="flex flex-wrap gap-1.5" aria-label="Services delivered">
            {project.services.slice(0, size === 'wide' ? 5 : 4).map((s) => (
              <li key={s} className="rounded-full bg-cobalt-wash px-2.5 py-0.5 text-[0.75rem] font-semibold text-cobalt-deep">
                {s}
              </li>
            ))}
            {project.services.length > (size === 'wide' ? 5 : 4) && (
              <li className="rounded-full bg-mist px-2.5 py-0.5 text-[0.75rem] font-medium text-slate">
                +{project.services.length - (size === 'wide' ? 5 : 4)}
              </li>
            )}
          </ul>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-cobalt">
            <ArrowUpRight className="h-5 w-5" aria-hidden />
            <span className="sr-only">Open case study</span>
          </span>
        </div>
      </div>
    </article>
  );
}
