import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Services | AP Technologies',
  description: 'Explore 28 engineering and digital product services at AP Technologies including Next.js websites, custom SaaS platforms, mobile apps, and AI workflows.',
  path: '/services',
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
