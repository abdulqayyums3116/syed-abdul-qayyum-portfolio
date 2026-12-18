import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/types/content';
import { categoryLabels } from '@/content/projects';
import { ProjectCover } from './ProjectCover';

type Props = { project: Project; priority?: boolean; headingLevel?: 'h2' | 'h3' };

export function ProjectCard({ project, priority, headingLevel: Heading = 'h3' }: Props) {
  return (
    <article className="group relative flex h-full flex-col">
      <ProjectCover project={project} priority={priority} />
      <div className="mt-5 flex flex-1 flex-col">
        <p className="text-[0.85rem] text-slate">
          {project.client} <span aria-hidden>/</span> {categoryLabels[project.category]}
        </p>
        <Heading className="mt-1.5 text-xl font-semibold leading-snug">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </Heading>
        <p className="mt-2 text-[0.97rem] text-slate">{project.summary}</p>
        <p className="mt-4 inline-flex items-center gap-1 text-[0.92rem] font-medium text-cobalt">
          Read the case study
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </p>
      </div>
    </article>
  );
}
