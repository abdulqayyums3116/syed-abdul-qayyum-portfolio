import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Layers, Sparkles, Target, Trophy, UserRound } from 'lucide-react';
import { categoryLabels, getProject, projects } from '@/content/projects';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { buttonClasses } from '@/components/ui/ButtonLink';
import { ContactBand } from '@/components/layout/ContactBand';
import { JsonLd } from '@/components/ui/JsonLd';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectMediaPlayer } from '@/components/projects/ProjectMediaPlayer';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { CategoryChip } from '@/components/projects/CategoryChip';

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
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const related = projects.filter((p) => p.category === project.category && p.slug !== project.slug).slice(0, 3);
  const [lead, ...moreMedia] = project.media;

  return (
    <>
      <article>
        <header className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -left-32 -top-40 h-[26rem] w-[26rem] rounded-full bg-cobalt/25 soft-blob" />
            <div className="absolute right-[-6rem] top-0 h-[22rem] w-[22rem] rounded-full bg-violet/25 soft-blob" />
          </div>
          <div className="container pb-12 pt-10 sm:pt-14">
            <Link
              href="/projects"
              className="rise inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-[0.9rem] font-semibold text-ink shadow-soft ring-1 ring-line transition-transform hover:-translate-x-0.5"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              All projects
            </Link>
            <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ '--d': '60ms' } as React.CSSProperties}>
              <CategoryChip category={project.category} />
              <span className="text-[0.95rem] font-medium text-slate">{project.client}</span>
            </div>
            <h1 className="rise mt-4 max-w-4xl text-display-xl font-bold" style={{ '--d': '120ms' } as React.CSSProperties}>
              {project.title}
            </h1>
            <p className="rise mt-5 max-w-2xl text-lg text-slate sm:text-xl" style={{ '--d': '180ms' } as React.CSSProperties}>
              {project.summary}
            </p>
            {project.links && (
              <div className="rise mt-8 flex flex-wrap gap-3" style={{ '--d': '240ms' } as React.CSSProperties}>
                {project.links.map((l, i) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={buttonClasses(i === 0 ? 'primary' : 'secondary')}>
                    {l.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                ))}
              </div>
            )}
          </div>
        </header>

        <div className="container">
          <div className="rise" style={{ '--d': '300ms' } as React.CSSProperties}>
            <ProjectMediaPlayer media={lead} priority />
          </div>

          {project.outcomes && (
            <section aria-labelledby="results" className="pt-14 lg:pt-16">
              <Reveal>
                <h2 id="results" className="flex items-center gap-2 text-display-md font-bold">
                  <Trophy className="h-7 w-7 text-sun" aria-hidden />
                  Results
                </h2>
              </Reveal>
              <ul className={`mt-6 grid gap-4 ${project.outcomes.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
                {project.outcomes.map((o, i) => {
                  const m = o.match(/^(\d+)[\s-]*(.*)$/);
                  return (
                    <Reveal as="li" key={o} delay={i * 90} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-signal-wash via-paper to-cobalt-wash p-6 shadow-soft ring-1 ring-line">
                      <span aria-hidden className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-signal/15 soft-blob" />
                      {m ? (
                        <>
                          <p className="relative font-display text-5xl font-bold tabular-nums tracking-tight text-ink">
                            <span className="sr-only">{m[1]}</span>
                            <span aria-hidden className="count-up" style={{ '--n': m[1] } as React.CSSProperties} />
                          </p>
                          <p className="relative mt-2 font-medium text-ink-soft">{m[2].charAt(0).toUpperCase() + m[2].slice(1)}</p>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="relative h-10 w-10 text-signal" aria-hidden />
                          <p className="relative mt-3 font-display text-lg font-bold leading-snug text-ink">{o}</p>
                        </>
                      )}
                    </Reveal>
                  );
                })}
              </ul>
            </section>
          )}

          <div className="grid gap-12 py-16 lg:grid-cols-[1fr_22rem] lg:gap-14 lg:py-20">
            <div className="min-w-0">
              <Reveal>
                <h2 className="text-display-md font-bold">What I built</h2>
              </Reveal>
              <ul className="mt-8 grid gap-4 xl:grid-cols-2">
                {project.contributions.map((c, i) => (
                  <Reveal as="li" key={c} delay={i * 70} className="card group flex gap-4 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-signal-wash text-signal transition-colors group-hover:bg-signal group-hover:text-white">
                      <CheckCircle2 className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-ink-soft">{c}</span>
                  </Reveal>
                ))}
              </ul>

              {moreMedia.length > 0 && (
                <div className="mt-14 space-y-10">
                  {moreMedia.map((m) => (
                    <Reveal key={m.src}>
                      <ProjectMediaPlayer media={m} />
                    </Reveal>
                  ))}
                </div>
              )}
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              <Reveal className="card p-6">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                  <Target className="h-5 w-5 text-cobalt" aria-hidden />
                  The brief
                </h2>
                <p className="mt-2 text-[0.97rem] text-slate">{project.context}</p>
              </Reveal>
              <Reveal className="card p-6" delay={80}>
                <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                  <UserRound className="h-5 w-5 text-violet" aria-hidden />
                  My role
                </h2>
                <p className="mt-2 text-[0.97rem] text-slate">{project.role}</p>
              </Reveal>
              <Reveal className="card p-6" delay={120}>
                <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                  <Sparkles className="h-5 w-5 text-sun" aria-hidden />
                  Services delivered
                </h2>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.services.map((s) => (
                    <li key={s} className="rounded-full bg-cobalt-wash px-3 py-1 text-[0.8rem] font-semibold text-cobalt-deep">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal className="card p-6" delay={160}>
                <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                  <Layers className="h-5 w-5 text-aqua" aria-hidden />
                  Tech stack
                </h2>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <li key={s} className="rounded-full bg-mist px-3 py-1 text-[0.8rem] font-medium text-ink-soft">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </aside>
          </div>

          <nav aria-label="More projects" className="grid gap-4 border-t border-line py-10 sm:grid-cols-2">
            <Link href={`/projects/${prev.slug}`} className="group card flex items-center gap-4 p-5 transition-all hover:-translate-y-1 hover:shadow-lift">
              <ArrowLeft className="h-5 w-5 shrink-0 text-slate transition-transform group-hover:-translate-x-1" aria-hidden />
              <span>
                <span className="block text-sm text-slate">Previous project</span>
                <span className="block font-display font-bold">{prev.title}</span>
              </span>
            </Link>
            <Link href={`/projects/${next.slug}`} className="group card flex items-center justify-end gap-4 p-5 text-right transition-all hover:-translate-y-1 hover:shadow-lift">
              <span>
                <span className="block text-sm text-slate">Next project</span>
                <span className="block font-display font-bold">{next.title}</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-slate transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </nav>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="more" className="bg-gradient-to-b from-mist/70 to-snow py-16 sm:py-20">
          <div className="container">
            <Reveal className="mb-10">
              <h2 id="more" className="text-display-md font-bold">
                More {categoryLabels[project.category].replace('Full stack', 'full stack')}
              </h2>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 90}>
                  <ProjectCard project={p} />
                </Reveal>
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
          keywords: [...project.services, ...project.stack].join(', '),
        }}
      />
    </>
  );
}
