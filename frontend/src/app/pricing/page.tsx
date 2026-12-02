'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Bot,
  Check,
  Cloud,
  Gauge,
  Globe,
  RefreshCw,
  SearchCode,
  Shield,
  ShoppingBag,
} from 'lucide-react';
import { api } from '@/lib/api';
import { BorderBeam } from '@/components/ui/border-beam';

const FALLBACK_PRICING = [
  {
    name: 'Starter Website',
    price: '₹14,999',
    billing: 'One-time',
    features: JSON.stringify([
      'Custom UI Landing Page',
      'Mobile Responsive Design',
      'Basic SEO Meta Configuration',
      'Contact Inquiry Form',
      '1 Month Support',
    ]),
    popular: false,
  },
  {
    name: 'Business Website',
    price: '₹29,999',
    billing: 'One-time',
    features: JSON.stringify([
      'Multi-page Corporate Website',
      'Integrated Admin Dashboard (CMS)',
      'Prisma/SQLite Database Setup',
      'Full Google SEO Optimizations',
      'Razorpay/Stripe Integrations',
      '3 Months Dedicated Support',
    ]),
    popular: true,
  },
  {
    name: 'Enterprise Solution',
    price: 'Starting from ₹79,999',
    billing: 'One-time',
    features: JSON.stringify([
      'Custom SaaS/CRM Application',
      'Multi-tenant Isolation Architecture',
      'AI Integrations & Chatbots',
      'Cloud Deployment Setup (AWS/Railway)',
      'Unlimited Database Scales',
      '1 Year Priority SLA Support',
    ]),
    popular: false,
  },
];

const ADDONS = [
  {
    name: 'Website Maintenance',
    price: 'Starting at ₹2,999/month',
    desc: 'Ongoing optimization backups and minor layout amendments.',
    icon: Shield,
  },
  {
    name: 'SEO Services',
    price: 'Starting at ₹9,999/month',
    desc: 'On-page structure schema edits and dynamic search rank indexing.',
    icon: SearchCode,
  },
  {
    name: 'Website Redesign',
    price: 'Starting at ₹19,999',
    desc: 'Legacy modernization to responsive Next.js 15 environments.',
    icon: RefreshCw,
  },
  {
    name: 'AI Chatbot Integration',
    price: 'Starting at ₹14,999',
    desc: 'Custom conversational workflows linking vectors to LLMs.',
    icon: Bot,
  },
  {
    name: 'Cloud Hosting Setup',
    price: 'Starting at ₹4,999',
    desc: 'High-availability deployment configurations on cloud platforms.',
    icon: Cloud,
  },
  {
    name: 'Domain & Business Email Setup',
    price: 'Starting at ₹1,999',
    desc: 'Secure Google Workspace records and domain registration parameters.',
    icon: Globe,
  },
  {
    name: 'E-commerce Features',
    price: 'Starting at ₹24,999',
    desc: 'Direct payment integrations, catalog grids, and order databases.',
    icon: ShoppingBag,
  },
  {
    name: 'Performance Optimization',
    price: 'Starting at ₹5,999',
    desc: 'Core Web Vitals tuning to lock 95+ Lighthouse audits.',
    icon: Gauge,
  },
];

