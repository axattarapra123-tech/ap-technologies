'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ParticleNetwork from '@/components/ParticleNetwork';
import { api } from '@/lib/api';

// Fallback Mock Data in case backend is offline during render
const FALLBACK_PROJECTS = [
  { slug: 'healthcare-platform', title: 'Healthcare Platform', category: 'HealthTech & SaaS', overview: 'A scalable, HIPAA-compliant patient dashboard and telehealth suite.', technologies: 'React, Next.js, Node.js, Express, PostgreSQL', featured: true },
  { slug: 'real-estate-platform', title: 'Real Estate Platform', category: 'PropTech', overview: 'A premium property listing and agent directory portal with geolocation.', technologies: 'React, Next.js, Node.js, Express, PostgreSQL', featured: true },
  { slug: 'architecture-studio', title: 'Architecture Studio', category: 'Design & Portfolio', overview: 'Sleek luxury gallery showcasing luxury residential layouts.', technologies: 'React, Next.js, GSAP, Tailwind v4, Framer Motion', featured: true }
];

const FALLBACK_PRICING = [
  { name: 'Starter Website', price: '₹14,999', billing: 'One-time', features: JSON.stringify(['Custom UI Landing Page', 'Mobile Responsive design', 'Basic SEO Meta Configuration', 'Contact Inquiry Form', '1 Month Support']), popular: false },
  { name: 'Business Website', price: '₹29,999', billing: 'One-time', features: JSON.stringify(['Multi-page Corporate Website', 'Integrated Admin Dashboard (CMS)', 'Prisma/SQLite Database Setup', 'Full Google SEO Optimizations', 'Razorpay/Stripe Integrations', '3 Months Dedicated Support']), popular: true },
  { name: 'Enterprise Solution', price: 'Starting from ₹79,999', billing: 'One-time', features: JSON.stringify(['Custom SaaS/CRM Application', 'Multi-tenant Isolation Architecture', 'AI Integrations & Chatbots', 'Cloud deployment setup (AWS/Vercel)', 'Unlimited Database Scales', '1 Year Priority SLA Support']), popular: false },
];

const FALLBACK_FAQS = [
  { question: 'What is your software development process?', answer: 'We follow a comprehensive 9-stage workflow: Discovery, Research, Planning, Wireframing, UI Design, Development, Testing, Deployment, and post-launch Support.' },
  { question: 'How long does a custom web application take to develop?', answer: 'A custom landing page can be ready in 1 to 2 weeks, while larger SaaS tools and custom CRMs usually take 6 to 12 weeks.' },
  { question: 'Do you offer post-launch support and security patches?', answer: 'Yes, we provide dedicated support contracts detailing backups, maintenance, and patches.' }
];

