import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Frequently Asked Questions | AP Technologies',
  description: 'Answers to common questions about project timelines, INR pricing, source code ownership, and post-launch maintenance at AP Technologies.',
  path: '/faq',
});

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
