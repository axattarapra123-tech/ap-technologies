import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Pricing | AP Technologies',
  description: 'Transparent INR project plans for custom business websites, scalable web applications, SaaS platforms, and enterprise software engineering.',
  path: '/pricing',
});

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
