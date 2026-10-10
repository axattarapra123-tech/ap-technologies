'use client';

import Link from 'next/link';

export default function IndustriesPage() {
  const industriesList = [
    { title: 'HealthTech & SaaS', tag: 'HIPAA Shielding', desc: 'Telehealth video pipelines, secure patient EHR dashboards, and medical reminder cron alerts.' },
    { title: 'PropTech & Real Estate', tag: 'Geographical Maps', desc: 'Property listing catalog networks, interactive geolocation search grids, and agent booking portals.' },
    { title: 'FinTech & Ledgering', tag: 'Stripe Integrations', desc: 'Secure asset graphing panels, cryptographic metrics charts, and subscription billing checkouts.' },
    { title: 'EdTech & Learning', tag: 'PDF uploads', desc: 'Student evaluations indices, teacher calendars grids, and digital grading systems.' },
    { title: 'E-Commerce & Retail', tag: 'Fast conversion', desc: 'Responsive shop templates, sliding cart drawers, Apple Pay systems, and stock warehouses controls.' },
    { title: 'Corporate & Hospitality', tag: 'Strict SLA', desc: 'Law firm intake grids, hotel rooms inventories, and restaurant direct ordering ticket pipelines.' }
  ];

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 z-10">
      
      {/* Industries Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          Markets We Serve
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Sectors & Industries
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          We engineer custom software compliant with the specific security and operational guidelines of your industry.
        </p>
      </div>

      {/* Industries Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        {industriesList.map((ind, idx) => (
          <div key={idx} className="glass-card p-8 rounded-3xl border border-white/5 flex flex-col justify-between min-h-[220px]">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">{ind.title}</h3>
                <span className="bg-white/5 border border-white/5 px-2.5 py-0.5 rounded text-[8px] font-mono text-white/40 uppercase">
                  {ind.tag}
                </span>
              </div>
              <p className="text-white/50 text-[11px] leading-relaxed font-light font-sans">
                {ind.desc}
              </p>
            </div>
            <Link
              href="/contact"
              className="text-[9px] uppercase font-bold tracking-widest text-[#00f0ff] hover:text-white transition-colors block mt-6 flex items-center gap-1.5"
            >
              Discuss Scoping Requirements
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
}
