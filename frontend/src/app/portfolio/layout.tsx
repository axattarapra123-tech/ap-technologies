import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Portfolio | AP Technologies',
  description: 'Explore software architecture case studies, web platforms, SaaS dashboards, and interactive digital products built by AP Technologies.',
  path: '/portfolio',
});

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
