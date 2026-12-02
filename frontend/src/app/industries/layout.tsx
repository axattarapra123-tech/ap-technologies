import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Industries We Serve | AP Technologies',
  description: 'Software solutions for startups, healthcare platforms, real estate, fintech, SaaS, and growing enterprises across global markets.',
  path: '/industries',
});

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
