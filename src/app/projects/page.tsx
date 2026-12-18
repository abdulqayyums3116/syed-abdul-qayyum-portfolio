import Link from 'next/link';
import type { ProjectCategory } from '@/types/content';
import { categoryLabels, getProjectsByCategory, projects } from '@/content/projects';
import { pageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/layout/PageHeader';
import { ContactBand } from '@/components/layout/ContactBand';
import { Section, SectionHeader } from '@/components/ui/Section';
import { ProjectCard } from '@/components/projects/ProjectCard';

export const metadata = pageMetadata({
  title: 'Work',
  path: '/projects',
  description: 'Case studies from Syed Abdul Qayyum: AI automations, full stack web apps and UI/UX design for clients in healthcare, e-commerce, education, law and automotive.',
});

const order: { category: ProjectCategory; intro: string }[] = [
  { category: 'automation', intro: 'n8n and Make.com workflows, AI content engines and the dashboards around them.' },
  { category: 'web', intro: 'Role-based web apps, CRMs and client websites, from database to deployment.' },
  { category: 'design', intro: 'Product and website designs, prototyped in Figma.' },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Work"
        intro={`${projects.length} projects across automation, full stack development and design. Open any one for what I built, the stack, and a walkthrough.`}
      >
        <nav aria-label="Project groups" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {order.map(({ category }) => (
              <li key={category}>
                <Link
                  href={`#${category}`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[0.92rem] font-medium ring-1 ring-inset ring-line hover:ring-ink/30"
                >
                  {categoryLabels[category]}
                  <span className="text-slate">{getProjectsByCategory(category).length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      {order.map(({ category, intro }, i) => (
        <Section key={category} id={category} tone={i % 2 === 1 ? 'mist' : 'paper'} labelledBy={`${category}-title`} className="scroll-mt-16">
          <SectionHeader id={`${category}-title`} title={categoryLabels[category]} intro={intro} />
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {getProjectsByCategory(category).map((p, idx) => (
              <ProjectCard key={p.slug} project={p} priority={i === 0 && idx < 3} />
            ))}
          </div>
        </Section>
      ))}

      <ContactBand />
    </>
  );
}
