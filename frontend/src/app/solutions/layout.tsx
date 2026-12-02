import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Solutions | AP Technologies',
  description: 'Custom web engineering, cloud-native APIs, SaaS product architecture, and AI integration solutions tailored to your business.',
  path: '/solutions',
});

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
