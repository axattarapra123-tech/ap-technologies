'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api, removeAuthToken, getAuthToken } from '@/lib/api';

export default function AdminDashboard() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'analytics' | 'contacts' | 'applications' | 'faqs' | 'team' | 'pricing' | 'blogs'>('analytics');
  const [analytics, setAnalytics] = useState<any>(null);
  const [contacts, setContacts] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [team, setTeam] = useState<any[]>([]);
  const [pricing, setPricing] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // CRUD Form states
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', category: 'General' });
  const [teamForm, setTeamForm] = useState({ name: '', role: '', image: '/team/custom.jpg', linkedin: '' });
  const [priceForm, setPriceForm] = useState({ name: '', price: '', billing: 'One-time', features: '[]', popular: false });
  const [blogForm, setBlogForm] = useState({ title: '', slug: '', content: '', excerpt: '', coverImage: '/images/blog/custom.jpg', category: 'Frontend', readTime: '5 min read', published: true });

  const router = useRouter();

  // Verify Admin Session on mount
  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      router.push('/admin');
      return;
    }

    async function loadDashboardData() {
      try {
        const user = await api.getCurrentUser();
        setCurrentUser(user);

        // Fetch admin metrics
        const stats = await api.get('/admin/analytics');
        setAnalytics(stats);

        // Fetch CRUD items
        const [conList, appList, faqList, teamList, priceList, blogList] = await Promise.all([
          api.get('/admin/contacts'),
          api.get('/admin/applications'),
          api.get('/public/faqs'),
          api.get('/public/team'),
          api.get('/public/pricing'),
          api.get('/public/blogs')
        ]);

        setContacts(conList);
        setApplications(appList);
        setFaqs(faqList);
        setTeam(teamList);
        setPricing(priceList);
        setBlogs(blogList);
      } catch (err) {
        // Clear token on auth failure
        removeAuthToken();
        router.push('/admin');
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, [router]);

  const handleLogout = () => {
    removeAuthToken();
    router.push('/admin');
  };

  // Contacts status updater
  const handleUpdateContactStatus = async (id: string, newStatus: string) => {
    try {
      const updated = await api.adminPut(`/admin/contacts/${id}/status`, { status: newStatus });
      setContacts(prev => prev.map(c => c.id === id ? updated : c));
    } catch (err) {
      alert('Error updating lead status.');
    }
  };

  const handleDeleteContact = async (id: string) => {
    if (!confirm('Are you sure you want to delete this lead request?')) return;
    try {
      await api.adminDelete(`/admin/contacts/${id}`);
      setContacts(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      alert('Error deleting lead request.');
    }
  };

  const handleDeleteApp = async (id: string) => {
    if (!confirm('Are you sure you want to delete this job application?')) return;
    try {
      await api.adminDelete(`/admin/applications/${id}`);
      setApplications(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      alert('Error deleting application.');
    }
  };

  // FAQ CRUD
  const handleCreateFAQ = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const item = await api.adminPost('/admin/faqs', faqForm);
      setFaqs(prev => [...prev, item]);
      setFaqForm({ question: '', answer: '', category: 'General' });
    } catch (err) {
      alert('Error adding FAQ.');
    }
  };

  const handleDeleteFAQ = async (id: string) => {
    if (!confirm('Delete FAQ?')) return;
    try {
      await api.adminDelete(`/admin/faqs/${id}`);
      setFaqs(prev => prev.filter(f => f.id !== id));
    } catch (err) {
      alert('Error deleting FAQ.');
    }
  };

  // Team CRUD
  const handleCreateTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const member = await api.adminPost('/admin/team', teamForm);
      setTeam(prev => [...prev, member]);
      setTeamForm({ name: '', role: '', image: '/team/custom.jpg', linkedin: '' });
    } catch (err) {
      alert('Error adding member profile.');
    }
  };

  const handleDeleteTeam = async (id: string) => {
    if (!confirm('Delete member profile?')) return;
    try {
      await api.adminDelete(`/admin/team/${id}`);
      setTeam(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      alert('Error deleting team member.');
    }
  };

  // Pricing CRUD
  const handleCreatePricing = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const pkg = await api.adminPost('/admin/pricing', priceForm);
      setPricing(prev => [...prev, pkg]);
      setPriceForm({ name: '', price: '', billing: 'One-time', features: '[]', popular: false });
    } catch (err) {
      alert('Error creating pricing plan.');
    }
  };

  const handleDeletePricing = async (id: string) => {
    if (!confirm('Delete pricing plan?')) return;
    try {
      await api.adminDelete(`/admin/pricing/${id}`);
      setPricing(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      alert('Error deleting pricing package.');
    }
  };

  // Blog CRUD
  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const post = await api.adminPost('/admin/blogs', blogForm);
      setBlogs(prev => [post, ...prev]);
      setBlogForm({ title: '', slug: '', content: '', excerpt: '', coverImage: '/images/blog/custom.jpg', category: 'Frontend', readTime: '5 min read', published: true });
    } catch (err) {
      alert('Error creating blog article.');
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm('Delete blog article?')) return;
    try {
      await api.adminDelete(`/admin/blogs/${id}`);
      setBlogs(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      alert('Error deleting blog post.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xs tracking-widest text-[#00f0ff] uppercase animate-pulse">
        Initializing Workspace Session...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
      
      {/* Dashboard Top bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/5 pb-6 mb-8 gap-4">
        <div>
          <span className="text-[#00f0ff] text-[9px] font-mono tracking-widest uppercase block mb-1">AP Workspace Central</span>
          <h1 className="text-2xl font-bold font-display uppercase tracking-wider text-white">
            Admin Console
          </h1>
        </div>
        <div className="flex items-center gap-4 text-xs font-light">
          <span className="text-white/60">Logged in: <strong className="text-white">{currentUser?.name}</strong></span>
          <button
            onClick={handleLogout}
            className="text-[9px] uppercase font-bold tracking-widest border border-rose-500/30 hover:border-rose-500 text-rose-400 px-4 py-2 rounded-xl bg-rose-500/2 hover:bg-rose-500/5 transition-all cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Main layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Sidebar Menu (3 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-2 bg-[#0d0d0d] p-4 rounded-3xl border border-white/5">
          {[
            { key: 'analytics', label: 'Analytics Traffic' },
            { key: 'contacts', label: 'Leads Inbox' },
            { key: 'applications', label: 'Career Inbox' },
            { key: 'faqs', label: 'Manage FAQs' },
            { key: 'team', label: 'Manage Team' },
            { key: 'pricing', label: 'Manage Pricing' },
            { key: 'blogs', label: 'Manage Blogs' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`w-full text-left px-4 py-3 rounded-xl text-[10.5px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                activeTab === tab.key
                  ? 'bg-[#0052ff]/12 text-[#00f0ff] border-l-2 border-[#00f0ff] pl-3.5'
                  : 'text-white/50 hover:text-white hover:bg-white/3'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Display Panel (9 cols) */}
        <div className="lg:col-span-9 bg-[#0d0d0d] p-6 md:p-8 rounded-3xl border border-white/5 min-h-[500px]">
          
          {/* ========================================== */}
          {/* ANALYTICS PANEL */}
          {/* ========================================== */}
          {activeTab === 'analytics' && analytics && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-white/5 pb-3">Metrics & Traffic</h3>
              
              {/* Counter blocks */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="glass p-5 rounded-2xl border border-white/4">
                  <span className="text-[10px] text-white/40 uppercase block mb-1">Active Blogs</span>
                  <span className="text-xl font-bold text-white font-mono">{analytics.counters.blogs}</span>
                </div>
                <div className="glass p-5 rounded-2xl border border-white/4">
                  <span className="text-[10px] text-white/40 uppercase block mb-1">Featured Cases</span>
                  <span className="text-xl font-bold text-white font-mono">{analytics.counters.projects}</span>
                </div>
                <div className="glass p-5 rounded-2xl border border-white/4">
                  <span className="text-[10px] text-white/40 uppercase block mb-1">Pending Leads</span>
                  <span className="text-xl font-bold text-rose-400 font-mono">{analytics.counters.pendingContacts}</span>
                </div>
                <div className="glass p-5 rounded-2xl border border-white/4">
                  <span className="text-[10px] text-white/40 uppercase block mb-1">Job Applications</span>
                  <span className="text-xl font-bold text-[#00f0ff] font-mono">{analytics.counters.applications}</span>
                </div>
              </div>

              {/* Traffic mock chart log */}
              <div>
                <h4 className="text-xs font-bold uppercase text-white/60 tracking-wider mb-4">Weekly Traffic Stats</h4>
                <div className="space-y-3.5 font-mono text-[10.5px]">
                  {analytics.traffic.map((day: any, i: number) => (
                    <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2.5">
                      <span className="text-white/50">{new Date(day.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                      <div className="flex-1 mx-6 h-2.5 bg-white/5 rounded-full overflow-hidden max-w-sm">
                        <div className="h-full bg-gradient-to-r from-[#0052ff] to-[#00f0ff]" style={{ width: `${Math.min(100, (day.visitors / 1100) * 100)}%` }}></div>
                      </div>
                      <div className="flex gap-4 text-white/80 shrink-0">
                        <span>Visitors: <strong>{day.visitors}</strong></span>
                        <span>Views: <strong>{day.views}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* LEADS INBOX PANEL */}
          {/* ========================================== */}
          {activeTab === 'contacts' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-white/5 pb-3">Leads Inbox</h3>
              
              <div className="space-y-4">
                {contacts.map((c) => (
                  <div key={c.id} className="glass p-6 rounded-2xl border border-white/4 flex flex-col gap-3.5 text-[11px] font-light">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <h4 className="text-xs font-bold uppercase text-white tracking-wide">{c.name}</h4>
                        <span className="text-white/40">{c.email} • {c.phone || 'No phone'}</span>
                      </div>
                      <div className="flex gap-2">
                        <select
                          value={c.status}
                          onChange={(e) => handleUpdateContactStatus(c.id, e.target.value)}
                          className="bg-white/5 border border-white/10 px-2 py-1 rounded text-[9px] font-bold text-white focus:outline-none"
                        >
                          <option value="PENDING" className="bg-[#050505] text-rose-400">PENDING</option>
                          <option value="CONTACTED" className="bg-[#050505] text-amber-400">CONTACTED</option>
                          <option value="RESOLVED" className="bg-[#050505] text-emerald-400">RESOLVED</option>
                        </select>
                        <button
                          onClick={() => handleDeleteContact(c.id)}
                          className="bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/20 text-rose-400 px-2.5 py-1 rounded text-[9px] font-bold transition-all cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-y border-white/3 py-2 text-white/50">
                      <span>Service requested: <strong className="text-white">{c.service}</strong></span>
                      <span>Est. Budget: <strong className="text-[#00f0ff]">{c.budget}</strong></span>
                    </div>

                    <p className="text-white/80 leading-relaxed font-sans bg-black/30 p-3 rounded-xl">
                      {c.message}
                    </p>
                  </div>
                ))}
                {contacts.length === 0 && (
                  <div className="text-center text-white/40 text-xs py-12">Leads Inbox is empty.</div>
                )}
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* JOB APPLICATIONS PANEL */}
          {/* ========================================== */}
          {activeTab === 'applications' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-white/5 pb-3">Job Submissions Inbox</h3>
              
              <div className="space-y-4">
                {applications.map((app) => (
                  <div key={app.id} className="glass p-6 rounded-2xl border border-white/4 flex flex-col gap-3 text-[11px] font-light">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <h4 className="text-xs font-bold uppercase text-white tracking-wide">{app.name}</h4>
                        <span className="text-white/40">{app.email} • {app.phone || 'No phone'}</span>
                      </div>
                      <button
                        onClick={() => handleDeleteApp(app.id)}
                        className="bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-400 px-2.5 py-1 rounded text-[9px] font-bold cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>

                    <div className="border-y border-white/3 py-2 text-white/50">
                      <span>Applying for: <strong className="text-[#00f0ff]">{app.career?.title || 'Job Listing'} ({app.career?.department || 'Engineering'})</strong></span>
                    </div>

                    {app.coverLetter && (
                      <p className="text-white/80 leading-relaxed font-sans bg-black/30 p-3 rounded-xl">{app.coverLetter}</p>
                    )}

                    <div>
                      <a
                        href={app.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[9px] uppercase font-bold tracking-widest text-[#00f0ff] hover:underline"
                      >
                        Download Resume PDF Link ↗
                      </a>
                    </div>
                  </div>
                ))}
                {applications.length === 0 && (
                  <div className="text-center text-white/40 text-xs py-12">No job applications submitted yet.</div>
                )}
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* MANAGE FAQS PANEL */}
          {/* ========================================== */}
          {activeTab === 'faqs' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-white/5 pb-3">FAQ Database</h3>

              {/* Add FAQ form */}
              <form onSubmit={handleCreateFAQ} className="glass p-5 rounded-2xl border border-white/5 space-y-4 text-xs font-light">
                <h4 className="text-xs font-bold text-white uppercase tracking-wide">Add New FAQ</h4>
                <div>
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">FAQ Question</label>
                  <input
                    type="text"
                    value={faqForm.question}
                    onChange={(e) => setFaqForm(prev => ({ ...prev, question: e.target.value }))}
                    placeholder="Enter faq question..."
                    className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">FAQ Answer</label>
                  <textarea
                    value={faqForm.answer}
                    onChange={(e) => setFaqForm(prev => ({ ...prev, answer: e.target.value }))}
                    placeholder="Enter faq answer..."
                    rows={3}
                    className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs resize-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Category</label>
                  <select
                    value={faqForm.category}
                    onChange={(e) => setFaqForm(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                  >
                    <option value="General" className="bg-[#050505]">General</option>
                    <option value="Timeline" className="bg-[#050505]">Timeline</option>
                    <option value="Support" className="bg-[#050505]">Support</option>
                    <option value="Technical" className="bg-[#050505]">Technical</option>
                  </select>
                </div>
                <button type="submit" className="bg-[#0052ff] hover:bg-[#0047dd] text-white px-4 py-2 rounded-xl font-bold uppercase tracking-wider text-[9px] cursor-pointer">
                  Create FAQ
                </button>
              </form>

              {/* List FAQs */}
              <div className="space-y-3 font-mono text-[10px]">
                {faqs.map((f) => (
                  <div key={f.id} className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-white/70">{f.question.substring(0, 50)}...</span>
                    <button
                      onClick={() => handleDeleteFAQ(f.id)}
                      className="text-rose-400 hover:text-rose-500 uppercase tracking-widest text-[9px] font-bold cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* MANAGE TEAM PANEL */}
          {/* ========================================== */}
          {activeTab === 'team' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-white/5 pb-3">Team Profiles</h3>

              <form onSubmit={handleCreateTeam} className="glass p-5 rounded-2xl border border-white/5 space-y-4 text-xs font-light">
                <h4 className="text-xs font-bold text-white uppercase tracking-wide">Add Team Member</h4>
                <div>
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={teamForm.name}
                    onChange={(e) => setTeamForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="E.g., Aravind Patel"
                    className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Role / Job Title</label>
                  <input
                    type="text"
                    value={teamForm.role}
                    onChange={(e) => setTeamForm(prev => ({ ...prev, role: e.target.value }))}
                    placeholder="E.g., Senior Designer"
                    className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">LinkedIn Profile Link</label>
                  <input
                    type="url"
                    value={teamForm.linkedin}
                    onChange={(e) => setTeamForm(prev => ({ ...prev, linkedin: e.target.value }))}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                  />
                </div>
                <button type="submit" className="bg-[#0052ff] hover:bg-[#0047dd] text-white px-4 py-2 rounded-xl font-bold uppercase tracking-wider text-[9px] cursor-pointer">
                  Save Profile
                </button>
              </form>

              <div className="space-y-3 font-mono text-[10px]">
                {team.map((t) => (
                  <div key={t.id} className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-white/70">{t.name} • {t.role}</span>
                    <button
                      onClick={() => handleDeleteTeam(t.id)}
                      className="text-rose-400 hover:text-rose-500 uppercase tracking-widest text-[9px] font-bold cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* MANAGE PRICING PANEL */}
          {/* ========================================== */}
          {activeTab === 'pricing' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-white/5 pb-3">Pricing Plans Management</h3>

              <form onSubmit={handleCreatePricing} className="glass p-5 rounded-2xl border border-white/5 space-y-4 text-xs font-light">
                <h4 className="text-xs font-bold text-white uppercase tracking-wide">Add Pricing Package</h4>
                <div>
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Package Name</label>
                  <input
                    type="text"
                    value={priceForm.name}
                    onChange={(e) => setPriceForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="E.g., Pro Tier"
                    className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Pricing (e.g. $9,999)</label>
                  <input
                    type="text"
                    value={priceForm.price}
                    onChange={(e) => setPriceForm(prev => ({ ...prev, price: e.target.value }))}
                    placeholder="E.g., $9,999"
                    className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Billing frequency</label>
                  <input
                    type="text"
                    value={priceForm.billing}
                    onChange={(e) => setPriceForm(prev => ({ ...prev, billing: e.target.value }))}
                    placeholder="E.g., One-time"
                    className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Features (JSON String array format)</label>
                  <textarea
                    value={priceForm.features}
                    onChange={(e) => setPriceForm(prev => ({ ...prev, features: e.target.value }))}
                    placeholder='E.g., ["Custom UI", "Stripe Checkout"]'
                    rows={2}
                    className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs font-mono"
                    required
                  />
                </div>
                <button type="submit" className="bg-[#0052ff] hover:bg-[#0047dd] text-white px-4 py-2 rounded-xl font-bold uppercase tracking-wider text-[9px] cursor-pointer">
                  Save Package
                </button>
              </form>

              <div className="space-y-3 font-mono text-[10px]">
                {pricing.map((p) => (
                  <div key={p.id} className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-white/70">{p.name} • {p.price}</span>
                    <button
                      onClick={() => handleDeletePricing(p.id)}
                      className="text-rose-400 hover:text-rose-500 uppercase tracking-widest text-[9px] font-bold cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* MANAGE BLOGS PANEL */}
          {/* ========================================== */}
          {activeTab === 'blogs' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-white/5 pb-3">Blog Posts CMS</h3>

              <form onSubmit={handleCreateBlog} className="glass p-5 rounded-2xl border border-white/5 space-y-4 text-xs font-light">
                <h4 className="text-xs font-bold text-white uppercase tracking-wide">Write New Article</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Title</label>
                    <input
                      type="text"
                      value={blogForm.title}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Article title..."
                      className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Slug (URL endpoint)</label>
                    <input
                      type="text"
                      value={blogForm.slug}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, slug: e.target.value }))}
                      placeholder="e-g-why-react-19"
                      className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Excerpt / Summary</label>
                  <input
                    type="text"
                    value={blogForm.excerpt}
                    onChange={(e) => setBlogForm(prev => ({ ...prev, excerpt: e.target.value }))}
                    placeholder="Short summary excerpt..."
                    className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Content (HTML text format)</label>
                  <textarea
                    value={blogForm.content}
                    onChange={(e) => setBlogForm(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="<p>Article body HTML code...</p>"
                    rows={6}
                    className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs font-mono"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Category</label>
                    <input
                      type="text"
                      value={blogForm.category}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, category: e.target.value }))}
                      placeholder="E.g., Frontend"
                      className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase tracking-widest text-white/40 block mb-1">Read Time</label>
                    <input
                      type="text"
                      value={blogForm.readTime}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, readTime: e.target.value }))}
                      placeholder="E.g., 6 min read"
                      className="w-full bg-white/5 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none text-xs"
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="bg-[#0052ff] hover:bg-[#0047dd] text-white px-4 py-2 rounded-xl font-bold uppercase tracking-wider text-[9px] cursor-pointer">
                  Publish Article
                </button>
              </form>

              <div className="space-y-3 font-mono text-[10px]">
                {blogs.map((b) => (
                  <div key={b.id} className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-white/70">{b.title.substring(0, 50)}...</span>
                    <button
                      onClick={() => handleDeleteBlog(b.id)}
                      className="text-rose-400 hover:text-rose-500 uppercase tracking-widest text-[9px] font-bold cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
