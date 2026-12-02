'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Bot,
  Check,
  Cloud,
  Code2,
  Cpu,
  Database,
  Gauge,
  Globe,
  Headphones,
  Layers,
  Lock,
  SearchCode,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
} from 'lucide-react';
import ParticleNetwork from '@/components/ParticleNetwork';
import { api } from '@/lib/api';
import { LightLines } from '@/components/ui/light-lines';
import { BorderBeam } from '@/components/ui/border-beam';
import { FlipFadeText } from '@/components/ui/flip-fade-text';
import { HighlightGrid } from '@/components/ui/highlight-grid';
import { Link000 } from '@/components/ui/skiper-ui/skiper40';
import { TextRoll } from '@/components/ui/skiper-ui/skiper58';

// Fallback Mock Data in case backend is offline during render
const FALLBACK_PROJECTS = [
  {
    slug: 'healthcare-platform',
    title: 'Healthcare Platform',
    category: 'HealthTech & SaaS',
    overview: 'A scalable, HIPAA-ready patient dashboard, clinical scheduling portal, and encrypted telehealth suite.',
    technologies: 'React, Next.js, Node.js, Express, PostgreSQL',
    featured: true,
    accent: 'from-[#0052ff]/25 via-[#00f0ff]/10 to-transparent',
    mockupType: 'healthtech',
  },
  {
    slug: 'real-estate-platform',
    title: 'Real Estate Platform',
    category: 'PropTech',
    overview: 'A luxury property discovery and agent directory platform featuring interactive filtering and map views.',
    technologies: 'React, Next.js, Node.js, Express, PostgreSQL',
    featured: true,
    accent: 'from-[#00f0ff]/20 via-[#0052ff]/15 to-transparent',
    mockupType: 'proptech',
  },
  {
    slug: 'architecture-studio',
    title: 'Architecture Studio',
    category: 'Design & Portfolio',
    overview: 'Bespoke editorial showcase with smooth kinetic scrolling, spatial galleries, and blueprint downloads.',
    technologies: 'React, Next.js, GSAP, Tailwind v4, Framer Motion',
    featured: true,
    accent: 'from-indigo-500/20 via-[#00f0ff]/15 to-transparent',
    mockupType: 'studio',
  },
];

const FALLBACK_PRICING = [
  {
    name: 'Starter Website',
    price: '₹14,999',
    billing: 'One-time',
    features: JSON.stringify([
      'Custom UI Landing Page',
      'Mobile Responsive Design',
      'Basic SEO Meta Configuration',
      'Contact Inquiry Form',
      '1 Month Support',
    ]),
    popular: false,
  },
  {
    name: 'Business Website',
    price: '₹29,999',
    billing: 'One-time',
    features: JSON.stringify([
      'Multi-page Corporate Website',
      'Integrated Admin Dashboard (CMS)',
      'Prisma/SQLite Database Setup',
      'Full Google SEO Optimizations',
      'Razorpay/Stripe Integrations',
      '3 Months Dedicated Support',
    ]),
    popular: true,
  },
  {
    name: 'Enterprise Solution',
    price: 'Starting from ₹79,999',
    billing: 'One-time',
    features: JSON.stringify([
      'Custom SaaS/CRM Application',
      'Multi-tenant Isolation Architecture',
      'AI Integrations & Chatbots',
      'Cloud Deployment Setup (AWS/Railway)',
      'Unlimited Database Scales',
      '1 Year Priority SLA Support',
    ]),
    popular: false,
  },
];

const FALLBACK_FAQS = [
  {
    question: 'What is your software development process?',
    answer:
      'We follow a comprehensive 9-stage workflow: Discovery, Research, Planning, Wireframing, UI Design, Development, Testing, Deployment, and post-launch Support.',
  },
  {
    question: 'How long does a custom web application take to develop?',
    answer:
      'A custom landing page can be ready in 1 to 2 weeks, while larger SaaS tools and custom CRMs usually take 6 to 12 weeks depending on integrations.',
  },
  {
    question: 'Do you offer post-launch support and security patches?',
    answer:
      'Yes, we provide dedicated support plans covering uptime monitoring, backups, dependency security updates, and continuous UI/UX improvements.',
  },
  {
    question: 'Will I own 100% of the source code after project completion?',
    answer:
      'Yes. Once final delivery milestones are completed, you receive full ownership of the codebase, database schemas, and deployment configurations.',
  },
];

const HIGHLIGHT_TECH_ROWS = [
  [
    { label: 'Next.js 15', color: '#0052ff' },
    { label: 'React 19', color: '#00a8ff' },
    { label: 'TypeScript', color: '#0052ff' },
    { label: 'Tailwind v4', color: '#00c8ff' },
  ],
  [
    { label: 'Node.js', color: '#0077ff' },
    { label: 'Express.js', color: '#0052ff' },
    { label: 'PostgreSQL', color: '#0095ff' },
    { label: 'Prisma ORM', color: '#00d4ff' },
    { label: 'Docker', color: '#0052ff' },
  ],
  [
    { label: 'Framer Motion', color: '#00b4ff' },
    { label: 'GSAP', color: '#0052ff' },
    { label: 'Gemini & AI', color: '#00e5ff' },
    { label: 'Razorpay / Stripe', color: '#0066ff' },
  ],
];

