import { projects } from '@/content/projects';
import { serviceCounts } from '@/content/services';
import { Reveal } from '@/components/ui/Reveal';
import { EcosystemShowcase, type ShowcaseItem } from './EcosystemShowcase';

/**
 * Services as one connected system: an AI agent core in the middle, six services around it, and a
 * showcase that presents one service at a time with its numbers and results.
 * The services are ranked by how many projects used them; every figure comes from the project write-ups.
 */
export function ServiceEcosystem() {
  const total = projects.length;
  const items: ShowcaseItem[] = serviceCounts()
    .sort((a, b) => (b.count ?? -1) - (a.count ?? -1))
    .map((s) => ({
      id: s.id,
      title: s.title,
      short: s.short,
      blurb: s.blurb,
      count: s.count,
      stat: s.stat,
      results: s.results,
      examples: s.examples
        .map((slug) => projects.find((p) => p.slug === slug))
        .filter((p): p is (typeof projects)[number] => Boolean(p))
        .map((p) => ({ slug: p.slug, title: p.title })),
    }));

  return (
    <div className="mt-24 sm:mt-28">
      <Reveal className="max-w-3xl">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-cobalt-wash px-3.5 py-1 text-sm font-semibold text-cobalt">
          <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden />
          What I do
        </p>
        <h2 className="text-display-md font-bold">Services that work as one system</h2>
        <p className="mt-4 text-lg text-slate">
          An AI agent sits at the centre and connects the work: the website brings people in, automation follows up, AI reads
          and writes, and SEO, AEO and GEO keep new customers coming. Services are ranked by how many of my {total} projects used
          them.
        </p>
      </Reveal>

      <Reveal className="mt-12">
        <EcosystemShowcase items={items} total={total} />
      </Reveal>
    </div>
  );
}
