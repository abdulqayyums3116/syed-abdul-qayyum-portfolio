import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { HubService } from '@/content/services';
import { projects } from '@/content/projects';
import { RevealCount } from '@/components/ui/RevealCount';
import { serviceLook } from './look';
import { ServiceVisual } from './ServiceVisual';

/** One service: its headline result, a live picture of it, three more results and where to see it. */
export function ServiceCard({ service }: { service: HubService }) {
  const L = serviceLook[service.id];
  const examples = service.examples
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

  return (
    <article className="card flex h-full flex-col overflow-hidden p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${L.grad} text-white shadow-soft`}>
          <L.icon className="h-5 w-5" aria-hidden />
        </span>
        <h3 className="text-xl font-bold sm:text-2xl">{service.title}</h3>
      </div>

      <p className="mt-6 flex items-end gap-3">
        <RevealCount value={service.headline.value} className={`shrink-0 font-display text-5xl font-bold leading-none tracking-tight ${L.text}`} />
        <span className="max-w-[14rem] pb-1 text-sm font-semibold leading-snug text-ink-soft">{service.headline.label}</span>
      </p>
      <p className="mt-3 text-slate">{service.outcome}</p>

      <ServiceVisual service={service} />

      <dl className="mt-5 grid grid-cols-3 gap-2">
        {service.tiles.map((t) => (
          <div key={t.label} className="flex flex-col-reverse justify-end rounded-xl bg-snow px-2.5 py-2.5 ring-1 ring-line sm:px-3">
            <dt className="mt-0.5 text-[0.7rem] font-medium leading-snug text-slate sm:text-xs">{t.label}</dt>
            <dd>
              <RevealCount value={t.value} className={`whitespace-nowrap font-display text-lg font-bold sm:text-xl ${L.text}`} />
            </dd>
          </div>
        ))}
      </dl>

      {examples.length > 0 && (
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-6">
          <span className="mr-1 text-[0.78rem] font-semibold text-slate">See it in</span>
          {examples.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="inline-flex items-center gap-1 rounded-full bg-paper px-3 py-1 text-[0.78rem] font-semibold text-ink ring-1 ring-line transition-colors hover:ring-cobalt"
            >
              {p.title}
              <ArrowUpRight className="h-3.5 w-3.5 text-slate" aria-hidden />
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}
