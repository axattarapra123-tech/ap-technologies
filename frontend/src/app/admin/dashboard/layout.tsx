import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Admin Dashboard | AP Technologies',
  description: 'AP Technologies administrative dashboard.',
  path: '/admin/dashboard',
  noIndex: true,
});

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
