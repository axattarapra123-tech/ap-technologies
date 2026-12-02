import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/portfolio',
    '/pricing',
    '/blog',
    '/careers',
    '/contact',
    '/solutions',
    '/process',
    '/faq',
    '/industries',
    '/privacy',
    '/terms',
  ];

  const lastModified = new Date();

  return staticRoutes.map((route) => ({
    url: route === '' ? `${SITE_URL}/` : `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : route === '/contact' ? 0.9 : 0.7,
  }));
}
