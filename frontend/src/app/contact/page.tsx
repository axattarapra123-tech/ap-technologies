'use client';

import { useState } from 'react';
import { api } from '@/lib/api';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    service: 'SaaS Development',
    budget: '$10,000 - $20,000'
  });
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const budgetOptions = [
    'Under $5,000',
    '$5,000 - $10,000',
    '$10,000 - $20,000',
    '$25,000+'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('loading');
    try {
      await api.post('/public/contact', formData);
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
        service: 'SaaS Development',
        budget: '$10,000 - $20,000'
      });
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 z-10">
      
      {/* Contact Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          Project Scoping Desk
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Start Your Project
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          Fill out our intake form to get a detailed technical proposal, layout diagrams, and scoping milestones.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Coordinates */}
        <div className="lg:col-span-5 space-y-8">
          <div className="glass p-8 rounded-3xl border border-white/5 space-y-6">
            <h3 className="text-lg font-bold font-display uppercase tracking-wide text-white">AP Coordinates</h3>
            
            <div className="space-y-4 text-xs font-light text-white/60">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/3 rounded-xl border border-white/5 text-[#00f0ff]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-white/30 font-bold mb-0.5">Contact Email</p>
                  <a href="mailto:aptechnolgies@gmail.com" className="hover:text-white transition-colors">aptechnolgies@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/3 rounded-xl border border-white/5 text-[#00f0ff]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-white/30 font-bold mb-0.5">Direct Line</p>
                  <a href="tel:+919723690712" className="hover:text-white transition-colors">+91 97236 90712</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/3 rounded-xl border border-white/5 text-[#00f0ff]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-white/30 font-bold mb-0.5">Headquarters</p>
                  <span>Rajkot, Gujarat, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Google Map Mockup Frame */}
          <div className="glass p-5 rounded-3xl border border-white/5 h-[230px] flex flex-col justify-between relative overflow-hidden bg-[#0a0a0a] select-none">
            <div className="absolute top-[20%] right-[10%] w-[150px] h-[150px] rounded-full bg-[#0052ff]/5 blur-[55px] pointer-events-none z-0"></div>
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <span className="text-[10px] text-white/70 font-display font-bold uppercase tracking-wider">AP HQ Location Map</span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <div className="text-center py-6">
                <span className="text-[9px] text-[#00f0ff] font-mono tracking-widest uppercase block mb-1">GPS Coordinates System</span>
                <span className="text-[11px] text-white/40">42.3601° N, 71.0942° W</span>
              </div>
              <div className="text-[9px] text-white/30 text-center uppercase tracking-wide">
                Map View Optimized for speed. Core web vitals compliant.
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Scoping Form */}
        <div className="lg:col-span-7">
          <div className="glass p-8 rounded-3xl border border-white/8">
            <h3 className="text-lg font-bold font-display uppercase tracking-wide text-white mb-6">Scope Project Form</h3>

            <form onSubmit={handleSubmit} className="space-y-5 text-xs font-light">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Your Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Alex Thompson"
                    className="w-full bg-white/5 border border-white/5 px-3.5 py-3.5 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                    required
                    disabled={status === 'loading'}
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="alex@company.com"
                    className="w-full bg-white/5 border border-white/5 px-3.5 py-3.5 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                    required
                    disabled={status === 'loading'}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Phone Number (Optional)</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+1 (555) 019-2834"
                    className="w-full bg-white/5 border border-white/5 px-3.5 py-3.5 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                    disabled={status === 'loading'}
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Company / Agency (Optional)</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                    placeholder="Initech Corporation"
                    className="w-full bg-white/5 border border-white/5 px-3.5 py-3.5 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                    disabled={status === 'loading'}
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Service Interest</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData(prev => ({ ...prev, service: e.target.value }))}
                  className="w-full bg-white/5 border border-white/5 px-3.5 py-3.5 rounded-xl text-white focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                  disabled={status === 'loading'}
                >
                  <option value="SaaS Development" className="bg-[#050505] text-white">SaaS Platform Development</option>
                  <option value="Custom CRM/ERP" className="bg-[#050505] text-white">Custom ERP or CRM Build</option>
                  <option value="Next.js Web App" className="bg-[#050505] text-white">Next.js 15 Corporate Web App</option>
                  <option value="AI Integration" className="bg-[#050505] text-white">AI or Large Language Model integration</option>
                  <option value="E-Commerce Shops" className="bg-[#050505] text-white">E-Commerce & Stripe Processing</option>
                  <option value="Website Redesign" className="bg-[#050505] text-white">Legacy Redesign Scoping</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-2.5">Estimated Scoping Budget</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {budgetOptions.map((opt) => {
                    const isSelected = formData.budget === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, budget: opt }))}
                        className={`py-2 rounded-xl text-[10px] uppercase font-bold tracking-wider transition-all border cursor-pointer ${
                          isSelected
                            ? 'bg-[#00f0ff]/10 text-[#00f0ff] border-[#00f0ff]/30'
                            : 'bg-white/3 border-white/5 text-white/50 hover:text-white hover:border-white/12'
                        }`}
                        disabled={status === 'loading'}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Project Brief / Scoping Notes</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="Outline the critical databases relationships, layouts configurations, and API structures you seek..."
                  rows={5}
                  className="w-full bg-white/5 border border-white/5 px-3.5 py-3.5 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#00f0ff]/50 transition-colors resize-none"
                  required
                  disabled={status === 'loading'}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full text-center block text-[10.5px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white py-3.5 rounded-xl cursor-pointer"
              >
                {status === 'loading' ? 'Sending project Scoping...' : 'Submit Scoping Scoping'}
              </button>

              {status === 'success' && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-center text-[10.5px] font-medium leading-relaxed animate-in fade-in duration-200">
                  ✔ Intake form received. A senior full-stack architect will email you within 12 hours.
                </div>
              )}
              {status === 'error' && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-center text-[10.5px] font-medium leading-relaxed animate-in fade-in duration-200">
                  ❌ Error submitting inquiry. Please try again.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

    </div>
  );
}
