'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import * as Icons from 'lucide-react';
import { api } from '@/lib/api';

// Fallback Mock data in case database is offline during build
const FALLBACK_SERVICES = [
  // Web (9)
  { slug: 'business-websites', title: 'Business Websites', description: 'Aesthetic, custom web presences to highlight company value.', category: 'Web Development', icon: 'Globe', details: JSON.stringify(['Responsive Layouts', 'Brand Identity Integration', 'Lead Capturing Forms']) },
  { slug: 'corporate-websites', title: 'Corporate Websites', description: 'High-end portals for large organizations needing strict compliance.', category: 'Web Development', icon: 'Building2', details: JSON.stringify(['Multi-page Architecture', 'Strict Accessibility standards', 'CMS Content editing']) },
  { slug: 'landing-pages', title: 'Landing Pages', description: 'High-converting sales canvases designed around single products.', category: 'Web Development', icon: 'Flame', details: JSON.stringify(['Fast Load Speed', 'A/B Test Ready', 'Aesthetic Hero Elements']) },
  { slug: 'portfolio-websites', title: 'Portfolio Websites', description: 'Interactive showpieces for designers, architects, and agencies.', category: 'Web Development', icon: 'Briefcase', details: JSON.stringify(['Bespoke Animations', 'GSAP Scroll-triggers', 'Optimized Galleries']) },
  { slug: 'e-commerce-development', title: 'E-Commerce Development', description: 'Full-featured online shops with fluid carts and payment checkouts.', category: 'Web Development', icon: 'ShoppingBag', details: JSON.stringify(['Stripe/Razorpay Integrations', 'Product Inventory Dashboards', 'Customer Accounts']) },
  { slug: 'website-redesign', title: 'Website Redesign', description: 'Modernize legacy codebases to improve speed and convert metrics.', category: 'Web Development', icon: 'RefreshCw', details: JSON.stringify(['Performance Uplifts', 'SEO Migration plans', 'Refreshed Branding']) },
  { slug: 'seo-optimization', title: 'SEO Optimization', description: 'On-page structure and speed upgrades to rank on top pages.', category: 'Web Development', icon: 'SearchCode', details: JSON.stringify(['JSON-LD Schema structures', 'Core Web Vitals tuning', 'Sitemaps Setup']) },
  { slug: 'website-maintenance', title: 'Website Maintenance', description: 'Ongoing patches, security reviews, and text upgrades.', category: 'Web Development', icon: 'Shield', details: JSON.stringify(['Weekly backups', 'Uptime monitoring systems', 'Minor text adjustments']) },
  { slug: 'performance-optimization', title: 'Performance Optimization', description: 'Shaving load speeds to reach Google Lighthouse 95+ scores.', category: 'Web Development', icon: 'Gauge', details: JSON.stringify(['Code Splitting', 'Image CDN optimization', 'Resource lazy-loading']) },
  
  // Apps (9)
  { slug: 'custom-crm', title: 'Custom CRM', description: 'Custom relationship trackers configured around company leads.', category: 'Mobile & SaaS', icon: 'Users', details: JSON.stringify(['Customer Pipelines', 'Sales Forecasting charts', 'Activity records']) },
  { slug: 'erp', title: 'ERP Systems', description: 'Integrated databases uniting shipping, inventory, and finance.', category: 'Mobile & SaaS', icon: 'Cpu', details: JSON.stringify(['Departmental pipelines', 'Central database audits', 'PDF reporting tools']) },
  { slug: 'inventory-systems', title: 'Inventory Systems', description: 'Real-time SKU logs tracking storage coordinates and shipments.', category: 'Mobile & SaaS', icon: 'Boxes', details: JSON.stringify(['Barcode reading mechanisms', 'Alert threshold emails', 'Multi-warehouse maps']) },
  { slug: 'hospital-management', title: 'Hospital Management', description: 'Secure patient entries, clinician rosters, and billing vaults.', category: 'Mobile & SaaS', icon: 'HeartPulse', details: JSON.stringify(['HIPAA guidelines compliance', 'Doctor Schedules calendar', 'Patient EHR grids']) },
  { slug: 'school-management', title: 'School Management', description: 'Class calendars, academic grading, and tuition billings.', category: 'Mobile & SaaS', icon: 'GraduationCap', details: JSON.stringify(['Teacher rosters', 'Grade recording system', 'Parent portal panels']) },
  { slug: 'restaurant-systems', title: 'Restaurant Systems', description: 'Order tickets pipelines, menu editors, and seating allocations.', category: 'Mobile & SaaS', icon: 'Utensils', details: JSON.stringify(['Direct digital ordering', 'Printer tickets integration', 'Kitchen dashboards']) },
  { slug: 'hotel-booking', title: 'Hotel Booking', description: 'Interactive rooms reservation grids and dynamic calendar listings.', category: 'Mobile & SaaS', icon: 'Bed', details: JSON.stringify(['Live room inventories', 'Secure deposits payments', 'Automated email vouchers']) },
  { slug: 'real-estate-platforms', title: 'Real Estate Platforms', description: 'Interactive maps grids showing pricing properties and booking agents.', category: 'Mobile & SaaS', icon: 'Home', details: JSON.stringify(['Geomapping queries', 'Mortgage estimate helpers', 'Agent direct messaging']) },
  { slug: 'saas-development', title: 'SaaS Development', description: 'Configuring multi-tenant SaaS structures with automated payments.', category: 'Mobile & SaaS', icon: 'Layers', details: JSON.stringify(['Multi-tenant isolation', 'Subscription billing systems', 'Client onboarding paths']) },

  // APIs (10)
  { slug: 'mern-development', title: 'MERN Development', description: 'Standard Mongo-Express-React-Node full-stack builds.', category: 'Backend & APIs', icon: 'Code2', details: JSON.stringify(['SPA routing setups', 'REST API pipelines', 'NoSQL DB caching']) },
  { slug: 'react-development', title: 'React Development', description: 'Premium SPA client builds with rich components libraries.', category: 'Backend & APIs', icon: 'Atom', details: JSON.stringify(['React 19 upgrades', 'State structures tuning', 'Fluid custom widgets']) },
  { slug: 'nextjs-development', title: 'Next.js Development', description: 'SEO-tuned, server components (SSR) rendering architectures.', category: 'Backend & APIs', icon: 'Zap', details: JSON.stringify(['Server Components (RSC)', 'Static Generation (SSG)', 'Server Actions']) },
  { slug: 'nodejs-apis', title: 'Node.js APIs', description: 'Scalable REST and GraphQL backends built on Express and Fastify.', category: 'Backend & APIs', icon: 'Server', details: JSON.stringify(['Strict Express routing', 'Validation structures', 'JWT token protections']) },
  { slug: 'ai-integration', title: 'AI Integration', description: 'Binding OpenAI, Gemini, and Claude pipelines into products.', category: 'Backend & APIs', icon: 'Sparkles', details: JSON.stringify(['LLM prompt engineering', 'Vector database setups', 'JSON schema extractions']) },
  { slug: 'chatbot-development', title: 'Chatbot Development', description: 'Smart customer service widgets answering questions in real-time.', category: 'Backend & APIs', icon: 'MessageSquare', details: JSON.stringify(['Interactive dialog webs', 'CRM user logs forwarding', 'Custom widget widgets']) },
  { slug: 'dashboard-development', title: 'Dashboard Development', description: 'Glassmorphic analytics screens graphing critical database metrics.', category: 'Backend & APIs', icon: 'LayoutDashboard', details: JSON.stringify(['High FPS charting renders', 'CSV/PDF exports engines', 'Role-based route logs']) },
  { slug: 'admin-panels', title: 'Admin Panels', description: 'CMS database editors to edit sites without writing code.', category: 'Backend & APIs', icon: 'Settings', details: JSON.stringify(['Secured session JWTs', 'Full database CRUD forms', 'Media uploading tools']) },
  { slug: 'cloud-deployment', title: 'Cloud Deployment', description: 'Migrating builds to Vercel, AWS, GCP, and Railway infrastructures.', category: 'Backend & APIs', icon: 'Cloud', details: JSON.stringify(['Docker config scriptings', 'CI/CD pipeline builds', 'Auto-scaling definitions']) },
  { slug: 'api-integration', title: 'API Integration', description: 'Hooking third-party utilities (payment portals, maps, loggers).', category: 'Backend & APIs', icon: 'Link', details: JSON.stringify(['OAuth authentication flows', 'Webhooks endpoints setup', 'Payload transformations']) }
];

