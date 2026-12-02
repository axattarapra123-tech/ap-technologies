import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Aawas Demo | AP Technologies',
  description: 'Interactive real estate and residential architecture UI demonstration by AP Technologies.',
  path: '/demo/aawas',
});

export default function DemoAawasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
