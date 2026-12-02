import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const readableTitle = slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return createPageMetadata({
    title: `${readableTitle} | Blog | AP Technologies`,
    description: `Read ${readableTitle} on the AP Technologies engineering blog.`,
    path: `/blog/${slug}`,
  });
}

export default function BlogSlugLayout({ children }: { children: React.ReactNode }) {
  return children;
}