// Helper to load Lucide icon elements dynamically by text key
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
};

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'web' | 'app' | 'backend'>('all');

  useEffect(() => {
    async function loadServices() {
      try {
        const data = await api.get('/public/services');
        setServices(data.length ? data : FALLBACK_SERVICES);
      } catch (err) {
        setServices(FALLBACK_SERVICES);
      } finally {
        setLoading(false);
      }
    }
    loadServices();
  }, []);

  const filteredServices = services.filter((s) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'web') return s.category === 'Web Development';
    if (activeTab === 'app') return s.category === 'Mobile & SaaS';
    if (activeTab === 'backend') return s.category === 'Backend & APIs';
    return true;
  });

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 z-10">
      {/* Services Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3 animate-pulse">
          Comprehensive Capabilities
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-white uppercase tracking-tight mb-6">
          Premium Software Services
        </h1>
        <p className="text-white/60 text-[13px] leading-relaxed max-w-xl mx-auto font-light">
          We maintain rigorous, specialized engineering focus across 28 fields. Select a domain tab below to narrow the list.
        </p>
      </div>

      {/* Tabs Selector */}
      <div className="flex flex-wrap gap-2.5 justify-center mb-12 max-w-2xl mx-auto">
        {[
          { key: 'all', label: 'All Services (28)' },
          { key: 'web', label: 'Web Development (9)' },
          { key: 'app', label: 'Mobile & SaaS (9)' },
          { key: 'backend', label: 'Backend & APIs (10)' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-5 py-2.5 rounded-xl text-[11px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
              activeTab === tab.key
                ? 'bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white shadow-[0_0_15px_rgba(0,82,255,0.25)]'
                : 'bg-white/3 border border-white/5 text-white/60 hover:text-white hover:bg-white/6'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="glass rounded-3xl p-8 h-[240px] border border-white/5"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((s) => {
            const detailsList = JSON.parse(s.details || '[]');
            return (
              <div
                key={s.slug}
                id={s.slug}
                className="glass-card p-8 rounded-3xl border border-white/5 scroll-mt-28 flex flex-col justify-between"
              >
                <div>
                  {/* Icon & Category */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-[#0052ff]/10 text-[#00f0ff] rounded-2xl border border-[#00f0ff]/10 flex items-center justify-center">
                      <DynamicIcon name={s.icon} className="w-5.5 h-5.5" />
                    </div>
                    <span className="text-white/30 text-[9px] uppercase font-bold tracking-wider pt-1.5">
                      {s.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3 font-display">
                    {s.title}
                  </h3>
                  <p className="text-white/50 text-[11.5px] leading-relaxed mb-6 font-light">
                    {s.description}
                  </p>
                </div>

                {/* Sub Bullet details */}
                {detailsList.length > 0 && (
                  <ul className="space-y-2 border-t border-white/5 pt-5 text-[10.5px] text-white/40">
                    {detailsList.map((item: string, idx: number) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]/70"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* CTA Footer on services page */}
      <div className="glass rounded-3xl p-10 md:p-14 border border-white/8 mt-20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#0052ff]/5 to-[#00f0ff]/5 pointer-events-none select-none z-0"></div>
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="text-2xl md:text-4xl font-extrabold font-display text-white uppercase mb-4 tracking-tight leading-tight">
            Ready to design your customized system?
          </h2>
          <p className="text-white/60 text-[12px] leading-relaxed mb-8 max-w-lg font-light">
            Contact us today for a free design scoping meeting. Our architects will outline your layout diagrams and technology configurations.
          </p>
          <Link
            href="/contact"
            className="text-[11px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white px-9 py-4 rounded-xl shadow-[0_0_20px_rgba(0,82,255,0.3)] hover:scale-[1.03] transition-all cursor-pointer"
          >
            Start Your Scoping Plan
          </Link>
        </div>
      </div>
    </div>
  );
}
