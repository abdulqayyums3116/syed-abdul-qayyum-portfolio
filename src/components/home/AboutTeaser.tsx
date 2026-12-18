import Image from 'next/image';
import { ArrowRight, Briefcase, GraduationCap, MapPin, Rocket } from 'lucide-react';
import { site } from '@/content/site';
import { projects } from '@/content/projects';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal } from '@/components/ui/Reveal';
import { ServiceEcosystem } from './ServiceEcosystem';
import office from '../../../public/images/office.jpg';

const facts = [
  { icon: MapPin, label: 'Based in', value: 'Lahore, Pakistan' },
  { icon: Briefcase, label: 'Experience', value: '4+ years in full stack and automation' },
  { icon: GraduationCap, label: 'Education', value: 'BSc Information Engineering Technology' },
  { icon: Rocket, label: 'Open to', value: 'Full-time roles and client projects' },
];

export function AboutTeaser() {
  return (
    <section aria-labelledby="about-teaser" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch lg:gap-20">
          {/* Photo stretches to the height of the text beside it, so no blank space is left. */}
          <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative h-full min-h-[26rem] sm:min-h-[32rem]">
              <div aria-hidden className="absolute -inset-2 rotate-[-3deg] rounded-[2.5rem] bg-brand opacity-90 sm:-inset-4" />
              <div className="absolute inset-0 overflow-hidden rounded-[2rem] shadow-lift ring-4 ring-white">
                <Image
                  src={office}
                  alt={`${site.name} at work`}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 480px, 90vw"
                  className="object-cover object-[50%_35%]"
                />
              </div>
              <div className="glass absolute -left-2 top-6 rounded-2xl px-5 py-4 shadow-lift sm:-left-8">
                <p className="font-display text-3xl font-bold text-ink">{projects.length}</p>
                <p className="text-sm text-slate">projects delivered</p>
              </div>
              <div className="glass absolute -bottom-6 -right-2 rounded-2xl px-5 py-4 shadow-lift sm:-right-8">
                <p className="font-display text-3xl font-bold text-ink">4+ years</p>
                <p className="text-sm text-slate">building and automating</p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-violet-wash px-3.5 py-1 text-sm font-semibold text-violet">
                <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden />
                About me
              </p>
              <h2 id="about-teaser" className="text-display-lg font-bold">
                I help businesses grow and run with less manual work.
              </h2>
              <p className="mt-5 text-lg text-slate">
                I automate the work that slows a business down, from lead follow-up and bookings to reporting, content and data
                entry. Then I build the web apps and the search presence that bring in more customers. Your team spends less
                time on repetitive tasks and more on the work that grows the business.
              </p>
              <p className="mt-4 text-lg text-slate">
                I work across the whole system: CRMs, n8n and Make.com workflows, AI that reads and writes, websites I build
                and maintain, and SEO, AEO, GEO, email marketing and ads that keep leads coming in.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 rounded-2xl bg-paper p-4 ring-1 ring-line/80">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cobalt-wash text-cobalt">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-slate">{label}</dt>
                      <dd className="text-[0.95rem] font-semibold leading-snug text-ink">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal className="mt-8">
              <ButtonLink href="/about" variant="dark" icon={<ArrowRight className="h-4 w-4" aria-hidden />}>
                More about me
              </ButtonLink>
            </Reveal>
          </div>
        </div>

        <ServiceEcosystem />
      </div>
    </section>
  );
}
