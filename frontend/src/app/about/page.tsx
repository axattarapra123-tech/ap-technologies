'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Code2, Compass, ShieldCheck } from 'lucide-react';
import { api } from '@/lib/api';
import { BorderBeam } from '@/components/ui/border-beam';

const MOCK_TEAM = [
  {
    name: 'Akshat Tarapara',
    role: 'Founder & CEO',
    image: '/team/akshat.jpg',
    linkedin: 'https://www.linkedin.com/in/akshat-tarapra-645a45294',
  },
  { name: 'Mayur Tarapara', role: 'Lead Frontend Developer', image: '/team/mayur.jpg', linkedin: 'https://linkedin.com' },
  { name: 'Dhruvil', role: 'Lead Full-Stack Architect', image: '/team/dhruvil.jpg', linkedin: 'https://linkedin.com' },
];

export default function AboutPage() {
  const [team, setTeam] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTeam() {
      try {
        const data = await api.get('/public/team');
        setTeam(Array.isArray(data) && data.length ? data : MOCK_TEAM);
      } catch {
        setTeam(MOCK_TEAM);
      } finally {
        setLoading(false);
      }
    }
    loadTeam();
  }, []);

  return (
    <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-6 py-12 z-10">
      {/* About Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          AP Technologies • Rajkot, Gujarat
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Who We Are
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          AP Technologies is an engineering-first software agency helping startups, SMEs, and growing enterprises build fast, secure, and visually remarkable digital products.
        </p>
      </div>

      {/* Core Mission & Vision Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-20 border-b border-white/5 pb-16">
        <div className="glass p-8 rounded-3xl border border-white/8 flex flex-col justify-between relative overflow-hidden">
          <BorderBeam size={180} duration={11} colorFrom="#0052ff" colorTo="#00f0ff" />
          <div className="relative z-10 space-y-4">
            <span className="text-[#00f0ff] font-mono text-[10px] tracking-widest uppercase block">
              01 / Our Mission
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold font-display text-white uppercase tracking-tight">
              Quality Over Templates
            </h2>
            <p className="text-white/60 text-[13px] leading-relaxed font-light">
              AP Technologies helps ambitious startups and established businesses engineer fast, secure, and beautiful digital platforms that deliver measurable business value.
            </p>
            <p className="text-white/50 text-[12.5px] leading-relaxed font-light">
              We reject cookie-cutter themes and bloated drag-and-drop builders—crafting bespoke React, Next.js, and Node.js systems built to last.
            </p>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl border border-white/8 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[#00f0ff] font-mono text-[10px] tracking-widest uppercase block">
              02 / Our Vision
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold font-display text-white uppercase tracking-tight">
              Global Craft From India
            </h2>
            <p className="text-white/60 text-[13px] leading-relaxed font-light">
              To set the benchmark for software agencies by combining enterprise-grade engineering rigor with world-class dark-mode design craftsmanship from Rajkot to global markets.
            </p>
          </div>
          <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between text-[10px] uppercase tracking-wider text-white/45 font-mono">
            <span>Headquarters: Rajkot, Gujarat</span>
            <Link href="/process" className="text-[#00f0ff] hover:underline">
              Explore Our 9-Stage Process →
            </Link>
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <div className="mb-24">
        <h2 className="text-2xl md:text-3xl font-extrabold font-display text-white uppercase text-center mb-12 tracking-tight">
          Our Core Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Excellence in Design',
              desc: 'We treat software interfaces as craft—ensuring typography, motion, and responsiveness feel intentional on every viewport.',
              icon: Compass,
            },
            {
              title: 'Rigorous Engineering',
              desc: 'Strict TypeScript contracts, clean REST APIs, parameterized database queries, and scalable deployment pipelines.',
              icon: Code2,
            },
            {
              title: 'Complete Transparency',
              desc: 'Zero fake client reviews, zero fabricated numbers, clear INR pricing, and honest direct communication.',
              icon: ShieldCheck,
            },
          ].map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="glass-card p-8 rounded-3xl">
                <div className="p-3 rounded-xl bg-[#0052ff]/12 border border-[#00f0ff]/20 text-[#00f0ff] w-fit mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-white mb-3 uppercase tracking-wide font-display">
                  {val.title}
                </h4>
                <p className="text-white/50 text-[11.5px] leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Team Roster Grid */}
      <div>
        <h2 className="text-2xl md:text-3xl font-extrabold font-display text-white uppercase text-center mb-12 tracking-tight">
          Leadership &amp; Engineering Team
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass rounded-3xl h-[280px] border border-white/5" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((t, idx) => (
              <div
                key={idx}
                className="glass-card p-8 rounded-3xl text-center flex flex-col items-center relative overflow-hidden"
              >
                {idx === 0 && <BorderBeam size={160} duration={10} colorFrom="#0052ff" colorTo="#00f0ff" />}
                {idx === 0 ? (
                  <img
                    src="/images/founder-office.jpg"
                    alt={t.name}
                    className="relative z-10 w-24 h-24 rounded-full object-cover object-top mb-6 border-2 border-[#00f0ff]/40 shadow-[0_0_25px_rgba(0,82,255,0.35)]"
                  />
                ) : (
                  <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-[#0052ff] to-[#00f0ff] mb-6 flex items-center justify-center text-white text-xl font-bold font-display uppercase tracking-wider shadow-[0_0_25px_rgba(0,82,255,0.3)]">
                    {t.name
                      .split(' ')
                      .map((n: string) => n[0])
                      .join('')}
                  </div>
                )}
                <h4 className="relative z-10 text-base font-bold text-white uppercase tracking-wider font-display">
                  {t.name}
                </h4>
                <p className="relative z-10 text-[#00f0ff] text-[10px] uppercase tracking-widest mt-1 mb-5">
                  {t.role}
                </p>
                <a
                  href={t.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 text-white/60 hover:text-[#00f0ff] p-3.5 rounded-full border border-white/10 hover:border-[#00f0ff]/35 bg-white/[0.04] hover:bg-[#00f0ff]/10 hover:scale-110 transition-all flex items-center justify-center cursor-pointer"
                  aria-label={`${t.name} LinkedIn Profile`}
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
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
