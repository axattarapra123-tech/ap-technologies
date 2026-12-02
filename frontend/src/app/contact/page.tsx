'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { api } from '@/lib/api';
import { BorderBeam } from '@/components/ui/border-beam';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    service: 'SaaS Development',
    budget: '₹30,000 - ₹75,000',
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const plan = new URLSearchParams(window.location.search).get('plan')?.toLowerCase();
    if (!plan) return;
    if (plan.includes('starter')) {
      setFormData((prev) => ({ ...prev, service: 'Business Website', budget: '₹15,000 - ₹30,000' }));
    } else if (plan.includes('business')) {
      setFormData((prev) => ({ ...prev, service: 'Business Website', budget: '₹30,000 - ₹75,000' }));
    } else if (plan.includes('enterprise')) {
      setFormData((prev) => ({ ...prev, service: 'SaaS Development', budget: '₹75,000 - ₹1,50,000' }));
    }
  }, []);

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [validationError, setValidationError] = useState('');

  const budgetOptions = [
    '₹15,000 - ₹30,000',
    '₹30,000 - ₹75,000',
    '₹75,000 - ₹1,50,000',
    '₹1,50,000+',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (formData.name.trim().length < 2) {
      setValidationError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setValidationError('Please enter a valid email address.');
      return;
    }
    if (formData.message.trim().length < 10) {
      setValidationError('Please share at least a brief overview (10+ characters) of your project.');
      return;
    }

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
        budget: '₹30,000 - ₹75,000',
      });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-6 py-12 z-10">
      {/* Contact Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          Project Scoping Desk
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Start Your Project
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          Fill out our project intake form to receive a tailored technical proposal, architecture roadmap, and custom quote directly from our engineering team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Coordinates & Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass p-7 sm:p-8 rounded-3xl border border-white/8 space-y-6">
            <h3 className="text-lg font-bold font-display uppercase tracking-wide text-white">
              AP Technologies HQ
            </h3>

            <div className="space-y-4 text-xs font-light text-white/65">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 bg-white/[0.04] rounded-xl border border-white/8 text-[#00f0ff] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9px] uppercase tracking-widest text-white/35 font-bold mb-0.5">
                    Contact Email
                  </p>
                  <a
                    href="mailto:aptechnolgies@gmail.com"
                    className="hover:text-[#00f0ff] transition-colors break-all"
                  >
                    aptechnolgies@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="p-2.5 bg-white/[0.04] rounded-xl border border-white/8 text-[#00f0ff] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-white/35 font-bold mb-0.5">
                    Direct Line / WhatsApp
                  </p>
                  <a href="tel:+919723690712" className="hover:text-[#00f0ff] transition-colors">
                    +91 97236 90712
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="p-2.5 bg-white/[0.04] rounded-xl border border-white/8 text-[#00f0ff] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-white/35 font-bold mb-0.5">
                    Headquarters
                  </p>
                  <span>Rajkot, Gujarat, India</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/5 flex flex-wrap gap-3">
              <a
                href="https://wa.me/919723690712?text=Hello%20AP%20Technologies,%20I%20would%20like%20to%20book%20a%20free%20consultation!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2.5 px-4 rounded-xl bg-[#25D366]/15 border border-[#25D366]/35 text-[#25D366] hover:bg-[#25D366] hover:text-white text-[10px] font-bold uppercase tracking-wider transition-all"
              >
                WhatsApp Chat ↗
              </a>
              <a
                href="tel:+919723690712"
                className="flex-1 text-center py-2.5 px-4 rounded-xl bg-[#0052ff]/15 border border-[#00f0ff]/30 text-[#00f0ff] hover:bg-[#0052ff] hover:text-white text-[10px] font-bold uppercase tracking-wider transition-all"
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Rajkot HQ Map Card */}
          <div className="glass p-5 rounded-3xl border border-white/8 h-[250px] flex flex-col justify-between relative overflow-hidden bg-[#080a0f]">
            <div className="flex justify-between items-center border-b border-white/5 pb-3 relative z-10">
              <span className="text-[10px] text-white/75 font-display font-bold uppercase tracking-wider">
                Rajkot, Gujarat • Studio Location
              </span>
              <span className="inline-flex items-center gap-1.5 text-[9px] text-emerald-400 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Active
              </span>
            </div>

            <div className="relative flex-1 my-3 rounded-2xl overflow-hidden border border-white/10 bg-[#05070c] flex flex-col items-center justify-center text-center px-4">
              <div className="bg-grid-glow opacity-60" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-9 h-9 rounded-full bg-[#0052ff]/20 border border-[#00f0ff]/50 flex items-center justify-center text-[#00f0ff] mb-2 shadow-[0_0_20px_rgba(0,240,255,0.25)]">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-[10px] text-[#00f0ff] font-mono tracking-widest uppercase block mb-0.5">
                  22.3039° N, 70.8022° E
                </span>
                <span className="text-xs font-semibold text-white">Rajkot, Gujarat, India</span>
                <a
                  href="https://maps.google.com/?q=Rajkot,Gujarat,India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 text-[9px] uppercase font-bold tracking-wider text-white/60 hover:text-[#00f0ff] underline underline-offset-4 transition-colors"
                >
                  Open in Google Maps ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Scoping Form */}
        <div className="lg:col-span-7">
          <div className="glass p-7 sm:p-9 rounded-3xl border border-white/10 relative overflow-hidden">
            <BorderBeam size={220} duration={12} colorFrom="#0052ff" colorTo="#00f0ff" />

            <div className="relative z-10">
              <h3 className="text-lg font-bold font-display uppercase tracking-wide text-white mb-6">
                Project Inquiry Form
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5 text-xs font-light" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="text-[10px] text-white/50 uppercase tracking-wider block mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Rohan Patel"
                      className="w-full bg-white/5 border border-white/8 px-3.5 py-3.5 rounded-xl text-white placeholder-white/25 focus:outline-none focus:border-[#00f0ff]/60 transition-colors"
                      required
                      disabled={status === 'loading'}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="text-[10px] text-white/50 uppercase tracking-wider block mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="you@company.com"
                      className="w-full bg-white/5 border border-white/8 px-3.5 py-3.5 rounded-xl text-white placeholder-white/25 focus:outline-none focus:border-[#00f0ff]/60 transition-colors"
                      required
                      disabled={status === 'loading'}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="text-[10px] text-white/50 uppercase tracking-wider block mb-1.5">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="+91 98765 43210"
                      className="w-full bg-white/5 border border-white/8 px-3.5 py-3.5 rounded-xl text-white placeholder-white/25 focus:outline-none focus:border-[#00f0ff]/60 transition-colors"
                      disabled={status === 'loading'}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-company" className="text-[10px] text-white/50 uppercase tracking-wider block mb-1.5">
                      Company / Brand (Optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
                      placeholder="Your Company Name"
                      className="w-full bg-white/5 border border-white/8 px-3.5 py-3.5 rounded-xl text-white placeholder-white/25 focus:outline-none focus:border-[#00f0ff]/60 transition-colors"
                      disabled={status === 'loading'}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="text-[10px] text-white/50 uppercase tracking-wider block mb-1.5">
                    Service Interest
                  </label>
                  <select
                    id="contact-service"
                    value={formData.service}
                    onChange={(e) => setFormData((prev) => ({ ...prev, service: e.target.value }))}
                    className="w-full bg-white/5 border border-white/8 px-3.5 py-3.5 rounded-xl text-white focus:outline-none focus:border-[#00f0ff]/60 transition-colors"
                    disabled={status === 'loading'}
                  >
                    <option value="SaaS Development" className="bg-[#050505] text-white">
                      SaaS Platform Development
                    </option>
                    <option value="Business Website" className="bg-[#050505] text-white">
                      Business / Corporate Website
                    </option>
                    <option value="Custom CRM/ERP" className="bg-[#050505] text-white">
                      Custom ERP or CRM Build
                    </option>
                    <option value="Next.js Web App" className="bg-[#050505] text-white">
                      Next.js 15 Web Application
                    </option>
                    <option value="AI Integration" className="bg-[#050505] text-white">
                      AI / Chatbot Integration
                    </option>
                    <option value="E-Commerce" className="bg-[#050505] text-white">
                      E-Commerce &amp; Razorpay/Stripe Setup
                    </option>
                    <option value="Website Redesign" className="bg-[#050505] text-white">
                      Website Redesign &amp; Speed Optimization
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-white/50 uppercase tracking-wider block mb-2.5">
                    Estimated Project Budget (INR)
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {budgetOptions.map((opt) => {
                      const isSelected = formData.budget === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, budget: opt }))}
                          className={`py-2.5 px-2 rounded-xl text-[10px] font-bold tracking-wide transition-all border cursor-pointer ${
                            isSelected
                              ? 'bg-[#00f0ff]/12 text-[#00f0ff] border-[#00f0ff]/40'
                              : 'bg-white/[0.03] border-white/8 text-white/55 hover:text-white hover:border-white/20'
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
                  <label htmlFor="contact-message" className="text-[10px] text-white/50 uppercase tracking-wider block mb-1.5">
                    Project Brief / Requirements *
                  </label>
                  <textarea
                    id="contact-message"
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Tell us about your project goals, target timeline, and key features you need..."
                    rows={5}
                    className="w-full bg-white/5 border border-white/8 px-3.5 py-3.5 rounded-xl text-white placeholder-white/25 focus:outline-none focus:border-[#00f0ff]/60 transition-colors resize-none"
                    required
                    disabled={status === 'loading'}
                  />
                </div>

                {validationError && (
                  <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-xl text-center text-[11px] font-medium">
                    {validationError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full inline-flex items-center justify-center gap-2 text-[11px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white py-4 rounded-xl cursor-pointer shadow-[0_0_20px_rgba(0,82,255,0.25)] hover:shadow-[0_0_28px_rgba(0,240,255,0.45)] transition-all disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{status === 'loading' ? 'Sending Inquiry...' : 'Send Project Inquiry'}</span>
                </button>

                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-4 bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 rounded-2xl flex items-center gap-3 text-[11.5px] font-medium"
                    >
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
                      <span>
                        Inquiry received! Akshat &amp; the AP Technologies engineering team will respond within 12 hours.
                      </span>
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 bg-rose-500/10 border border-rose-500/25 text-rose-300 rounded-2xl text-center text-[11px] font-medium"
                    >
                      Server offline or connection error. You can message us directly on WhatsApp (+91 97236 90712) or email aptechnolgies@gmail.com!
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
