'use client';

import Link from 'next/link';

export default function SolutionsPage() {
  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 z-10">
      
      {/* Solutions Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          Tailored System Fits
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Architectural Solutions
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          We configure bespoke software stacks engineered specifically around your organizational scale and transaction pipelines.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        
        {/* Startups */}
        <div className="glass-card p-8 rounded-3xl flex flex-col justify-between min-h-[360px]">
          <div>
            <span className="text-[#00f0ff] text-[10px] font-bold font-display uppercase tracking-widest block mb-4">
              01 / Startup Scopes
            </span>
            <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-4 font-display">
              MVP & Prototype Speed
            </h3>
            <p className="text-white/50 text-[11px] leading-relaxed mb-6 font-light">
              Built for rapid market feedback. We focus on launching highly optimized landing pages, user signups, payment checkouts, and clean dashboard widgets so you can secure capital immediately.
            </p>
            <ul className="space-y-2 text-[10px] text-white/40 font-light">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0052ff]"></span>
                Rapid Next.js Prototyping
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0052ff]"></span>
                Stripe Subscription Setup
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0052ff]"></span>
                Analytics Tracking triggers
              </li>
            </ul>
          </div>
          <Link href="/contact" className="mt-8 text-center block text-[10px] uppercase font-bold tracking-wider border border-white/10 hover:border-white/20 py-3 rounded-xl hover:bg-white/3 transition-all cursor-pointer">
            Deploy Startup MVP
          </Link>
        </div>

        {/* SMEs */}
        <div className="glass-card p-8 rounded-3xl flex flex-col justify-between min-h-[360px] border-[#00f0ff]/20 bg-[#0d0d0d]">
          <div>
            <span className="text-[#00f0ff] text-[10px] font-bold font-display uppercase tracking-widest block mb-4">
              02 / SME Solutions
            </span>
            <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-4 font-display">
              Automation & Custom ERP
            </h3>
            <p className="text-white/50 text-[11px] leading-relaxed mb-6 font-light">
              Built to optimize existing teams. We develop custom ERP systems, real-time inventory boards, hotel/restaurant booking schedulers, and CRM leads routers to cut operational delays.
            </p>
            <ul className="space-y-2 text-[10px] text-white/40 font-light">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]"></span>
                Centralized Databases
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]"></span>
                Automated cron reporting
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]"></span>
                API integrations (Twilio, Maps)
              </li>
            </ul>
          </div>
          <Link href="/contact" className="mt-8 text-center block text-[10px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white py-3.5 rounded-xl shadow-[0_0_15px_rgba(0,82,255,0.2)] transition-all cursor-pointer">
            Build Custom ERP
          </Link>
        </div>

        {/* Enterprise */}
        <div className="glass-card p-8 rounded-3xl flex flex-col justify-between min-h-[360px]">
          <div>
            <span className="text-[#00f0ff] text-[10px] font-bold font-display uppercase tracking-widest block mb-4">
              03 / Enterprise Systems
            </span>
            <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-4 font-display">
              Scalable SaaS Multi-Tenancy
            </h3>
            <p className="text-white/50 text-[11px] leading-relaxed mb-6 font-light">
              Built for security and compliance. We construct multi-tenant systems, vector databases for custom AI chatbot queries, and high-availability AWS container setups with strict SLAs.
            </p>
            <ul className="space-y-2 text-[10px] text-white/40 font-light">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0052ff]"></span>
                Tenant Isolation structures
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0052ff]"></span>
                Encrypted File Storage
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0052ff]"></span>
                Lighthouse 95+ performance
              </li>
            </ul>
          </div>
          <Link href="/contact" className="mt-8 text-center block text-[10px] uppercase font-bold tracking-wider border border-white/10 hover:border-white/20 py-3 rounded-xl hover:bg-white/3 transition-all cursor-pointer">
            Configure Enterprise stack
          </Link>
        </div>

      </div>

    </div>
  );
}
