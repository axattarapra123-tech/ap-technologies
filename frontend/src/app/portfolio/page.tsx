'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

const MOCK_PORTFOLIO = [
  { slug: 'healthcare-platform', title: 'Healthcare Platform', category: 'HealthTech & SaaS', overview: 'A scalable, HIPAA-compliant patient dashboard and telehealth suite.', technologies: 'React, Next.js, Node.js, Express, PostgreSQL' },
  { slug: 'restaurant-website', title: 'Restaurant Website', category: 'E-Commerce', overview: 'Interactive menu showcases, gift card sales, and bookings.', technologies: 'Next.js, Tailwind, Stripe, Node.js' },
  { slug: 'gym-management', title: 'Gym Management', category: 'Management Systems', overview: 'Membership records, automated invoicing schedules, and trainer logs.', technologies: 'TypeScript, React, Node.js, PostgreSQL' },
  { slug: 'school-portal', title: 'School Portal', category: 'EdTech', overview: 'Student class evaluations, assignment files vaults, and billing indexes.', technologies: 'Next.js, Express.js, PostgreSQL, Cloudinary' },
  { slug: 'real-estate-platform', title: 'Real Estate Platform', category: 'PropTech', overview: 'Premium geolocation home filters mapping agent properties.', technologies: 'React, Next.js, Node.js, PostgreSQL, Mapbox' },
  { slug: 'travel-website', title: 'Travel Website', category: 'Creative Portfolio', overview: 'Itinerary builders, ticket reservation portals, and review grids.', technologies: 'TypeScript, Next.js, Framer Motion, Express' },
  { slug: 'construction-company', title: 'Construction Company', category: 'Corporate Websites', overview: 'Engineering project visual portfolio with bids files downloads.', technologies: 'Next.js, Tailwind v4, Framer Motion, Cloudinary' },
  { slug: 'architecture-studio', title: 'Architecture Studio', category: 'Design & Portfolio', overview: 'Bespeaking horizontal scrolling layout with canvas hover zooms.', technologies: 'React, Next.js, GSAP, Tailwind v4, Framer Motion' },
  { slug: 'medical-reminder-system', title: 'Medical Reminder System', category: 'HealthTech & SaaS', overview: 'SMS cron scheduler alerting prescription dosages for clinical tests.', technologies: 'Node.js, Express, SQLite, Prisma, Twilio' },
  { slug: 'fashion-brand', title: 'Fashion Brand', category: 'E-Commerce', overview: 'Luxury mobile-first catalog displaying swift sliding checkouts.', technologies: 'Next.js, React 19, Tailwind v4, Stripe, Node.js' },
  { slug: 'photography-portfolio', title: 'Photography Portfolio', category: 'Creative Portfolio', overview: 'High-res horizontal media galleries utilizing CDN caching.', technologies: 'Next.js, Cloudinary API, Tailwind CSS' },
  { slug: 'finance-dashboard', title: 'Finance Dashboard', category: 'FinTech', overview: 'Budgets tracking charts graphing ledger currencies and crypto assets.', technologies: 'React, Next.js, Recharts, Tailwind CSS v4' },
  { slug: 'law-firm-website', title: 'Law Firm Website', category: 'Corporate Websites', overview: 'Legal scheduling portal hosting encrypted client files intake vaults.', technologies: 'TypeScript, Next.js, Node.js, Express, JWT' },
  { slug: 'saas-crm', title: 'SaaS CRM', category: 'HealthTech & SaaS', overview: 'Sales pipeline boards and email follow-up cron charts.', technologies: 'Next.js 15, Node.js, Prisma, PostgreSQL' },
  { slug: 'inventory-management', title: 'Inventory Management', category: 'Management Systems', overview: 'SKUs tracking counters sending notifications when thresholds drop.', technologies: 'React, Express.js, Prisma, SQLite, Node.js' }
];

export default function PortfolioPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    async function loadPortfolio() {
      try {
        const data = await api.get('/public/portfolio');
        setProjects(data.length ? data : MOCK_PORTFOLIO);
      } catch (err) {
        setProjects(MOCK_PORTFOLIO);
      } finally {
        setLoading(false);
      }
    }
    loadPortfolio();
  }, []);

  const categories = ['All', 'HealthTech & SaaS', 'E-Commerce', 'Management Systems', 'EdTech', 'PropTech', 'Corporate Websites', 'Creative Portfolio', 'Design & Portfolio', 'FinTech'];

  const filteredProjects = projects.filter((p) => {
    if (activeCategory === 'All') return true;
    return p.category === activeCategory;
  });

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 z-10">
      
      {/* Portfolio Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          Case Studies Catalog
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Our Project Portfolios
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          Review our 15 placeholder case studies showcasing robust full-stack software development across multiple business domains.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2.5 justify-center mb-12 max-w-4xl mx-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4.5 py-2.5 rounded-xl text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white shadow-[0_0_15px_rgba(0,82,255,0.25)]'
                : 'bg-white/3 border border-white/5 text-white/50 hover:text-white hover:bg-white/6'
            }`}
          >
            {cat.replace(' & ', ' / ')}
          </button>
        ))}
      </div>

      {/* Projects Catalog Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="glass rounded-3xl p-8 h-[290px] border border-white/5"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p) => (
            <div
              key={p.slug}
              className="glass-card p-8 rounded-3xl border border-white/5 flex flex-col justify-between min-h-[310px]"
            >
              <div>
                <span className="text-[#00f0ff] text-[9px] font-bold font-display uppercase tracking-wider block mb-2">
                  {p.category}
                </span>
                <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3 font-display">
                  {p.title}
                </h3>
                <p className="text-white/40 text-[11px] leading-relaxed mb-6 font-light">
                  {p.overview}
                </p>
              </div>

              <div>
                <div className="text-[9px] text-[#00f0ff]/60 font-mono mb-5 leading-normal">
                  {p.technologies}
                </div>
                <Link
                  href={`/portfolio/${p.slug}`}
                  className="text-[10px] uppercase font-bold tracking-wider text-white hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5"
                >
                  Read Case Study
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
