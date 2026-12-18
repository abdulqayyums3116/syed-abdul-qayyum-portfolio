import Link from 'next/link';
import { ArrowUp, ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { nav, site } from '@/content/site';
import { hubServices } from '@/content/services';
import { FacebookLogo, GithubLogo, GmailLogo, InstagramLogo, LinkedinLogo, PdfLogo, WhatsappLogo } from '@/components/ui/BrandLogos';
import { Wordmark } from './Wordmark';

const socials = [
  { label: 'LinkedIn', href: site.social.linkedin, Logo: LinkedinLogo },
  { label: 'GitHub', href: site.social.github, Logo: GithubLogo },
  { label: 'Facebook', href: site.social.facebook, Logo: FacebookLogo },
  { label: 'Instagram', href: site.social.instagram, Logo: InstagramLogo },
  { label: 'WhatsApp', href: site.whatsapp, Logo: WhatsappLogo },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-cobalt/30 soft-blob" />
      <div aria-hidden className="absolute -bottom-40 right-[-10rem] h-80 w-[34rem] rounded-full bg-violet/25 soft-blob" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-soft/70 to-transparent" />

      <div className="container relative grid gap-12 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.1fr] lg:gap-10">
        <div className="max-w-sm">
          <Wordmark light />
          <p className="mt-5 leading-relaxed text-white/70">
            {site.role}. I build web apps and automate business systems so teams spend less time on manual work and more on growth.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Profiles">
            {socials.map(({ label, href, Logo }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-2xl bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:-rotate-6 hover:shadow-glow"
                >
                  <Logo className="h-6 w-6" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-sm font-semibold text-white">Pages</h2>
          <ul className="mt-4 space-y-2.5 text-white/70">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group inline-flex items-center gap-1.5 transition-colors hover:text-white">
                  <span aria-hidden className="h-px w-0 bg-aqua transition-all duration-300 group-hover:w-3" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold text-white">Services</h2>
          <ul className="mt-4 space-y-2.5 text-white/70">
            {hubServices.map((s) => (
              <li key={s.id}>
                <Link href="/#services" className="group inline-flex items-center gap-1.5 transition-colors hover:text-white">
                  <span aria-hidden className="h-px w-0 bg-aqua transition-all duration-300 group-hover:w-3" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold text-white">Get in touch</h2>
          <ul className="mt-4 space-y-3 text-white/80">
            <li>
              <a href={`mailto:${site.email}`} className="group inline-flex items-center gap-3 hover:text-white">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white">
                  <GmailLogo className="h-4 w-4" />
                </span>
                <span className="break-all">{site.email}</span>
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-3 hover:text-white">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <Phone className="h-4 w-4 text-aqua" aria-hidden />
                </span>
                {site.phone}
              </a>
            </li>
            <li className="inline-flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                <MapPin className="h-4 w-4 text-aqua" aria-hidden />
              </span>
              {site.location}
            </li>
            <li>
              <a href={site.resume} target="_blank" rel="noopener" className="group inline-flex items-center gap-3 hover:text-white">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white">
                  <PdfLogo className="h-5 w-5" />
                </span>
                Resume (PDF)
                <ArrowUpRight className="h-4 w-4 text-white/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Signature: the name set large, fading into the page edge. */}
      <div aria-hidden className="container relative select-none overflow-hidden">
        <p className="footer-sign whitespace-nowrap font-display text-[clamp(2rem,7.3vw,6.8rem)] font-bold leading-[0.9] tracking-[-0.05em]">
          {site.name}
        </p>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container flex flex-col items-start justify-between gap-4 py-6 text-sm text-white/55 sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <a href="#top" className="group inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-semibold text-white/80 ring-1 ring-white/15 transition-all hover:bg-white hover:text-ink">
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
