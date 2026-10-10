'use client';

import { useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    try {
      await api.post('/public/contact', {
        name: 'Newsletter Subscriber',
        email: email,
        message: 'User subscribed to the AP Technologies weekly newsletter updates.',
        service: 'Newsletter Signup',
        budget: 'Not Specified',
      });
      setStatus('success');
      setEmail('');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <footer className="border-t border-white/5 bg-[#030303] pt-16 pb-8 text-xs relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
        
        {/* Bio column */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="AP Technologies Logo"
              className="w-10 h-10 rounded-full border border-white/10 filter drop-shadow-[0_0_8px_rgba(0,240,255,0.15)]"
            />
            <span className="text-[13px] font-display font-black tracking-[0.2em] text-white uppercase">
              AP Technologies
            </span>
          </div>
          <p className="text-white/50 leading-relaxed max-w-sm text-[11px]">
            Building powerful, secure, fast, and beautiful digital solutions. We help startups, SMEs, and enterprise brands engineer products that deliver measurable growth.
          </p>
          <div className="flex gap-4 mt-2">
            {/* Social Icons */}
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#00f0ff] transition-colors">LinkedIn</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#00f0ff] transition-colors">GitHub</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#00f0ff] transition-colors">Instagram</a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#00f0ff] transition-colors">Facebook</a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h6 className="text-[10px] font-bold font-display uppercase tracking-[0.2em] text-white mb-4">Services</h6>
          <ul className="space-y-2.5 text-white/50 text-[11px]">
            <li><Link href="/services#saas-development" className="hover:text-[#00f0ff] transition-colors">SaaS Development</Link></li>
            <li><Link href="/services#nextjs-development" className="hover:text-[#00f0ff] transition-colors">Next.js Web Apps</Link></li>
            <li><Link href="/services#ai-integration" className="hover:text-[#00f0ff] transition-colors">AI & LLM Integration</Link></li>
            <li><Link href="/services#custom-crm" className="hover:text-[#00f0ff] transition-colors">Custom ERP & CRM</Link></li>
            <li><Link href="/services#e-commerce-development" className="hover:text-[#00f0ff] transition-colors">E-Commerce Shops</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h6 className="text-[10px] font-bold font-display uppercase tracking-[0.2em] text-white mb-4">Resources</h6>
          <ul className="space-y-2.5 text-white/50 text-[11px]">
            <li><Link href="/about" className="hover:text-[#00f0ff] transition-colors">About Company</Link></li>
            <li><Link href="/process" className="hover:text-[#00f0ff] transition-colors">Our Process</Link></li>
            <li><Link href="/pricing" className="hover:text-[#00f0ff] transition-colors">Pricing Tiers</Link></li>
            <li><Link href="/careers" className="hover:text-[#00f0ff] transition-colors">Job Openings</Link></li>
            <li><Link href="/faq" className="hover:text-[#00f0ff] transition-colors">FAQs</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-4">
          <h6 className="text-[10px] font-bold font-display uppercase tracking-[0.2em] text-white mb-1">Newsletter</h6>
          <p className="text-white/50 text-[10px] leading-relaxed">
            Subscribe to our weekly design and technology digest.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#00f0ff]/50 text-xs transition-colors"
              required
              disabled={status === 'loading'}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="bg-[#0052ff] hover:bg-[#0047dd] text-white py-2 rounded-xl font-bold uppercase tracking-wider text-[9px] cursor-pointer transition-colors"
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
            </button>
            {status === 'success' && <span className="text-emerald-500 text-[10px]">Successfully subscribed!</span>}
            {status === 'error' && <span className="text-rose-500 text-[10px]">An error occurred. Try again.</span>}
          </form>
        </div>

      </div>

      {/* Bottom Legal bar */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-[10px]">
        <span>
          © {new Date().getFullYear()} AP Technologies. All rights reserved. Building digital solutions that drive growth.
        </span>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-[#00f0ff] transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-[#00f0ff] transition-colors">Terms of Service</Link>
          <button onClick={() => { localStorage.removeItem('cookie-consent-accepted'); window.location.reload(); }} className="hover:text-[#00f0ff] transition-colors cursor-pointer bg-transparent border-none p-0 text-[10px] uppercase font-bold tracking-wider">Cookie Preferences</button>
        </div>
      </div>
    </footer>
  );
}
