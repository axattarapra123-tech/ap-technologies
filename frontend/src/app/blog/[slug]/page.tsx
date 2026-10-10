'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

const MOCK_BLOGS = [
  { slug: 'nextjs-15-tailwind-v4-guide', title: 'Why Next.js 15 & Tailwind CSS v4 are the Future of Web Apps', content: '<p>The landscape of web development shifts rapidly. With the release of Next.js 15 and Tailwind CSS v4, building premium user interfaces has become faster and more integrated than ever.</p><h3>The Power of Tailwind CSS v4</h3><p>Tailwind CSS v4 introduces a fully custom rust-based parser that executes build steps in milliseconds. It eliminates configuration bloat, allowing developers to import theme rules directly in CSS stylesheets.</p><h3>Next.js 15 Server-Components</h3><p>By default, Server Components execute on the server. This cuts down bundle sizes on the frontend, yielding instant Core Web Vital indicators and high Lighthouse scores.</p>', category: 'Frontend', readTime: '5 min read', createdAt: '2026-07-26T12:00:00Z' },
  { slug: 'building-secure-enterprise-apis', title: 'Security Best Practices: Safeguarding Express Backends from Vulnerabilities', content: '<p>Security is not an afterthought; it is a core architecture design criteria. When writing Express Node backends, you must shield routes against SQL Injection, XSS, CSRF, and rate abuse.</p><h3>Defending Against Inputs Attacks</h3><p>We use Prisma to ensure all database transactions utilize parameterized commands, making SQL injection impossible. For input sanitization, we filter parameter lists to remove scripts elements before they trigger evaluations.</p>', category: 'Backend Security', readTime: '8 min read', createdAt: '2026-07-25T14:30:00Z' }
];

export default function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const [blog, setBlog] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBlog() {
      try {
        const data = await api.get(`/public/blogs/${resolvedParams.slug}`);
        setBlog(data);
      } catch (err) {
        const match = MOCK_BLOGS.find(b => b.slug === resolvedParams.slug);
        if (match) {
          setBlog(match);
        } else {
          setBlog({
            title: resolvedParams.slug.replace(/-/g, ' ').toUpperCase(),
            category: 'Insight',
            readTime: '4 min read',
            createdAt: new Date().toISOString(),
            content: '<p>This article content is loaded dynamically. To configure your blogs dashboard write files, access the administrator portal and create a database entry.</p>'
          });
        }
      } finally {
        setLoading(false);
      }
    }
    loadBlog();
  }, [resolvedParams.slug]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 animate-pulse">
        <div className="w-24 h-4 bg-white/10 rounded-md mb-4"></div>
        <div className="w-2/3 h-10 bg-white/10 rounded-md mb-8"></div>
        <div className="h-60 bg-white/5 rounded-2xl"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Article Not Found</h2>
        <Link href="/blog" className="text-[#00f0ff] uppercase text-xs tracking-wider">Back to Blog</Link>
      </div>
    );
  }

  return (
    <article className="relative w-full max-w-3xl mx-auto px-6 py-12 z-10">
      
      {/* Back to list */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-white/50 hover:text-[#00f0ff] uppercase text-[10px] tracking-wider mb-8 transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Articles
      </Link>

      {/* Metadata */}
      <div className="flex justify-between items-center mb-4 text-[10px] uppercase font-bold text-white/40">
        <span className="text-[#00f0ff] tracking-[0.2em] font-display">
          {blog.category}
        </span>
        <div className="flex items-center gap-4">
          <span>{blog.readTime}</span>
          <span>{new Date(blog.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
        </div>
      </div>

      <h1 className="text-3xl md:text-5xl font-black font-display text-white uppercase tracking-tight mb-8 leading-tight">
        {blog.title}
      </h1>

      {/* Renders content HTML text */}
      <div
        className="prose prose-invert max-w-none text-[13px] md:text-sm font-light leading-relaxed text-white/70 space-y-6 border-t border-white/5 pt-8"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

    </article>
  );
}
