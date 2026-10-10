'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

const MOCK_TEAM = [
  { name: 'Akshat Tarapara', role: 'Founder & CEO', image: '/team/akshat.jpg', linkedin: 'https://www.linkedin.com/in/akshat-tarapra-645a45294' },
  { name: 'Mayur Tarapara', role: 'Lead Frontend Developer', image: '/team/mayur.jpg', linkedin: 'https://linkedin.com' },
  { name: 'Dhruvil', role: 'Lead Full-Stack Architect', image: '/team/dhruvil.jpg', linkedin: 'https://linkedin.com' }
];

export default function AboutPage() {
  const [team, setTeam] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTeam() {
      try {
        const data = await api.get('/public/team');
        setTeam(data.length ? data : MOCK_TEAM);
      } catch (err) {
        setTeam(MOCK_TEAM);
      } finally {
        setLoading(false);
      }
    }
    loadTeam();
  }, []);

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 z-10">
      
      {/* About Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          AP Technologies Corporate
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Who We Are
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          We are a premium team of visual designers and software engineers helping startups, SMEs, and enterprises construct scalable digital products.
        </p>
      </div>

      {/* Core Mission Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 border-b border-white/5 pb-16">
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold font-display text-white uppercase tracking-tight">
            Our Mission & Commitment
          </h2>
          <p className="text-white/50 text-[13px] leading-relaxed font-light">
            AP Technologies is built on a simple foundation: code quality matters. In a world full of slow page structures, security loopholes, and clunky layouts, we commit to writing clean, optimized React/Node.js web applications that stand out.
          </p>
          <p className="text-white/50 text-[13px] leading-relaxed font-light">
            We avoid generic plugins or drag-and-drop templates. Every layout is tailormade down to the CSS variables, ensuring your brand presents a luxury aesthetic to global clients.
          </p>
        </div>
        <div className="glass p-8 rounded-3xl border border-white/8 min-h-[220px] flex flex-col justify-between">
          <div>
            <span className="text-[#00f0ff] font-mono text-[10px] tracking-widest uppercase block mb-4">Core Mission Statement</span>
            <p className="text-white font-display text-base md:text-lg italic leading-relaxed">
              “AP Technologies helps ambitious startups and established enterprises engineer fast, secure, and beautiful digital platforms that deliver real business value.”
            </p>
          </div>
          <span className="text-[10px] text-white/40 tracking-wider mt-4">AP Technologies Management Group</span>
        </div>
      </div>

      {/* Values Grid */}
      <div className="mb-24">
        <h2 className="text-2xl md:text-3xl font-extrabold font-display text-white uppercase text-center mb-12 tracking-tight">
          Our Brand Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Excellence in Design', desc: 'We treat software interfaces as visual art, ensuring every pixel, hover animation, and loading state is crafted for maximum engagement.' },
            { title: 'Rigorous Engineering', desc: 'Type safety, clean Express routes, optimized DB structures. We enforce strict programming guidelines across code repositories.' },
            { title: 'Clear Integrity', desc: 'Zero fake customer reviews, zero inflated stats. We maintain completely transparent scoping costs and direct communications.' }
          ].map((val, idx) => (
            <div key={idx} className="glass-card p-8 rounded-3xl">
              <h4 className="text-base font-bold text-white mb-3 uppercase tracking-wide font-display">{val.title}</h4>
              <p className="text-white/40 text-[11px] leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Roster Grid */}
      <div>
        <h2 className="text-2xl md:text-3xl font-extrabold font-display text-white uppercase text-center mb-12 tracking-tight">
          Meet Our Team
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass rounded-3xl h-[280px] border border-white/5"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((t, idx) => (
              <div key={idx} className="glass-card p-8 rounded-3xl text-center flex flex-col items-center">
                {/* Visual Avatar Placeholder */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0052ff] to-[#00f0ff] mb-6 flex items-center justify-center text-white text-xl font-bold font-display uppercase tracking-wider">
                  {t.name.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <h4 className="text-base font-bold text-white uppercase tracking-wider font-display">{t.name}</h4>
                <p className="text-[#00f0ff] text-[10px] uppercase tracking-widest mt-1 mb-5">{t.role}</p>
                <a
                  href={t.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-[#00f0ff] p-3.5 rounded-full border border-white/5 hover:border-[#00f0ff]/20 bg-white/3 hover:bg-[#00f0ff]/5 hover:scale-110 transition-all flex items-center justify-center cursor-pointer"
                  aria-label={`${t.name} LinkedIn Profile`}
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
