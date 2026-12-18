import Image from 'next/image';
import { BrainCircuit, Code2, PenTool, TrendingUp, Users, Workflow, type LucideIcon } from 'lucide-react';
import { projects } from '@/content/projects';
import { serviceCounts, type ServiceId } from '@/content/services';
import { Reveal } from '@/components/ui/Reveal';
import avatar from '../../../public/images/avatar.webp';

const look: Record<ServiceId, { icon: LucideIcon; bg: string; stroke: string; bar: string }> = {
  automation: { icon: Workflow, bg: 'bg-violet', stroke: '#7c3aed', bar: 'from-violet to-fuchsia-500' },
  web: { icon: Code2, bg: 'bg-cobalt', stroke: '#2f5bff', bar: 'from-cobalt to-sky-400' },
  growth: { icon: TrendingUp, bg: 'bg-sun', stroke: '#f59e0b', bar: 'from-sun to-orange-500' },
  ai: { icon: BrainCircuit, bg: 'bg-signal', stroke: '#10b981', bar: 'from-signal to-teal-400' },
  design: { icon: PenTool, bg: 'bg-rose', stroke: '#f43f5e', bar: 'from-rose to-pink-400' },
  leadership: { icon: Users, bg: 'bg-ink-soft', stroke: '#334155', bar: 'from-ink-soft to-slate' },
};

/**
 * Services as one connected system: Abdul in the middle, six services around him, and a ranked
 * list of how many projects used each one with a real result next to it.
 * All motion is CSS (dash flow and a highlight that walks round the services), so it costs almost nothing.
 */
export function ServiceEcosystem() {
  const services = serviceCounts();
  // Ranking: measured services by project count, then the ones not measured by projects.
  const ranked = [...services].sort((a, b) => (b.count ?? -1) - (a.count ?? -1));
  const total = projects.length;
  const n = services.length;
  const pos = services.map((_, i) => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180);
    return { x: 50 + 38 * Math.cos(a), y: 50 + 38 * Math.sin(a) };
  });

  return (
    <div className="mt-24 sm:mt-28">
      <Reveal className="max-w-3xl">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-cobalt-wash px-3.5 py-1 text-sm font-semibold text-cobalt">
          <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden />
          What I do
        </p>
        <h2 className="text-display-md font-bold">Services that work as one system</h2>
        <p className="mt-4 text-lg text-slate">
          The website brings people in, automation follows up, AI does the reading and writing, and SEO, AEO and GEO keep new
          customers coming. Ranked by how many of my {total} projects used each service.
        </p>
      </Reveal>

      <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* The ecosystem diagram */}
        <Reveal className="relative mx-auto aspect-square w-full max-w-[36rem]">
          <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
            <polygon
              points={pos.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke="#c7d2fe"
              strokeWidth="0.35"
              strokeDasharray="1.2 1.4"
              className="eco-flow"
            />
            {services.map((s, i) => (
              <g key={s.id} style={{ '--i': i } as React.CSSProperties}>
                <line x1="50" y1="50" x2={pos[i].x} y2={pos[i].y} stroke="#e2e8f0" strokeWidth="0.6" />
                <line
                  x1="50"
                  y1="50"
                  x2={pos[i].x}
                  y2={pos[i].y}
                  stroke={look[s.id].stroke}
                  strokeWidth="0.7"
                  strokeLinecap="round"
                  strokeDasharray="1.5 2"
                  className="eco-flow eco-line"
                />
              </g>
            ))}
          </svg>

          {/* Hub */}
          <div className="absolute left-1/2 top-1/2 grid h-[32%] w-[32%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand p-[3px] shadow-glow">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-white">
              <Image src={avatar} alt="" fill sizes="150px" className="object-cover" />
            </div>
          </div>

          {/* Service nodes */}
          {services.map((s, i) => {
            const L = look[s.id];
            return (
              <div
                key={s.id}
                className="eco-node absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
                style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%`, '--i': i } as React.CSSProperties}
              >
                <span className={`eco-dot relative grid h-12 w-12 place-items-center rounded-2xl text-white shadow-soft sm:h-16 sm:w-16 ${L.bg}`}>
                  <L.icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
                </span>
                <span className="whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-[0.72rem] font-semibold text-ink shadow-sm ring-1 ring-line sm:text-xs">
                  {s.short}
                </span>
              </div>
            );
          })}
        </Reveal>

        {/* Ranked results */}
        <Reveal>
          <ol className="space-y-3" aria-label="Services ranked by number of projects">
          {ranked.map((s, rank) => {
            const L = look[s.id];
            const i = services.findIndex((x) => x.id === s.id);
            return (
              <li key={s.id} className="eco-row relative rounded-2xl bg-paper p-4 ring-1 ring-line/80 sm:p-5" style={{ '--i': i } as React.CSSProperties}>
                <div className="flex items-center gap-3">
                  <span className="w-6 shrink-0 font-display text-sm font-bold text-slate">{String(rank + 1).padStart(2, '0')}</span>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white ${L.bg}`}>
                    <L.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1 font-display font-semibold text-ink">{s.title}</span>
                  <span className="shrink-0 text-right text-sm text-slate">
                    {s.count !== null ? (
                      <>
                        <span className="font-display text-lg font-bold text-ink">{s.count}</span> of {total} projects
                      </>
                    ) : (
                      <span className="font-semibold text-ink">Team lead</span>
                    )}
                  </span>
                </div>
                {s.count !== null && (
                  <div className="ml-9 mt-3 h-2 overflow-hidden rounded-full bg-mist">
                    <div
                      className={`eco-bar h-full rounded-full bg-gradient-to-r ${L.bar}`}
                      style={{ width: `${Math.round((s.count / total) * 100)}%`, '--d': `${rank * 120}ms` } as React.CSSProperties}
                    />
                  </div>
                )}
                <p className="ml-9 mt-2.5 text-[0.9rem] leading-snug text-slate">{s.outcome}</p>
              </li>
            );
          })}
          </ol>
        </Reveal>
      </div>
    </div>
  );
}
