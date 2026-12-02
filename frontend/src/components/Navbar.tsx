'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, PhoneCall, X } from 'lucide-react';

interface ServiceItem {
  name: string;
  slug: string;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hiddenNav, setHiddenNav] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 20);
      if (currentY > 140 && currentY > lastScrollY + 6) {
        setHiddenNav(true);
      } else if (currentY < lastScrollY - 4 || currentY <= 140) {
        setHiddenNav(false);
      }
      lastScrollY = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on page navigation
  useEffect(() => {
    setMegaOpen(false);
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const webServices: ServiceItem[] = [
    { name: 'Business Websites', slug: 'business-websites' },
    { name: 'Corporate Websites', slug: 'corporate-websites' },
    { name: 'Landing Pages', slug: 'landing-pages' },
    { name: 'Portfolio Websites', slug: 'portfolio-websites' },
    { name: 'E-Commerce Development', slug: 'e-commerce-development' },
    { name: 'Website Redesign', slug: 'website-redesign' },
    { name: 'SEO Optimization', slug: 'seo-optimization' },
    { name: 'Website Maintenance', slug: 'website-maintenance' },
    { name: 'Performance Optimization', slug: 'performance-optimization' },
  ];

  const appServices: ServiceItem[] = [
    { name: 'Custom CRM', slug: 'custom-crm' },
    { name: 'ERP Systems', slug: 'erp' },
    { name: 'Inventory Systems', slug: 'inventory-systems' },
    { name: 'Hospital Management', slug: 'hospital-management' },
    { name: 'School Management', slug: 'school-management' },
    { name: 'Restaurant Systems', slug: 'restaurant-systems' },
    { name: 'Hotel Booking', slug: 'hotel-booking' },
    { name: 'Real Estate Platforms', slug: 'real-estate-platforms' },
    { name: 'SaaS Development', slug: 'saas-development' },
  ];

  const backendServices: ServiceItem[] = [
    { name: 'MERN Development', slug: 'mern-development' },
    { name: 'React Development', slug: 'react-development' },
    { name: 'Next.js Development', slug: 'nextjs-development' },
    { name: 'Node.js APIs', slug: 'nodejs-apis' },
    { name: 'AI Integration', slug: 'ai-integration' },
    { name: 'Chatbot Development', slug: 'chatbot-development' },
    { name: 'Dashboard Development', slug: 'dashboard-development' },
    { name: 'Admin Panels', slug: 'admin-panels' },
    { name: 'Cloud Deployment', slug: 'cloud-deployment' },
    { name: 'API Integration', slug: 'api-integration' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          hiddenNav && !megaOpen && !dropdownOpen && !mobileOpen
            ? '-translate-y-full'
            : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-[#000000]/90 border-b border-white/10 backdrop-blur-xl py-3'
            : 'bg-transparent py-5'
        }`}
      >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Futuristic AP Logo */}
        <Link href="/" className="flex items-center gap-3 group relative z-50 select-none">
          <img
            src="/logo.jpg"
            alt="AP Technologies Logo"
            className="w-10 h-10 rounded-full border border-white/10 filter drop-shadow-[0_0_8px_rgba(0,240,255,0.15)] group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col">
            <span className="text-[13px] font-display font-black tracking-[0.2em] text-white uppercase group-hover:text-[#00f0ff] transition-colors">
              AP Technologies
            </span>
            <span className="text-[8px] tracking-[0.1em] text-white/40 uppercase font-sans">
              Building Digital Solutions
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-[11px] font-bold uppercase tracking-wider text-white/70">
          <Link
            href="/"
            className={`relative py-1 transition-colors hover:text-[#00f0ff] ${
              pathname === '/'
                ? 'text-[#00f0ff] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#00f0ff] after:rounded-full'
                : 'text-white/70'
            }`}
          >
            Home
          </Link>
          
          {/* Services Trigger (Mega Menu) */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              onClick={() => setMegaOpen(!megaOpen)}
              className={`hover:text-[#00f0ff] flex items-center gap-1.5 transition-colors cursor-pointer ${
                pathname.startsWith('/services')
                  ? 'text-[#00f0ff] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#00f0ff] after:rounded-full'
                  : 'text-white/70'
              }`}
            >
              Services
              <svg className={`w-3.5 h-3.5 transform transition-transform duration-250 ${megaOpen ? 'rotate-180 text-[#00f0ff]' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Mega Menu Panel */}
            {megaOpen && (
              <div className="absolute top-[100%] left-[-250px] w-[820px] pt-4 pointer-events-auto">
                <div className="glass rounded-2xl p-7 grid grid-cols-3 gap-6 shadow-2xl border border-white/8 animate-in fade-in slide-in-from-top-2 duration-200">
                  {/* Web column */}
                  <div>
                    <h5 className="text-[10px] font-bold font-display text-[#00f0ff] tracking-[0.2em] border-b border-white/5 pb-2 mb-3">
                      Web Development
                    </h5>
                    <ul className="space-y-2 text-[11px] normal-case tracking-normal">
                      {webServices.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services#${s.slug}`} className="text-white/60 hover:text-[#00f0ff] transition-colors hover:pl-1.5 duration-200 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0052ff]/50"></span>
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* SaaS column */}
                  <div>
                    <h5 className="text-[10px] font-bold font-display text-[#00f0ff] tracking-[0.2em] border-b border-white/5 pb-2 mb-3">
                      Mobile & SaaS
                    </h5>
                    <ul className="space-y-2 text-[11px] normal-case tracking-normal">
                      {appServices.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services#${s.slug}`} className="text-white/60 hover:text-[#00f0ff] transition-colors hover:pl-1.5 duration-200 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0052ff]/50"></span>
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* API column */}
                  <div>
                    <h5 className="text-[10px] font-bold font-display text-[#00f0ff] tracking-[0.2em] border-b border-white/5 pb-2 mb-3">
                      Backend & APIs
                    </h5>
                    <ul className="space-y-2 text-[11px] normal-case tracking-normal">
                      {backendServices.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services#${s.slug}`} className="text-white/60 hover:text-[#00f0ff] transition-colors hover:pl-1.5 duration-200 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0052ff]/50"></span>
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/portfolio"
            className={`relative py-1 transition-colors hover:text-[#00f0ff] ${
              pathname.startsWith('/portfolio')
                ? 'text-[#00f0ff] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#00f0ff] after:rounded-full'
                : 'text-white/70'
            }`}
          >
            Portfolio
          </Link>

          <Link
            href="/pricing"
            className={`relative py-1 transition-colors hover:text-[#00f0ff] ${
              pathname === '/pricing'
                ? 'text-[#00f0ff] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#00f0ff] after:rounded-full'
                : 'text-white/70'
            }`}
          >
            Pricing
          </Link>

          <Link
            href="/blog"
            className={`relative py-1 transition-colors hover:text-[#00f0ff] ${
              pathname.startsWith('/blog')
                ? 'text-[#00f0ff] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#00f0ff] after:rounded-full'
                : 'text-white/70'
            }`}
          >
            Blog
          </Link>

          <Link
            href="/careers"
            className={`relative py-1 transition-colors hover:text-[#00f0ff] ${
              pathname === '/careers'
                ? 'text-[#00f0ff] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#00f0ff] after:rounded-full'
                : 'text-white/70'
            }`}
          >
            Careers
          </Link>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="hover:text-[#00f0ff] flex items-center gap-1 transition-colors cursor-pointer"
            >
              Resources
              <svg className={`w-3.5 h-3.5 transform transition-transform duration-250 ${dropdownOpen ? 'rotate-180 text-[#00f0ff]' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {dropdownOpen && (
              <div className="absolute top-[100%] right-0 w-[170px] pt-4 pointer-events-auto">
                <div className="glass rounded-xl p-3 shadow-xl flex flex-col gap-2.5 normal-case font-normal border border-white/8 text-[11px] animate-in fade-in slide-in-from-top-2 duration-150">
                  <Link href="/about" className="text-white/60 hover:text-[#00f0ff] hover:pl-1.5 transition-all duration-200">About Us</Link>
                  <Link href="/solutions" className="text-white/60 hover:text-[#00f0ff] hover:pl-1.5 transition-all duration-200">Solutions</Link>
                  <Link href="/process" className="text-white/60 hover:text-[#00f0ff] hover:pl-1.5 transition-all duration-200">Our Process</Link>
                  <Link href="/faq" className="text-white/60 hover:text-[#00f0ff] hover:pl-1.5 transition-all duration-200">FAQs</Link>
                  <Link href="/industries" className="text-white/60 hover:text-[#00f0ff] hover:pl-1.5 transition-all duration-200">Industries</Link>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* CTA Contact Button */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/contact"
            className="text-[10px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white px-5.5 py-2.5 rounded-xl shadow-[0_0_15px_rgba(0,82,255,0.2)] hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:scale-[1.03] active:scale-[0.97] transition-all"
          >
            Start Your Project
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden text-white/90 hover:text-[#00f0ff] focus:outline-none z-50 cursor-pointer p-2 rounded-xl border border-white/10 bg-white/[0.04]"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>
    </header>

      {/* Mobile Full-Screen Drawer (Rendered OUTSIDE header to avoid fixed-inside-transform clipping) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-0 h-dvh w-full bg-[#050507]/98 backdrop-blur-2xl z-[120] flex flex-col justify-between overflow-y-auto"
          >
            {/* Sticky Drawer Top Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#050507]/95 backdrop-blur-xl border-b border-white/10">
              <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-3">
                <img src="/logo.jpg" alt="AP Technologies Logo" className="w-9 h-9 rounded-full border border-white/15" />
                <div>
                  <span className="text-xs font-display font-black tracking-[0.18em] text-white uppercase block">
                    AP Technologies
                  </span>
                  <span className="text-[9px] text-[#00f0ff] uppercase tracking-widest block">
                    Navigation Menu
                  </span>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-xl border border-white/15 bg-white/[0.05] text-white hover:text-[#00f0ff] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full Navigation Links */}
            <nav className="flex flex-col gap-1.5 px-6 py-6 text-sm uppercase tracking-wider font-display">
              {[
                { href: '/', label: 'Home' },
                { href: '/services', label: 'Services (28)' },
                { href: '/solutions', label: 'Solutions' },
                { href: '/portfolio', label: 'Portfolio & Case Studies' },
                { href: '/pricing', label: 'Pricing (INR)' },
                { href: '/about', label: 'About Us' },
                { href: '/industries', label: 'Industries' },
                { href: '/process', label: '9-Stage Process' },
                { href: '/blog', label: 'Blog & Insights' },
                { href: '/careers', label: 'Careers' },
                { href: '/faq', label: 'FAQs' },
                { href: '/contact', label: 'Contact Us' },
              ].map((item) => {
                const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${
                      isActive
                        ? 'bg-[#0052ff]/15 border-[#00f0ff]/40 text-[#00f0ff] font-bold'
                        : 'bg-white/[0.02] border-white/5 text-white/80 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 opacity-60" />
                  </Link>
                );
              })}
            </nav>

            {/* Drawer Footer CTAs */}
            <div className="px-6 pb-8 pt-4 border-t border-white/10 space-y-3 bg-[#050507]">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center block text-xs uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white py-3.5 rounded-xl shadow-[0_0_20px_rgba(0,82,255,0.3)]"
              >
                Start Your Project
              </Link>
              <a
                href="tel:+919723690712"
                className="w-full inline-flex items-center justify-center gap-2 text-[11px] uppercase font-bold tracking-wider border border-white/15 text-white/85 py-3 rounded-xl bg-white/[0.03]"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#00f0ff]" />
                <span>Call +91 97236 90712</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
