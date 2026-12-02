'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '@/lib/api';

const FALLBACK_FAQS = [
  {
    id: '1',
    question: 'What is your software development process?',
    answer:
      'We follow a comprehensive 9-stage workflow: Discovery, Research, Planning, Wireframing, UI Design, Development, Testing, Deployment, and post-launch Support. This guarantees structured, zero-surprise results.',
    category: 'General',
  },
  {
    id: '2',
    question: 'How long does a custom web application take to develop?',
    answer:
      'A custom landing page can be ready in 1 to 2 weeks, while larger SaaS tools, custom CRMs, and complex web apps usually take 6 to 12 weeks depending on features.',
    category: 'Timeline',
  },
  {
    id: '3',
    question: 'Do you offer post-launch support and security patches?',
    answer:
      'Yes, we provide dedicated support contracts detailing daily backups, server maintenance, security upgrades, and routine minor content modifications.',
    category: 'Support',
  },
  {
    id: '4',
    question: 'Can you work with existing databases and APIs?',
    answer:
      'Absolutely. We specialize in API integrations and database migrations, adapting modern React/Next.js frontends to interface with legacy ERP systems or PostgreSQL/MySQL engines.',
    category: 'Technical',
  },
];

export default function FAQPage() {
  const [faqs, setFaqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeIdx, setActiveIdx] = useState<number | null>(0);

  useEffect(() => {
    async function loadFAQs() {
      try {
        const data = await api.get('/public/faqs');
        setFaqs(Array.isArray(data) && data.length ? data : FALLBACK_FAQS);
      } catch {
        setFaqs(FALLBACK_FAQS);
      } finally {
        setLoading(false);
      }
    }
    loadFAQs();
  }, []);

  const filteredFaqs = faqs.filter(
    (f) =>
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative w-full max-w-4xl mx-auto px-5 sm:px-6 py-12 z-10">
      {/* FAQ Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          Support Desk
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Frequently Answered
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          Search details relating to scoping budgets, developer stacks, delivery periods, and launch operations.
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto mb-12">
        <input
          type="text"
          aria-label="Search Frequently Asked Questions"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search FAQs..."
          className="w-full bg-white/5 border border-white/10 px-4 py-3.5 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#00f0ff]/60 text-xs transition-colors"
        />
      </div>

      {/* FAQs List */}
      {loading ? (
        <div className="space-y-4 animate-pulse">
          {[1, 2, 3].map((n) => (
            <div key={n} className="glass rounded-2xl h-[70px] border border-white/5" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredFaqs.map((faq, idx) => {
            const isSelected = activeIdx === idx;
            return (
              <div
                key={faq.id || idx}
                onClick={() => setActiveIdx(isSelected ? null : idx)}
                className={`glass p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'border-[#00f0ff]/35 bg-white/[0.04] shadow-[0_0_20px_rgba(0,240,255,0.05)]'
                    : 'border-white/5 hover:border-white/15 bg-white/[0.01]'
                }`}
              >
                <div className="flex justify-between items-center gap-4 select-none">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                    <span className="w-fit text-[#00f0ff] text-[9px] font-mono border border-[#00f0ff]/25 px-2 py-0.5 rounded uppercase">
                      {faq.category}
                    </span>
                    <h4 className="text-xs md:text-sm font-bold tracking-wide uppercase text-white">
                      {faq.question}
                    </h4>
                  </div>
                  <svg
                    className={`w-4 h-4 shrink-0 text-white/40 transform transition-transform duration-250 ${
                      isSelected ? 'rotate-180 text-[#00f0ff]' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <AnimatePresence initial={false}>
                  {isSelected && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden mt-4 text-white/55 text-[12px] leading-relaxed font-light"
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          {filteredFaqs.length === 0 && (
            <div className="text-center text-white/40 text-xs py-12">No matching questions found.</div>
          )}
        </div>
      )}
    </div>
  );
}
