'use client';

import { useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Link000 } from '@/components/ui/skiper-ui/skiper40';
import { Mail, MapPin, Phone } from 'lucide-react';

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
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
        
        {/* Bio column */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="AP Technologies Logo"
              className="w-10 h-10 rounded-full border border-white/10 filter drop-shadow-[0_0_8px_rgba(0,240,255,0.15)]"
            />
            <div>
              <span className="text-[13px] font-display font-black tracking-[0.2em] text-white uppercase block">
                AP Technologies
              </span>
              <span className="text-[9px] text-[#00f0ff]/80 uppercase tracking-[0.18em]">
                Rajkot, Gujarat • Global Delivery
              </span>
            </div>
          </div>
          <p className="text-white/50 leading-relaxed max-w-sm text-[11px]">
            Building powerful, secure, fast, and beautiful digital solutions. We help startups, SMEs, and enterprise brands engineer products that deliver measurable growth.
          </p>

          {/* Direct Contact Snippets */}
          <div className="flex flex-col gap-1.5 text-[11px] text-white/55">
            <a href="mailto:aptechnolgies@gmail.com" className="inline-flex items-center gap-2 hover:text-[#00f0ff] transition-colors w-fit">
              <Mail className="w-3.5 h-3.5 text-[#00f0ff]" />
              aptechnolgies@gmail.com
            </a>
            <a href="tel:+919723690712" className="inline-flex items-center gap-2 hover:text-[#00f0ff] transition-colors w-fit">
              <Phone className="w-3.5 h-3.5 text-[#00f0ff]" />
              +91 97236 90712
            </a>
            <span className="inline-flex items-center gap-2 text-white/45">
              <MapPin className="w-3.5 h-3.5 text-[#00f0ff]" />
              Rajkot, Gujarat, India
            </span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3 mt-1">
            <a
              href="https://www.linkedin.com/in/akshat-tarapra-645a45294"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AP Technologies LinkedIn"
              className="p-2.5 rounded-xl bg-white/[0.03] border border-white/8 text-white/60 hover:text-[#00f0ff] hover:border-[#00f0ff]/35 hover:bg-[#00f0ff]/5 transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href="https://github.com/axattarapra123-tech"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AP Technologies GitHub"
              className="p-2.5 rounded-xl bg-white/[0.03] border border-white/8 text-white/60 hover:text-[#00f0ff] hover:border-[#00f0ff]/35 hover:bg-[#00f0ff]/5 transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AP Technologies Instagram"
              className="p-2.5 rounded-xl bg-white/[0.03] border border-white/8 text-white/60 hover:text-[#00f0ff] hover:border-[#00f0ff]/35 hover:bg-[#00f0ff]/5 transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AP Technologies Facebook"
              className="p-2.5 rounded-xl bg-white/[0.03] border border-white/8 text-white/60 hover:text-[#00f0ff] hover:border-[#00f0ff]/35 hover:bg-[#00f0ff]/5 transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h6 className="text-[10px] font-bold font-display uppercase tracking-[0.2em] text-white mb-4">Services</h6>
          <ul className="space-y-2.5 text-white/50 text-[11px]">
            <li><Link000 href="/services#saas-development" className="hover:text-[#00f0ff] transition-colors w-fit">SaaS Development</Link000></li>
            <li><Link000 href="/services#nextjs-development" className="hover:text-[#00f0ff] transition-colors w-fit">Next.js Web Apps</Link000></li>
            <li><Link000 href="/services#ai-integration" className="hover:text-[#00f0ff] transition-colors w-fit">AI &amp; LLM Integration</Link000></li>
            <li><Link000 href="/services#custom-crm" className="hover:text-[#00f0ff] transition-colors w-fit">Custom ERP &amp; CRM</Link000></li>
            <li><Link000 href="/services#e-commerce-development" className="hover:text-[#00f0ff] transition-colors w-fit">E-Commerce Shops</Link000></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h6 className="text-[10px] font-bold font-display uppercase tracking-[0.2em] text-white mb-4">Resources</h6>
          <ul className="space-y-2.5 text-white/50 text-[11px]">
            <li><Link000 href="/about" className="hover:text-[#00f0ff] transition-colors w-fit">About Company</Link000></li>
            <li><Link000 href="/portfolio" className="hover:text-[#00f0ff] transition-colors w-fit">Case Studies</Link000></li>
            <li><Link000 href="/process" className="hover:text-[#00f0ff] transition-colors w-fit">Our Process</Link000></li>
            <li><Link000 href="/pricing" className="hover:text-[#00f0ff] transition-colors w-fit">Pricing Tiers</Link000></li>
            <li><Link000 href="/careers" className="hover:text-[#00f0ff] transition-colors w-fit">Job Openings</Link000></li>
            <li><Link000 href="/faq" className="hover:text-[#00f0ff] transition-colors w-fit">FAQs</Link000></li>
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
              aria-label="Email address for newsletter"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="bg-white/5 border border-white/8 px-3 py-2.5 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#00f0ff]/50 text-xs transition-colors"
              required
              disabled={status === 'loading'}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="bg-gradient-to-r from-[#0052ff] to-[#00f0ff] hover:opacity-95 text-white py-2.5 rounded-xl font-bold uppercase tracking-wider text-[9px] cursor-pointer transition-all shadow-[0_0_15px_rgba(0,82,255,0.2)]"
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
            </button>
            {status === 'success' && <span className="text-emerald-400 text-[10px]">Successfully subscribed!</span>}
            {status === 'error' && <span className="text-rose-400 text-[10px]">Could not subscribe right now. Please try again.</span>}
          </form>
        </div>

      </div>

      {/* Bottom Legal bar */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-[10px]">
        <span className="text-center md:text-left">
          © {new Date().getFullYear()} AP Technologies. All rights reserved. Building digital solutions that drive growth.
        </span>
        <div className="flex flex-wrap justify-center gap-6">
          <Link href="/privacy" className="hover:text-[#00f0ff] transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-[#00f0ff] transition-colors">Terms of Service</Link>
          <button
            onClick={() => {
              localStorage.removeItem('cookie-consent-accepted');
              window.location.reload();
            }}
            className="hover:text-[#00f0ff] transition-colors cursor-pointer bg-transparent border-none p-0 text-[10px] uppercase font-bold tracking-wider"
          >
            Cookie Preferences
          </button>
        </div>
      </div>
    </footer>
  );
}
