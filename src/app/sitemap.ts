import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { projects } from '@/content/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/projects', '/experience', '/about', '/contact'].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }));
  const cases = projects.map((p) => ({
    url: `${site.url}/projects/${p.slug}`,
    changeFrequency: 'yearly' as const,
    priority: p.featured ? 0.7 : 0.5,
  }));
  return [...pages, ...cases];
}
