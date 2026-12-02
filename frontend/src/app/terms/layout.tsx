import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Terms & Conditions | AP Technologies',
  description: 'Terms of engagement, intellectual property ownership, and service terms for AP Technologies.',
  path: '/terms',
});

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
