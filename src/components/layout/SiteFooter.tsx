import Link from 'next/link';
import { Mail } from 'lucide-react';
import { nav, site } from '@/content/site';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '@/components/ui/BrandIcons';
import { Wordmark } from './Wordmark';

const socials = [
  { label: 'LinkedIn', href: site.social.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', href: site.social.github, Icon: GithubIcon },
  { label: 'WhatsApp', href: site.whatsapp, Icon: WhatsappIcon },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Wordmark />
          <p className="mt-4 text-[0.95rem] text-slate">
            {site.role} at {site.company}, based in {site.location}.
          </p>
          <a href={`mailto:${site.email}`} className="link-underline mt-4 inline-flex items-center gap-2 text-[0.95rem] font-medium">
            <Mail className="h-4 w-4" aria-hidden />
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-sm font-semibold text-ink">Pages</h2>
          <ul className="mt-3 space-y-2 text-[0.95rem] text-slate">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold text-ink">Elsewhere</h2>
          <ul className="mt-3 space-y-2 text-[0.95rem] text-slate">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ink">
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.resume} target="_blank" rel="noopener" className="hover:text-ink">
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="container py-5 text-sm text-slate-soft">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
