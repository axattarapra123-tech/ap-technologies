import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Careers | AP Technologies',
  description: 'Join AP Technologies — explore open engineering and UI/UX roles for remote and hybrid builders.',
  path: '/careers',
});

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
