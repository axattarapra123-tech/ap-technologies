import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Admin | AP Technologies',
  description: 'AP Technologies administrative console.',
  path: '/admin',
  noIndex: true,
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
