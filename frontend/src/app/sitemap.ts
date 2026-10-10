import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://aptech.com';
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

  const sitemapEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : route === '/contact' ? 0.9 : 0.7,
  }));

  return sitemapEntries;
}
