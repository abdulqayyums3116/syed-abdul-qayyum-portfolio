import { hubServices } from '@/content/services';
import { projects } from '@/content/projects';
import { Reveal } from '@/components/ui/Reveal';
import { EcosystemShowcase, type ShowcaseItem } from './EcosystemShowcase';

/**
 * Services as one connected system: an AI agent at the centre, six services around it, and a showcase that
 * presents one service at a time with the results it brought. Every figure comes from the project write-ups
 * or the resume.
 */
export function ServiceEcosystem() {
  const items: ShowcaseItem[] = hubServices.map((s) => ({
    ...s,
    exampleLinks: s.examples
      .map((slug) => projects.find((p) => p.slug === slug))
      .filter((p): p is (typeof projects)[number] => Boolean(p))
      .map((p) => ({ slug: p.slug, title: p.title })),
  }));

  return (
    <div id="services" className="mt-24 scroll-mt-28 sm:mt-28">
      <Reveal className="max-w-3xl">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-cobalt-wash px-3.5 py-1 text-sm font-semibold text-cobalt">
          <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden />
          What I do
        </p>
        <h2 className="text-display-md font-bold">Services that work as one system</h2>
        <p className="mt-4 text-lg text-slate">An AI agent at the centre and six services around it, each shown with the results it brought for real clients.</p>
      </Reveal>

      <Reveal className="mt-12">
        <EcosystemShowcase items={items} />
      </Reveal>
    </div>
  );
}
