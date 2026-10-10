'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

const FALLBACK_PRICING = [
  { name: 'Starter Website', price: '₹14,999', billing: 'One-time', features: JSON.stringify(['Custom UI Landing Page', 'Mobile Responsive design', 'Basic SEO Meta Configuration', 'Contact Inquiry Form', '1 Month Support']), popular: false },
  { name: 'Business Website', price: '₹29,999', billing: 'One-time', features: JSON.stringify(['Multi-page Corporate Website', 'Integrated Admin Dashboard (CMS)', 'Prisma/SQLite Database Setup', 'Full Google SEO Optimizations', 'Razorpay/Stripe Integrations', '3 Months Dedicated Support']), popular: true },
  { name: 'Enterprise Solution', price: 'Starting from ₹79,999', billing: 'One-time', features: JSON.stringify(['Custom SaaS/CRM Application', 'Multi-tenant Isolation Architecture', 'AI Integrations & Chatbots', 'Cloud deployment setup (AWS/Vercel)', 'Unlimited Database Scales', '1 Year Priority SLA Support']), popular: false },
];

export default function PricingPage() {
  const [pricing, setPricing] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPricing() {
      try {
        const data = await api.get('/public/pricing');
        setPricing(data.length ? data : FALLBACK_PRICING);
      } catch (err) {
        setPricing(FALLBACK_PRICING);
      } finally {
        setLoading(false);
      }
    }
    loadPricing();
  }, []);

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 z-10">
      
      {/* Pricing Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          Scope Options
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Transparent Packages
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          No hidden fees or monthly markups. We charge clear project scoping costs configured around delivery sprints.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3].map((n) => (
            <div key={n} className="glass rounded-3xl p-8 h-[380px] border border-white/5"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {pricing.map((p, idx) => {
            const features = JSON.parse(p.features || '[]');
            
            // Map unique buttons text matching the plan names
            let buttonText = 'Get Started';
            if (p.name.includes('Business') || idx === 1) buttonText = 'Start Your Project';
            if (p.name.includes('Enterprise') || idx === 2) buttonText = 'Request a Quote';

            return (
              <div
                key={idx}
                className={`glass-card p-8 rounded-3xl flex flex-col justify-between border relative overflow-hidden ${
                  p.popular ? 'border-[#00f0ff]/30 shadow-[0_0_20px_rgba(0,240,255,0.05)] bg-[#0d0d0d]' : 'border-white/5'
                }`}
              >
                {p.popular && (
                  <span className="absolute top-3.5 right-4.5 bg-[#00f0ff] text-black text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md">
                    Most Popular
                  </span>
                )}
                <div>
                  <h4 className="text-lg font-bold text-white uppercase tracking-wide mb-2 font-display">{p.name}</h4>
                  <div className="flex items-baseline gap-1.5 mb-6">
                    <span className="text-2xl md:text-3xl font-black text-white font-display">{p.price}</span>
                    <span className="text-white/40 text-[10px] uppercase font-bold tracking-wider">/ {p.billing}</span>
                  </div>

                  <ul className="space-y-3 text-white/60 text-[11.5px] mb-8 border-t border-white/5 pt-6 font-light">
                    {features.map((f: string, fIdx: number) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <svg className="w-3.5 h-3.5 text-[#00f0ff] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className={`w-full text-center block text-[10px] uppercase font-bold tracking-wider py-3.5 rounded-xl transition-all cursor-pointer ${
                    p.popular
                      ? 'bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white shadow-[0_0_15px_rgba(0,82,255,0.2)]'
                      : 'border border-white/10 hover:border-white/30 text-white hover:bg-white/3'
                  }`}
                >
                  {buttonText}
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {/* Scoping Clarification Note */}
      <p className="text-center text-white/40 text-[11px] max-w-2xl mx-auto mb-24 leading-relaxed font-light">
        "Every project is unique. Final pricing depends on project scope, features, integrations, and timeline. Contact AP Technologies for a free consultation and a custom quote."
      </p>

      {/* Add-on Services Grid */}
      <div className="mb-24">
        <h2 className="text-xl md:text-2xl font-bold font-display text-white uppercase text-center mb-10 tracking-wide">
          Add-on Engineering Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Website Maintenance', price: 'Starting at ₹2,999/month', desc: 'Ongoing optimization backups and minor layout amendments.' },
            { name: 'SEO Services', price: 'Starting at ₹9,999/month', desc: 'On-page structure schema edits and dynamic search rank indexing.' },
            { name: 'Website Redesign', price: 'Starting at ₹19,999', desc: 'Legacy modernization to responsive Next.js 15 environments.' },
            { name: 'AI Chatbot Integration', price: 'Starting at ₹14,999', desc: 'Custom conversational workflows linking vectors to LLMs.' },
            { name: 'Cloud Hosting Setup', price: 'Starting at ₹4,999', desc: 'High-availability deployment configurations in Vercel/Railway.' },
            { name: 'Domain & Business Email Setup', price: 'Starting at ₹1,999', desc: 'Secure Google Workspace records and domain registration parameters.' },
            { name: 'E-commerce Features', price: 'Starting at ₹24,999', desc: 'Direct Stripe integrations, catalog grids, and orders databases.' },
            { name: 'Performance Optimization', price: 'Starting at ₹5,999', desc: 'Core web vitals scaling to lock 95+ Lighthouse audits.' }
          ].map((addon, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between hover:border-white/10 transition-all">
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1.5 font-display">{addon.name}</h4>
                <p className="text-white/40 text-[10px] leading-relaxed font-light mb-4">{addon.desc}</p>
              </div>
              <span className="text-[10px] font-bold text-[#00f0ff] uppercase tracking-wider block">{addon.price}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Scoping Help Notice */}
      <div className="glass rounded-3xl p-8 border border-white/8 text-center max-w-3xl mx-auto">
        <h3 className="text-lg font-bold text-white uppercase mb-2 tracking-wide font-display">Need a custom enterprise scope?</h3>
        <p className="text-white/50 text-[11px] leading-relaxed max-w-md mx-auto mb-6">
          If you have custom databases API integrations, multi-tenant specifications, or custom AI prompt setups, contact our engineering lead.
        </p>
        <Link
          href="/contact"
          className="text-[9px] uppercase font-bold tracking-wider bg-white text-black px-6 py-2.5 rounded-xl hover:bg-white/90 transition-all inline-block cursor-pointer"
        >
          Request Scoping Call
        </Link>
      </div>

    </div>
  );
}
