'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Code2,
  PenTool,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceId } from '@/content/services';
import { cn } from '@/lib/cn';

export interface ShowcaseItem {
  id: ServiceId;
  title: string;
  short: string;
  count: number | null;
  tiles: { value: string; label: string }[];
  breakdown: { label: string; value: number }[];
  breakdownLabel: string;
  examples: { slug: string; title: string }[];
}

const look: Record<ServiceId, { icon: LucideIcon; bg: string; text: string; wash: string; stroke: string; bar: string }> = {
  automation: { icon: Workflow, bg: 'bg-violet', text: 'text-violet', wash: 'bg-violet-wash', stroke: '#7c3aed', bar: 'from-violet to-fuchsia-500' },
  web: { icon: Code2, bg: 'bg-cobalt', text: 'text-cobalt', wash: 'bg-cobalt-wash', stroke: '#2f5bff', bar: 'from-cobalt to-sky-400' },
  growth: { icon: TrendingUp, bg: 'bg-sun', text: 'text-amber-600', wash: 'bg-sun-wash', stroke: '#f59e0b', bar: 'from-sun to-orange-500' },
  ai: { icon: BrainCircuit, bg: 'bg-signal', text: 'text-emerald-600', wash: 'bg-signal-wash', stroke: '#10b981', bar: 'from-signal to-teal-400' },
  design: { icon: PenTool, bg: 'bg-rose', text: 'text-rose', wash: 'bg-rose-wash', stroke: '#f43f5e', bar: 'from-rose to-pink-400' },
  leadership: { icon: Users, bg: 'bg-ink-soft', text: 'text-ink-soft', wash: 'bg-mist', stroke: '#1c2442', bar: 'from-ink-soft to-slate' },
};

/**
 * The interactive half of the services section. One service is shown at a time; the showcase moves on by
 * itself when the progress line along the top of the card fills (pure CSS, so it pauses on hover and stops
 * for reduced motion), and a click on a tab or a node in the diagram jumps straight to that service.
 * Elements that follow the active service carry data-eco-i and get data-on, so the static preview can drive
 * the same markup without React.
 */
