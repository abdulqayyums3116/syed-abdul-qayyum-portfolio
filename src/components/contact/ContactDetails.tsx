import { Mail, MapPin, Phone, FileText } from 'lucide-react';
import { site } from '@/content/site';
import { FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from '@/components/ui/BrandIcons';

const direct = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: Mail, color: 'bg-cobalt' },
  { label: 'Phone', value: site.phone, href: site.phoneHref, icon: Phone, color: 'bg-violet' },
  { label: 'WhatsApp', value: 'Message on WhatsApp', href: site.whatsapp, icon: WhatsappIcon, external: true, color: 'bg-signal' },
  { label: 'Location', value: site.location, icon: MapPin, color: 'bg-rose' },
] as const;

const profiles = [
  { label: 'LinkedIn', href: site.social.linkedin, icon: LinkedinIcon },
  { label: 'GitHub', href: site.social.github, icon: GithubIcon },
  { label: 'Facebook', href: site.social.facebook, icon: FacebookIcon },
  { label: 'Instagram', href: site.social.instagram, icon: InstagramIcon },
  { label: 'Resume (PDF)', href: site.resume, icon: FileText },
] as const;

export function ContactDetails() {
  return (
    <div className="space-y-6">
      <dl className="card space-y-5 p-6 sm:p-7">
        {direct.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex gap-4">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white shadow-soft ${item.color}`}>
                <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden />
              </span>
              <div>
                <dt className="text-[0.85rem] text-slate">{item.label}</dt>
                <dd className="font-medium">
                  {'href' in item ? (
                    <a
                      href={item.href}
                      className="link-underline break-all"
                      {...('external' in item ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            </div>
          );
        })}
      </dl>

      <div className="card p-6 sm:p-7">
        <h2 className="font-display font-bold">Profiles</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {profiles.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2 text-[0.92rem] font-semibold transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-white"
              >
                <Icon className="h-4 w-4" aria-hidden />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
