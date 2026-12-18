import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import type { Project } from '@/types/content';
import { ProjectCover } from '@/components/projects/ProjectCover';
import { TagList } from '@/components/ui/Tag';

/** The lead case study on the home page, given more room than the rest. */
export function FeaturedCase({ project }: { project: Project }) {
  return (
    <article className="group relative grid gap-8 rounded-3xl bg-mist p-4 ring-1 ring-line sm:p-6 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-12 lg:p-8">
      <ProjectCover project={project} className="bg-paper" />
      <div className="px-1 pb-2 lg:px-0">
        <p className="text-[0.85rem] text-slate">{project.client}</p>
        <h3 className="mt-1.5 text-display-md font-semibold">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 text-slate">{project.summary}</p>
        {project.outcomes && (
          <ul className="mt-5 space-y-2">
            {project.outcomes.map((o) => (
              <li key={o} className="flex gap-2.5 text-[0.97rem]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-signal" aria-hidden />
                {o}
              </li>
            ))}
          </ul>
        )}
        <TagList items={project.stack.slice(0, 6)} tone="paper" className="mt-6" />
        <p className="mt-6 inline-flex items-center gap-1 text-[0.95rem] font-medium text-cobalt">
          Read the case study
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </p>
      </div>
    </article>
  );
}
