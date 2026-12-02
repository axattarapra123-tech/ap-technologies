import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Architecture Studio Demo | AP Technologies',
  description: 'Interactive luxury architecture showcase UI demonstration by AP Technologies.',
  path: '/demo/architecture',
});

export default function DemoArchitectureLayout({ children }: { children: React.ReactNode }) {
  return children;
}
