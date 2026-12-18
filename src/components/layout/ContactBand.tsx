import Image from 'next/image';
import { ArrowRight, Download } from 'lucide-react';
import { site } from '@/content/site';
import { buttonClasses } from '@/components/ui/ButtonLink';
import { Reveal } from '@/components/ui/Reveal';
import Link from 'next/link';
import headshot from '../../../public/images/headshot.jpg';

/** Closing call to action shared by every page except Contact. */
export function ContactBand() {
  return (
    <section aria-labelledby="contact-band" className="px-4 py-16 sm:px-6 sm:py-20">
      <Reveal className="container relative overflow-hidden rounded-[2.5rem] bg-brand px-6 py-14 text-white shadow-glow sm:px-12 sm:py-16 lg:px-16">
        <div aria-hidden className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-aqua/40 blur-3xl animate-drift" />
        <div aria-hidden className="absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-fuchsia-400/40 blur-3xl animate-drift [animation-delay:-8s]" />
        <div aria-hidden className="dot-grid absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
        <div className="relative flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="relative hidden h-20 w-20 shrink-0 overflow-hidden rounded-full ring-4 ring-white/40 sm:block">
              <Image src={headshot} alt="" fill sizes="80px" className="object-cover" />
            </div>
            <div className="max-w-2xl">
              <h2 id="contact-band" className="text-display-md font-bold text-white">
                Hiring for a full stack or AI automation role?
              </h2>
              <p className="mt-3 text-lg text-white/80">Send an email or a message through the contact form, and I&apos;ll get back to you.</p>
            </div>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/contact" className={buttonClasses('light')}>
              Get in touch
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a href={site.resume} target="_blank" rel="noopener" className={buttonClasses('secondary', 'bg-white/10 text-white ring-white/40 shadow-none hover:bg-white/20')}>
              Download resume
              <Download className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
