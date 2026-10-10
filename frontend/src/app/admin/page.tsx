'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api, getAuthToken } from '@/lib/api';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Redirect if already logged in
  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      router.push('/admin/dashboard');
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setError('');
    setLoading(true);
    try {
      await api.login({ email, password });
      router.push('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'Invalid administrator credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-6 relative z-10">
      
      {/* Background glowing lights */}
      <div className="absolute top-[30%] left-[30%] w-[250px] h-[250px] rounded-full bg-[#0052ff]/10 blur-[80px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[30%] right-[30%] w-[250px] h-[250px] rounded-full bg-[#00f0ff]/10 blur-[80px] pointer-events-none z-0"></div>
      
      <div className="glass p-8 md:p-10 rounded-3xl border border-white/8 w-full max-w-md z-10 shadow-2xl relative">
        <div className="text-center mb-8">
          <img
            src="/logo.jpg"
            alt="AP Technologies Logo"
            className="w-12 h-12 mx-auto rounded-full border border-white/10 filter drop-shadow-[0_0_8px_rgba(0,240,255,0.15)] mb-4"
          />
          <h2 className="text-xl font-bold font-display uppercase tracking-widest text-white">AP Admin Login</h2>
          <p className="text-[10px] text-white/40 tracking-wider mt-1 uppercase">Secure sessions authentication required</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-xs font-light">
          <div>
            <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@aptech.com"
              className="w-full bg-white/5 border border-white/5 px-4 py-3 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className="text-[10px] text-white/40 uppercase tracking-wider block mb-1.5">Secret Key / Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-white/5 border border-white/5 px-4 py-3 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
              required
              disabled={loading}
            />
          </div>

          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-center text-[10.5px] font-medium leading-relaxed animate-in fade-in duration-200">
              ❌ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full text-center block text-[10.5px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white py-3.5 rounded-xl cursor-pointer shadow-[0_0_15px_rgba(0,82,255,0.2)]"
          >
            {loading ? 'Verifying Session...' : 'Authenticate'}
          </button>
        </form>
      </div>

    </div>
  );
}
