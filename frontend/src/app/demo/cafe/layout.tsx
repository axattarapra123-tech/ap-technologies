import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Cafe Concept Demo | AP Technologies',
  description: 'Interactive hospitality and cafe digital storefront demonstration by AP Technologies.',
  path: '/demo/cafe',
});

export default function DemoCafeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
