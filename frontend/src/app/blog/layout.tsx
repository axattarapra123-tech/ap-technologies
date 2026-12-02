import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Blog & Insights | AP Technologies',
  description: 'Engineering notes, architecture guides, and digital product insights from the AP Technologies team.',
  path: '/blog',
});

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
