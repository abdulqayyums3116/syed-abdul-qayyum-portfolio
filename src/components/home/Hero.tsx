import { ArrowRight, Download, MapPin } from 'lucide-react';
import { site } from '@/content/site';
import { projects } from '@/content/projects';
import { ButtonLink, buttonClasses } from '@/components/ui/ButtonLink';
import { CountUp } from '@/components/ui/CountUp';
import { PortraitStage } from './PortraitStage';

const roles = ['Full Stack Developer', 'AI Automation Engineer', 'Team Lead'];

const stats = [
  { value: projects.length, suffix: '', label: 'projects shipped' },
  { value: 6, suffix: '', label: 'people on my team' },
  { value: 4, suffix: '', label: 'client projects at once' },
];

function d(ms: number) {
  return { '--d': `${ms}ms` } as React.CSSProperties;
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Background: drifting colour blobs over a faint dot grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-cobalt/20 blur-[110px] animate-drift" />
        <div className="absolute right-[-10rem] top-10 h-[30rem] w-[30rem] rounded-full bg-violet/20 blur-[110px] animate-drift [animation-delay:-6s]" />
        <div className="absolute bottom-[-12rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-aqua/20 blur-[110px] animate-drift [animation-delay:-12s]" />
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      </div>

      <div className="container grid items-center gap-x-10 pb-16 pt-8 sm:pt-12 lg:grid-cols-[1.08fr_1fr] lg:grid-rows-[auto_1fr] lg:pb-24 lg:pt-14">
        {/* 1. Greeting: first on every screen size */}
        <div className="rise text-center lg:self-end lg:text-left" style={d(0)}>
          <p className="inline-flex items-center gap-2 rounded-full bg-paper/80 py-1.5 pl-2 pr-4 text-[0.85rem] font-medium text-ink shadow-soft ring-1 ring-line">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-signal-wash">
              <span className="h-2 w-2 rounded-full bg-signal animate-pulse-ring" />
            </span>
            Open to full-time roles
          </p>
          <p className="mt-6 font-display text-xl font-medium text-slate sm:text-2xl">Hello, I&apos;m</p>
        </div>

        {/* 2. Portrait: second on phones, right column on desktop */}
        <div className="rise my-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:my-0" style={d(150)}>
          <PortraitStage projectCount={projects.length} />
        </div>

        {/* 3. Name and pitch */}
        <div className="text-center lg:col-start-1 lg:row-start-2 lg:text-left">
          <h1 id="hero-title" className="rise text-display-2xl font-bold" style={d(250)}>
            <span className="text-gradient">Syed Abdul</span> Qayyum
          </h1>

          <p className="rise mt-5 font-display text-xl font-semibold text-ink sm:text-2xl" style={d(380)}>
            <span className="sr-only">{roles.join(', ')}</span>
            <span aria-hidden className="inline-flex h-[1.4em] overflow-hidden align-bottom">
              <span className="animate-roles flex flex-col">
                {[...roles, roles[0]].map((r, i) => (
                  <span key={i} className="flex h-[1.4em] items-center text-cobalt">
                    {r}
                  </span>
                ))}
              </span>
            </span>
          </p>

          <p className="rise mx-auto mt-5 max-w-[52ch] text-lg text-slate lg:mx-0" style={d(480)}>
            I lead a team of six at {site.company} and build Next.js and Django products, plus n8n and Make.com automations
            that run law firms, clinics, colleges and online stores every day.
          </p>

          <div className="rise mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start" style={d(580)}>
            <ButtonLink href="/projects" icon={<ArrowRight className="h-4 w-4" aria-hidden />}>
              View my projects
            </ButtonLink>
            <a href={site.resume} target="_blank" rel="noopener" className={buttonClasses('secondary')}>
              Download resume
              <Download className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <div className="rise mt-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-center lg:justify-start" style={d(680)}>
            <dl className="grid w-full max-w-md grid-cols-3 divide-x divide-line rounded-2xl bg-paper/80 py-4 shadow-soft ring-1 ring-line backdrop-blur">
              {stats.map((s) => (
                <div key={s.label} className="px-3 text-center">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-bold text-ink sm:text-3xl">
                      <CountUp value={s.value} suffix={s.suffix} />
                    </span>
                    <span className="mt-1 block text-[0.75rem] leading-snug text-slate sm:text-[0.8rem]">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="rise mt-5 inline-flex items-center gap-1.5 text-sm text-slate" style={d(760)}>
            <MapPin className="h-4 w-4 text-rose" aria-hidden />
            {site.location}
          </p>
        </div>
      </div>
    </section>
  );
}
