import { ArrowRight, Download } from 'lucide-react';
import { site } from '@/content/site';
import { ButtonLink, buttonClasses } from '@/components/ui/ButtonLink';

/** Closing call to action shared by every page except Contact. */
export function ContactBand() {
  return (
    <section aria-labelledby="contact-band" className="bg-ink text-white">
      <div className="container flex flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="contact-band" className="text-display-md font-semibold text-white">
            Hiring for a full stack or AI automation role?
          </h2>
          <p className="mt-3 text-white/70">
            Send an email or a message through the contact form, and I'll get back to you.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" icon={<ArrowRight className="h-4 w-4" aria-hidden />}>
            Get in touch
          </ButtonLink>
          <a
            href={site.resume}
            target="_blank"
            rel="noopener"
            className={buttonClasses('secondary', 'bg-transparent text-white ring-white/25 hover:ring-white/60')}
          >
            Download resume
            <Download className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
