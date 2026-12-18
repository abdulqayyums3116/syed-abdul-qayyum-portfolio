import Image from 'next/image';
import { ArrowRight, GraduationCap, Rocket, Sparkles, Users } from 'lucide-react';
import { site } from '@/content/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal } from '@/components/ui/Reveal';
import office from '../../../public/images/office.jpg';

const points = [
  { icon: Users, color: 'bg-cobalt', title: 'Team lead since 2026', body: 'Developers, automation, SEO and sales people on one team.' },
  { icon: Rocket, color: 'bg-violet', title: 'Hands-on builder', body: 'Next.js, Django and FastAPI products from database to deploy.' },
  { icon: Sparkles, color: 'bg-signal', title: 'AI automation', body: 'n8n and Make.com workflows with LLM steps that run every day.' },
  { icon: GraduationCap, color: 'bg-sun', title: 'Teaches what he builds', body: 'Ran a two-month AI automation course at Concordia College.' },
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
            <p className="font-display text-3xl font-bold text-ink">2022</p>
            <p className="text-sm text-slate">started at {site.company}</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-violet-wash px-3.5 py-1 text-sm font-semibold text-violet">
              <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden />
              About me
            </p>
            <h2 id="about-teaser" className="text-display-lg font-bold">
              I build the app, the automation and the reporting behind it.
            </h2>
            <p className="mt-5 text-lg text-slate">
              A med spa that answers every lead in seconds. A college with admissions, fees and results in one system. A Shopify
              brand whose articles write and publish themselves. I build these end to end, and I make sure the people using them
              can run them without me.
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
