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
      <section aria-labelledby="about-title" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-32 -top-48 h-[28rem] w-[28rem] rounded-full bg-cobalt/20 blur-[100px] animate-drift" />
          <div className="absolute right-[-8rem] top-40 h-[26rem] w-[26rem] rounded-full bg-violet/20 blur-[100px] animate-drift [animation-delay:-7s]" />
          <div className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
        </div>
        <div className="container grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1fr_26rem] lg:gap-20">
          <div>
            <p className="rise mb-5 inline-flex items-center gap-2 rounded-full bg-paper/90 px-3.5 py-1.5 text-sm font-semibold text-cobalt shadow-soft ring-1 ring-line">
              <span className="h-1.5 w-1.5 rounded-full bg-cobalt animate-pulse-ring" aria-hidden />
              About me
            </p>
            <h1 id="about-title" className="rise text-display-xl font-bold" style={{ '--d': '80ms' } as React.CSSProperties}>
              Hi, I&apos;m <span className="text-gradient">Abdul Qayyum</span>
            </h1>
            <div className="rise mt-8 max-w-prose space-y-5 text-[1.08rem] text-ink-soft" style={{ '--d': '160ms' } as React.CSSProperties}>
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
          <div className="rise relative mx-auto w-full max-w-sm" style={{ '--d': '200ms' } as React.CSSProperties}>
          <div aria-hidden className="absolute -inset-2 rotate-[3deg] sm:-inset-4 sm:rotate-[4deg] rounded-[2.5rem] bg-brand" />
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-mist shadow-lift ring-4 ring-white">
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
        </div>
      </section>

      <Section tone="mist" labelledBy="skills">
        <SectionHeader id="skills" kicker="Skills" title="Skills and tools" intro="What I use day to day, grouped the way my resume groups them." />
        <SkillGroups groups={skillGroups} />
      </Section>

      <Section labelledBy="recognition">
        <SectionHeader id="recognition" kicker="Recognition" title="Certificates and activities" intro="Select a certificate to see it full size." />
        <RecognitionGallery items={recognition} />
      </Section>

      <ContactBand />
    </>
  );
}
