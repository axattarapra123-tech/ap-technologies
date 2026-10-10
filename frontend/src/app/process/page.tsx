'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ProcessPage() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { num: '01', title: 'Discovery', tagline: 'Objective Alignment', desc: 'We schedule project scoping calls to outline your core business ideas, target audience personas, and delivery objectives. We define features checklists and establish primary database models.' },
    { num: '02', title: 'Research', tagline: 'Feasibility Study', desc: 'Our team scans competing products, reviews API documentations, conducts architectural feasibility studies, and selects specific security setups.' },
    { num: '03', title: 'Planning', tagline: 'Technical Blueprinting', desc: 'We map system architectures, compile Prisma database relationships diagrams, design database schemas, and outline sprints delivery timelines.' },
    { num: '04', title: 'Wireframing', tagline: 'UX Navigation Blueprint', desc: 'We draft low-fidelity user flow diagrams detailing navigation routes, click paths, button ripples hooks, and screen logic.' },
    { num: '05', title: 'UI Design', tagline: 'High-Aesthetic Prototyping', desc: 'We design high-fidelity Figma dashboards, layouts grids, and custom icons matching modern luxury dark aesthetics.' },
    { num: '06', title: 'Development', tagline: 'Hardened Programming', desc: 'We write modular React components in Next.js 15, connect Express API controllers, and push prisma schemas to our SQLite/Postgres DB.' },
    { num: '07', title: 'Testing', tagline: 'Visual & Load Checks', desc: 'We audit pages using Google Lighthouse to secure 95+ score thresholds, verify XSS inputs sanitation, and validate cross-browser CSS grids.' },
    { num: '08', title: 'Deployment', tagline: 'Production Server Launch', desc: 'We register docker container files, configure Railway or Vercel servers, bind SSL encryption certificates, and hook automated git CI/CD updates.' },
    { num: '09', title: 'Support', tagline: 'Weekly Audits & SLA', desc: 'We maintain active cron monitors, perform regular backups, update library packages, and apply minor text enhancements.' }
  ];

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 z-10">
      
      {/* Process Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          Standardized Workflow
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Our Development Process
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          We divide execution cycles into clear segments, preventing development delays and matching specs to the letter.
        </p>
      </div>

      {/* Main Process Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-start">
        
        {/* Left: Interactive vertical steps list */}
        <div className="lg:col-span-6 space-y-3">
          {steps.map((s, idx) => {
            const isSelected = activeStep === idx;
            return (
              <div
                key={s.num}
                onClick={() => setActiveStep(idx)}
                className={`glass p-5 rounded-2xl border transition-all duration-350 cursor-pointer flex justify-between items-center ${
                  isSelected
                    ? 'border-[#00f0ff]/30 bg-white/4 shadow-[0_0_15px_rgba(0,240,255,0.04)]'
                    : 'border-white/5 hover:border-white/10 bg-white/1'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`text-[10px] font-bold font-display px-2.5 py-1 rounded-lg ${
                    isSelected ? 'bg-[#00f0ff] text-black' : 'bg-white/5 text-white/50'
                  }`}>
                    {s.num}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-white tracking-wide">{s.title}</h4>
                    <p className="text-[9px] text-white/30 uppercase mt-0.5">{s.tagline}</p>
                  </div>
                </div>
                <svg className={`w-4 h-4 text-white/40 transform transition-transform duration-200 ${isSelected ? 'rotate-90 text-[#00f0ff]' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            );
          })}
        </div>

        {/* Right: Step Detailed visual display card */}
        <div className="lg:col-span-6">
          <div className="glass p-8 md:p-12 rounded-3xl border border-white/8 sticky top-28 bg-[#090909]">
            <div className="absolute top-[20%] right-[10%] w-[200px] h-[200px] rounded-full bg-[#0052ff]/5 blur-[60px] pointer-events-none z-0"></div>
            
            <div className="relative z-10 flex flex-col justify-between h-full space-y-8">
              <div>
                <span className="text-[#00f0ff] text-[10px] font-mono tracking-widest uppercase block mb-2">
                  Workflow Phase Details
                </span>
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-5xl font-black text-white/20 font-display select-none">
                    {steps[activeStep].num}
                  </span>
                  <h3 className="text-2xl font-bold text-white uppercase tracking-wider font-display">
                    {steps[activeStep].title}
                  </h3>
                </div>
                <p className="text-[10px] text-[#00f0ff] uppercase tracking-widest font-bold mb-4">
                  {steps[activeStep].tagline}
                </p>
                <p className="text-white/60 text-[12px] leading-relaxed font-light font-sans">
                  {steps[activeStep].desc}
                </p>
              </div>

              <div className="border-t border-white/5 pt-6 flex justify-between items-center text-[10px] uppercase font-bold text-white/40">
                <span>Phase execution verified</span>
                <span className="text-emerald-500 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Active check
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
