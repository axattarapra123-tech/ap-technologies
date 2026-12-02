'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Globe } from 'lucide-react';
import { api } from '@/lib/api';
import { Link000 } from '@/components/ui/skiper-ui/skiper40';

const MOCK_PORTFOLIO = [
  { slug: 'healthcare-platform', title: 'Healthcare Platform', category: 'HealthTech & SaaS', overview: 'A scalable, HIPAA-compliant patient dashboard and telehealth suite.', technologies: 'React, Next.js, Node.js, Express, PostgreSQL' },
  { slug: 'restaurant-website', title: 'Restaurant Website', category: 'E-Commerce', overview: 'Interactive menu showcases, gift card sales, and table bookings.', technologies: 'Next.js, Tailwind, Stripe, Node.js' },
  { slug: 'gym-management', title: 'Gym Management', category: 'Management Systems', overview: 'Membership records, automated invoicing schedules, and trainer logs.', technologies: 'TypeScript, React, Node.js, PostgreSQL' },
  { slug: 'school-portal', title: 'School Portal', category: 'EdTech', overview: 'Student class evaluations, assignment vaults, and billing indexes.', technologies: 'Next.js, Express.js, PostgreSQL, Cloudinary' },
  { slug: 'real-estate-platform', title: 'Real Estate Platform', category: 'PropTech', overview: 'Premium geolocation home filters mapping agent properties.', technologies: 'React, Next.js, Node.js, PostgreSQL, Mapbox' },
  { slug: 'travel-website', title: 'Travel Website', category: 'Creative Portfolio', overview: 'Itinerary builders, ticket reservation portals, and review grids.', technologies: 'TypeScript, Next.js, Framer Motion, Express' },
  { slug: 'construction-company', title: 'Construction Company', category: 'Corporate Websites', overview: 'Engineering project visual portfolio with tender bid downloads.', technologies: 'Next.js, Tailwind v4, Framer Motion, Cloudinary' },
  { slug: 'architecture-studio', title: 'Architecture Studio', category: 'Design & Portfolio', overview: 'Bespoke kinetic scrolling showcase with spatial hover zooms.', technologies: 'React, Next.js, GSAP, Tailwind v4, Framer Motion' },
  { slug: 'medical-reminder-system', title: 'Medical Reminder System', category: 'HealthTech & SaaS', overview: 'Automated SMS scheduler alerting prescription dosages for clinics.', technologies: 'Node.js, Express, SQLite, Prisma, Twilio' },
  { slug: 'fashion-brand', title: 'Fashion Brand', category: 'E-Commerce', overview: 'Luxury mobile-first catalog displaying swift sliding checkouts.', technologies: 'Next.js, React 19, Tailwind v4, Stripe, Node.js' },
  { slug: 'photography-portfolio', title: 'Photography Portfolio', category: 'Creative Portfolio', overview: 'High-res media galleries utilizing global edge CDN caching.', technologies: 'Next.js, Cloudinary API, Tailwind CSS' },
  { slug: 'finance-dashboard', title: 'Finance Dashboard', category: 'FinTech', overview: 'Real-time budget tracking charts graphing ledgers and assets.', technologies: 'React, Next.js, Recharts, Tailwind CSS v4' },
  { slug: 'law-firm-website', title: 'Law Firm Website', category: 'Corporate Websites', overview: 'Legal scheduling portal hosting encrypted client file intake vaults.', technologies: 'TypeScript, Next.js, Node.js, Express, JWT' },
  { slug: 'saas-crm', title: 'SaaS CRM', category: 'HealthTech & SaaS', overview: 'Sales pipeline Kanban boards and automated email follow-up workflows.', technologies: 'Next.js 15, Node.js, Prisma, PostgreSQL' },
  { slug: 'inventory-management', title: 'Inventory Management', category: 'Management Systems', overview: 'SKU tracking counters sending low-stock alerts automatically.', technologies: 'React, Express.js, Prisma, SQLite, Node.js' },
];