export default function HomePage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [pricing, setPricing] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Accordion and Testimonial states
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeProcess, setActiveProcess] = useState<number>(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Fetch Homepage Data
  useEffect(() => {
    async function loadData() {
      try {
        const [projData, priceData, faqData, testData] = await Promise.all([
          api.get('/public/portfolio').catch(() => FALLBACK_PROJECTS),
          api.get('/public/pricing').catch(() => FALLBACK_PRICING),
          api.get('/public/faqs').catch(() => FALLBACK_FAQS),
          api.get('/public/testimonials').catch(() => []),
        ]);

        setProjects(projData.filter((p: any) => p.featured).slice(0, 3));
        setPricing(priceData);
        setFaqs(faqData.slice(0, 4));
        setTestimonials(testData.length ? testData : [
          { name: 'Alex Thompson', role: 'CTO', company: 'HealthPulse Systems', text: 'AP Technologies built our EHR telemedicine platform in record time. Their architectural decisions and dark design aesthetics are state-of-the-art.', rating: 5 },
          { name: 'Meera Nair', role: 'Founder', company: 'HabitFit', text: 'The gym management dashboard they delivered automated all membership plans. Our customer check-in queues literally dropped to zero.', rating: 5 }
        ]);
      } catch (err) {
        setProjects(FALLBACK_PROJECTS);
        setPricing(FALLBACK_PRICING);
        setFaqs(FALLBACK_FAQS);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const processSteps = [
    { title: 'Discovery', desc: 'Initial alignment calls to understand your business objectives, market dynamics, and target audience needs.' },
    { title: 'Research', desc: 'Exhaustive analysis of competing platforms, technology feasibility studies, and user flow architectures.' },
    { title: 'Planning', desc: 'Detailing system blueprints, sprint milestones, database relationship models, and product specification docs.' },
    { title: 'Wireframing', desc: 'Creating structural blueprints and interactive low-fidelity layouts detailing click paths and views.' },
    { title: 'UI Design', desc: 'Drafting high-fidelity, luxury dark-mode user interfaces matching modern branding guidelines.' },
    { title: 'Development', desc: 'Writing clean, scalable code in Next.js 15, Node/Express, and Prisma schemas with 100% security coverage.' },
    { title: 'Testing', desc: 'Running visual validations, API stress queries, cross-browser compatibility scans, and Lighthouse tests.' },
    { title: 'Deployment', desc: 'Configuring secure CI/CD pipelines, container boundaries, cloud environments, and DNS records.' },
    { title: 'Support', desc: 'Providing active SLA checkups, server status reviews, weekly backups, and ongoing optimization adjustments.' }
  ];

  const technologies = [
    'React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js',
    'PostgreSQL', 'Prisma', 'MongoDB', 'Tailwind CSS', 'Framer Motion', 'GSAP',
    'Docker', 'Git', 'Cloudinary', 'AWS', 'Vercel', 'Railway', 'REST API', 'GraphQL', 'Python'
  ];

  return (
    <div className="relative w-full">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden py-12">
        {/* Animated Network nodes */}
        <ParticleNetwork />

        {/* Ambient Gradient Glow Lights */}
        <div className="absolute top-[20%] left-[20%] w-[350px] h-[350px] rounded-full bg-[#0052ff]/10 blur-[120px] pointer-events-none select-none z-0"></div>
        <div className="absolute bottom-[20%] right-[20%] w-[350px] h-[350px] rounded-full bg-[#00f0ff]/10 blur-[120px] pointer-events-none select-none z-0"></div>
        
        {/* Background Grid Backdrop */}
        <div className="bg-grid-glow" />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/5 bg-white/3 backdrop-blur-md mb-6 animate-in fade-in slide-in-from-top-4 duration-300">
            <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse"></span>
            <span className="text-[10px] tracking-[0.2em] font-display font-bold uppercase text-white/70">
              Building Powerful Digital Solutions
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black font-display tracking-tight text-white mb-6 uppercase leading-[1.05]">
            Building Digital Products <br />
            <span className="text-accent-gradient">That Help Businesses Grow.</span>
          </h1>

          <p className="text-[14px] md:text-[16px] text-white/60 max-w-2xl mb-10 leading-relaxed font-light">
            We design and develop premium websites, web applications, AI-powered solutions, SaaS platforms, and enterprise software that deliver measurable business value.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
            <Link
              href="/contact"
              className="w-full sm:w-auto text-[11px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white px-8 py-3.5 rounded-xl shadow-[0_0_20px_rgba(0,82,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all text-center cursor-pointer"
            >
              Start Your Project
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto text-[11px] uppercase font-bold tracking-wider border border-white/10 hover:border-[#00f0ff]/30 text-white hover:text-[#00f0ff] px-8 py-3.5 rounded-xl backdrop-blur-sm hover:bg-[#00f0ff]/5 transition-all text-center cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.02)]"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>

        {/* Down indicator */}
        <div className="absolute bottom-6 flex flex-col items-center gap-1.5 animate-bounce text-white/30">
          <span className="text-[8px] uppercase tracking-[0.3em] font-medium font-display">Scroll</span>
          <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* 2. INFINITE TECHNOLOGY MARQUEE */}
      <section className="border-y border-white/5 bg-[#030303] py-8 overflow-hidden relative z-10">
        <div className="animate-marquee gap-10">
          {/* Double map list to make seamless scrolling */}
          {[...technologies, ...technologies].map((tech, idx) => (
            <span
              key={idx}
              className="text-white/40 hover:text-[#00f0ff] transition-colors font-display font-semibold uppercase tracking-wider text-xs md:text-sm px-6 select-none"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* 3. SHOWCASE / INTRO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
              Premium Agency Identity
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight leading-tight">
              We design software that <br />
              <span className="text-gradient">shapes industry leaders.</span>
            </h2>
          </div>
          <div>
            <p className="text-white/50 text-[13px] leading-relaxed font-light">
              AP Technologies is a team of senior engineers and product designers. We reject standard templates and cookie-cutter page builders. Instead, we write custom, lightweight software platforms constructed to scale to millions of users, keeping layouts ultra-clean and page speeds extremely fast.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-8 rounded-2xl">
            <span className="text-[11px] font-bold text-[#00f0ff] tracking-[0.2em] font-display uppercase block mb-3">01 / Aesthetic</span>
            <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Luxury UI/UX Designs</h4>
            <p className="text-white/40 text-[11px] leading-relaxed">
              We deliver premium, dark-mode interfaces matching the design styles of Stripe and Apple to convey enterprise credibility.
            </p>
          </div>
          <div className="glass-card p-8 rounded-2xl">
            <span className="text-[11px] font-bold text-[#00f0ff] tracking-[0.2em] font-display uppercase block mb-3">02 / Architecture</span>
            <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Scalable Frameworks</h4>
            <p className="text-white/40 text-[11px] leading-relaxed">
              Next.js 15, Prisma ORM, and PostgreSQL. We enforce type safety and modular components to guarantee scalable setups.
            </p>
          </div>
          <div className="glass-card p-8 rounded-2xl">
            <span className="text-[11px] font-bold text-[#00f0ff] tracking-[0.2em] font-display uppercase block mb-3">03 / Security</span>
            <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Hardened Security</h4>
            <p className="text-white/40 text-[11px] leading-relaxed">
              Equipped with XSS sanitizers, JWT tokens, Helmet headers, rate limiting, and SQL injection defenses out-of-the-box.
            </p>
          </div>
        </div>
      </section>

      {/* 4. REPRESENTATIVE SERVICES SECTION */}
      <section className="bg-[#030303] border-t border-white/5 py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
              Full-Stack Scope
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
              Our Development Services
            </h2>
            <p className="text-white/50 text-[13px] mt-4 font-light">
              Explore our core domains. We maintain active mastery across 28 distinct digital application services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { title: 'SaaS Platforms', desc: 'Multi-tenant web architectures with unified dashboards, automated subscription invoicing, and user isolation logs.', slug: 'saas-development', num: '01' },
              { title: 'Custom ERP & CRM', desc: 'Secure backend pipelines connecting your warehouse operations, billing charts, client directories, and logistic schedules.', slug: 'custom-crm', num: '02' },
              { title: 'AI & LLM Integration', desc: 'Plugging OpenAI, Claude, and Gemini API endpoints into your business to extract structured JSON and answer support requests.', slug: 'ai-integration', num: '03' },
              { title: 'Next.js 15 Web Apps', desc: 'SEO-tuned server components with fast loading speeds, clean schema data, and mobile layouts.', slug: 'nextjs-development', num: '04' },
              { title: 'E-Commerce Portals', desc: 'Fully operational digital store checkouts integrating Stripe and Razorpay processing pipelines with instant checkouts.', slug: 'e-commerce-development', num: '05' },
              { title: 'Cloud Infrastructures', desc: 'Deploying high-availability systems on Vercel, Railway, and AWS with Docker containers and automated git CI/CD paths.', slug: 'cloud-deployment', num: '06' },
            ].map((srv, idx) => (
              <div key={idx} className="glass-card p-8 rounded-2xl relative overflow-hidden group">
                <span className="absolute top-4 right-6 text-white/5 font-display text-4xl font-extrabold group-hover:text-[#00f0ff]/10 transition-colors">
                  {srv.num}
                </span>
                <h4 className="text-lg font-bold text-white mb-3 uppercase tracking-wide">{srv.title}</h4>
                <p className="text-white/40 text-[11px] leading-relaxed mb-6">
                  {srv.desc}
                </p>
                <Link href={`/services#${srv.slug}`} className="text-[10px] text-[#00f0ff] hover:text-[#0052ff] uppercase font-bold tracking-wider transition-colors inline-flex items-center gap-1.5">
                  Explore Service
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[10px] uppercase font-bold tracking-wider border border-white/10 hover:border-white/20 hover:bg-white/3 text-white px-8 py-3.5 rounded-xl transition-all cursor-pointer"
            >
              View All 28 Services
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. PROCESS WORKFLOW ACCORDION */}
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Text block */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
              Standardized Blueprint
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight leading-tight mb-6">
              Our 9-Stage <br />
              <span className="text-gradient">Engineering Process</span>
            </h2>
            <p className="text-white/50 text-[12px] leading-relaxed mb-8 font-light">
              We divide execution cycles into clear, verifiable segments. This guarantees complete visual transparency and zero deadline slippage. Click through the timeline to see what occurs at each stage.
            </p>
          </div>

          {/* Accordion list */}
          <div className="lg:col-span-7 space-y-3.5">
            {processSteps.map((step, idx) => {
              const isSelected = activeProcess === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveProcess(idx)}
                  className={`glass rounded-2xl p-5 border transition-all duration-350 cursor-pointer ${
                    isSelected
                      ? 'border-[#00f0ff]/30 bg-white/4'
                      : 'border-white/5 hover:border-white/10 bg-white/1'
                  }`}
                >
                  <div className="flex justify-between items-center select-none">
                    <div className="flex items-center gap-4">
                      <span className={`text-[11px] font-bold font-display px-2.5 py-1 rounded-lg ${
                        isSelected ? 'bg-[#00f0ff] text-black' : 'bg-white/5 text-white/50'
                      }`}>
                        {idx + 1}
                      </span>
                      <h4 className="text-sm font-bold tracking-wide uppercase text-white">
                        {step.title}
                      </h4>
                    </div>
                    <svg
                      className={`w-4 h-4 text-white/40 transform transition-transform duration-250 ${
                        isSelected ? 'rotate-185 text-[#00f0ff]' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                  {isSelected && (
                    <div className="mt-4 pl-12 text-white/60 text-[11.5px] leading-relaxed animate-in fade-in slide-in-from-top-1 duration-200">
                      {step.desc}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. PORTFOLIO SHOWCASE PREVIEW */}
      <section className="bg-[#030303] border-t border-white/5 py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
            <div>
              <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
                Selected Works
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
                Featured Case Studies
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="text-[10px] uppercase font-bold tracking-wider text-[#00f0ff] hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              View All 15 Projects
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
            </Link>
          </div>

          {/* Projects Loading Skeletons */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="glass rounded-2xl p-6 h-[280px] animate-pulse flex flex-col gap-4 border border-white/5">
                  <div className="w-16 h-4 bg-white/10 rounded-lg"></div>
                  <div className="w-2/3 h-6 bg-white/10 rounded-lg"></div>
                  <div className="flex-1 bg-white/5 rounded-xl"></div>
                  <div className="w-1/3 h-4 bg-white/10 rounded-lg"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.map((proj, idx) => (
                <div key={idx} className="glass-card p-8 rounded-2xl flex flex-col justify-between min-h-[300px]">
                  <div>
                    <span className="text-[#00f0ff] text-[9px] font-bold font-display uppercase tracking-wider block mb-2">
                      {proj.category}
                    </span>
                    <h4 className="text-xl font-bold text-white uppercase tracking-wide mb-3">{proj.title}</h4>
                    <p className="text-white/40 text-[11px] leading-relaxed mb-6">
                      {proj.overview}
                    </p>
                  </div>
                  <div>
                    <div className="text-[9px] text-white/30 font-mono mb-4">
                      {proj.technologies}
                    </div>
                    <Link
                      href={`/portfolio/${proj.slug}`}
                      className="text-[10px] uppercase font-bold tracking-wider text-white hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5"
                    >
                      Read Case Study
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. WHY AP TECHNOLOGIES */}
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
            Built for Enterprise Trust
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Premium Quality', desc: 'Handcrafted codes, aesthetic typography matching international designs.' },
            { title: 'Scalable Architecture', desc: 'Secure Prisma databases schema structure allowing swift scale operations.' },
            { title: 'SEO Friendly', desc: 'Strict technical tags, automated sitemaps, JSON-LD meta scripts.' },
            { title: 'Fast Performance', desc: 'Shaving asset margins to secure Google Lighthouse 95+ marks.' },
            { title: 'Secure Development', desc: 'Hardened endpoints applying XSS layers, rate logs and session controls.' },
            { title: 'Dedicated Support', desc: 'Comprehensive post-launch updates, weekly backups, SLA checklists.' }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-8 rounded-2xl">
              <h4 className="text-md font-bold text-white mb-2 uppercase tracking-wide font-display">{item.title}</h4>
              <p className="text-white/40 text-[11px] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="bg-[#030303] border-t border-white/5 py-24 relative z-10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
            Endorsements
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight mb-16">
            Client Success Stories
          </h2>

          {/* Testimonial slider view */}
          {testimonials.length > 0 && (
            <div className="glass p-10 rounded-3xl border border-white/8 relative select-none">
              {/* Quote SVG */}
              <span className="absolute top-6 left-8 text-white/5 text-7xl font-serif">“</span>
              <p className="text-base md:text-lg text-white/85 leading-relaxed mb-8 italic relative z-10">
                {testimonials[testimonialIdx].text}
              </p>
              <h5 className="text-sm font-bold text-white tracking-wider uppercase">
                {testimonials[testimonialIdx].name}
              </h5>
              <p className="text-[10px] text-[#00f0ff] uppercase tracking-widest mt-1">
                {testimonials[testimonialIdx].role} • {testimonials[testimonialIdx].company}
              </p>

              {/* Slider dots */}
              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setTestimonialIdx(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                      testimonialIdx === idx ? 'bg-[#00f0ff] w-6' : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 9. PRICING PREVIEW */}
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
            Pricing Plans
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
            Transparent Pricing
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass rounded-2xl p-8 h-[360px] border border-white/5"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricing.map((p, idx) => {
              const features = JSON.parse(p.features || '[]');
              
              // Map dynamic button triggers for homepage pricing preview
              let buttonText = 'Get Started';
              if (p.name.includes('Business') || idx === 1) buttonText = 'Start Your Project';
              if (p.name.includes('Enterprise') || idx === 2) buttonText = 'Request a Quote';

              return (
                <div
                  key={idx}
                  className={`glass-card p-8 rounded-3xl flex flex-col justify-between border relative overflow-hidden ${
                    p.popular ? 'border-[#00f0ff]/30 shadow-[0_0_20px_rgba(0,240,255,0.05)] bg-[#0d0d0d]' : 'border-white/5'
                  }`}
                >
                  {p.popular && (
                    <span className="absolute top-3.5 right-4.5 bg-[#00f0ff] text-black text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md">
                      Most Popular
                    </span>
                  )}
                  <div>
                    <h4 className="text-lg font-bold text-white uppercase tracking-wide mb-2 font-display">{p.name}</h4>
                    <div className="flex items-baseline gap-1.5 mb-6">
                      <span className="text-2xl md:text-3xl font-black text-white font-display">{p.price}</span>
                      <span className="text-white/40 text-[10px] uppercase font-bold tracking-wider">/ {p.billing}</span>
                    </div>

                    <ul className="space-y-3 text-white/60 text-[11.5px] mb-8 border-t border-white/5 pt-6 font-light">
                      {features.map((f: string, fIdx: number) => (
                        <li key={fIdx} className="flex items-center gap-2">
                          <svg className="w-3.5 h-3.5 text-[#00f0ff] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/contact"
                    className={`w-full text-center block text-[10px] uppercase font-bold tracking-wider py-3.5 rounded-xl transition-all cursor-pointer ${
                      p.popular
                        ? 'bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white shadow-[0_0_15px_rgba(0,82,255,0.2)]'
                        : 'border border-white/10 hover:border-white/30 text-white hover:bg-white/3'
                    }`}
                  >
                    {buttonText}
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 10. FAQ SECTION */}
      <section className="bg-[#030303] border-t border-white/5 py-24 relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
              Information Desk
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isSelected = activeFaq === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveFaq(isSelected ? null : idx)}
                  className={`glass rounded-2xl p-6 border transition-all duration-300 cursor-pointer ${
                    isSelected ? 'border-[#00f0ff]/30 bg-white/4' : 'border-white/5 hover:border-white/10 bg-white/1'
                  }`}
                >
                  <div className="flex justify-between items-center select-none">
                    <h4 className="text-xs md:text-sm font-bold tracking-wide uppercase text-white">
                      {faq.question}
                    </h4>
                    <svg
                      className={`w-4 h-4 text-white/40 transform transition-transform duration-250 ${
                        isSelected ? 'rotate-185 text-[#00f0ff]' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                  {isSelected && (
                    <p className="mt-4 text-white/50 text-[11.5px] leading-relaxed animate-in fade-in slide-in-from-top-1 duration-200">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
