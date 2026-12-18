import Image from 'next/image';
import { skillGroups } from '@/content/skills';
import { recognition } from '@/content/recognition';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { ContactBand } from '@/components/layout/ContactBand';
import { Section, SectionHeader } from '@/components/ui/Section';
import { SkillGroups } from '@/components/about/SkillGroups';
import { RecognitionGallery } from '@/components/about/RecognitionGallery';
import office from '../../../public/images/office.jpg';

export const metadata = pageMetadata({
  title: 'About',
  path: '/about',
  description: 'About Syed Abdul Qayyum: how he works, the tools he uses across automation, full stack development and design, and recognition along the way.',
});

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title" className="border-b border-line">
        <div className="container grid gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1fr_24rem] lg:gap-16">
          <div>
            <h1 id="about-title" className="text-display-lg font-semibold">
              About me
            </h1>
            <div className="mt-8 max-w-prose space-y-5 text-[1.08rem]">
              <p>
                I&apos;m {site.name}, a team lead, full stack developer and AI automation engineer at {site.company} in Lahore. I
                lead a cross-functional team of 6 and manage four client projects at a time, and I still write code every week.
              </p>
              <p>
                Most of my work sits where software meets operations. A med spa that needs every lead answered in seconds. A
                college that wants admissions, fees and results in one system. A Shopify brand that needs eight marketing tools in
                one dashboard and an AI pipeline that writes and publishes its articles. I build the app, the automation and the
                reporting, and I make sure the people using it can run it without me.
              </p>
              <p>
                I started at {site.company} in 2022 as a front-end and UI/UX intern, joined full-time in 2024, and moved into team
                lead in 2026. Along the way I built Java applications for LLM training with Turing and taught a two-month AI
                automation course at Concordia College.
              </p>
              <p>I have a BSc in Information Engineering Technology from Superior University (GPA 3.42).</p>
            </div>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl bg-mist ring-1 ring-line lg:mt-4">
            <Image
              src={office}
              alt={`${site.name} at work`}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 384px, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <Section labelledBy="skills">
        <SectionHeader id="skills" title="Skills and tools" intro="What I use day to day, grouped the way my resume groups them." />
        <SkillGroups groups={skillGroups} />
      </Section>

      <Section tone="mist" labelledBy="recognition">
        <SectionHeader id="recognition" title="Recognition and activities" intro="Select a certificate to see it full size." />
        <RecognitionGallery items={recognition} />
      </Section>

      <ContactBand />
    </>
  );
}
