import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Engineering Process | AP Technologies',
  description: 'How AP Technologies designs, architects, tests, and ships reliable digital products through structured weekly sprints.',
  path: '/process',
});

export default function ProcessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
