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
    title: `${readableTitle} | Case Study | AP Technologies`,
    description: `Case study architecture and engineering overview for ${readableTitle} by AP Technologies.`,
    path: `/portfolio/${slug}`,
  });
}

export default function PortfolioSlugLayout({ children }: { children: React.ReactNode }) {
  return children;
}
