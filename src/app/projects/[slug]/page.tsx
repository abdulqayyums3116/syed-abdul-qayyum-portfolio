import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { categoryLabels, getProject, projects } from '@/content/projects';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { ContactBand } from '@/components/layout/ContactBand';
import { JsonLd } from '@/components/ui/JsonLd';
import { TagList } from '@/components/ui/Tag';
import { ProjectMediaPlayer } from '@/components/projects/ProjectMediaPlayer';
import { ProjectCard } from '@/components/projects/ProjectCard';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({ title: project.title, description: project.summary, path: `/projects/${project.slug}` });
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const related = projects.filter((p) => p.category === project.category && p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <article>
        <header className="border-b border-line">
          <div className="container pb-12 pt-10 sm:pt-14">
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-[0.92rem] text-slate hover:text-ink">
              <ArrowLeft className="h-4 w-4" aria-hidden />
              All work
            </Link>
            <p className="mt-8 text-[0.95rem] text-slate">
              {project.client} <span aria-hidden>/</span> {categoryLabels[project.category]}
            </p>
            <h1 className="mt-2 max-w-4xl text-display-lg font-semibold">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-lg text-slate">{project.summary}</p>
            <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-[0.85rem] text-slate">My role</dt>
                <dd className="mt-1 font-medium">{project.role}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[0.85rem] text-slate">Stack</dt>
                <dd className="mt-2">
                  <TagList items={project.stack} />
                </dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="container grid gap-12 py-14 lg:grid-cols-[1fr_20rem] lg:gap-16 lg:py-20">
          <div className="min-w-0 space-y-12">
            <section aria-labelledby="built" className="max-w-3xl">
              <h2 id="built" className="text-display-md font-semibold">What I built</h2>
              <ul className="mt-6 space-y-4">
                {project.contributions.map((c) => (
                  <li key={c} className="flex gap-3">
                    <span aria-hidden className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </section>
            {project.media.map((m, i) => (
              <ProjectMediaPlayer key={m.src} media={m} priority={i === 0} />
            ))}
          </div>

          <aside className="space-y-10 max-lg:order-first lg:sticky lg:top-24 lg:self-start">
            <section aria-labelledby="context">
              <h2 id="context" className="text-lg font-semibold">The brief</h2>
              <p className="mt-2 text-[0.97rem] text-slate">{project.context}</p>
            </section>

            {project.outcomes && (
              <section aria-labelledby="outcomes">
                <h2 id="outcomes" className="text-lg font-semibold">Results</h2>
                <ul className="mt-3 space-y-2">
                  {project.outcomes.map((o) => (
                    <li key={o} className="flex gap-2.5 text-[0.97rem]">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-signal" aria-hidden />
                      {o}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.links && (
              <ul className="space-y-2">
                {project.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 font-medium">
                      {l.label}
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </aside>

        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="more" className="border-t border-line bg-mist py-16">
          <div className="container">
            <div className="mb-10 flex items-end justify-between gap-4">
              <h2 id="more" className="text-display-md font-semibold">More {categoryLabels[project.category].toLowerCase()}</h2>
              <Link href={`/projects/${next.slug}`} className="hidden items-center gap-1 text-[0.95rem] font-medium text-cobalt sm:inline-flex">
                Next project
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactBand />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          description: project.summary,
          url: `${site.url}/projects/${project.slug}`,
          creator: { '@type': 'Person', name: site.name, url: site.url },
          keywords: project.stack.join(', '),
        }}
      />
    </>
  );
}