export default function PricingPage() {
  const [pricing, setPricing] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPricing() {
      try {
        const data = await api.get('/public/pricing');
        setPricing(Array.isArray(data) && data.length ? data : FALLBACK_PRICING);
      } catch {
        setPricing(FALLBACK_PRICING);
      } finally {
        setLoading(false);
      }
    }
    loadPricing();
  }, []);

  return (
    <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-6 py-12 z-10">
      {/* Pricing Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          Scope Options
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Transparent Packages
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          No hidden fees or surprise markups. Clear project scoping in Indian Rupees (₹) built around sprint milestones.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3].map((n) => (
            <div key={n} className="glass rounded-3xl p-8 h-[380px] border border-white/5" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {pricing.map((p, idx) => {
            const features = JSON.parse(p.features || '[]');
            let buttonText = 'Get Started';
            let planSlug = 'starter';
            if (p.name.includes('Business') || idx === 1) {
              buttonText = 'Start Your Project';
              planSlug = 'business';
            }
            if (p.name.includes('Enterprise') || idx === 2) {
              buttonText = 'Request a Quote';
              planSlug = 'enterprise';
            }

            return (
              <div
                key={idx}
                className={`glass-card p-8 rounded-3xl flex flex-col justify-between border relative overflow-hidden ${
                  p.popular
                    ? 'border-[#00f0ff]/35 shadow-[0_0_25px_rgba(0,240,255,0.08)] bg-[#0c0e14]'
                    : 'border-white/5'
                }`}
              >
                {p.popular && (
                  <>
                    <BorderBeam size={200} duration={8} colorFrom="#0052ff" colorTo="#00f0ff" />
                    <span className="absolute top-3.5 right-4.5 bg-[#00f0ff] text-black text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md z-10">
                      Most Popular
                    </span>
                  </>
                )}
                <div className="relative z-10">
                  <h4 className="text-lg font-bold text-white uppercase tracking-wide mb-2 font-display">
                    {p.name}
                  </h4>
                  <div className="flex flex-wrap items-baseline gap-1.5 mb-6">
                    <span className="text-2xl md:text-3xl font-black text-white font-display">{p.price}</span>
                    <span className="text-white/40 text-[10px] uppercase font-bold tracking-wider">
                      / {p.billing}
                    </span>
                  </div>

                  <ul className="space-y-3 text-white/65 text-[11.5px] mb-8 border-t border-white/5 pt-6 font-light">
                    {features.map((f: string, fIdx: number) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#00f0ff] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/contact?plan=${planSlug}`}
                  className={`relative z-10 w-full text-center block text-[10px] uppercase font-bold tracking-wider py-3.5 rounded-xl transition-all cursor-pointer ${
                    p.popular
                      ? 'bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white shadow-[0_0_15px_rgba(0,82,255,0.2)] hover:shadow-[0_0_25px_rgba(0,240,255,0.4)]'
                      : 'border border-white/10 hover:border-[#00f0ff]/40 text-white hover:bg-white/[0.04]'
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
      <p className="text-center text-white/45 text-[11.5px] max-w-2xl mx-auto mb-24 leading-relaxed font-light">
        Every project is unique. Final pricing depends on project scope, features, integrations, and timeline. Contact AP Technologies for a free consultation and a custom quote.
      </p>

      {/* Add-on Services Grid */}
      <div className="mb-24">
        <h2 className="text-xl md:text-2xl font-bold font-display text-white uppercase text-center mb-10 tracking-wide">
          Add-on Engineering Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ADDONS.map((addon, idx) => {
            const Icon = addon.icon;
            return (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl border border-white/8 flex flex-col justify-between hover:border-[#00f0ff]/30 transition-all"
              >
                <div>
                  <div className="p-2.5 rounded-xl bg-[#0052ff]/12 border border-[#00f0ff]/15 text-[#00f0ff] w-fit mb-4">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1.5 font-display">
                    {addon.name}
                  </h4>
                  <p className="text-white/45 text-[10.5px] leading-relaxed font-light mb-4">{addon.desc}</p>
                </div>
                <span className="text-[10px] font-bold text-[#00f0ff] uppercase tracking-wider block">
                  {addon.price}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pricing Scoping Help Notice */}
      <div className="glass rounded-3xl p-8 sm:p-10 border border-white/10 text-center max-w-3xl mx-auto relative overflow-hidden">
        <BorderBeam size={180} duration={10} colorFrom="#0052ff" colorTo="#00f0ff" />
        <div className="relative z-10">
          <h3 className="text-lg font-bold text-white uppercase mb-2 tracking-wide font-display">
            Need a custom enterprise scope?
          </h3>
          <p className="text-white/55 text-[11.5px] leading-relaxed max-w-md mx-auto mb-6">
            If you need custom API integrations, multi-tenant SaaS architectures, or AI automation workflows, book a free consultation directly.
          </p>
          <Link
            href="/contact"
            className="text-[10px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white px-7 py-3 rounded-xl hover:opacity-95 transition-all inline-block cursor-pointer"
          >
            Request Scoping Call
          </Link>
        </div>
      </div>
    </div>
  );
}
