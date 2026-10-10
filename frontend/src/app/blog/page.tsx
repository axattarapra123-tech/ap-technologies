'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

const MOCK_BLOGS = [
  { slug: 'nextjs-15-tailwind-v4-guide', title: 'Why Next.js 15 & Tailwind CSS v4 are the Future of Web Apps', excerpt: 'An in-depth look at how Tailwind CSS v4 and Next.js 15 are reshaping high-end frontend development.', category: 'Frontend', readTime: '5 min read', createdAt: '2026-07-26T12:00:00Z' },
  { slug: 'building-secure-enterprise-apis', title: 'Security Best Practices: Safeguarding Express Backends from Vulnerabilities', excerpt: 'Essential guidelines for securing Express REST endpoints, covering Helmet configurations, JWT validation, and input sanitization.', category: 'Backend Security', readTime: '8 min read', createdAt: '2026-07-25T14:30:00Z' }
];

export default function BlogPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchVal, setSearchVal] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    async function loadBlogs() {
      try {
        const data = await api.get('/public/blogs');
        setBlogs(data.length ? data : MOCK_BLOGS);
      } catch (err) {
        setBlogs(MOCK_BLOGS);
      } finally {
        setLoading(false);
      }
    }
    loadBlogs();
  }, []);

  const categories = ['All', 'Frontend', 'Backend Security', 'Product Scoping', 'Case Studies'];

  const filteredBlogs = blogs.filter((b) => {
    const matchesSearch = b.title.toLowerCase().includes(searchVal.toLowerCase()) || 
                          b.excerpt.toLowerCase().includes(searchVal.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 z-10">
      
      {/* Blog Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          AP Technologies Insights
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Technology & Design Digest
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          Senior perspective on full-stack system architecture, interactive animations, and database configurations.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="max-w-xl mx-auto mb-12 flex flex-col gap-4">
        <input
          type="text"
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          placeholder="Search articles..."
          className="w-full bg-white/5 border border-white/5 px-4 py-3 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#00f0ff]/50 text-xs transition-colors"
        />

        <div className="flex flex-wrap gap-2.5 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white shadow-[0_0_12px_rgba(0,82,255,0.2)]'
                  : 'bg-white/3 border border-white/5 text-white/50 hover:text-white hover:bg-white/6'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blogs list */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
          {[1, 2].map((n) => (
            <div key={n} className="glass rounded-3xl p-8 h-[220px] border border-white/5"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBlogs.map((b) => (
            <div
              key={b.slug}
              className="glass-card p-8 rounded-3xl border border-white/5 flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[#00f0ff] text-[9px] font-bold font-display uppercase tracking-wider">
                    {b.category}
                  </span>
                  <span className="text-white/30 text-[9px] font-mono">
                    {b.readTime}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3 font-display leading-tight">
                  {b.title}
                </h3>
                <p className="text-white/50 text-[11px] leading-relaxed mb-6 font-light">
                  {b.excerpt}
                </p>
              </div>

              <div className="flex justify-between items-center border-t border-white/5 pt-4">
                <span className="text-[10px] text-white/30 font-mono">
                  {new Date(b.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                </span>
                <Link
                  href={`/blog/${b.slug}`}
                  className="text-[10px] uppercase font-bold tracking-wider text-white hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5"
                >
                  Read Article
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
          {filteredBlogs.length === 0 && (
            <div className="col-span-2 text-center text-white/40 text-xs py-12">
              No articles matching your search criteria.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
