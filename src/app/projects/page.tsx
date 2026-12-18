import Link from 'next/link';
import { categoryIntros, categoryLabels, categoryOrder, getProjectsByCategory, projects } from '@/content/projects';
import { categoryStyle } from '@/lib/categories';
import { pageMetadata } from '@/lib/seo';
import { cn } from '@/lib/cn';
import { PageHeader } from '@/components/layout/PageHeader';
import { ContactBand } from '@/components/layout/ContactBand';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectCard } from '@/components/projects/ProjectCard';

export const metadata = pageMetadata({
  title: 'Projects',
  path: '/projects',
  description:
    'Projects by Syed Abdul Qayyum: full stack web apps, Make.com and n8n AI automation, and UI/UX design for clients in law, healthcare, education, automotive and e-commerce.',
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        kicker={`${projects.length} projects`}
        title={
          <>
            Work that runs <span className="text-gradient">real businesses</span>
          </>
        }
        intro="Full stack apps, Make.com and n8n automation, and UI/UX design. Videos play as you scroll. Open any project for what I built, the stack and a walkthrough."
      >
        <Reveal className="mt-10 max-w-3xl">
          <p className="text-sm font-semibold text-slate">Project mix</p>
          <div aria-hidden className="mt-2 flex h-12 gap-1 overflow-hidden rounded-2xl bg-mist p-1">
            {categoryOrder.map((category, i) => {
              const { grad } = categoryStyle[category];
              const count = getProjectsByCategory(category).length;
              return (
                <span
                  key={category}
                  className={cn('grow-x flex min-w-0 items-center justify-center rounded-xl bg-gradient-to-r text-sm font-bold text-white', grad)}
                  style={{ flex: count, '--sd': `${200 + i * 160}ms` } as React.CSSProperties}
                >
                  {count}
                </span>
              );
            })}
          </div>
        </Reveal>
        <nav aria-label="Project groups" className="mt-5">
          <ul className="flex flex-wrap gap-2.5">
            {categoryOrder.map((category) => {
              const { icon: Icon, dot } = categoryStyle[category];
              return (
                <li key={category}>
                  <Link
                    href={`#${category}`}
                    className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-paper py-1.5 pl-2 pr-4 text-[0.92rem] font-semibold text-ink shadow-soft ring-1 ring-line transition-all hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    <span className={cn('grid h-7 w-7 place-items-center rounded-full text-white', dot)}>
                      <Icon className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    {categoryLabels[category]}
                    <span className="rounded-full bg-mist px-2 text-xs text-slate">{getProjectsByCategory(category).length}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </PageHeader>

      {categoryOrder.map((category, ci) => {
        const { icon: Icon, grad } = categoryStyle[category];
        const list = getProjectsByCategory(category);
        return (
          <section
            key={category}
            id={category}
            aria-labelledby={`${category}-title`}
            className={cn('scroll-mt-24 py-16 sm:py-20', ci % 2 === 1 && 'bg-gradient-to-b from-mist/70 to-snow')}
          >
            <div className="container">
              <Reveal className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center">
                <span className={cn('grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-soft', grad)}>
                  <Icon className="h-7 w-7" aria-hidden />
                </span>
                <div>
                  <h2 id={`${category}-title`} className="text-display-md font-bold">
                    {categoryLabels[category]} <span className="text-slate-soft">({list.length})</span>
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-slate">{categoryIntros[category]}</p>
                </div>
              </Reveal>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((p, idx) => (
                  <Reveal key={p.slug} delay={(idx % 3) * 90}>
                    <ProjectCard project={p} priority={ci === 0 && idx < 3} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <ContactBand />
    </>
  );
}