function MiniPortfolioPreview({ slug, category }: { slug: string; category: string }) {
  return (
    <div className="relative h-36 w-full rounded-2xl border border-white/10 bg-[#070910] overflow-hidden mb-5 p-3 flex flex-col justify-between select-none group-hover:border-[#00f0ff]/35 transition-colors">
      <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#0052ff]/20 blur-xl pointer-events-none" />
      <div className="flex items-center justify-between border-b border-white/5 pb-2 relative z-10">
        <div className="flex gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400/70" />
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400/70" />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/70" />
        </div>
        <span className="text-[8px] font-mono text-white/35 truncate max-w-[140px]">{slug}.app</span>
        <span className="text-[7px] uppercase font-bold text-[#00f0ff]">{category.split(' ')[0]}</span>
      </div>

      <div className="grid grid-cols-3 gap-2 flex-1 pt-2.5 relative z-10">
        <div className="col-span-2 rounded-lg bg-white/[0.03] border border-white/5 p-2 flex flex-col justify-between">
          <div className="h-2 w-14 rounded bg-[#00f0ff]/40" />
          <div className="flex items-end gap-1 h-10">
            {[45, 70, 55, 90, 65, 85].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-t bg-gradient-to-t from-[#0052ff]/50 to-[#00f0ff]/75"
              />
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-white/[0.03] border border-white/5 p-2 flex flex-col justify-between">
          <div className="h-2 w-full rounded bg-white/15" />
          <div className="h-5 rounded bg-[#0052ff]/25 border border-[#00f0ff]/20" />
          <div className="h-2 w-2/3 rounded bg-white/10" />
        </div>
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    async function loadPortfolio() {
      try {
        const data = await api.get('/public/portfolio');
        setProjects(Array.isArray(data) && data.length ? data : MOCK_PORTFOLIO);
      } catch {
        setProjects(MOCK_PORTFOLIO);
      } finally {
        setLoading(false);
      }
    }
    loadPortfolio();
  }, []);

  const categories = [
    'All',
    'HealthTech & SaaS',
    'E-Commerce',
    'Management Systems',
    'EdTech',
    'PropTech',
    'Corporate Websites',
    'Creative Portfolio',
    'Design & Portfolio',
    'FinTech',
  ];

  const filteredProjects = projects.filter((p) => {
    if (activeCategory === 'All') return true;
    return p.category === activeCategory;
  });

  return (
    <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-6 py-12 z-10">
      {/* Portfolio Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          Case Studies Catalog
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Our Project Portfolios
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          Explore 15 architectural concept blueprints showcasing full-stack product engineering across high-growth industries.
        </p>
      </div>

      {/* Live Concept Demos Highlight */}
      <div className="glass rounded-2xl p-5 border border-white/8 mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#0052ff]/15 border border-[#00f0ff]/20 text-[#00f0ff]">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Interactive Live Concept Demos</h4>
            <p className="text-[11px] text-white/50">Click any live demo to preview animations and UI responsiveness.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/demo/aawas" className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-[#00f0ff]/10 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-white/80 hover:text-[#00f0ff] transition-all">
            Aawas 3D Elevation ↗
          </Link>
          <Link href="/demo/architecture" className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-[#00f0ff]/10 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-white/80 hover:text-[#00f0ff] transition-all">
            Architecture Studio ↗
          </Link>
          <Link href="/demo/cafe" className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-[#00f0ff]/10 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-white/80 hover:text-[#00f0ff] transition-all">
            Luxury Cafe ↗
          </Link>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 justify-center mb-12 max-w-4xl mx-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white shadow-[0_0_15px_rgba(0,82,255,0.25)]'
                : 'bg-white/[0.03] border border-white/8 text-white/55 hover:text-white hover:bg-white/[0.07]'
            }`}
          >
            {cat.replace(' & ', ' / ')}
          </button>
        ))}
      </div>

      {/* Projects Catalog Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="glass rounded-3xl p-8 h-[340px] border border-white/5" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p) => (
            <div
              key={p.slug}
              className="glass-card p-6 sm:p-7 rounded-3xl border border-white/8 flex flex-col justify-between min-h-[360px] group"
            >
              <div>
                <MiniPortfolioPreview slug={p.slug} category={p.category} />
                <span className="text-[#00f0ff] text-[9px] font-bold font-display uppercase tracking-wider block mb-2">
                  {p.category}
                </span>
                <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-2.5 font-display">
                  {p.title}
                </h3>
                <p className="text-white/50 text-[11.5px] leading-relaxed mb-5 font-light">{p.overview}</p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {(p.technologies || '')
                    .split(',')
                    .slice(0, 4)
                    .map((tech: string, idx: number) => (
                      <span
                        key={idx}
                        className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/5 text-[#00f0ff]/80"
                      >
                        {tech.trim()}
                      </span>
                    ))}
                </div>
                <Link000
                  href={`/portfolio/${p.slug}`}
                  className="text-[10px] uppercase font-bold tracking-wider text-white hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5 pb-0.5"
                >
                  View Case Study
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link000>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
