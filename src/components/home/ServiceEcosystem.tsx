import { hubServices, type ServiceId } from '@/content/services';
import { Reveal } from '@/components/ui/Reveal';
import { ServiceCard } from './services/ServiceCard';

/** Bento placement for each service on large screens (12 columns), in reading order. */
const span: Record<ServiceId, string> = {
  automation: 'lg:col-span-7',
  ai: 'lg:col-span-5',
  web: 'lg:col-span-5',
  growth: 'lg:col-span-7',
  design: 'lg:col-span-6',
  leadership: 'lg:col-span-6',
};

/**
 * The six services as a bento grid. Each card leads with the result it produced for a client, shows a small
 * live picture of the work and three more results. Every figure comes from the project write-ups or the resume.
 */
export function ServiceEcosystem() {
  return (
    <div id="services" className="mt-24 scroll-mt-28 sm:mt-28">
      <Reveal className="max-w-3xl">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-cobalt-wash px-3.5 py-1 text-sm font-semibold text-cobalt">
          <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden />
          What I do
        </p>
        <h2 className="text-display-md font-bold">Services, and the results they brought</h2>
        <p className="mt-4 text-lg text-slate">Six services that work together, each shown with what it delivered for real clients.</p>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-12">
        {hubServices.map((s, i) => (
          <Reveal key={s.id} delay={(i % 2) * 90} className={`min-w-0 ${span[s.id]}`}>
            <ServiceCard service={s} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