function CaseStudyMockup({ type, title }: { type?: string; title: string }) {
  return (
    <div className="relative h-44 w-full rounded-2xl border border-white/10 bg-[#07090f] overflow-hidden mb-6 p-3.5 flex flex-col justify-between select-none group-hover:border-[#00f0ff]/35 transition-colors">
      {/* Subtle ambient glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#0052ff]/20 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-[#00f0ff]/15 blur-2xl pointer-events-none" />

      {/* Top Browser Chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/5 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-400/70" />
          <span className="w-2 h-2 rounded-full bg-amber-400/70" />
          <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
        </div>
        <div className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/5 text-[8px] font-mono text-white/40 truncate max-w-[160px]">
          {title.toLowerCase().replace(/\s+/g, '-')}.app
        </div>
        <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
      </div>

      {/* Domain-specific miniature UI wireframes */}
      {type === 'proptech' ? (
        <div className="relative z-10 grid grid-cols-3 gap-2 flex-1 pt-3">
          <div className="col-span-2 rounded-xl bg-white/[0.03] border border-white/5 p-2.5 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="h-2 w-16 rounded bg-[#00f0ff]/40" />
              <span className="text-[8px] font-mono text-[#00f0ff]">LIVE MAP</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 my-1">
              <div className="h-10 rounded-lg bg-gradient-to-br from-[#0052ff]/20 to-[#00f0ff]/10 border border-[#00f0ff]/20" />
              <div className="h-10 rounded-lg bg-white/[0.03] border border-white/5" />
            </div>
            <div className="h-2 w-2/3 rounded bg-white/10" />
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/5 p-2 flex flex-col justify-between">
            <div className="h-2 w-full rounded bg-white/15" />
            <div className="space-y-1.5">
              <div className="h-3 rounded bg-[#0052ff]/30" />
              <div className="h-3 rounded bg-white/10" />
              <div className="h-3 rounded bg-white/10" />
            </div>
          </div>
        </div>
      ) : type === 'studio' ? (
        <div className="relative z-10 flex flex-col justify-between flex-1 pt-3 gap-2">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="h-2.5 w-24 rounded bg-white/30" />
              <div className="h-1.5 w-16 rounded bg-[#00f0ff]/40" />
            </div>
            <div className="px-2 py-1 rounded bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-[7px] font-bold text-white uppercase">
              3D Showcase
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 flex-1">
            <div className="rounded-lg bg-gradient-to-b from-white/10 to-transparent border border-white/10" />
            <div className="rounded-lg bg-gradient-to-b from-[#0052ff]/30 to-transparent border border-[#00f0ff]/30" />
            <div className="rounded-lg bg-gradient-to-b from-white/10 to-transparent border border-white/10" />
          </div>
        </div>
      ) : (
        <div className="relative z-10 flex flex-col justify-between flex-1 pt-3 gap-2">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-white/[0.03] border border-white/5 p-2">
              <div className="h-1.5 w-8 rounded bg-[#00f0ff]/50 mb-1.5" />
              <div className="h-3 w-12 rounded bg-white/25" />
            </div>
            <div className="rounded-lg bg-white/[0.03] border border-white/5 p-2">
              <div className="h-1.5 w-8 rounded bg-[#0052ff]/60 mb-1.5" />
              <div className="h-3 w-12 rounded bg-white/25" />
            </div>
            <div className="rounded-lg bg-white/[0.03] border border-white/5 p-2">
              <div className="h-1.5 w-8 rounded bg-emerald-400/50 mb-1.5" />
              <div className="h-3 w-12 rounded bg-white/25" />
            </div>
          </div>
          <div className="flex-1 rounded-xl bg-white/[0.02] border border-white/5 p-2 flex items-end gap-1.5">
            {[40, 68, 52, 85, 62, 94, 78, 90].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-t bg-gradient-to-t from-[#0052ff]/60 to-[#00f0ff]/80 opacity-80"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [pricing, setPricing] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [activeProcess, setActiveProcess] = useState<number>(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  useEffect(() => {
    async function loadData() {
      try {
        const [projData, priceData, faqData, testData] = await Promise.all([
          api.get('/public/portfolio').catch(() => FALLBACK_PROJECTS),
          api.get('/public/pricing').catch(() => FALLBACK_PRICING),
          api.get('/public/faqs').catch(() => FALLBACK_FAQS),
          api.get('/public/testimonials').catch(() => []),
        ]);

        const featured = (Array.isArray(projData) ? projData : FALLBACK_PROJECTS)
          .filter((p: any) => p.featured)
          .slice(0, 3);
        setProjects(featured.length ? featured : FALLBACK_PROJECTS);
        setPricing(Array.isArray(priceData) && priceData.length ? priceData : FALLBACK_PRICING);
        setFaqs(Array.isArray(faqData) && faqData.length ? faqData.slice(0, 4) : FALLBACK_FAQS);
        // Only display real verified testimonials added from the database
        setTestimonials(Array.isArray(testData) ? testData : []);
      } catch {
        setProjects(FALLBACK_PROJECTS);
        setPricing(FALLBACK_PRICING);
        setFaqs(FALLBACK_FAQS);
        setTestimonials([]);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const processSteps = [
    {
      title: 'Discovery',
      desc: 'Initial alignment calls to understand your business objectives, market dynamics, and target audience needs.',
    },
    {
      title: 'Research',
      desc: 'Exhaustive analysis of competing platforms, technology feasibility studies, and user flow architectures.',
    },
    {
      title: 'Planning',
      desc: 'Detailing system blueprints, sprint milestones, database relationship models, and product specification docs.',
    },
    {
      title: 'Wireframing',
      desc: 'Creating structural blueprints and interactive low-fidelity layouts detailing click paths and views.',
    },
    {
      title: 'UI Design',
      desc: 'Drafting high-fidelity, luxury dark-mode user interfaces matching modern branding guidelines.',
    },
    {
      title: 'Development',
      desc: 'Writing clean, scalable code in Next.js 15, Node/Express, and Prisma schemas with strict security coverage.',
    },
    {
      title: 'Testing',
      desc: 'Running visual validations, API stress queries, cross-browser compatibility scans, and Lighthouse tests.',
    },
    {
      title: 'Deployment',
      desc: 'Configuring secure CI/CD pipelines, container boundaries, cloud environments, and DNS records.',
    },
    {
      title: 'Support',
      desc: 'Providing active SLA checkups, server status reviews, weekly backups, and ongoing optimization adjustments.',
    },
  ];

  const technologies = [
    'React 19',
    'Next.js 15',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'Prisma ORM',
    'MongoDB',
    'Tailwind CSS v4',
    'Framer Motion',
    'GSAP',
    'Docker',
    'Git',
    'Cloudinary',
    'AWS',
    'Railway',
    'REST API',
    'GraphQL',
    'Gemini AI',
  ];

  const serviceCards = [
    {
      title: 'SaaS Platforms',
      desc: 'Multi-tenant web architectures with unified dashboards, automated subscription invoicing, and isolated user roles.',
      slug: 'saas-development',
      num: '01',
      icon: Layers,
      featured: true,
    },
    {
      title: 'Custom ERP & CRM',
      desc: 'Secure backend pipelines connecting warehouse operations, billing charts, client directories, and schedules.',
      slug: 'custom-crm',
      num: '02',
      icon: Database,
    },
    {
      title: 'AI & LLM Integration',
      desc: 'Integrating Gemini, OpenAI, and Claude APIs into your business to automate workflows and power smart assistants.',
      slug: 'ai-integration',
      num: '03',
      icon: Bot,
    },
    {
      title: 'Next.js 15 Web Apps',
      desc: 'SEO-tuned server components with ultra-fast loading speeds, structured JSON-LD schema, and mobile polish.',
      slug: 'nextjs-development',
      num: '04',
      icon: Code2,
    },
    {
      title: 'E-Commerce Portals',
      desc: 'High-converting digital storefronts integrating Razorpay and Stripe processing pipelines with instant checkouts.',
      slug: 'e-commerce-development',
      num: '05',
      icon: ShoppingBag,
    },
    {
      title: 'Cloud Infrastructures',
      desc: 'Deploying resilient systems with Docker containers, SSL security, and automated Git CI/CD release paths.',
      slug: 'cloud-deployment',
      num: '06',
      icon: Cloud,
    },
  ];

  const trustPillars = [
    {
      title: 'Premium Craftsmanship',
      desc: 'Handcrafted UI, editorial typography, and smooth micro-interactions built to rival top global tech brands.',
      icon: Award,
    },
    {
      title: 'Scalable Architecture',
      desc: 'Type-safe Prisma schemas and modular APIs designed to scale smoothly from MVP launch to high traffic.',
      icon: Cpu,
    },
    {
      title: 'Technical SEO Ready',
      desc: 'Clean semantic HTML, Open Graph metadata, automated XML sitemaps, and structured schema out of the box.',
      icon: SearchCode,
    },
    {
      title: 'Speed Optimized',
      desc: 'Asset optimization, minimal bundles, and responsive server rendering built for 95+ Google Lighthouse targets.',
      icon: Gauge,
    },
    {
      title: 'Hardened Security',
      desc: 'Parameterized queries, sanitized user inputs, JWT session protection, rate limits, and Helmet headers.',
      icon: Lock,
    },
    {
      title: 'Direct Founder Support',
      desc: 'Clear communication, reliable maintenance plans, weekly backups, and direct access to our lead architects.',
      icon: Headphones,
    },
  ];

  return (
    <div className="relative w-full overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-5 sm:px-6 overflow-hidden pt-20 pb-24">
        {/* Subtle Animated Light Rays (Vengeance UI) */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 opacity-60">
          <LightLines
            gradientFrom="#0052ff"
            gradientTo="#00f0ff"
            lightColor="#00f0ff"
            lineColor="#ffffff"
            linesOpacity={0.04}
            lightsOpacity={0.55}
            speedMultiplier={0.85}
          />
        </div>

        {/* Animated Network nodes */}
        <ParticleNetwork />

        {/* Ambient Gradient Glow Lights */}
        <div className="absolute top-[18%] left-[12%] w-[260px] sm:w-[380px] h-[260px] sm:h-[380px] rounded-full bg-[#0052ff]/14 blur-[120px] pointer-events-none select-none z-0" />
        <div className="absolute bottom-[15%] right-[12%] w-[260px] sm:w-[380px] h-[260px] sm:h-[380px] rounded-full bg-[#00f0ff]/12 blur-[120px] pointer-events-none select-none z-0" />

        {/* Background Grid Backdrop */}
        <div className="bg-grid-glow" />

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#00f0ff]/20 bg-white/[0.03] backdrop-blur-md mb-7 shadow-[0_0_25px_rgba(0,240,255,0.08)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
            <span className="text-[10px] tracking-[0.2em] font-display font-bold uppercase text-white/80">
              Building Powerful Digital Solutions
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-black font-display tracking-tight text-white mb-5 uppercase leading-[1.05]"
          >
            Building Digital Products <br className="hidden sm:block" />
            <span className="text-accent-gradient">That Help Businesses Grow Faster.</span>
          </motion.h1>

          {/* Animated Capability Flip Banner (Vengeance UI FlipFadeText) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="flex flex-wrap items-center justify-center gap-2 mb-6 text-xs sm:text-sm font-display uppercase tracking-widest text-white/60"
          >
            <span>We Engineer Custom</span>
            <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#0052ff]/15 border border-[#00f0ff]/25">
              <FlipFadeText
                words={['SAAS PLATFORMS', 'WEB APPS', 'AI SYSTEMS', 'CUSTOM CRMS']}
                interval={2600}
                textClassName="text-xs sm:text-sm font-bold tracking-widest text-[#00f0ff] dark:text-[#00f0ff]"
              />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="text-[13.5px] sm:text-[15px] md:text-[16px] text-white/65 max-w-2xl mb-10 leading-relaxed font-light"
          >
            We design and develop premium websites, web applications, AI-powered solutions, SaaS platforms, and enterprise software that deliver measurable business value.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md sm:max-w-none"
          >
            <Link
              href="/contact"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 text-[11px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white px-8 py-4 rounded-xl shadow-[0_0_25px_rgba(0,82,255,0.35)] hover:shadow-[0_0_35px_rgba(0,240,255,0.55)] hover:scale-[1.02] active:scale-[0.98] transition-all text-center cursor-pointer"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-[11px] uppercase font-bold tracking-wider border border-white/15 hover:border-[#00f0ff]/45 text-white hover:text-[#00f0ff] px-8 py-4 rounded-xl bg-white/[0.03] backdrop-blur-md hover:bg-[#00f0ff]/5 transition-all text-center cursor-pointer"
            >
              <span>Book Free Consultation</span>
            </Link>
          </motion.div>

          {/* Hero Engineering Promise Strip with Vengeance UI BorderBeam */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="relative mt-12 w-full max-w-4xl rounded-2xl border border-white/10 bg-[#090b10]/85 backdrop-blur-xl px-5 py-4 overflow-hidden shadow-2xl"
          >
            <BorderBeam size={180} duration={10} colorFrom="#0052ff" colorTo="#00f0ff" borderWidth={1.5} />
            <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
              {[
                { label: 'Core Stack', val: 'Next.js 15 & React 19' },
                { label: 'Code Standard', val: '100% Custom Built' },
                { label: 'Headquarters', val: 'Rajkot, Gujarat' },
                { label: 'Consultation', val: 'Free Project Scoping' },
              ].map((item, i) => (
                <div key={i} className="flex flex-col border-l border-white/10 pl-3">
                  <span className="text-[9px] uppercase tracking-[0.18em] text-[#00f0ff] font-mono">
                    {item.label}
                  </span>
                  <span className="text-xs font-semibold text-white mt-0.5">{item.val}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Down indicator */}
        <div className="absolute bottom-5 flex flex-col items-center gap-1.5 animate-bounce text-white/30">
          <span className="text-[8px] uppercase tracking-[0.3em] font-medium font-display">Scroll</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* 2. INFINITE TECHNOLOGY MARQUEE */}
      <section className="border-y border-white/5 bg-[#030303] py-7 overflow-hidden relative z-10">
        <div className="animate-marquee gap-10">
          {[...technologies, ...technologies].map((tech, idx) => (
            <span
              key={idx}
              className="text-white/40 hover:text-[#00f0ff] transition-colors font-display font-semibold uppercase tracking-wider text-xs md:text-sm px-5 select-none"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* 3. SHOWCASE / AGENCY IDENTITY SECTION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-20 sm:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center mb-14">
          <div>
            <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
              Premium Agency Identity
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight leading-tight">
              We engineer software that <br />
              <span className="text-gradient">commands enterprise trust.</span>
            </h2>
          </div>
          <div>
            <p className="text-white/55 text-[13px] leading-relaxed font-light">
              AP Technologies rejects generic templates and bloated page builders. We write clean, high-speed custom software designed to convert visitors into paying customers and scale seamlessly as your business grows.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-8 rounded-2xl relative overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-[#0052ff]/15 border border-[#00f0ff]/20 flex items-center justify-center text-[#00f0ff] mb-5">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold text-[#00f0ff] tracking-[0.2em] font-display uppercase block mb-2">
              01 / Aesthetic
            </span>
            <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Luxury UI/UX Designs</h4>
            <p className="text-white/45 text-[11.5px] leading-relaxed">
              We craft dark-mode interfaces inspired by Linear, Stripe, and Vercel so your brand earns instant authority.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl relative overflow-hidden border-[#00f0ff]/25">
            <BorderBeam size={160} duration={9} colorFrom="#0052ff" colorTo="#00f0ff" />
            <div className="w-10 h-10 rounded-xl bg-[#0052ff]/15 border border-[#00f0ff]/20 flex items-center justify-center text-[#00f0ff] mb-5 relative z-10">
              <Terminal className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold text-[#00f0ff] tracking-[0.2em] font-display uppercase block mb-2 relative z-10">
              02 / Architecture
            </span>
            <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wide relative z-10">
              Scalable Frameworks
            </h4>
            <p className="text-white/45 text-[11.5px] leading-relaxed relative z-10">
              Next.js 15, TypeScript, Prisma ORM, and PostgreSQL. Strict type safety and modular architecture built for growth.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl relative overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-[#0052ff]/15 border border-[#00f0ff]/20 flex items-center justify-center text-[#00f0ff] mb-5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold text-[#00f0ff] tracking-[0.2em] font-display uppercase block mb-2">
              03 / Security
            </span>
            <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Hardened Security</h4>
            <p className="text-white/45 text-[11.5px] leading-relaxed">
              Protected with XSS sanitization, JWT sessions, Helmet security headers, rate limiting, and parameterized queries.
            </p>
          </div>
        </div>
      </section>

      {/* 4. REPRESENTATIVE SERVICES SECTION */}
      <section className="bg-[#030303] border-t border-white/5 py-20 sm:py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
              Full-Stack Scope
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
              Our Development Services
            </h2>
            <p className="text-white/55 text-[13px] mt-4 font-light">
              Explore our flagship capabilities across 28 specialized software development domains.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {serviceCards.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <div
                  key={idx}
                  className="glass-card p-8 rounded-2xl relative overflow-hidden group flex flex-col justify-between"
                >
                  {srv.featured && (
                    <BorderBeam size={150} duration={11} colorFrom="#0052ff" colorTo="#00f0ff" />
                  )}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-5">
                      <div className="p-3 rounded-xl bg-[#0052ff]/12 border border-[#00f0ff]/20 text-[#00f0ff] group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-white/10 font-display text-3xl font-extrabold group-hover:text-[#00f0ff]/20 transition-colors">
                        {srv.num}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-3 uppercase tracking-wide">{srv.title}</h4>
                    <p className="text-white/50 text-[11.5px] leading-relaxed mb-6">{srv.desc}</p>
                  </div>
                  <div className="relative z-10">
                    <Link000
                      href={`/services#${srv.slug}`}
                      className="text-[10px] text-[#00f0ff] hover:text-white uppercase font-bold tracking-wider transition-colors inline-flex items-center gap-1.5 w-fit pb-0.5"
                    >
                      Explore Service
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link000>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[10px] uppercase font-bold tracking-wider border border-white/10 hover:border-[#00f0ff]/40 hover:bg-[#00f0ff]/5 text-white hover:text-[#00f0ff] px-8 py-3.5 rounded-xl transition-all cursor-pointer"
            >
              View All 28 Services
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE TECHNOLOGY GRID (Vengeance UI HighlightGrid) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-20 sm:py-24 relative z-10 border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
            Modern Engineering Stack
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
            Interactive Tech Matrix
          </h2>
          <p className="text-white/50 text-[13px] mt-3 font-light">
            Hover across our production stack — built for speed, reliability, and global scale.
          </p>
        </div>

        {/* Desktop & Tablet Cursor-Tracking HighlightGrid */}
        <div className="hidden md:block">
          <HighlightGrid
            rows={HIGHLIGHT_TECH_ROWS}
            colors={['#0052ff', '#0099ff', '#00c4ff', '#0052ff']}
            className="min-h-[340px]"
          />
        </div>

        {/* Mobile Responsive Stack Grid (Zero Horizontal Overflow) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:hidden">
          {HIGHLIGHT_TECH_ROWS.flat().map((tech, i) => (
            <div
              key={i}
              className="glass p-3.5 rounded-xl border border-white/10 text-center font-mono text-[11px] text-white/80 uppercase tracking-wider"
            >
              {tech.label}
            </div>
          ))}
        </div>
      </section>

      {/* 6. PROCESS WORKFLOW TIMELINE */}
      <section className="bg-[#030303] border-t border-white/5 py-20 sm:py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Text & Animated Progress block */}
            <div className="lg:col-span-5 flex flex-col justify-center lg:sticky lg:top-28">
              <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
                Standardized Blueprint
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight leading-tight mb-6">
                Our 9-Stage <br />
                <span className="text-gradient">Engineering Process</span>
              </h2>
              <p className="text-white/50 text-[12.5px] leading-relaxed mb-8 font-light">
                Every engagement follows a transparent, milestone-driven timeline so you always know what is being designed, coded, tested, and shipped.
              </p>

              {/* Animated Progress Indicator */}
              <div className="glass p-5 rounded-2xl border border-white/8">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-mono mb-2.5">
                  <span className="text-white/50">Active Stage</span>
                  <span className="text-[#00f0ff] font-bold">
                    0{activeProcess + 1} / 09 — {processSteps[activeProcess].title}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#0052ff] to-[#00f0ff]"
                    initial={false}
                    animate={{ width: `${((activeProcess + 1) / processSteps.length) * 100}%` }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>

            {/* Smooth Framer Motion Timeline Accordion */}
            <div className="lg:col-span-7 space-y-3">
              {processSteps.map((step, idx) => {
                const isSelected = activeProcess === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveProcess(idx)}
                    className={`glass rounded-2xl p-5 border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'border-[#00f0ff]/35 bg-white/[0.04] shadow-[0_0_20px_rgba(0,240,255,0.06)]'
                        : 'border-white/5 hover:border-white/15 bg-white/[0.01]'
                    }`}
                  >
                    <div className="flex justify-between items-center select-none">
                      <div className="flex items-center gap-4">
                        <span
                          className={`text-[11px] font-bold font-display px-2.5 py-1 rounded-lg transition-colors ${
                            isSelected ? 'bg-[#00f0ff] text-black' : 'bg-white/5 text-white/50'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <h4 className="text-sm font-bold tracking-wide uppercase text-white">{step.title}</h4>
                      </div>
                      <svg
                        className={`w-4 h-4 text-white/40 transform transition-transform duration-250 ${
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
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 pl-12 text-white/60 text-[12px] leading-relaxed">
                            {step.desc}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. PORTFOLIO SHOWCASE PREVIEW (With Interactive Device Mockups & Live Demos) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-20 sm:py-24 relative z-10 border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-14">
          <div>
            <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
              Selected Works
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
              Featured Case Studies
            </h2>
          </div>
          <Link000
            href="/portfolio"
            className="text-[10px] uppercase font-bold tracking-wider text-[#00f0ff] hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer pb-0.5"
          >
            View All 15 Case Studies
            <ArrowRight className="w-3.5 h-3.5" />
          </Link000>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="glass rounded-2xl p-6 h-[380px] animate-pulse flex flex-col gap-4 border border-white/5"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {projects.map((proj, idx) => (
              <div
                key={idx}
                className="glass-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between group"
              >
                <div>
                  <CaseStudyMockup
                    type={
                      proj.mockupType ||
                      (proj.slug?.includes('real-estate')
                        ? 'proptech'
                        : proj.slug?.includes('architecture')
                          ? 'studio'
                          : 'healthtech')
                    }
                    title={proj.title}
                  />
                  <span className="text-[#00f0ff] text-[9px] font-bold font-display uppercase tracking-wider block mb-2">
                    {proj.category}
                  </span>
                  <h4 className="text-xl font-bold text-white uppercase tracking-wide mb-2.5">{proj.title}</h4>
                  <p className="text-white/50 text-[11.5px] leading-relaxed mb-5">{proj.overview}</p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {(proj.technologies || '')
                      .split(',')
                      .slice(0, 4)
                      .map((tech: string, tIdx: number) => (
                        <span
                          key={tIdx}
                          className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/5 text-white/60"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                  </div>
                  <Link000
                    href={`/portfolio/${proj.slug}`}
                    className="text-[10px] uppercase font-bold tracking-wider text-white hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1.5 pb-0.5"
                  >
                    View Case Study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link000>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Interactive Live Concept Demos Strip */}
        <div className="glass rounded-2xl p-6 border border-white/8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#0052ff]/15 border border-[#00f0ff]/20 text-[#00f0ff]">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-white">Interactive Live Concept Demos</h5>
              <p className="text-[11px] text-white/50">Experience our live front-end engineering quality in the browser.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/demo/aawas"
              className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-[#00f0ff]/10 border border-white/10 hover:border-[#00f0ff]/35 text-[10px] font-bold uppercase tracking-wider text-white/80 hover:text-[#00f0ff] transition-all"
            >
              Aawas 3D Elevation ↗
            </Link>
            <Link
              href="/demo/architecture"
              className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-[#00f0ff]/10 border border-white/10 hover:border-[#00f0ff]/35 text-[10px] font-bold uppercase tracking-wider text-white/80 hover:text-[#00f0ff] transition-all"
            >
              Architecture Studio ↗
            </Link>
            <Link
              href="/demo/cafe"
              className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-[#00f0ff]/10 border border-white/10 hover:border-[#00f0ff]/35 text-[10px] font-bold uppercase tracking-wider text-white/80 hover:text-[#00f0ff] transition-all"
            >
              Luxury Cafe Experience ↗
            </Link>
          </div>
        </div>
      </section>

      {/* 8. WHY AP TECHNOLOGIES */}
      <section className="bg-[#030303] border-t border-white/5 py-20 sm:py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
              Why Choose Us
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
              Built for Enterprise Trust
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trustPillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="glass-card p-8 rounded-2xl group">
                  <div className="p-3 rounded-xl bg-white/[0.04] border border-white/8 text-[#00f0ff] w-fit mb-5 group-hover:bg-[#0052ff]/15 group-hover:border-[#00f0ff]/30 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2 uppercase tracking-wide font-display">
                    {item.title}
                  </h4>
                  <p className="text-white/45 text-[11.5px] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CLIENT ENDORSEMENTS / FOUNDER GUARANTEE (Zero Fake Reviews) */}
      <section className="max-w-5xl mx-auto px-5 sm:px-6 py-20 sm:py-24 relative z-10 border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
            Transparency &amp; Trust
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
            {testimonials.length > 0 ? 'Verified Client Feedback' : 'Our Founder Guarantee'}
          </h2>
        </div>

        {testimonials.length > 0 ? (
          <div className="glass p-8 sm:p-10 rounded-3xl border border-white/10 relative select-none text-center">
            <span className="absolute top-4 left-8 text-white/5 text-7xl font-serif">“</span>
            <p className="text-base md:text-lg text-white/85 leading-relaxed mb-8 italic relative z-10">
              {testimonials[testimonialIdx].text}
            </p>
            <h5 className="text-sm font-bold text-white tracking-wider uppercase">
              {testimonials[testimonialIdx].name}
            </h5>
            <p className="text-[10px] text-[#00f0ff] uppercase tracking-widest mt-1">
              {testimonials[testimonialIdx].role} • {testimonials[testimonialIdx].company}
            </p>
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`View testimonial ${idx + 1}`}
                  onClick={() => setTestimonialIdx(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                    testimonialIdx === idx ? 'bg-[#00f0ff] w-6' : 'bg-white/20 w-2.5'
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="glass p-8 sm:p-10 rounded-3xl border border-white/10 relative overflow-hidden">
            <BorderBeam size={200} duration={12} colorFrom="#0052ff" colorTo="#00f0ff" />
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/25 text-[#00f0ff] text-[9px] font-mono uppercase tracking-widest">
                  Zero Fake Reviews • Editable Client Slot
                </span>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed font-light">
                  “We never publish fabricated testimonials or inflated numbers. Every project at AP Technologies is led personally from initial architecture through production launch—delivering clean source code, transparent pricing, and measurable business outcomes.”
                </p>
                <div className="pt-2">
                  <p className="text-sm font-bold text-white uppercase tracking-wider font-display">
                    Akshat Tarapara
                  </p>
                  <p className="text-[10px] text-[#00f0ff] uppercase tracking-widest">
                    Founder &amp; CEO • AP Technologies, Rajkot
                  </p>
                </div>
              </div>
              <div className="md:col-span-4 flex flex-col gap-3 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
                <div className="flex items-center gap-2.5 text-xs text-white/75">
                  <Check className="w-4 h-4 text-[#00f0ff] shrink-0" />
                  <span>Direct Founder Communication</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-white/75">
                  <Check className="w-4 h-4 text-[#00f0ff] shrink-0" />
                  <span>100% Code Ownership</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-white/75">
                  <Check className="w-4 h-4 text-[#00f0ff] shrink-0" />
                  <span>Milestone-Based Delivery</span>
                </div>
                <Link
                  href="/contact"
                  className="mt-2 w-full text-center text-[10px] uppercase font-bold tracking-wider bg-white/10 hover:bg-[#00f0ff] hover:text-black text-white py-3 rounded-xl transition-all"
                >
                  Schedule Discovery Call
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 10. PRICING PREVIEW */}
      <section className="bg-[#030303] border-t border-white/5 py-20 sm:py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
              Pricing Plans
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
              Transparent Pricing
            </h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
              {[1, 2, 3].map((n) => (
                <div key={n} className="glass rounded-2xl p-8 h-[360px] border border-white/5" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricing.map((p, idx) => {
                const features = JSON.parse(p.features || '[]');
                let buttonText = 'Get Started';
                if (p.name.includes('Business') || idx === 1) buttonText = 'Start Your Project';
                if (p.name.includes('Enterprise') || idx === 2) buttonText = 'Request a Quote';

                return (
                  <div
                    key={idx}
                    className={`glass-card p-8 rounded-3xl flex flex-col justify-between border relative overflow-hidden ${
                      p.popular
                        ? 'border-[#00f0ff]/35 shadow-[0_0_30px_rgba(0,240,255,0.08)] bg-[#0c0e14]'
                        : 'border-white/5'
                    }`}
                  >
                    {p.popular && (
                      <>
                        <BorderBeam size={200} duration={8} colorFrom="#0052ff" colorTo="#00f0ff" />
                        <span className="absolute top-4 right-5 bg-[#00f0ff] text-black text-[8px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md z-10">
                          Most Popular
                        </span>
                      </>
                    )}
                    <div className="relative z-10">
                      <h4 className="text-lg font-bold text-white uppercase tracking-wide mb-2 font-display">
                        {p.name}
                      </h4>
                      <div className="flex flex-wrap items-baseline gap-1.5 mb-6">
                        <span className="text-2xl md:text-3xl font-black text-white font-display">{p.price}</span>
                        <span className="text-white/40 text-[10px] uppercase font-bold tracking-wider">
                          / {p.billing}
                        </span>
                      </div>

                      <ul className="space-y-3 text-white/65 text-[11.5px] mb-8 border-t border-white/5 pt-6 font-light">
                        {features.map((f: string, fIdx: number) => (
                          <li key={fIdx} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-[#00f0ff] shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href="/contact"
                      className={`relative z-10 w-full text-center block text-[10px] uppercase font-bold tracking-wider py-3.5 rounded-xl transition-all cursor-pointer ${
                        p.popular
                          ? 'bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white shadow-[0_0_15px_rgba(0,82,255,0.25)] hover:shadow-[0_0_25px_rgba(0,240,255,0.4)]'
                          : 'border border-white/10 hover:border-[#00f0ff]/40 text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      {buttonText}
                    </Link>
                  </div>
                );
              })}
            </div>
          )}

          <p className="text-center text-white/45 text-[11.5px] max-w-2xl mx-auto mt-10 leading-relaxed font-light">
            Every project is unique. Final pricing depends on project scope, features, integrations, and timeline. Contact AP Technologies for a free consultation and a custom quote.
          </p>
        </div>
      </section>

      {/* 11. FAQ SECTION (Smooth Framer Motion Accordion) */}
      <section className="max-w-4xl mx-auto px-5 sm:px-6 py-20 sm:py-24 relative z-10 border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
            Information Desk
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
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
                  isSelected
                    ? 'border-[#00f0ff]/30 bg-white/[0.04]'
                    : 'border-white/5 hover:border-white/15 bg-white/[0.01]'
                }`}
              >
                <div className="flex justify-between items-center gap-4 select-none">
                  <h4 className="text-xs md:text-sm font-bold tracking-wide uppercase text-white">
                    {faq.question}
                  </h4>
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
                      className="overflow-hidden mt-4 text-white/55 text-[12px] leading-relaxed"
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 12. HIGH-CONVERTING FINAL CTA BANNER (Skiper UI TextRoll + Vengeance UI BorderBeam) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 pb-24 relative z-10">
        <div className="glass rounded-3xl p-8 sm:p-14 border border-white/10 text-center relative overflow-hidden bg-gradient-to-br from-[#080c18] via-[#050505] to-[#06121a]">
          <BorderBeam size={240} duration={9} colorFrom="#0052ff" colorTo="#00f0ff" />
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <span className="text-[#00f0ff] text-[10px] font-mono tracking-[0.25em] uppercase mb-4">
              Ready To Launch Your Product?
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black font-display text-white uppercase tracking-tight mb-4">
              Let&apos;s Build Something <br />
              <span className="text-accent-gradient inline-block mt-1">
                <TextRoll center>Extraordinary</TextRoll>
              </span>
            </h2>
            <p className="text-white/55 text-xs sm:text-[13px] leading-relaxed mb-8 max-w-lg font-light">
              Share your idea with AP Technologies today. Get a tailored architecture roadmap, timeline, and transparent INR quote within 12 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-[11px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white px-8 py-4 rounded-xl shadow-[0_0_25px_rgba(0,82,255,0.35)] hover:scale-[1.02] transition-all"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/919723690712?text=Hello%20AP%20Technologies,%20I%20want%20to%20start%20a%20project!"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-[11px] uppercase font-bold tracking-wider border border-white/15 hover:border-[#00f0ff]/40 text-white hover:text-[#00f0ff] px-8 py-4 rounded-xl bg-white/[0.03] transition-all"
              >
                WhatsApp +91 97236 90712
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
