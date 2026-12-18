import type { Metadata } from 'next';
import { site } from '@/content/site';

type PageMeta = {
  title?: string;
  description?: string;
  path: string;
};

/** Per-page metadata with canonical URL and social tags on the real domain. */
export function pageMetadata({ title, description = site.description, path }: PageMeta): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.role}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      title: fullTitle,
      description,
      siteName: site.name,
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  };
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: site.url,
    image: `${site.url}/images/avatar.jpg`,
    jobTitle: site.role,
    worksFor: { '@type': 'Organization', name: site.company },
    address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
    email: `mailto:${site.email}`,
    sameAs: [site.social.linkedin, site.social.github, site.social.facebook, site.social.instagram],
    knowsAbout: ['Full stack development', 'AI automation', 'Next.js', 'React', 'Django', 'FastAPI', 'n8n', 'Make.com', 'UI/UX design', 'Business process automation', 'SEO', 'AEO', 'GEO', 'Digital marketing'],
  };
}
