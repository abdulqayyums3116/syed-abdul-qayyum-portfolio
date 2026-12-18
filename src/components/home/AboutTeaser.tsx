import Image from 'next/image';
import { ArrowRight, BrainCircuit, Code2, TrendingUp, Users, Workflow, PenTool } from 'lucide-react';
import { site } from '@/content/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal } from '@/components/ui/Reveal';
import office from '../../../public/images/office.jpg';

const points = [
  { icon: Workflow, color: 'bg-violet', title: 'Business automation', body: 'n8n and Make.com systems that replace manual work across sales, operations and support.' },
  { icon: Code2, color: 'bg-cobalt', title: 'Full stack development', body: 'Web apps, dashboards and CRMs in Next.js, React, Django and FastAPI, from database to deploy.' },
  { icon: BrainCircuit, color: 'bg-signal', title: 'AI and LLM integration', body: 'AI steps that read, write, score and reply inside the workflows a business runs every day.' },
  { icon: TrendingUp, color: 'bg-sun', title: 'Digital growth', body: 'SEO, AEO and GEO, content, Google Ads and analytics that bring in more customers.' },
  { icon: PenTool, color: 'bg-rose', title: 'UI/UX design', body: 'Wireframes and prototypes in Figma and Adobe XD, built into fast, responsive interfaces.' },
  { icon: Users, color: 'bg-ink-soft', title: 'Leadership and delivery', body: 'Team leadership, project management and client communication from first call to launch.' },
];

export function AboutTeaser() {
  return (
    <section aria-labelledby="about-teaser" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute -inset-4 rotate-[-4deg] rounded-[2.5rem] bg-brand opacity-90" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift ring-4 ring-white">
            <Image src={office} alt={`${site.name} at work`} fill placeholder="blur" sizes="(min-width: 1024px) 440px, 90vw" className="object-cover" />
          </div>
          <div className="glass animate-float absolute -bottom-6 -right-2 rounded-2xl px-5 py-4 shadow-lift sm:-right-8">
            <p className="font-display text-3xl font-bold text-ink">4+ years</p>
            <p className="text-sm text-slate">building and automating</p>
          </div>
        </Reveal>

        <div>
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
              entry. Then I build the web apps and the search presence that bring in more customers. Your team spends less time
              on repetitive tasks and more on the work that grows the business.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {points.map(({ icon: Icon, color, title, body }, i) => (
              <Reveal as="li" key={title} delay={i * 90} className="card flex gap-4 p-5 transition-transform duration-300 hover:-translate-y-1">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white shadow-soft ${color}`}>
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-display font-semibold text-ink">{title}</span>
                  <span className="mt-1 block text-[0.92rem] leading-snug text-slate">{body}</span>
                </span>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10">
            <ButtonLink href="/about" variant="dark" icon={<ArrowRight className="h-4 w-4" aria-hidden />}>
              More about me
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
