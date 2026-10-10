'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

const FALLBACK_CAREERS = [
  { id: '1', title: 'Senior React Developer', department: 'Engineering', location: 'Remote (USA / India)', type: 'Full-time', description: 'Join our team to build high-end React 19 and Next.js applications featuring fluid Framer Motion animations.', requirements: JSON.stringify(['4+ Years React Experience', 'Expertise in Tailwind CSS v4', 'Experience with TypeScript & state management']), salaryRange: '₹30,000 - ₹40,000/month' },
  { id: '2', title: 'UI/UX Designer', department: 'Design', location: 'Hybrid (Bangalore, India)', type: 'Full-time', description: 'Help us design luxury corporate layouts, interactive mouse effects, and glassmorphic admin dashboards.', requirements: JSON.stringify(['3+ Years Figma Experience', 'Portfolio showing modern dark-mode layouts', 'Understanding of responsive grid layout design']), salaryRange: '₹30,000 - ₹40,000/month' }
];

export default function CareersPage() {
  const [careers, setCareers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form states
  const [formData, setFormData] = useState({
    careerId: '',
    name: '',
    email: '',
    phone: '',
    coverLetter: '',
    resumeUrl: ''
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    async function loadCareers() {
      try {
        const data = await api.get('/public/careers');
        const list = data.length ? data : FALLBACK_CAREERS;
        setCareers(list);
        if (list.length > 0) {
          setFormData(prev => ({ ...prev, careerId: list[0].id }));
        }
      } catch (err) {
        setCareers(FALLBACK_CAREERS);
        if (FALLBACK_CAREERS.length > 0) {
          setFormData(prev => ({ ...prev, careerId: FALLBACK_CAREERS[0].id }));
        }
      } finally {
        setLoading(false);
      }
    }
    loadCareers();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.resumeUrl) return;

    setSubmitStatus('loading');
    try {
      await api.post('/public/apply', formData);
      setSubmitStatus('success');
      setFormData({
        careerId: careers[0]?.id || '',
        name: '',
        email: '',
        phone: '',
        coverLetter: '',
        resumeUrl: ''
      });
    } catch (err) {
      setSubmitStatus('error');
    }
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 z-10">
      
      {/* Careers Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          Join AP Tech Group
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Active Job Listings
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          Help us build visual, fast, and secure products. We seek senior designers and full-stack architects.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Job Openings */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-xl font-bold font-display uppercase text-white tracking-wide border-b border-white/5 pb-3">
            Open Positions
          </h2>

          {loading ? (
            <div className="space-y-4 animate-pulse">
              {[1, 2].map((n) => (
                <div key={n} className="glass rounded-2xl p-6 h-[180px] border border-white/5"></div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {careers.map((job) => {
                const reqs = JSON.parse(job.requirements || '[]');
                return (
                  <div key={job.id} className="glass p-8 rounded-3xl border border-white/5">
                    <div className="flex justify-between items-start flex-wrap gap-2 mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-white font-display uppercase tracking-wide">
                          {job.title}
                        </h3>
                        <p className="text-[#00f0ff] text-[10px] uppercase tracking-wider mt-1">
                          {job.department} • {job.location}
                        </p>
                      </div>
                      <span className="bg-white/5 border border-white/5 px-3 py-1 rounded-lg text-[9px] font-mono text-white/50">
                        {job.type}
                      </span>
                    </div>

                    <p className="text-white/50 text-[11px] leading-relaxed mb-6 font-light">
                      {job.description}
                    </p>

                    <h5 className="text-[10px] font-bold text-white/70 uppercase tracking-widest mb-2.5">Requirements</h5>
                    <ul className="space-y-2 text-[10.5px] text-white/40 mb-6 font-light">
                      {reqs.map((req: string, idx: number) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]/50"></span>
                          {req}
                        </li>
                      ))}
                    </ul>

                    <div className="flex justify-between items-center text-[10px] uppercase font-bold border-t border-white/5 pt-4">
                      <span className="text-white/30">Est. Salary:</span>
                      <span className="text-white/80">{job.salaryRange}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Application Form */}
        <div className="lg:col-span-5">
          <div className="glass p-8 rounded-3xl border border-white/8 sticky top-28">
            <h2 className="text-lg font-bold font-display uppercase text-white tracking-wide mb-6">
              Submit Your Application
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Apply For Position</label>
                <select
                  value={formData.careerId}
                  onChange={(e) => setFormData(prev => ({ ...prev, careerId: e.target.value }))}
                  className="w-full bg-white/5 border border-white/5 px-3.5 py-3 rounded-xl text-white focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                  required
                >
                  {careers.map((job) => (
                    <option key={job.id} value={job.id} className="bg-[#050505] text-white">
                      {job.title} ({job.department})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Alex Thompson"
                  className="w-full bg-white/5 border border-white/5 px-3.5 py-3 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                  required
                  disabled={submitStatus === 'loading'}
                />
              </div>

              <div>
                <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="alex@company.com"
                  className="w-full bg-white/5 border border-white/5 px-3.5 py-3 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                  required
                  disabled={submitStatus === 'loading'}
                />
              </div>

              <div>
                <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Phone Number (Optional)</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+1 (555) 019-2834"
                  className="w-full bg-white/5 border border-white/5 px-3.5 py-3 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                  disabled={submitStatus === 'loading'}
                />
              </div>

              <div>
                <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Resume Link (PDF URL / Drive / Dropbox)</label>
                <input
                  type="url"
                  value={formData.resumeUrl}
                  onChange={(e) => setFormData(prev => ({ ...prev, resumeUrl: e.target.value }))}
                  placeholder="https://drive.google.com/file/d/..."
                  className="w-full bg-white/5 border border-white/5 px-3.5 py-3 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                  required
                  disabled={submitStatus === 'loading'}
                />
              </div>

              <div>
                <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Cover Letter / Note</label>
                <textarea
                  value={formData.coverLetter}
                  onChange={(e) => setFormData(prev => ({ ...prev, coverLetter: e.target.value }))}
                  placeholder="Describe your design or architecture background..."
                  rows={4}
                  className="w-full bg-white/5 border border-white/5 px-3.5 py-3 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#00f0ff]/50 transition-colors resize-none"
                  disabled={submitStatus === 'loading'}
                />
              </div>

              <button
                type="submit"
                disabled={submitStatus === 'loading'}
                className="w-full text-center block text-[10.5px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white py-3.5 rounded-xl cursor-pointer"
              >
                {submitStatus === 'loading' ? 'Submitting...' : 'Submit Application'}
              </button>

              {submitStatus === 'success' && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-center text-[10.5px] font-medium leading-relaxed animate-in fade-in duration-200">
                  ✔ Application submitted! Our engineering team will review it.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-center text-[10.5px] font-medium leading-relaxed animate-in fade-in duration-200">
                  ❌ Error submitting application. Please try again.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

    </div>
  );
}
