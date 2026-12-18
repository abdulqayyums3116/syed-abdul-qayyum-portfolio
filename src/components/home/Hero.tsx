import Image from 'next/image';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { site } from '@/content/site';
import { ButtonLink, buttonClasses } from '@/components/ui/ButtonLink';
import { WorkflowCard } from './WorkflowCard';
import portrait from '../../../public/images/portrait.webp';

const facts = [
  { value: 'Team of 6', label: 'led at CodeSquad.ai' },
  { value: '4 projects', label: 'client projects managed at once' },
  { value: 'Since 2022', label: 'building client software' },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pb-24 lg:pt-16">
        <div>
          <p className="flex items-center gap-2 text-[0.95rem] text-slate">
            <MapPin className="h-4 w-4" aria-hidden />
            {site.name} · {site.location}
          </p>
          <h1 id="hero-title" className="mt-5 max-w-[16ch] text-display-xl font-semibold">
            I build web apps and AI automations that run real businesses.
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg text-slate">
            Team lead, full stack developer and AI automation engineer at {site.company}. I ship Next.js and Django products,
            n8n and Make.com workflows, and the CRMs and dashboards that tie them together.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/projects" icon={<ArrowRight className="h-4 w-4" aria-hidden />}>
              See my work
            </ButtonLink>
            <a href={site.resume} target="_blank" rel="noopener" className={buttonClasses('secondary')}>
              Download resume
              <Download className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6">
            {facts.map((f) => (
              <div key={f.value}>
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-display text-xl font-semibold sm:text-2xl">{f.value}</span>
                  <span className="mt-1 block text-[0.82rem] leading-snug text-slate">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem] bg-gradient-to-b from-cobalt-wash to-mist sm:w-[72%] lg:w-[78%]">
            <Image
              src={portrait}
              alt={`Portrait of ${site.name}`}
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 380px, 70vw"
              className="absolute inset-x-0 bottom-0 h-[96%] w-full object-cover object-top"
            />
          </div>
          <div className="relative -mt-24 sm:absolute sm:bottom-6 sm:left-0 sm:mt-0">
            <WorkflowCard />
          </div>
        </div>
      </div>
    </section>
  );
}
