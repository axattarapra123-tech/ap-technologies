import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'About Us | AP Technologies',
  description: 'Meet the founder and engineering team at AP Technologies building custom websites, SaaS platforms, AI systems, and enterprise software from Rajkot, India.',
  path: '/about',
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
