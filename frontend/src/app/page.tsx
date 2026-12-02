'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Globe,
  Pause,
  Play,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import ParticleNetwork from '@/components/ParticleNetwork';
import { CountryFlag } from '@/components/CountryFlag';
import { api } from '@/lib/api';
import { LightLines } from '@/components/ui/light-lines';
import { BorderBeam } from '@/components/ui/border-beam';
import { FlipFadeText } from '@/components/ui/flip-fade-text';
import { HighlightGrid } from '@/components/ui/highlight-grid';
import { Link000 } from '@/components/ui/skiper-ui/skiper40';
import { TextRoll } from '@/components/ui/skiper-ui/skiper58';

const FALLBACK_PROJECTS = [
  {
    slug: 'healthcare-platform',
    title: 'Healthcare Platform',
    category: 'HealthTech & SaaS',
    overview: 'A scalable, HIPAA-ready patient dashboard, clinical scheduling portal, and encrypted telehealth suite.',
    technologies: 'React, Next.js, Node.js, Express, PostgreSQL',
    featured: true,
    coverImage: '/images/case-healthtech.jpg',
  },
  {
    slug: 'real-estate-platform',
    title: 'Real Estate Platform',
    category: 'PropTech',
    overview: 'A luxury property discovery and agent directory platform featuring interactive filtering and map views.',
    technologies: 'React, Next.js, Node.js, Express, PostgreSQL',
    featured: true,
    coverImage: '/images/case-proptech.jpg',
  },
  {
    slug: 'architecture-studio',
    title: 'Architecture Studio',
    category: 'Design & Portfolio',
    overview: 'Bespoke editorial showcase with smooth kinetic scrolling, spatial galleries, and blueprint downloads.',
    technologies: 'React, Next.js, GSAP, Tailwind v4, Framer Motion',
    featured: true,
    coverImage: '/images/studio-culture.jpg',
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

const EDITORIAL_TILES = [
  {
    tag: 'Architecture',
    title: 'Multi-Tenant SaaS Engineering',
    summary: 'Isolated tenant schemas, subscription billing via Razorpay & Stripe, and role-based admin consoles built on Next.js 15.',
    href: '/services#saas-development',
    theme: 'dark',
    image: '/images/case-healthtech.jpg',
  },
  {
    tag: 'Artificial Intelligence',
    title: 'Applied LLM & Chatbot Workflows',
    summary: 'Custom Gemini and OpenAI integrations that automate customer support, extract structured data, and accelerate operations.',
    href: '/services#ai-integration',
    theme: 'light',
    image: '',
  },
  {
    tag: 'Enterprise Systems',
    title: 'Custom ERP & CRM Pipelines',
    summary: 'Unified inventory, invoicing, sales pipelines, and real-time analytics dashboards tailored to your exact business workflow.',
    href: '/services#custom-crm',
    theme: 'dark',
    image: '/images/studio-culture.jpg',
  },
  {
    tag: 'Commerce & Spatial',
    title: '3D Showcases & Digital Storefronts',
    summary: 'Sub-second catalogs, spatial 3D showcases, and seamless Razorpay/Stripe checkout experiences built to convert.',
    href: '/services#e-commerce-development',
    theme: 'dark',
    image: '/images/case-proptech.jpg',
  },
  {
    tag: 'Perspective',
    title: 'Why Custom Code Beats Templates',
    summary: 'Eliminate bloated plugins and slow page builders. Clean TypeScript codebases achieve 95+ Lighthouse scores effortlessly.',
    href: '/blog/nextjs-15-tailwind-v4-guide',
    theme: 'light',
    image: '',
  },
  {
    tag: 'Web Platforms',
    title: 'Next.js 15 Corporate Portals',
    summary: 'Server-rendered speed, technical JSON-LD SEO, and luxury dark-mode design systems that earn instant client trust.',
    href: '/services#nextjs-development',
    theme: 'dark',
    image: '/images/ai-abstract.jpg',
  },
  {
    tag: 'Security',
    title: 'Hardened API & Data Protection',
    summary: 'Parameterized Prisma queries, JWT authentication, rate limiting, and Helmet security headers baked into every backend.',
    href: '/blog/building-secure-enterprise-apis',
    theme: 'light',
    image: '',
  },
  {
    tag: 'Infrastructure',
    title: 'Cloud Deployment & CI/CD',
    summary: 'Automated Git pipelines, Docker containers, and resilient cloud hosting across AWS, Railway, and edge networks.',
    href: '/services#cloud-deployment',
    theme: 'dark',
    image: '/images/founder-office.jpg',
  },
];

const CLIENT_COUNTRIES = [
  {
    code: 'IN',
    name: 'India',
    hub: 'HQ • Rajkot, Gujarat',
    focus: 'SaaS Platforms, Business Websites & Custom ERP/CRM',
    timezone: 'IST (GMT+5:30)',
  },
  {
    code: 'US',
    name: 'United States',
    hub: 'Remote Delivery',
    focus: 'HealthTech Portals, AI Workflows & Next.js Web Apps',
    timezone: 'EST / PST Overlap',
  },
  {
    code: 'AE',
    name: 'United Arab Emirates',
    hub: 'Dubai & Abu Dhabi',
    focus: 'PropTech Real Estate, 3D Showcases & Corporate Sites',
    timezone: 'GST (GMT+4)',
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    hub: 'London & Remote',
    focus: 'FinTech Dashboards & Custom Web Applications',
    timezone: 'GMT / BST Overlap',
  },
  {
    code: 'CA',
    name: 'Canada',
    hub: 'Toronto & Remote',
    focus: 'E-Commerce Portals & SaaS MVPs',
    timezone: 'EST Overlap',
  },
  {
    code: 'AU',
    name: 'Australia',
    hub: 'Sydney & Melbourne',
    focus: 'Booking Systems & Service Business Websites',
    timezone: 'AEST Overlap',
  },
  {
    code: 'SG',
    name: 'Singapore',
    hub: 'APAC Tech Hub',
    focus: 'AI Chatbots, API Integrations & Cloud Systems',
    timezone: 'SGT (GMT+8)',
  },
  {
    code: 'DE',
    name: 'Germany',
    hub: 'Europe Remote',
    focus: 'B2B Engineering Portals & Industrial Software',
    timezone: 'CET Overlap',
  },
];

const NEWS_ITEMS = [
  {
    date: 'Engineering Release',
    category: 'Architecture',
    title: 'Next.js 15 & Tailwind v4 Production Stack Standardized Across All Client Builds',
    href: '/blog/nextjs-15-tailwind-v4-guide',
  },
  {
    date: 'Transparent Pricing',
    category: 'Packages',
    title: 'Clear INR Packages Launched: Starter Websites From ₹14,999 & Business Suites at ₹29,999',
    href: '/pricing',
  },
  {
    date: 'Interactive Showcase',
    category: 'Live Demos',
    title: 'Experience Our 3D Architecture, Real Estate & Luxury Cafe Browser Demos Live',
    href: '/demo/aawas',
  },
  {
    date: 'Security Standard',
    category: 'Backend',
    title: 'Zero-Trust Express & Prisma API Hardening Applied to Every Enterprise Delivery',
    href: '/blog/building-secure-enterprise-apis',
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

export default function HomePage() {
  const [projects, setProjects] = useState<any[]>(FALLBACK_PROJECTS);
  const [pricing, setPricing] = useState<any[]>(FALLBACK_PRICING);
  const [faqs, setFaqs] = useState<any[]>(FALLBACK_FAQS);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [motionPaused, setMotionPaused] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [mobileTechIdx, setMobileTechIdx] = useState(0);
  const [activeCountryIdx, setActiveCountryIdx] = useState(0);

  const [newsIndex, setNewsIndex] = useState(0);
  const [newsPlaying, setNewsPlaying] = useState(true);

  // Scroll-linked refs powered natively by Framer Motion (works identically on iOS, Android, and Desktop)
  const pillarsStageRef = useRef<HTMLDivElement>(null);
  const mobilePillarsRef = useRef<HTMLDivElement>(null);
  const careersScrollRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: pillarsProgress } = useScroll({
    target: pillarsStageRef,
    offset: ['start end', 'end start'],
  });
  const smoothPillarsProgress = useSpring(pillarsProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  const card1Y = useTransform(smoothPillarsProgress, [0, 1], [120, -160]);
  const card2Y = useTransform(smoothPillarsProgress, [0, 1], [220, -220]);
  const card3Y = useTransform(smoothPillarsProgress, [0, 1], [300, -140]);

  const { scrollYProgress: mobilePillarsProgress } = useScroll({
    target: mobilePillarsRef,
    offset: ['start end', 'end start'],
  });
  const smoothMobilePillars = useSpring(mobilePillarsProgress, { stiffness: 140, damping: 24, mass: 0.3 });
  const mobCard1Y = useTransform(smoothMobilePillars, [0, 0.5, 1], [28, 0, -18]);
  const mobCard2Y = useTransform(smoothMobilePillars, [0, 0.5, 1], [44, 0, -24]);
  const mobCard3Y = useTransform(smoothMobilePillars, [0, 0.5, 1], [60, 0, -30]);
  const mobCard1Scale = useTransform(smoothMobilePillars, [0, 0.45, 1], [0.94, 1, 0.98]);

  const { scrollYProgress: careersScrollProgress } = useScroll({
    target: careersScrollRef,
    offset: ['start end', 'center center'],
  });
  const smoothCareersProgress = useSpring(careersScrollProgress, { stiffness: 120, damping: 24, mass: 0.35 });
  const careersMediaScale = useTransform(smoothCareersProgress, [0, 1], [0.88, 1]);
  const careersMediaOpacity = useTransform(smoothCareersProgress, [0, 0.6], [0.65, 1]);
  const careersTextY = useTransform(smoothCareersProgress, [0, 1], [36, 0]);
  const careersTextOpacity = useTransform(smoothCareersProgress, [0.15, 0.9], [0.35, 1]);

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

  useEffect(() => {
    if (!newsPlaying) return;
    const timer = setInterval(() => {
      setNewsIndex((prev) => (prev + 1) % NEWS_ITEMS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [newsPlaying]);

  useEffect(() => {
    const timer = setInterval(() => {
      setMobileTechIdx((prev) => (prev + 1) % HIGHLIGHT_TECH_ROWS.flat().length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const spotlightPrimary = projects[0] || FALLBACK_PROJECTS[0];
  const spotlightSecondary = [
    ...projects.slice(1),
    { slug: 'saas-crm', title: 'SaaS CRM Platform', category: 'Enterprise SaaS' },
    { slug: 'finance-dashboard', title: 'FinTech Analytics Suite', category: 'FinTech' },
  ].slice(0, 4);

  return (
    <div className="relative w-full overflow-x-clip bg-[#000000]">
      {/* ============================================================ */}
      {/* 1. ACCENTURE-STYLE KINETIC HERO SECTION                      */}
      {/* ============================================================ */}
      <section className="relative min-h-[88vh] flex flex-col justify-center px-5 sm:px-8 lg:px-12 pt-28 pb-20 overflow-hidden bg-[#000000]">
        {/* Ambient AI Core Photo Layer */}
        <img
          src="/images/ai-abstract.jpg"
          alt="AP Technologies 3D Neural Glass Artwork"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-screen pointer-events-none select-none z-0"
        />

        {!motionPaused && (
          <>
            <div className="absolute inset-0 pointer-events-none select-none z-0 opacity-60">
              <LightLines
                gradientFrom="#0052ff"
                gradientTo="#00f0ff"
                lightColor="#00f0ff"
                lineColor="#ffffff"
                linesOpacity={0.04}
                lightsOpacity={0.55}
                speedMultiplier={0.9}
              />
            </div>
            <ParticleNetwork />
          </>
        )}

        <div className="absolute top-[15%] left-[8%] w-[300px] sm:w-[440px] h-[300px] sm:h-[440px] rounded-full bg-[#0052ff]/16 blur-[130px] pointer-events-none z-0" />
        <div className="absolute bottom-[10%] right-[10%] w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] rounded-full bg-[#00f0ff]/14 blur-[130px] pointer-events-none z-0" />
        <div className="bg-grid-glow" />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#00f0ff]/25 bg-black/50 backdrop-blur-md mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
            <span className="text-[10px] tracking-[0.2em] font-display font-bold uppercase text-white/85">
              AP Technologies • Rajkot, Gujarat • Global Delivery
            </span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-[2.15rem] sm:text-6xl md:text-7xl xl:text-[5.25rem] font-black font-display tracking-tight text-white uppercase leading-[0.98]"
              >
                Together We <br />
                <span className="inline-flex items-center gap-2 sm:gap-3">
                  <span>Rein</span>
                  <svg
                    viewBox="0 0 36 42"
                    className="w-7 h-9 sm:w-11 sm:h-13 md:w-14 md:h-16 inline-block text-[#00f0ff] drop-shadow-[0_0_18px_rgba(0,240,255,0.55)]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 5L29 21L6 37"
                      stroke="url(#heroChevronGrad)"
                      strokeWidth="7"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                    />
                    <defs>
                      <linearGradient id="heroChevronGrad" x1="6" y1="5" x2="29" y2="37" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#0052ff" />
                        <stop offset="1" stopColor="#00f0ff" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span>ent</span>
                </span>
                <br />
                <span className="text-accent-gradient">Digital Growth.</span>
              </motion.h1>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-display uppercase tracking-widest text-white/65">
                <span>Engineering</span>
                <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#0052ff]/20 border border-[#00f0ff]/35 backdrop-blur-md">
                  <FlipFadeText
                    words={['SAAS PLATFORMS', 'WEB APPS', 'AI SYSTEMS', 'CUSTOM CRMS']}
                    interval={2500}
                    textClassName="text-xs sm:text-sm font-bold tracking-widest text-[#00f0ff] dark:text-[#00f0ff]"
                  />
                </span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-4 flex flex-col justify-end"
            >
              <div className="w-16 h-1.5 bg-gradient-to-r from-[#0052ff] to-[#00f0ff] mb-5 rounded-full" />
              <h2 className="text-lg sm:text-xl font-bold font-display text-white mb-3 tracking-tight">
                Shaping tomorrow&apos;s software, today.
              </h2>
              <p className="text-white/65 text-xs sm:text-[13px] leading-relaxed font-light mb-7">
                We design and develop custom websites, AI-powered solutions, SaaS platforms, and enterprise software that deliver measurable business value.
              </p>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-between gap-3 text-[11px] uppercase font-bold tracking-wider bg-white text-black hover:bg-[#00f0ff] px-5 py-3.5 rounded-xl transition-all shadow-[0_0_25px_rgba(0,240,255,0.2)]"
                >
                  <span>Start Your Project</span>
                  <span className="w-7 h-7 rounded-lg bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 text-[11px] uppercase font-bold tracking-wider border border-white/20 hover:border-[#00f0ff]/45 text-white hover:text-[#00f0ff] px-6 py-3.5 rounded-xl bg-black/40 backdrop-blur-md transition-all"
                >
                  Book Free Consultation
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full mt-10 lg:mt-0">
          <button
            type="button"
            onClick={() => setMotionPaused((prev) => !prev)}
            aria-label={motionPaused ? 'Play background animation' : 'Pause background animation'}
            className="lg:absolute lg:bottom-6 lg:left-12 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-[10px] uppercase tracking-wider font-mono text-white/75 hover:text-white transition-colors cursor-pointer"
          >
            {motionPaused ? <Play className="w-3 h-3 text-[#00f0ff]" /> : <Pause className="w-3 h-3 text-[#00f0ff]" />}
            <span>{motionPaused ? 'Play Motion' : 'Pause Motion'}</span>
          </button>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. 4x2 EDITORIAL CAPABILITIES GRID (With Real Photos)        */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-20 sm:py-24 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
          <div>
            <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-2">
              Capabilities &amp; Insights
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white uppercase tracking-tight">
              What We Build For Modern Businesses
            </h2>
          </div>
          <Link000
            href="/services"
            className="text-[10px] uppercase font-bold tracking-wider text-[#00f0ff] hover:text-white inline-flex items-center gap-1.5 pb-0.5"
          >
            Explore All 28 Services
            <ArrowRight className="w-3.5 h-3.5" />
          </Link000>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {EDITORIAL_TILES.map((tile, idx) => {
            const isLight = tile.theme === 'light';
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.05 }}
                whileTap={{ scale: 0.985 }}
              >
                <Link
                  href={tile.href}
                  className={`group relative min-h-[250px] sm:h-[315px] rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between p-6 ${
                    isLight
                      ? 'bg-[#f4f6fa] border-white/20 text-[#050505]'
                      : 'bg-[#070a12] border-white/10 text-white'
                  }`}
                >
                  {/* Real Photographic Backdrop on Dark Tiles */}
                  {!isLight && tile.image && (
                    <>
                      <img
                        src={tile.image}
                        alt={tile.title}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#03050a] via-[#03050a]/75 to-[#03050a]/45 pointer-events-none" />
                    </>
                  )}

                  {/* Front Face */}
                  <div className="relative z-10 transition-all duration-300 lg:group-hover:opacity-15 lg:group-hover:blur-[2px]">
                    <span
                      className={`text-[9px] font-mono uppercase tracking-[0.2em] block mb-2.5 font-bold ${
                        isLight ? 'text-[#0052ff]' : 'text-[#00f0ff]'
                      }`}
                    >
                      {tile.tag}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold font-display leading-snug tracking-tight">
                      {tile.title}
                    </h3>
                    <p
                      className={`lg:hidden mt-3 text-[11.5px] leading-relaxed line-clamp-2 ${
                        isLight ? 'text-black/75' : 'text-white/75'
                      }`}
                    >
                      {tile.summary}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider transition-opacity duration-300 lg:group-hover:opacity-0 mt-4">
                    <span className={isLight ? 'text-black/50' : 'text-white/60'}>0{idx + 1}</span>
                    <span className={`hidden lg:inline ${isLight ? 'text-[#0052ff]' : 'text-[#00f0ff]'}`}>
                      Hover to expand
                    </span>
                    <span className={`inline-flex lg:hidden items-center gap-1 ${isLight ? 'text-[#0052ff]' : 'text-[#00f0ff]'}`}>
                      Explore <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Accenture-style Desktop Hover Card-Back Scrim Reveal */}
                  <div className="hidden lg:flex absolute inset-0 z-20 p-6 flex-col justify-between opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 backdrop-blur-md bg-[#050811]/92 text-white">
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] block mb-2.5">
                        {tile.tag}
                      </span>
                      <p className="text-xs leading-relaxed text-white/85 font-light">{tile.summary}</p>
                    </div>
                    <div className="flex items-center justify-end gap-2 text-[10px] font-bold uppercase tracking-wider text-[#00f0ff]">
                      <span>Expand</span>
                      <span className="w-6 h-6 rounded bg-[#0052ff] text-white flex items-center justify-center">
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. 50/50 LEADERSHIP QUOTE BLOCK (Real Founder Studio Photo)  */}
      {/* ============================================================ */}
      <section className="border-y border-white/8 bg-[#000000] py-20 sm:py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left 50%: Photorealistic Founder Portrait Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5 }}
              className="relative rounded-3xl border border-white/10 bg-[#05070d] overflow-hidden aspect-[4/3] shadow-2xl"
            >
              <BorderBeam size={190} duration={10} colorFrom="#0052ff" colorTo="#00f0ff" />
              <img
                src="/images/founder-office.jpg"
                alt="Akshat Tarapara - Founder & CEO, AP Technologies"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <img
                  src="/logo.jpg"
                  alt="AP Technologies"
                  className="w-9 h-9 rounded-full border border-white/25"
                />
                <span className="text-[9px] font-mono uppercase tracking-widest text-[#00f0ff] px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#00f0ff]/30">
                  Founder &amp; CEO
                </span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 z-10">
                <h4 className="text-lg font-bold text-white uppercase tracking-wider font-display">
                  Akshat Tarapara
                </h4>
                <p className="text-[11px] text-[#00f0ff] uppercase tracking-widest mt-0.5">
                  AP Technologies • Rajkot, Gujarat
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right 50%: Large Editorial Quote */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[#00f0ff] text-[10px] font-mono uppercase tracking-[0.25em] block">
              Leadership Perspective
            </span>
            <blockquote className="text-xl sm:text-3xl lg:text-[2rem] font-display font-medium text-white leading-[1.3] tracking-tight">
              “Technology should never feel like a generic template. We engineer fast, secure, and bespoke digital products built around human clarity and measurable business growth.”
            </blockquote>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <span className="text-xs text-white/50">Akshat Tarapara — Founder &amp; CEO</span>
              <Link000
                href="/about"
                className="text-[10px] uppercase font-bold tracking-wider text-[#00f0ff] hover:text-white inline-flex items-center gap-1.5 pb-0.5"
              >
                Meet Our Team
                <ArrowRight className="w-3.5 h-3.5" />
              </Link000>
              <a
                href="https://www.linkedin.com/in/akshat-tarapra-645a45294"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] uppercase font-bold tracking-wider text-white/75 hover:text-[#00f0ff] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-[#00f0ff]/40 transition-all"
              >
                <svg
                  className="w-3.5 h-3.5 text-[#00f0ff] shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
                LinkedIn Profile
              </a>
              <Link
                href="/contact"
                className="text-[10px] uppercase font-bold tracking-wider text-black bg-[#00f0ff] hover:bg-white inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-colors"
              >
                Book Founder Call
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. CASE STUDY SPOTLIGHT (Real UI Product Mockup Photography) */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-20 sm:py-24 relative z-10">
        <div className="mb-12">
          <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-2">
            Case Study Spotlight
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
            Engineered For Real Business Impact
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Columns: Flagship Case Study with Photorealistic Mockup */}
          <div className="lg:col-span-8 glass-card p-5 sm:p-8 rounded-3xl border border-white/10">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#05070d]">
              <img
                src={spotlightPrimary.coverImage || '/images/case-healthtech.jpg'}
                alt={spotlightPrimary.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#00f0ff]/30 text-[9px] font-mono uppercase text-[#00f0ff]">
                Flagship Architecture
              </div>
            </div>

            <div className="mt-6">
              <span className="text-[#00f0ff] text-[10px] font-mono uppercase tracking-widest block mb-2">
                {spotlightPrimary.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white uppercase tracking-tight mb-3">
                {spotlightPrimary.title}
              </h3>
              <p className="text-white/60 text-xs sm:text-[13.5px] leading-relaxed mb-6 max-w-2xl font-light">
                {spotlightPrimary.overview}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {(spotlightPrimary.technologies || '').split(',').map((t: string, i: number) => (
                    <span
                      key={i}
                      className="text-[9px] font-mono px-2.5 py-1 rounded bg-white/[0.04] border border-white/8 text-white/70"
                    >
                      {t.trim()}
                    </span>
                  ))}
                </div>
                <Link000
                  href={`/portfolio/${spotlightPrimary.slug}`}
                  className="text-[10px] uppercase font-bold tracking-wider text-[#00f0ff] hover:text-white inline-flex items-center gap-1.5 pb-0.5"
                >
                  Read Case Study
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link000>
              </div>
            </div>
          </div>

          {/* Right 4 Columns (Sticky Rail): Secondary Spotlights + Live Demos */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10">
              <img
                src="/images/case-proptech.jpg"
                alt="3D Spatial PropTech Architecture"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white">
                  3D PropTech &amp; Spatial UI
                </span>
                <Link href="/portfolio/real-estate-platform" className="text-[9px] text-[#00f0ff] uppercase font-bold">
                  View →
                </Link>
              </div>
            </div>

            {spotlightSecondary.map((item, idx) => (
              <Link
                key={idx}
                href={`/portfolio/${item.slug}`}
                className="group block glass p-4 rounded-2xl border border-white/8 hover:border-[#00f0ff]/35 transition-all"
              >
                <span className="text-[9px] font-mono uppercase tracking-wider text-[#00f0ff] block mb-1">
                  {item.category}
                </span>
                <div className="flex items-center justify-between gap-3">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide group-hover:text-[#00f0ff] transition-colors">
                    {item.title}
                  </h4>
                  <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-[#00f0ff] group-hover:translate-x-1 transition-all shrink-0" />
                </div>
              </Link>
            ))}

            <div className="glass p-5 rounded-2xl border border-[#00f0ff]/20 bg-[#050a14]">
              <div className="flex items-center gap-2 text-[#00f0ff] text-[10px] font-bold uppercase tracking-wider mb-3">
                <Globe className="w-3.5 h-3.5" />
                <span>Interactive Live Demos</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/demo/aawas"
                  className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-[#00f0ff] hover:text-black text-[10px] font-bold uppercase tracking-wider text-white/80 transition-all"
                >
                  Aawas 3D ↗
                </Link>
                <Link
                  href="/demo/architecture"
                  className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-[#00f0ff] hover:text-black text-[10px] font-bold uppercase tracking-wider text-white/80 transition-all"
                >
                  Architecture ↗
                </Link>
                <Link
                  href="/demo/cafe"
                  className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-[#00f0ff] hover:text-black text-[10px] font-bold uppercase tracking-wider text-white/80 transition-all"
                >
                  Luxury Cafe ↗
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. GLOBAL CLIENT FOOTPRINT (Countries We Work With)          */}
      {/* ============================================================ */}
      <section className="border-t border-white/5 bg-[#020307] py-20 sm:py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-2">
                Worldwide Collaboration
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
                Countries &amp; Clients We Serve
              </h2>
            </div>
            <p className="text-white/50 text-xs sm:text-[13px] max-w-md font-light">
              Based in Rajkot, India — partnering seamlessly with founders, startups, and enterprises across global time zones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CLIENT_COUNTRIES.map((country, idx) => {
              const isSelected = activeCountryIdx === idx;
              return (
                <motion.button
                  key={country.code}
                  type="button"
                  onClick={() => setActiveCountryIdx(idx)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.35, delay: (idx % 4) * 0.05 }}
                  whileTap={{ scale: 0.98 }}
                  className={`text-left p-6 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? 'bg-[#081022] border-[#00f0ff]/45 shadow-[0_0_25px_rgba(0,240,255,0.1)]'
                      : 'bg-white/[0.02] border-white/8 hover:border-white/20'
                  }`}
                >
                  {isSelected && <BorderBeam size={120} duration={8} colorFrom="#0052ff" colorTo="#00f0ff" />}
                  <div className="relative z-10 flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <CountryFlag code={country.code} />
                      <span className="px-2 py-0.5 rounded-md bg-[#0052ff]/20 border border-[#00f0ff]/30 text-[#00f0ff] font-mono text-[10px] font-bold tracking-widest">
                        {country.code}
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-white/45 uppercase">{country.timezone}</span>
                  </div>
                  <h3 className="relative z-10 text-base font-bold text-white font-display uppercase tracking-wide">
                    {country.name}
                  </h3>
                  <p className="relative z-10 text-[10px] text-[#00f0ff] uppercase tracking-wider mt-0.5 mb-3">
                    {country.hub}
                  </p>
                  <p className="relative z-10 text-[11px] text-white/55 leading-relaxed font-light">
                    {country.focus}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {CLIENT_COUNTRIES[activeCountryIdx] && (
            <div className="mt-6 glass rounded-2xl border border-[#00f0ff]/20 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <CountryFlag
                  code={CLIENT_COUNTRIES[activeCountryIdx].code}
                  className="w-10 h-7 rounded-md overflow-hidden border border-white/20 shrink-0 shadow-md"
                />
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider font-display">
                    Serving {CLIENT_COUNTRIES[activeCountryIdx].name} • {CLIENT_COUNTRIES[activeCountryIdx].hub}
                  </p>
                  <p className="text-[11px] text-white/60 font-light mt-0.5">
                    Dedicated {CLIENT_COUNTRIES[activeCountryIdx].timezone} communication overlap with transparent milestone billing.
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="shrink-0 bg-[#0052ff] hover:bg-[#00f0ff] hover:text-black text-white text-[10px] font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all inline-flex items-center gap-2"
              >
                Start {CLIENT_COUNTRIES[activeCountryIdx].code} Project
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. SCROLL-CHOREOGRAPHED FLOATING PILLARS (Desktop & Mobile!) */}
      {/* ============================================================ */}
      <section
        ref={pillarsStageRef}
        className="relative border-t border-white/5 bg-[#030408] py-20 md:py-0 md:min-h-[1200px] overflow-x-clip z-10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:h-full">
          <div className="md:sticky md:top-0 md:h-[75vh] flex flex-col items-center justify-center text-center pointer-events-none mb-12 md:mb-0">
            <span className="text-[#00f0ff] text-[10px] tracking-[0.3em] font-display font-bold uppercase block mb-3">
              Why Businesses Choose Us
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-display text-white uppercase tracking-tight max-w-3xl leading-[1.05]">
              Engineering Rigor &amp; <br />
              <span className="text-accent-gradient">Design Precision</span>
            </h2>
          </div>

          {/* Desktop Scroll-Linked Parallax Cards */}
          <div className="hidden md:grid grid-cols-3 gap-6 relative -mt-40 pb-24">
            <motion.div
              style={{ y: card1Y }}
              className="flex flex-col justify-between p-8 rounded-3xl bg-gradient-to-br from-[#0052ff] to-[#003199] text-white min-h-[320px] shadow-[0_25px_60px_rgba(0,82,255,0.3)] border border-white/15 relative overflow-hidden"
            >
              <svg className="absolute -right-10 -bottom-10 w-44 h-44 text-white/10" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="50" cy="50" r="26" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/75 block mb-3">
                  Pillar 01
                </span>
                <h3 className="text-2xl font-bold font-display leading-snug mb-3">
                  Bespoke UI/UX &amp; Motion Systems
                </h3>
                <p className="text-xs text-white/80 leading-relaxed font-light">
                  Zero cookie-cutter templates. Handcrafted typography, Framer Motion, and interactive layouts that convert visitors.
                </p>
              </div>
              <Link href="/services" className="text-[10px] uppercase font-bold tracking-wider inline-flex items-center gap-1.5 mt-6">
                Explore Craft <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>

            <motion.div
              style={{ y: card2Y }}
              className="flex flex-col justify-between p-8 rounded-3xl bg-gradient-to-br from-[#0891b2] to-[#0e7490] text-white min-h-[320px] shadow-[0_25px_60px_rgba(8,145,178,0.28)] border border-white/15 relative overflow-hidden mt-24"
            >
              <svg className="absolute -right-8 -bottom-8 w-44 h-44 text-white/10" viewBox="0 0 100 100" fill="none">
                <rect x="18" y="18" width="64" height="64" rx="12" stroke="currentColor" strokeWidth="1.5" />
                <path d="M18 50H82M50 18V82" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/75 block mb-3">
                  Pillar 02
                </span>
                <h3 className="text-2xl font-bold font-display leading-snug mb-3">
                  Hardened Full-Stack Scale
                </h3>
                <p className="text-xs text-white/85 leading-relaxed font-light">
                  Next.js 15, Node.js, PostgreSQL, and Prisma ORM with JWT security, rate limiting, and 95+ Lighthouse targets.
                </p>
              </div>
              <Link href="/process" className="text-[10px] uppercase font-bold tracking-wider inline-flex items-center gap-1.5 mt-6">
                View 9-Stage Process <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>

            <motion.div
              style={{ y: card3Y }}
              className="flex flex-col justify-between p-8 rounded-3xl bg-gradient-to-br from-[#4338ca] to-[#312e81] text-white min-h-[320px] shadow-[0_25px_60px_rgba(67,56,202,0.3)] border border-white/15 relative overflow-hidden mt-12"
            >
              <svg className="absolute -right-8 -bottom-8 w-44 h-44 text-white/10" viewBox="0 0 100 100" fill="none">
                <polygon points="50,10 90,85 10,85" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/75 block mb-3">
                  Pillar 03
                </span>
                <h3 className="text-2xl font-bold font-display leading-snug mb-3">
                  100% Ownership &amp; Transparent INR Pricing
                </h3>
                <p className="text-xs text-white/85 leading-relaxed font-light">
                  Direct Founder oversight, clean source-code handover, and clear milestone pricing starting at ₹14,999.
                </p>
              </div>
              <Link href="/pricing" className="text-[10px] uppercase font-bold tracking-wider inline-flex items-center gap-1.5 mt-6">
                View Pricing <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </div>

          {/* Mobile Active Scroll-Linked Parallax Cards (Framer Motion useScroll + useSpring) */}
          <div ref={mobilePillarsRef} className="md:hidden space-y-5 pb-6">
            <motion.div
              style={{ y: mobCard1Y, scale: mobCard1Scale }}
              className="p-7 rounded-3xl bg-gradient-to-br from-[#0052ff] to-[#003199] text-white border border-white/15 relative overflow-hidden shadow-xl will-change-transform"
            >
              <svg className="absolute -right-8 -bottom-8 w-36 h-36 text-white/10 pointer-events-none" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="text-[9px] font-mono uppercase tracking-widest text-white/75 block mb-2">Pillar 01</span>
              <h3 className="text-xl font-bold font-display mb-2.5 leading-snug">Bespoke UI/UX &amp; Motion Systems</h3>
              <p className="text-xs text-white/85 font-light leading-relaxed mb-5">
                Zero cookie-cutter templates. Handcrafted typography, Framer Motion, and interactive layouts that convert visitors.
              </p>
              <Link href="/services" className="text-[10px] uppercase font-bold tracking-wider inline-flex items-center gap-1.5 text-white">
                Explore Craft <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>

            <motion.div
              style={{ y: mobCard2Y }}
              className="p-7 rounded-3xl bg-gradient-to-br from-[#0891b2] to-[#0e7490] text-white border border-white/15 relative overflow-hidden shadow-xl will-change-transform"
            >
              <svg className="absolute -right-8 -bottom-8 w-36 h-36 text-white/10 pointer-events-none" viewBox="0 0 100 100" fill="none">
                <rect x="18" y="18" width="64" height="64" rx="12" stroke="currentColor" strokeWidth="1.5" />
                <path d="M18 50H82M50 18V82" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="text-[9px] font-mono uppercase tracking-widest text-white/75 block mb-2">Pillar 02</span>
              <h3 className="text-xl font-bold font-display mb-2.5 leading-snug">Hardened Full-Stack Scale</h3>
              <p className="text-xs text-white/85 font-light leading-relaxed mb-5">
                Next.js 15, Node.js, PostgreSQL, and Prisma ORM with JWT security, rate limiting, and 95+ Lighthouse targets.
              </p>
              <Link href="/process" className="text-[10px] uppercase font-bold tracking-wider inline-flex items-center gap-1.5 text-white">
                View 9-Stage Process <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>

            <motion.div
              style={{ y: mobCard3Y }}
              className="p-7 rounded-3xl bg-gradient-to-br from-[#4338ca] to-[#312e81] text-white border border-white/15 relative overflow-hidden shadow-xl will-change-transform"
            >
              <svg className="absolute -right-8 -bottom-8 w-36 h-36 text-white/10 pointer-events-none" viewBox="0 0 100 100" fill="none">
                <polygon points="50,10 90,85 10,85" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="text-[9px] font-mono uppercase tracking-widest text-white/75 block mb-2">Pillar 03</span>
              <h3 className="text-xl font-bold font-display mb-2.5 leading-snug">100% Ownership &amp; Clear INR Pricing</h3>
              <p className="text-xs text-white/85 font-light leading-relaxed mb-5">
                Direct Founder oversight, clean source-code handover, and clear milestone pricing starting at ₹14,999.
              </p>
              <Link href="/pricing" className="text-[10px] uppercase font-bold tracking-wider inline-flex items-center gap-1.5 text-white">
                View Pricing <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. SCROLL-LINKED STUDIO CULTURE & CAREERS (Real Studio Photo)*/}
      {/* ============================================================ */}
      <section ref={careersScrollRef} className="border-t border-white/5 bg-[#000000] py-20 lg:py-24 relative z-10 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
          {/* Left Scroll-Scaling Studio Photography Card */}
          <motion.div
            style={{ scale: careersMediaScale, opacity: careersMediaOpacity }}
            className="w-full lg:w-1/2 rounded-3xl overflow-hidden border border-white/10 bg-[#050811] aspect-[16/10] relative shrink-0 shadow-2xl will-change-transform"
          >
            <img
              src="/images/studio-culture.jpg"
              alt="AP Technologies Engineering Workspace"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="absolute top-4 left-5 right-5 flex justify-between items-center z-10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#00f0ff] px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#00f0ff]/30">
                AP Studio Culture
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#00f0ff] animate-pulse" />
            </div>
            <div className="absolute bottom-5 left-5 right-5 z-10">
              <h4 className="text-xl sm:text-3xl font-black font-display text-white uppercase tracking-tight leading-tight">
                Craft Software <span className="text-accent-gradient">Without Compromise.</span>
              </h4>
              <div className="flex flex-wrap gap-2 text-[10px] font-mono text-white/80 mt-3">
                <span className="px-3 py-1 rounded-full bg-black/70 border border-white/15">Remote &amp; Hybrid</span>
                <span className="px-3 py-1 rounded-full bg-black/70 border border-white/15">₹30,000 – ₹40,000/mo</span>
              </div>
            </div>
          </motion.div>

          {/* Right Scroll-Revealed Editorial Block */}
          <motion.div
            style={{ y: careersTextY, opacity: careersTextOpacity }}
            className="w-full lg:flex-1 space-y-5 will-change-transform"
          >
            <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block">
              Careers
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-tight leading-tight">
              Build a career that&apos;s as exciting as the digital products we ship.
            </h3>
            <p className="text-white/60 text-xs sm:text-[13.5px] leading-relaxed font-light">
              We&apos;re looking for sharp React developers and UI/UX designers who care deeply about clean code, smooth animations, and real-world product quality.
            </p>
            <div className="pt-2">
              <Link
                href="/careers"
                className="group inline-flex items-center gap-3 text-xs uppercase font-bold tracking-wider text-white hover:text-[#00f0ff] transition-colors"
              >
                <span>Join us</span>
                <span className="w-7 h-7 rounded bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. AP TECHNOLOGIES NEWS & ENGINEERING CAROUSEL (Auto-Advance)*/}
      {/* ============================================================ */}
      <section className="border-t border-white/5 bg-[#030408] py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
            <div>
              <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-2">
                Updates &amp; Insights
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white uppercase tracking-tight">
                AP Technologies News
              </h2>
            </div>
            <Link000
              href="/blog"
              className="text-[10px] uppercase font-bold tracking-wider text-[#00f0ff] hover:text-white inline-flex items-center gap-1.5 pb-0.5"
            >
              Read All Articles
              <ArrowRight className="w-3.5 h-3.5" />
            </Link000>
          </div>

          <div className="glass rounded-3xl border border-white/10 p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={newsIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="min-h-[140px] flex flex-col justify-between"
              >
                <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-[#00f0ff] mb-3">
                  <span>{NEWS_ITEMS[newsIndex].date}</span>
                  <span className="text-white/25">•</span>
                  <span className="text-white/60">{NEWS_ITEMS[newsIndex].category}</span>
                </div>
                <Link
                  href={NEWS_ITEMS[newsIndex].href}
                  className="text-lg sm:text-2xl md:text-3xl font-bold font-display text-white hover:text-[#00f0ff] transition-colors leading-snug max-w-4xl"
                >
                  {NEWS_ITEMS[newsIndex].title}
                </Link>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-5 border-t border-white/8 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setNewsPlaying((p) => !p)}
                aria-label={newsPlaying ? 'Pause news slider' : 'Play news slider'}
                className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {newsPlaying ? <Pause className="w-4 h-4 text-[#00f0ff]" /> : <Play className="w-4 h-4 text-[#00f0ff]" />}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setNewsIndex((prev) => (prev - 1 + NEWS_ITEMS.length) % NEWS_ITEMS.length)}
                  aria-label="Previous news item"
                  className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-[#0052ff] border border-white/10 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setNewsIndex((prev) => (prev + 1) % NEWS_ITEMS.length)}
                  aria-label="Next news item"
                  className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-[#0052ff] border border-white/10 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 9. INTERACTIVE TECH MATRIX (Vengeance UI HighlightGrid)      */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-20 relative z-10 border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#00f0ff] text-[10px] tracking-[0.25em] font-display font-bold uppercase block mb-3">
            Modern Engineering Stack
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-tight">
            Interactive Tech Matrix
          </h2>
        </div>

        <div className="hidden md:block">
          <HighlightGrid
            rows={HIGHLIGHT_TECH_ROWS}
            colors={['#0052ff', '#0099ff', '#00c4ff', '#0052ff']}
            className="min-h-[320px]"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 md:hidden">
          {HIGHLIGHT_TECH_ROWS.flat().map((tech, i) => {
            const isActive = mobileTechIdx === i;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setMobileTechIdx(i)}
                className="relative p-3.5 rounded-xl border border-white/10 bg-white/[0.02] text-center font-mono text-[11px] uppercase tracking-wider overflow-hidden cursor-pointer"
              >
                {isActive && (
                  <motion.span
                    layoutId="mobileTechGlow"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 bg-gradient-to-r from-[#0052ff] to-[#00a8ff] opacity-90"
                  />
                )}
                <span className={`relative z-10 transition-colors ${isActive ? 'text-white font-bold' : 'text-white/70'}`}>
                  ( {tech.label} )
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 10. PRICING PREVIEW (INR ₹ + BorderBeam on Popular Tier)     */}
      {/* ============================================================ */}
      <section className="bg-[#030408] border-t border-white/5 py-20 sm:py-24 relative z-10">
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
                let planSlug = 'starter';
                if (p.name.includes('Business') || idx === 1) {
                  buttonText = 'Start Your Project';
                  planSlug = 'business';
                }
                if (p.name.includes('Enterprise') || idx === 2) {
                  buttonText = 'Request a Quote';
                  planSlug = 'enterprise';
                }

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
                      href={`/contact?plan=${planSlug}`}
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

          {/* 3-Step Client Onboarding Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass rounded-2xl border border-white/10 p-5 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#0052ff]/20 border border-[#00f0ff]/30 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-[#00f0ff]" />
              </div>
              <div>
                <span className="text-[9px] font-mono text-[#00f0ff] uppercase tracking-widest">Step 01</span>
                <h5 className="text-xs font-bold text-white uppercase tracking-wide mt-0.5">Free 30-Min Discovery Call</h5>
                <p className="text-[11px] text-white/55 font-light mt-1 leading-relaxed">
                  Share your goals directly with Founder Akshat Tarapara on WhatsApp or video call.
                </p>
              </div>
            </div>

            <div className="glass rounded-2xl border border-white/10 p-5 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#0052ff]/20 border border-[#00f0ff]/30 flex items-center justify-center shrink-0">
                <Rocket className="w-4 h-4 text-[#00f0ff]" />
              </div>
              <div>
                <span className="text-[9px] font-mono text-[#00f0ff] uppercase tracking-widest">Step 02</span>
                <h5 className="text-xs font-bold text-white uppercase tracking-wide mt-0.5">Custom Architecture &amp; Quote</h5>
                <p className="text-[11px] text-white/55 font-light mt-1 leading-relaxed">
                  Receive a structured scope roadmap, tech stack plan, and milestone timeline.
                </p>
              </div>
            </div>

            <div className="glass rounded-2xl border border-white/10 p-5 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#0052ff]/20 border border-[#00f0ff]/30 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#00f0ff]" />
              </div>
              <div>
                <span className="text-[9px] font-mono text-[#00f0ff] uppercase tracking-widest">Step 03</span>
                <h5 className="text-xs font-bold text-white uppercase tracking-wide mt-0.5">Sprint Delivery &amp; Full Ownership</h5>
                <p className="text-[11px] text-white/55 font-light mt-1 leading-relaxed">
                  Weekly live preview links with 100% source code, repo, and cloud ownership for your team.
                </p>
              </div>
            </div>
          </div>

          <p className="text-center text-white/45 text-[11.5px] max-w-2xl mx-auto mt-8 leading-relaxed font-light">
            Every project is unique. Final pricing depends on project scope, features, integrations, and timeline. Contact AP Technologies for a free consultation and a custom quote.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 11. CLIENT ENDORSEMENTS (Zero Fake Reviews)                  */}
      {/* ============================================================ */}
      {testimonials.length > 0 && (
        <section className="max-w-5xl mx-auto px-5 sm:px-6 py-16 relative z-10 border-t border-white/5">
          <div className="glass p-8 sm:p-10 rounded-3xl border border-white/10 relative select-none text-center">
            <p className="text-base md:text-lg text-white/85 leading-relaxed mb-6 italic">
              {testimonials[testimonialIdx].text}
            </p>
            <h5 className="text-sm font-bold text-white tracking-wider uppercase">
              {testimonials[testimonialIdx].name}
            </h5>
            <p className="text-[10px] text-[#00f0ff] uppercase tracking-widest mt-1">
              {testimonials[testimonialIdx].role} • {testimonials[testimonialIdx].company}
            </p>
            <div className="flex justify-center gap-2 mt-6">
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
        </section>
      )}

      {/* ============================================================ */}
      {/* 12. FAQ SECTION (Smooth Framer Motion Accordion)             */}
      {/* ============================================================ */}
      <section className="max-w-4xl mx-auto px-5 sm:px-6 py-20 relative z-10 border-t border-white/5">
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

      {/* ============================================================ */}
      {/* 13. FINAL CONVERSION BANNER (TextRoll + BorderBeam)          */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 pb-24 relative z-10">
        <div className="glass rounded-3xl p-8 sm:p-14 border border-white/10 text-center relative overflow-hidden bg-gradient-to-br from-[#080c18] via-[#030408] to-[#06121a]">
          <BorderBeam size={240} duration={9} colorFrom="#0052ff" colorTo="#00f0ff" />
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <span className="text-[#00f0ff] text-[10px] font-mono tracking-[0.25em] uppercase mb-4">
              Ready To Launch Your Product?
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black font-display text-white uppercase tracking-tight mb-4">
              Reinvented With <br />
              <span className="text-accent-gradient inline-block mt-1">
                <TextRoll center>AP Technologies</TextRoll>
              </span>
            </h2>
            <p className="text-white/55 text-xs sm:text-[13px] leading-relaxed mb-8 max-w-lg font-light">
              Share your idea today. Get a tailored architecture roadmap, timeline, and transparent INR quote within 12 hours.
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
