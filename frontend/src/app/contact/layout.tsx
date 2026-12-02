import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Contact Us | AP Technologies',
  description: 'Start a project with AP Technologies. Request a free consultation, technical scoping roadmap, and custom quote.',
  path: '/contact',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
