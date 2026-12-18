import Image from 'next/image';
import { skillGroups } from '@/content/skills';
import { recognition } from '@/content/recognition';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { ContactBand } from '@/components/layout/ContactBand';
import { Section, SectionHeader } from '@/components/ui/Section';
import { SkillGroups } from '@/components/about/SkillGroups';
import { RecognitionGallery } from '@/components/about/RecognitionGallery';
import { Code2, TrendingUp, Users, Workflow } from 'lucide-react';
import { projects } from '@/content/projects';
import office from '../../../public/images/office.jpg';

const pillars = [
  {
    icon: Workflow,
    title: 'Automate',
    grad: 'from-violet to-fuchsia-500',
    text: 'Lead follow-up, bookings, CRMs, invoicing, recruitment, reporting and publishing, built in n8n and Make.com with AI where it saves real time.',
  },
  {
    icon: Code2,
    title: 'Build',
    grad: 'from-cobalt to-aqua',
    text: 'Web apps in React, Next.js, TypeScript and Java, with Django, FastAPI and PostgreSQL behind them, designed first in Figma.',
  },
  {
    icon: TrendingUp,
    title: 'Grow',
    grad: 'from-sun to-orange-500',
    text: 'SEO, AEO and GEO, blog and social content, Google Ads and Analytics, joined up through a CRM so reporting runs itself.',
  },
  {
    icon: Users,
    title: 'Lead',
    grad: 'from-ink-soft to-cobalt',
    text: 'Client projects run from first call to launch. I taught a two-month AI automation course and hold a BSc (GPA 3.42).',
  },
];

export const metadata = pageMetadata({
  title: 'About',
  path: '/about',
  description: 'About Syed Abdul Qayyum: full stack developer and AI automation engineer who automates business systems, builds web apps and drives growth with SEO, AEO and GEO.',
});

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-32 -top-48 h-[28rem] w-[28rem] rounded-full bg-cobalt/25 soft-blob" />
          <div className="absolute right-[-8rem] top-40 h-[26rem] w-[26rem] rounded-full bg-violet/25 soft-blob" />
          <div className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
        </div>
        <div className="container grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1fr_26rem] lg:gap-20">
          <div>
            <p className="rise mb-5 inline-flex items-center gap-2 rounded-full bg-paper/90 px-3.5 py-1.5 text-sm font-semibold text-cobalt shadow-soft ring-1 ring-line">
              <span className="h-1.5 w-1.5 rounded-full bg-cobalt animate-pulse-ring" aria-hidden />
              About me
            </p>
            <h1 id="about-title" className="rise text-display-xl font-bold" style={{ '--d': '80ms' } as React.CSSProperties}>
              Hi, I&apos;m <span className="text-gradient">Syed Abdul Qayyum</span>
            </h1>
            <p className="rise mt-7 max-w-prose text-xl font-medium text-ink" style={{ '--d': '160ms' } as React.CSSProperties}>
              A full stack developer and AI automation engineer from Lahore with 4+ years of experience. I help businesses grow by
              building the software they run on and automating the work that slows them down.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {pillars.map(({ icon: Icon, title, text, grad }, i) => (
                <li
                  key={title}
                  className="rise group flex gap-4 rounded-3xl bg-paper/90 p-5 shadow-soft ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                  style={{ '--d': `${220 + i * 70}ms` } as React.CSSProperties}
                >
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-soft transition-transform duration-300 group-hover:-rotate-6 ${grad}`}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold">{title}</span>
                    <span className="mt-1 block text-[0.93rem] leading-relaxed text-slate">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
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
          <div className="glass animate-float absolute -left-4 top-10 rounded-2xl px-4 py-3 shadow-lift sm:-left-10">
            <p className="font-display text-2xl font-bold tabular-nums text-ink">{projects.length}</p>
            <p className="text-xs font-semibold text-slate">projects shipped</p>
          </div>
          <div className="glass animate-float absolute -right-3 bottom-12 rounded-2xl px-4 py-3 shadow-lift [animation-delay:-3s] sm:-right-8">
            <p className="font-display text-2xl font-bold text-ink">4+ years</p>
            <p className="text-xs font-semibold text-slate">building and leading</p>
          </div>
          </div>
        </div>
      </section>

      <Section tone="mist" labelledBy="skills">
        <SectionHeader id="skills" kicker="Skills" title="Skills and tools" intro="The tools I use day to day, grouped the way my resume groups them." />
        <SkillGroups groups={skillGroups} />
      </Section>

      <Section labelledBy="recognition">
        <SectionHeader id="recognition" kicker="Recognition" title="Certificates and activities" intro="One at a time, every 6 seconds. Select the certificate to see it full size." />
        <RecognitionGallery items={recognition} />
      </Section>

      <ContactBand />
    </>
  );
}
