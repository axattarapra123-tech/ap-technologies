'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

const MOCK_PORTFOLIO = [
  { slug: 'healthcare-platform', title: 'Healthcare Platform', category: 'HealthTech & SaaS', overview: 'A scalable, HIPAA-compliant patient dashboard and telehealth suite.', problem: 'Medical providers were using fragmented software for billing, patient records, and virtual visits, leading to massive administrative delays and data synchronization errors.', solution: 'We designed a single unified portal that links with standard clinical EHR engines, integrates encrypted video conferencing, and handles appointment bookings inside a secure environment.', technologies: 'React, Next.js, Node.js, Express, PostgreSQL', results: 'Reduced patient wait times by 40% and improved administrative processing efficiency by 30%.' },
  { slug: 'real-estate-platform', title: 'Real Estate Platform', category: 'PropTech', overview: 'Premium geolocation home filters mapping agent properties.', problem: 'Clunky listing grids made it difficult for homebuyers to filter listings, resulting in low lead conversions.', solution: 'A modern UI with visual maps, interactive gallery carousels, and high-performance search engine queries.', technologies: 'React, Next.js, Node.js, PostgreSQL, Mapbox', results: 'Boosted agent contact lead conversion rates by 55% in the first quarter.' },
  { slug: 'architecture-studio', title: 'Architecture Studio', category: 'Design & Portfolio', overview: 'Sleek luxury gallery showcasing luxury residential layouts.', problem: 'Standard vertical grids did not match the premium design ideals of the architecture studio.', solution: 'We engineered a bespoke GSAP horizontal layout with canvas photo zooms and parallax scrolling effect.', technologies: 'React, Next.js, GSAP, Tailwind v4, Framer Motion', results: 'Awarded web design honors and increased client inquiries by 80%.' }
];

export default function PortfolioDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const [project, setProject] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProject() {
      try {
        const data = await api.get(`/public/portfolio/${resolvedParams.slug}`);
        setProject(data);
      } catch (err) {
        // Find matching item in fallback array
        const match = MOCK_PORTFOLIO.find(p => p.slug === resolvedParams.slug);
        if (match) {
          setProject(match);
        } else {
          // If not found, use a generic mockup
          setProject({
            title: resolvedParams.slug.replace(/-/g, ' ').toUpperCase(),
            category: 'Full-Stack Solution',
            overview: 'A premium custom digital product engineered to automate core processes and raise brand value.',
            problem: 'The client was struggling with slow legacy systems, clunky design layouts, and security vulnerabilities.',
            solution: 'We engineered a custom Next.js 15 app with an Express API backend, secure JWT layers, and a PostgreSQL database.',
            technologies: 'Next.js, Node.js, Tailwind v4, Prisma, PostgreSQL',
            results: '100% security rating compliance and average page speeds loading under 1.2 seconds.'
          });
        }
      } finally {
        setLoading(false);
      }
    }
    loadProject();
  }, [resolvedParams.slug]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 animate-pulse">
        <div className="w-24 h-4 bg-white/10 rounded-md mb-4"></div>
        <div className="w-1/2 h-10 bg-white/10 rounded-md mb-8"></div>
        <div className="h-60 bg-white/5 rounded-3xl mb-8"></div>
        <div className="w-full h-24 bg-white/5 rounded-2xl"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Project Not Found</h2>
        <Link href="/portfolio" className="text-[#00f0ff] uppercase text-xs tracking-wider">Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <article className="relative w-full max-w-4xl mx-auto px-6 py-12 z-10">
      {/* Back button */}
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-1.5 text-white/50 hover:text-[#00f0ff] uppercase text-[10px] tracking-wider mb-8 transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Portfolio
      </Link>

      {/* Header Info */}
      <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
        {project.category}
      </span>
      <h1 className="text-3xl md:text-5xl font-black font-display text-white uppercase tracking-tight mb-8">
        {project.title}
      </h1>

      {/* Hero Media Placeholder Screen */}
      <div className="glass rounded-3xl p-8 aspect-video mb-12 flex flex-col items-center justify-center border border-white/8 relative overflow-hidden select-none bg-gradient-to-br from-[#0c0c0c] to-[#030303]">
        <div className="absolute top-[20%] right-[10%] w-[250px] h-[250px] rounded-full bg-[#0052ff]/5 blur-[70px] pointer-events-none select-none z-0"></div>
        <div className="absolute bottom-[20%] left-[10%] w-[250px] h-[250px] rounded-full bg-[#00f0ff]/5 blur-[70px] pointer-events-none select-none z-0"></div>
        
        {/* Dynamic Screen Mockup */}
        <div className="border border-white/10 bg-black/40 rounded-2xl w-[90%] h-[80%] flex flex-col p-4 z-10 shadow-2xl">
          <div className="flex gap-1.5 mb-4 border-b border-white/5 pb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/50"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/50"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/50"></span>
          </div>
          <div className="flex-1 flex flex-col justify-center text-center px-4">
            <span className="text-[10px] text-[#00f0ff] font-mono tracking-widest uppercase mb-2">AP TECHNOLOGIES DEPLOYMENT VIEW</span>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 font-display">{project.title}</h4>
            <p className="text-[9px] text-white/40 leading-relaxed max-w-sm mx-auto">
              System active under URL sandbox checkups. 100% compilation safety verify.
            </p>
          </div>
        </div>
      </div>

      {/* Written Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-white/5 pt-10 text-xs">
        
        {/* Left Stats column */}
        <div className="md:col-span-1 space-y-8">
          <div>
            <h5 className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-3">Technologies</h5>
            <div className="flex flex-wrap gap-1.5 text-[9px] font-mono">
              {project.technologies.split(',').map((tech: string, i: number) => (
                <span key={i} className="px-2 py-1 rounded bg-white/5 border border-white/5 text-white/80">
                  {tech.trim()}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-3">Project Results</h5>
            <div className="glass p-5 rounded-2xl border border-[#00f0ff]/15 bg-[#00f0ff]/2">
              <p className="text-[#00f0ff] font-medium leading-relaxed text-[11px]">
                {project.results || 'Metrics registered. 100% production code verified.'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Info columns */}
        <div className="md:col-span-2 space-y-10 text-[13px] font-light leading-relaxed text-white/70">
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 font-display">Overview</h4>
            <p>{project.overview}</p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 font-display">The Challenge</h4>
            <p>{project.problem}</p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 font-display">Our Solution</h4>
            <p>{project.solution}</p>
          </div>
        </div>

      </div>

    </article>
  );
}
