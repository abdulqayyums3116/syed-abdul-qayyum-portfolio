import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { site } from '@/content/site';
import { Reveal } from '@/components/ui/Reveal';
import { FacebookLogo, GithubLogo, GmailLogo, InstagramLogo, LinkedinLogo, PdfLogo, WhatsappLogo } from '@/components/ui/BrandLogos';

/** The three fastest ways to reach him, each with the app's own logo. */
const direct = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, Logo: GmailLogo, tint: 'from-[#EA4335]/10 to-[#FBBC04]/10', hover: 'hover:ring-[#EA4335]/40' },
  { label: 'WhatsApp', value: 'Chat with me', href: site.whatsapp, Logo: WhatsappLogo, external: true, tint: 'from-[#25D366]/15 to-[#25D366]/5', hover: 'hover:ring-[#25D366]/50' },
  { label: 'Phone', value: site.phone, href: site.phoneHref, Logo: null, tint: 'from-cobalt/10 to-violet/10', hover: 'hover:ring-cobalt/40' },
] as const;

const profiles = [
  { label: 'LinkedIn', handle: 'syed-abdul-qayyum', href: site.social.linkedin, Logo: LinkedinLogo, hover: 'hover:ring-[#0A66C2]/40' },
  { label: 'GitHub', handle: 'qayyums3116', href: site.social.github, Logo: GithubLogo, hover: 'hover:ring-[#181717]/30' },
  { label: 'Facebook', handle: 'Syed Abdul Qayyum', href: site.social.facebook, Logo: FacebookLogo, hover: 'hover:ring-[#0866FF]/40' },
  { label: 'Instagram', handle: '@abdul_qayyum_3116', href: site.social.instagram, Logo: InstagramLogo, hover: 'hover:ring-[#E1306C]/40' },
] as const;

export function QuickReach() {
  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {direct.map(({ label, value, href, Logo, tint, hover, ...rest }, i) => (
        <li key={label} className="rise" style={{ '--d': `${260 + i * 80}ms` } as React.CSSProperties}>
          <a
            href={href}
            {...('external' in rest ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={`group relative flex h-full items-center gap-4 overflow-hidden rounded-3xl bg-paper p-4 shadow-soft ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:flex-col sm:items-start sm:p-5 ${hover}`}
          >
            <span aria-hidden className={`absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${tint}`} />
            <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-paper shadow-soft ring-1 ring-line transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
              {Logo ? <Logo className="h-7 w-7" /> : <Phone className="h-6 w-6 text-cobalt" aria-hidden />}
            </span>
            <span className="relative min-w-0">
              <span className="block text-sm text-slate">{label}</span>
              <span className="block break-all font-display text-[1.02rem] font-bold text-ink">{value}</span>
            </span>
            <ArrowUpRight aria-hidden className="relative ml-auto h-5 w-5 shrink-0 text-slate transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink sm:absolute sm:right-5 sm:top-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ContactDetails() {
  return (
    <div className="space-y-6">
      <Reveal className="card p-6 sm:p-7">
        <h2 className="font-display text-lg font-bold">Find me online</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3">
          {profiles.map(({ label, handle, href, Logo, hover }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex h-full flex-col gap-3 rounded-2xl bg-snow p-4 ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:bg-paper hover:shadow-lift ${hover}`}
              >
                <Logo className="h-9 w-9 transition-transform duration-300 group-hover:scale-110" />
                <span className="min-w-0">
                  <span className="block font-display font-bold">{label}</span>
                  <span className="block truncate text-[0.8rem] text-slate">{handle}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={90}>
        <a
          href={site.resume}
          target="_blank"
          rel="noopener"
          className="group card flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
        >
          <PdfLogo className="h-11 w-11 shrink-0 transition-transform duration-300 group-hover:-rotate-6" />
          <span>
            <span className="block font-display font-bold">Download my resume</span>
            <span className="block text-sm text-slate">PDF, 2 pages</span>
          </span>
          <ArrowUpRight aria-hidden className="ml-auto h-5 w-5 text-slate transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </Reveal>

      <Reveal delay={150} className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white shadow-lift">
        <div aria-hidden className="map-grid absolute inset-0 opacity-40" />
        <span aria-hidden className="absolute right-8 top-7 h-3 w-3 rounded-full bg-signal animate-pulse-ring" />
        <MapPin className="relative h-6 w-6 text-aqua" aria-hidden />
        <p className="relative mt-3 font-display text-xl font-bold">{site.location}</p>
        <p className="relative mt-1 text-sm text-white/70">Pakistan time (UTC+5). I work remotely with teams in other time zones, including the US.</p>
      </Reveal>
    </div>
  );
}