export function EcosystemShowcase({ items, total }: { items: ShowcaseItem[]; total: number }) {
  const [active, setActive] = useState(0);
  const n = items.length;
  const next = () => setActive((a) => (a + 1) % n);
  const on = (i: number) => (i === active ? '' : undefined);

  const pos = items.map((_, i) => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180);
    return { x: 50 + 38 * Math.cos(a), y: 50 + 38 * Math.sin(a) };
  });

  return (
    <div data-eco className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
      {/* Diagram: the agent core and the six services around it */}
      <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
          <polygon
            points={pos.map((p) => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke="#c7d2fe"
            strokeWidth="0.35"
            strokeDasharray="1.2 1.4"
            className="eco-flow"
          />
          {items.map((s, i) => (
            <g key={s.id} data-eco-i={i} data-on={on(i)} className="eco-link">
              <line x1="50" y1="50" x2={pos[i].x} y2={pos[i].y} stroke="#e2e8f0" strokeWidth="0.6" />
              <line
                x1="50"
                y1="50"
                x2={pos[i].x}
                y2={pos[i].y}
                stroke={look[s.id].stroke}
                strokeWidth="0.8"
                strokeLinecap="round"
                strokeDasharray="1.5 2"
                className="eco-flow eco-line"
              />
              <circle r="1.3" fill={look[s.id].stroke} className="eco-packet">
                <animateMotion dur="1.6s" repeatCount="indefinite" path={`M50 50 L${pos[i].x} ${pos[i].y}`} />
              </circle>
            </g>
          ))}
        </svg>

        {/* Agent core */}
        <div className="absolute left-1/2 top-1/2 h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2" aria-hidden>
          <span className="eco-halo absolute -inset-[22%] rounded-full bg-cobalt/10" />
          <span className="eco-ring absolute -inset-[11%] rounded-full border border-dashed border-violet/40" />
          <span className="eco-ring eco-ring-rev absolute -inset-[11%]">
            <i className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet shadow-[0_0_10px_#7c3aed]" />
            <i className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-aqua shadow-[0_0_10px_#06b6d4]" />
          </span>
          <div className="relative grid h-full w-full place-items-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#7aa2ff_0%,#2f5bff_45%,#7c3aed_100%)] text-white shadow-glow ring-4 ring-white">
            <div className="flex flex-col items-center">
              <Bot className="h-7 w-7 sm:h-10 sm:w-10" strokeWidth={1.75} />
              <span className="mt-0.5 font-display text-[0.62rem] font-bold tracking-tight sm:mt-1 sm:text-sm">AI agent</span>
              <span className="eco-think mt-1 flex gap-1">
                <i className="h-1 w-1 rounded-full bg-white" />
                <i className="h-1 w-1 rounded-full bg-white" />
                <i className="h-1 w-1 rounded-full bg-white" />
              </span>
            </div>
          </div>
        </div>

        {/* Service nodes */}
        {items.map((s, i) => {
          const L = look[s.id];
          return (
            <button
              key={s.id}
              type="button"
              tabIndex={-1}
              aria-hidden
              data-eco-node
              data-eco-i={i}
              data-on={on(i)}
              onClick={() => setActive(i)}
              className="eco-node absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
              style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%` }}
            >
              <span className={`eco-dot relative grid h-12 w-12 place-items-center rounded-2xl text-white shadow-soft sm:h-16 sm:w-16 ${L.bg}`}>
                <L.icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
              <span className="eco-label whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-[0.72rem] font-semibold text-ink shadow-sm ring-1 ring-line sm:text-xs">
                {s.short}
              </span>
            </button>
          );
        })}
      </div>

      {/* Showcase: one service at a time */}
      <div>
        <div role="tablist" aria-label="Services, ranked by number of projects" className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3">
          {items.map((s, i) => {
            const L = look[s.id];
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                id={`eco-tab-${s.id}`}
                aria-controls={`eco-panel-${s.id}`}
                aria-selected={i === active}
                data-eco-tab
                data-eco-i={i}
                data-on={on(i)}
                onClick={() => setActive(i)}
                className="eco-tab inline-flex min-w-0 items-center justify-center gap-1.5 rounded-full bg-paper px-2 py-2 text-[0.82rem] font-semibold text-slate ring-1 ring-line transition-colors hover:text-ink"
              >
                <span className={`grid h-[1.125rem] w-[1.125rem] shrink-0 place-items-center rounded-full text-[0.62rem] font-bold text-white ${L.bg}`}>{i + 1}</span>
                {s.short}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid">
          {items.map((s, i) => {
            const L = look[s.id];
            const pct = s.count !== null ? Math.round((s.count / total) * 100) : 100;
            return (
              <article
                key={s.id}
                id={`eco-panel-${s.id}`}
                role="tabpanel"
                aria-labelledby={`eco-tab-${s.id}`}
                data-eco-panel
                data-eco-i={i}
                data-on={on(i)}
                className="eco-panel relative overflow-hidden rounded-3xl bg-paper p-6 shadow-soft ring-1 ring-line [grid-area:1/1] sm:p-8"
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-mist">
                  <span onAnimationEnd={next} className={`eco-progress block h-full origin-left bg-gradient-to-r ${L.bar}`} />
                </span>

                <div className="flex items-center gap-3">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white shadow-soft ${L.bg}`}>
                    <L.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="min-w-0 flex-1 font-display text-xl font-bold leading-tight text-ink sm:text-2xl">{s.title}</h3>
                  <span className="shrink-0 rounded-full bg-mist px-3 py-1 font-display text-sm font-bold text-ink" title={`Rank ${i + 1} of ${n}`}>
                    <span className="sr-only">Rank </span>#{i + 1}
                  </span>
                </div>

                <div className="mt-6 grid items-center gap-5 sm:grid-cols-[9.5rem_1fr]">
                  {/* Share of projects */}
                  <div className="relative mx-auto h-36 w-36 sm:h-[9.5rem] sm:w-[9.5rem]">
                    <svg viewBox="0 0 36 36" aria-hidden className="h-full w-full -rotate-90">
                      <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#eef2fc" strokeWidth="3.2" />
                      <circle
                        cx="18"
                        cy="18"
                        r="15.9155"
                        fill="none"
                        stroke={L.stroke}
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeDasharray={`${pct} 100`}
                        className="eco-gauge"
                      />
                    </svg>
                    <div className="absolute inset-0 grid place-content-center text-center">
                      <Count value={String(s.count ?? total)} className="font-display text-4xl font-bold leading-none text-ink" />
                      <span className="mt-1 text-xs font-semibold leading-tight text-slate">
                        {s.count !== null ? (
                          <>
                            of {total}
                            <br />
                            projects
                          </>
                        ) : (
                          <>
                            projects
                            <br />
                            delivered
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Headline figures */}
                  <dl className="grid grid-cols-2 gap-2.5">
                    {s.tiles.map((t) => (
                      <div key={t.label} className="flex flex-col-reverse rounded-2xl bg-snow p-3 ring-1 ring-line/70 sm:p-3.5">
                        <dt className="mt-0.5 text-[0.8rem] leading-snug text-slate">{t.label}</dt>
                        <dd>
                          <Count value={t.value} className={`font-display text-2xl font-bold leading-none ${L.text}`} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Breakdown */}
                <div className="mt-6">
                  <p className="text-sm font-semibold text-ink">{s.breakdownLabel}</p>
                  <ul className="mt-3 space-y-2">
                    {s.breakdown.map((b, k) => (
                      <li key={b.label} className="grid grid-cols-[9.75rem_1fr_1.5rem] items-center gap-3 text-sm sm:grid-cols-[12rem_1fr_2rem]">
                        <span className="truncate text-ink-soft" title={b.label}>
                          {b.label}
                        </span>
                        <span className="h-2 overflow-hidden rounded-full bg-mist">
                          <span
                            className={`eco-bar block h-full rounded-full bg-gradient-to-r ${L.bar}`}
                            style={{ width: `${(b.value / maxOf(s.breakdown)) * 100}%`, '--d': `${k * 90}ms` } as React.CSSProperties}
                          />
                        </span>
                        <span className="text-right font-display font-bold text-ink">{b.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {s.examples.length > 0 && (
                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                    <span className="mr-1 text-[0.8rem] font-semibold text-slate">See it in</span>
                    {s.examples.map((e) => (
                      <Link
                        key={e.slug}
                        href={`/projects/${e.slug}`}
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full bg-snow px-3 py-1 text-[0.8rem] font-semibold text-ink ring-1 ring-line transition-colors hover:ring-cobalt',
                        )}
                      >
                        {e.title}
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate" aria-hidden />
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const maxOf = (rows: { value: number }[]) => Math.max(1, ...rows.map((r) => r.value));

/** A figure whose number counts up when its card becomes active (CSS only; plain text without support). */
function Count({ value, className }: { value: string; className?: string }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  if (!m) return <span className={className}>{value}</span>;
  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden>
        {m[1]}
        <span className="eco-count" style={{ '--n': m[2] } as React.CSSProperties} />
        {m[3]}
      </span>
    </span>
  );
}
