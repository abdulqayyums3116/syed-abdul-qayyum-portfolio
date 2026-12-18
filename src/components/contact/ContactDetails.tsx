import { Mail, MapPin, Phone, FileText } from 'lucide-react';
import { site } from '@/content/site';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '@/components/ui/BrandIcons';

const direct = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: 'Phone', value: site.phone, href: site.phoneHref, icon: Phone },
  { label: 'WhatsApp', value: 'Message on WhatsApp', href: site.whatsapp, icon: WhatsappIcon, external: true },
  { label: 'Location', value: site.location, icon: MapPin },
] as const;

const profiles = [
  { label: 'LinkedIn', href: site.social.linkedin, icon: LinkedinIcon },
  { label: 'GitHub', href: site.social.github, icon: GithubIcon },
  { label: 'Resume (PDF)', href: site.resume, icon: FileText },
] as const;

export function ContactDetails() {
  return (
    <div className="space-y-10">
      <dl className="space-y-6">
        {direct.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-mist text-ink">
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

      <div>
        <h2 className="text-[0.85rem] text-slate">Profiles</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {profiles.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.92rem] font-medium ring-1 ring-inset ring-line transition-colors hover:bg-mist"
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
