import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { nav, site } from '@/content/site';
import { FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from '@/components/ui/BrandIcons';
import { Wordmark } from './Wordmark';

const socials = [
  { label: 'LinkedIn', href: site.social.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', href: site.social.github, Icon: GithubIcon },
  { label: 'Facebook', href: site.social.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: site.social.instagram, Icon: InstagramIcon },
  { label: 'WhatsApp', href: site.whatsapp, Icon: WhatsappIcon },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-cobalt/30 soft-blob" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-soft/70 to-transparent" />
      <div className="container relative grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-sm">
          <Wordmark light />
          <p className="mt-5 text-white/70">
            {site.role}. I build web apps and automate business systems so teams spend less time on manual work and more on growth.
          </p>
          <ul className="mt-6 space-y-2.5 text-white/80">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 hover:text-white">
                <Mail className="h-4 w-4 text-aqua" aria-hidden />
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-2.5 hover:text-white">
                <Phone className="h-4 w-4 text-aqua" aria-hidden />
                {site.phone}
              </a>
            </li>
            <li className="inline-flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-aqua" aria-hidden />
              {site.location}
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-sm font-semibold text-white">Pages</h2>
          <ul className="mt-4 space-y-2.5 text-white/70">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold text-white">Find me online</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 transition-all hover:-translate-y-1 hover:bg-white hover:text-ink"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
          <a href={site.resume} target="_blank" rel="noopener" className="mt-6 inline-block text-white/70 underline decoration-white/30 underline-offset-4 hover:text-white">
            Resume (PDF)
          </a>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <p className="container py-6 text-sm text-white/50">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
