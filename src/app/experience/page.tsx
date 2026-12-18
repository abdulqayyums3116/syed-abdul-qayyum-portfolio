import { Download } from 'lucide-react';
import { education, roles } from '@/content/experience';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/layout/PageHeader';
import { ContactBand } from '@/components/layout/ContactBand';
import { Section, SectionHeader } from '@/components/ui/Section';
import { buttonClasses } from '@/components/ui/ButtonLink';
import { Timeline } from '@/components/experience/Timeline';
import { EducationList } from '@/components/experience/EducationList';

export const metadata = pageMetadata({
  title: 'Experience',
  path: '/experience',
  description: 'Career history of Syed Abdul Qayyum: team lead and full stack developer, LLM Java developer at Turing, AI automation instructor, and BSc in Information Engineering Technology.',
});

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        kicker="Since 2022"
        title={
          <>
            My <span className="text-gradient">experience</span>
          </>
        }
        intro="Four years of building web apps and automation systems, leading delivery on client projects, LLM work for Turing and teaching AI automation."
      >
        <a href={site.resume} target="_blank" rel="noopener" className={buttonClasses('primary', 'mt-8')}>
          Download the full resume
          <Download className="h-4 w-4" aria-hidden />
        </a>
      </PageHeader>

      <Section labelledBy="roles">
        <h2 id="roles" className="sr-only">
          Roles
        </h2>
        <Timeline roles={roles} />
      </Section>

      <Section tone="mist" labelledBy="education">
        <SectionHeader id="education" kicker="Education" title="Where I studied" />
        <EducationList items={education} />
      </Section>

      <ContactBand />
    </>
  );
}
