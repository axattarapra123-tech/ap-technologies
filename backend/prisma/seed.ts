import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Create Default Admin User
  const adminEmail = 'admin@aptech.com';
  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });
  
  if (!existingAdmin) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('adminpassword123', salt);
    await prisma.user.create({
      data: {
        email: adminEmail,
        name: 'AP Tech Admin',
        password: hashedPassword,
      },
    });
    console.log('✔ Default Admin account created (admin@aptech.com / adminpassword123)');
  } else {
    console.log('✔ Admin account already exists');
  }

  // 2. Create 15 Portfolio Projects
  const portfolioProjects = [
    {
      slug: 'healthcare-platform',
      title: 'Healthcare Platform',
      category: 'HealthTech & SaaS',
      overview: 'A scalable, HIPAA-compliant patient dashboard and telehealth suite enabling remote diagnostics, electronic health record (EHR) synchronization, and direct messaging between doctors and patients.',
      problem: 'Medical providers were using fragmented software for billing, patient records, and virtual visits, leading to massive administrative delays and data synchronization errors.',
      solution: 'We designed a single unified portal that links with standard clinical EHR engines, integrates encrypted video conferencing, and handles appointment bookings inside a secure environment.',
      technologies: 'React, Next.js, Node.js, Express, PostgreSQL, Prisma, WebRTC, Tailwind, Docker',
      gallery: JSON.stringify(['/images/portfolio/health-1.jpg', '/images/portfolio/health-2.jpg']),
      results: 'Reduced patient wait times by 40% and improved administrative processing efficiency by 30%.',
      featured: true,
    },
    {
      slug: 'restaurant-website',
      title: 'Restaurant Website',
      category: 'E-Commerce & Branding',
      overview: 'A premium interactive web experience for a high-end gourmet restaurant chain featuring custom reservation systems, digital menu showcases, and digital gift cards sales.',
      problem: 'Third-party delivery platforms were charging massive commissions, and their existing website was slow and lacked a digital checkout.',
      solution: 'Developed a responsive website with direct online ordering, automated kitchen notifications, and an HSL-tailored custom reservation system.',
      technologies: 'Next.js, Tailwind, Framer Motion, Stripe, Node.js, SQLite',
      gallery: JSON.stringify(['/images/portfolio/rest-1.jpg']),
      results: 'Increased direct reservation bookings by 65% and food sales orders by 35%.',
      featured: false,
    },
    {
      slug: 'gym-management',
      title: 'Gym Management',
      category: 'Management Systems',
      overview: 'A custom membership, scheduling, and billing platform for a network of fitness centers with offline RFID check-in integration and virtual workout guides.',
      problem: 'Gym managers struggled to check memberships, coordinate group classes, and process monthly subscriptions using legacy spreadsheet systems.',
      solution: 'A cloud-based SaaS interface tracking client subscriptions, checking barcode entries, and providing custom instructor calendars.',
      technologies: 'TypeScript, React, Node.js, PostgreSQL, Stripe, Tailwind',
      gallery: JSON.stringify(['/images/portfolio/gym-1.jpg']),
      results: 'Automated 95% of membership renewals and lowered check-in wait queues.',
      featured: false,
    },
    {
      slug: 'school-portal',
      title: 'School Portal',
      category: 'EdTech',
      overview: 'A comprehensive academic portal for student grading, assignment uploads, attendance registers, and parent-teacher messaging logs.',
      problem: 'Paper-based grading cards and slow email lists made student evaluation tracking difficult for parents and teachers.',
      solution: 'An integrated portal where teachers enter grades, parents view dashboards, and students submit PDF assignments.',
      technologies: 'Next.js, Express.js, PostgreSQL, Cloudinary, Tailwind',
      gallery: JSON.stringify(['/images/portfolio/school-1.jpg']),
      results: 'Digitized grading reports for 1,200 students with zero paperwork loss.',
      featured: false,
    },
    {
      slug: 'real-estate-platform',
      title: 'Real Estate Platform',
      category: 'PropTech',
      overview: 'A premium property listing and agent directory portal with detailed filters, integrated geolocation mapping, and digital tour schedulers.',
      problem: 'Clunky listing grids made it difficult for homebuyers to filter listings, resulting in low lead conversions.',
      solution: 'A modern UI with visual maps, interactive gallery carousels, and high-performance search engine queries.',
      technologies: 'React, Next.js, Node.js, Express, PostgreSQL, Prisma, Tailwind, Mapbox',
      gallery: JSON.stringify(['/images/portfolio/real-1.jpg', '/images/portfolio/real-2.jpg']),
      results: 'Boosted agent contact lead conversion rates by 55% in the first quarter.',
      featured: true,
    },
    {
      slug: 'travel-website',
      title: 'Travel Website',
      category: 'Travel & Booking',
      overview: 'An interactive itinerary planner and ticket finder app with flight trackers, hotel review sliders, and local excursion listings.',
      problem: 'Travelers had to visit multiple portals to outline trip items, find tour prices, and coordinate dates.',
      solution: 'A unified travel canvas enabling users to drag, drop, and buy custom vacation itineraries.',
      technologies: 'TypeScript, Next.js, Framer Motion, Express, PostgreSQL',
      gallery: JSON.stringify(['/images/portfolio/travel-1.jpg']),
      results: 'Achieved an average booking setup time of under 8 minutes per user.',
      featured: false,
    },
    {
      slug: 'construction-company',
      title: 'Construction Company',
      category: 'Corporate Websites',
      overview: 'A modern, high-end portfolio and logistics summary website showcasing commercial civil engineering projects and safety metrics.',
      problem: 'The company was bidding on enterprise contracts but lacked a professional web showcase to present past high-value builds.',
      solution: 'A dark-mode high-aesthetic corporate project gallery with micro-interactions and downloadable PDF bids.',
      technologies: 'Next.js, Tailwind v4, Framer Motion, Cloudinary',
      gallery: JSON.stringify(['/images/portfolio/const-1.jpg']),
      results: 'Helped secure three municipal commercial bids by elevating brand authority.',
      featured: false,
    },
    {
      slug: 'architecture-studio',
      title: 'Architecture Studio',
      category: 'Design & Portfolio',
      overview: 'A sleek, luxury minimalist gallery website with horizontal scroll transitions and glassmorphism elements showcasing luxury residential layouts.',
      problem: 'Standard vertical grids did not match the premium design ideals of the architecture studio.',
      solution: 'We engineered a bespoke GSAP horizontal layout with canvas photo zooms and parallax scrolling effect.',
      technologies: 'React, Next.js, GSAP, Tailwind v4, Framer Motion',
      gallery: JSON.stringify(['/images/portfolio/arch-1.jpg', '/images/portfolio/arch-2.jpg']),
      results: 'Awarded web design honors and increased client inquiries by 80%.',
      featured: true,
    },
    {
      slug: 'medical-reminder-system',
      title: 'Medical Reminder System',
      category: 'HealthTech & SaaS',
      overview: 'An automated SMS and email alert notification backend combined with a patient app for tracking prescription dosages.',
      problem: 'Patients frequently missed critical medications, leading to hospital readmissions.',
      solution: 'Built a light-weight React Native app backed by an Express schedule engine sending secure, customized cron reminders.',
      technologies: 'Node.js, Express, SQLite, Prisma, Twilio SMS, React Native',
      gallery: JSON.stringify(['/images/portfolio/medi-1.jpg']),
      results: '92% medication adherence rate observed across clinical testers.',
      featured: false,
    },
    {
      slug: 'fashion-brand',
      title: 'Fashion Brand',
      category: 'E-Commerce',
      overview: 'A modern e-commerce storefront with immersive catalog grids, instantaneous cart slide-outs, and Apple Pay checkout options.',
      problem: 'Slow page load times on mobile devices caused 60% of shoppers to abandon their shopping carts.',
      solution: 'Optimized static NextJS builds utilizing responsive web design, localized server components, and caching engines.',
      technologies: 'Next.js, React 19, Tailwind v4, Stripe, Node.js',
      gallery: JSON.stringify(['/images/portfolio/fashion-1.jpg']),
      results: 'Reduced page loading times by 75% and raised conversion rate to 4.2%.',
      featured: false,
    },
    {
      slug: 'photography-portfolio',
      title: 'Photography Portfolio',
      category: 'Creative Portfolio',
      overview: 'A portfolio template utilizing dark aesthetics, full-screen image grids, and lazy loading mechanisms to host high-resolution media galleries.',
      problem: 'Hosting huge image files led to performance bottlenecks and high bandwidth fees.',
      solution: 'Integrated automated media compression and CDN caching, serving custom sizing based on visitor screen width.',
      technologies: 'Next.js, Cloudinary API, Tailwind CSS, Framer Motion',
      gallery: JSON.stringify(['/images/portfolio/photo-1.jpg']),
      results: 'Average PageSpeed score rose from 42 to 98 with bandwidth costs cut by half.',
      featured: false,
    },
    {
      slug: 'finance-dashboard',
      title: 'Finance Dashboard',
      category: 'FinTech',
      overview: 'A premium visual analytics system graphing real-time market data, user budgets, crypto values, and ledger assets.',
      problem: 'Legacy ledger UI was cluttered, confusing non-technical users looking to manage assets.',
      solution: 'Created a sleek dark-themed dashboard with glassmorphic cards, custom tooltips, and interactive financial charts.',
      technologies: 'React, Next.js, Recharts, Tailwind CSS v4, Express, PostgreSQL',
      gallery: JSON.stringify(['/images/portfolio/fin-1.jpg', '/images/portfolio/fin-2.jpg']),
      results: 'Increased user daily active engagement rates by 120% due to simplified visualizations.',
      featured: true,
    },
    {
      slug: 'law-firm-website',
      title: 'Law Firm Website',
      category: 'Corporate Websites',
      overview: 'A clean, high-trust corporate portal for a premium commercial law firm with booking schedules and secure document intake vaults.',
      problem: 'Clients felt nervous submitting sensitive intake files over generic unsecured contact emails.',
      solution: 'Developed an end-to-end encrypted file intake form and a clean consultant scheduler.',
      technologies: 'TypeScript, Next.js, Node.js, Express, PostgreSQL, JWT',
      gallery: JSON.stringify(['/images/portfolio/law-1.jpg']),
      results: 'Handled over 500 secure client intake files with zero leakages reported.',
      featured: false,
    },
    {
      slug: 'saas-crm',
      title: 'SaaS CRM',
      category: 'FinTech & SaaS',
      overview: 'A multi-tenant corporate CRM tracking sales funnels, team tasks, client communications, and transaction histories.',
      problem: 'Standard CRMs were too expensive or lacked customization, hindering team growth.',
      solution: 'Designed a lightweight custom CRM dashboard with automated email followups and kanban task boards.',
      technologies: 'Next.js 15, Node.js, Prisma, PostgreSQL, Tailwind, Framer Motion',
      gallery: JSON.stringify(['/images/portfolio/crm-1.jpg']),
      results: 'Boosted sales execution output metrics by 25% across pilot clients.',
      featured: true,
    },
    {
      slug: 'inventory-management',
      title: 'Inventory Management',
      category: 'Management Systems',
      overview: 'An warehouse operations controller showing real-time stock counts, supplier notifications, and automatic restock triggers.',
      problem: 'Manual inventory recording led to stockouts during peek retail seasons.',
      solution: 'An ERP engine mapping inventory barcodes, predicting demand scales, and email alerts when stock dips below critical thresholds.',
      technologies: 'React, Express.js, Prisma, SQLite, Node.js, Resend Email',
      gallery: JSON.stringify(['/images/portfolio/inv-1.jpg']),
      results: 'Virtually eliminated stockout occurrences and lowered excess warehouse storage overhead.',
      featured: false,
    }
  ];

  for (const p of portfolioProjects) {
    await prisma.portfolioProject.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }
  console.log(`✔ Seeded ${portfolioProjects.length} Portfolio Projects`);

  // 3. Create 28 Services
  const services = [
    // Web (9)
    { slug: 'business-websites', title: 'Business Websites', description: 'Aesthetic, custom web presences to highlight company value.', category: 'Web Development', icon: 'Globe', details: JSON.stringify(['Responsive Layouts', 'Brand Identity Integration', 'Lead Capturing Forms']) },
    { slug: 'corporate-websites', title: 'Corporate Websites', description: 'High-end portals for large organizations needing strict compliance.', category: 'Web Development', icon: 'Building2', details: JSON.stringify(['Multi-page Architecture', 'Strict Accessibility standards', 'CMS Content editing']) },
    { slug: 'landing-pages', title: 'Landing Pages', description: 'High-converting sales canvases designed around single products.', category: 'Web Development', icon: 'Flame', details: JSON.stringify(['Fast Load Speed', 'A/B Test Ready', 'Aesthetic Hero Elements']) },
    { slug: 'portfolio-websites', title: 'Portfolio Websites', description: 'Interactive showpieces for designers, architects, and agencies.', category: 'Web Development', icon: 'Briefcase', details: JSON.stringify(['Bespoke Animations', 'GSAP Scroll-triggers', 'Optimized Galleries']) },
    { slug: 'e-commerce-development', title: 'E-Commerce Development', description: 'Full-featured online shops with fluid carts and payment checkouts.', category: 'Web Development', icon: 'ShoppingBag', details: JSON.stringify(['Stripe/Razorpay Integrations', 'Product Inventory Dashboards', 'Customer Accounts']) },
    { slug: 'website-redesign', title: 'Website Redesign', description: 'Modernize legacy codebases to improve speed and convert metrics.', category: 'Web Development', icon: 'RefreshCw', details: JSON.stringify(['Performance Uplifts', 'SEO Migration plans', 'Refreshed Branding']) },
    { slug: 'seo-optimization', title: 'SEO Optimization', description: 'On-page structure and speed upgrades to rank on top pages.', category: 'Web Development', icon: 'SearchCode', details: JSON.stringify(['JSON-LD Schema structures', 'Core Web Vitals tuning', 'Sitemaps Setup']) },
    { slug: 'website-maintenance', title: 'Website Maintenance', description: 'Ongoing patches, security reviews, and text upgrades.', category: 'Web Development', icon: 'ShieldAlert', details: JSON.stringify(['Weekly backups', 'Uptime monitoring systems', 'Minor text adjustments']) },
    { slug: 'performance-optimization', title: 'Performance Optimization', description: 'Shaving load speeds to reach Google Lighthouse 95+ scores.', category: 'Web Development', icon: 'Gauge', details: JSON.stringify(['Code Splitting', 'Image CDN optimization', 'Resource lazy-loading']) },
    
    // Apps & SaaS (9)
    { slug: 'custom-crm', title: 'Custom CRM', description: 'Custom relationship trackers configured around company leads.', category: 'Mobile & SaaS', icon: 'Users', details: JSON.stringify(['Customer Pipelines', 'Sales Forecasting charts', 'Activity records']) },
    { slug: 'erp', title: 'ERP Systems', description: 'Integrated databases uniting shipping, inventory, and finance.', category: 'Mobile & SaaS', icon: 'Cpu', details: JSON.stringify(['Departmental pipelines', 'Central database audits', 'PDF reporting tools']) },
    { slug: 'inventory-systems', title: 'Inventory Systems', description: 'Real-time SKU logs tracking storage coordinates and shipments.', category: 'Mobile & SaaS', icon: 'Boxes', details: JSON.stringify(['Barcode reading mechanisms', 'Alert threshold emails', 'Multi-warehouse maps']) },
    { slug: 'hospital-management', title: 'Hospital Management', description: 'Secure patient entries, clinician rosters, and billing vaults.', category: 'Mobile & SaaS', icon: 'HeartPulse', details: JSON.stringify(['HIPAA guidelines compliance', 'Doctor Schedules calendar', 'Patient EHR grids']) },
    { slug: 'school-management', title: 'School Management', description: 'Class calendars, academic grading, and tuition billings.', category: 'Mobile & SaaS', icon: 'GraduationCap', details: JSON.stringify(['Teacher rosters', 'Grade recording system', 'Parent portal panels']) },
    { slug: 'restaurant-systems', title: 'Restaurant Systems', description: 'Order tickets pipelines, menu editors, and seating allocations.', category: 'Mobile & SaaS', icon: 'Utensils', details: JSON.stringify(['Direct digital ordering', 'Printer tickets integration', 'Kitchen dashboards']) },
    { slug: 'hotel-booking', title: 'Hotel Booking', description: 'Interactive rooms reservation grids and dynamic calendar listings.', category: 'Mobile & SaaS', icon: 'Bed', details: JSON.stringify(['Live room inventories', 'Secure deposits payments', 'Automated email vouchers']) },
    { slug: 'real-estate-platforms', title: 'Real Estate Platforms', description: 'Interactive maps grids showing pricing properties and booking agents.', category: 'Mobile & SaaS', icon: 'Home', details: JSON.stringify(['Geomapping queries', 'Mortgage estimate helpers', 'Agent direct messaging']) },
    { slug: 'saas-development', title: 'SaaS Development', description: 'Configuring multi-tenant SaaS structures with automated payments.', category: 'Mobile & SaaS', icon: 'Layers', details: JSON.stringify(['Multi-tenant isolation', 'Subscription billing systems', 'Client onboarding paths']) },

    // Backend & APIs (10)
    { slug: 'mern-development', title: 'MERN Development', description: 'Standard Mongo-Express-React-Node full-stack builds.', category: 'Backend & APIs', icon: 'Code2', details: JSON.stringify(['SPA routing setups', 'REST API pipelines', 'NoSQL DB caching']) },
    { slug: 'react-development', title: 'React Development', description: 'Premium SPA client builds with rich components libraries.', category: 'Backend & APIs', icon: 'Atom', details: JSON.stringify(['React 19 upgrades', 'State structures tuning', 'Fluid custom widgets']) },
    { slug: 'nextjs-development', title: 'Next.js Development', description: 'SEO-tuned, server components (SSR) rendering architectures.', category: 'Backend & APIs', icon: 'Zap', details: JSON.stringify(['Server Components (RSC)', 'Static Generation (SSG)', 'Server Actions']) },
    { slug: 'nodejs-apis', title: 'Node.js APIs', description: 'Scalable REST and GraphQL backends built on Express and Fastify.', category: 'Backend & APIs', icon: 'Server', details: JSON.stringify(['Strict Express routing', 'Validation structures', 'JWT token protections']) },
    { slug: 'ai-integration', title: 'AI Integration', description: 'Binding OpenAI, Gemini, and Claude pipelines into products.', category: 'Backend & APIs', icon: 'Sparkles', details: JSON.stringify(['LLM prompt engineering', 'Vector database setups', 'JSON schema extractions']) },
    { slug: 'chatbot-development', title: 'Chatbot Development', description: 'Smart customer service widgets answering questions in real-time.', category: 'Backend & APIs', icon: 'MessageSquareCode', details: JSON.stringify(['Interactive dialog webs', 'CRM user logs forwarding', 'Custom widget widgets']) },
    { slug: 'dashboard-development', title: 'Dashboard Development', description: 'Glassmorphic analytics screens graphing critical database metrics.', category: 'Backend & APIs', icon: 'LayoutDashboard', details: JSON.stringify(['High FPS charting renders', 'CSV/PDF exports engines', 'Role-based route logs']) },
    { slug: 'admin-panels', title: 'Admin Panels', description: 'CMS database editors to edit sites without writing code.', category: 'Backend & APIs', icon: 'Settings', details: JSON.stringify(['Secured session JWTs', 'Full database CRUD forms', 'Media uploading tools']) },
    { slug: 'cloud-deployment', title: 'Cloud Deployment', description: 'Migrating builds to Vercel, AWS, GCP, and Railway infrastructures.', category: 'Backend & APIs', icon: 'Cloud', details: JSON.stringify(['Docker config scriptings', 'CI/CD pipeline builds', 'Auto-scaling definitions']) },
    { slug: 'api-integration', title: 'API Integration', description: 'Hooking third-party utilities (payment portals, maps, loggers).', category: 'Backend & APIs', icon: 'Link', details: JSON.stringify(['OAuth authentication flows', 'Webhooks endpoints setup', 'Payload transformations']) }
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }
  console.log(`✔ Seeded ${services.length} Services`);

  // 4. Create FAQs
  const faqs = [
    { question: 'What is your software development process?', answer: 'We follow a comprehensive 9-stage workflow: Discovery, Research, Planning, Wireframing, UI Design, Development, Testing, Deployment, and post-launch Support. This guarantees structured, zero-surprise results.', category: 'General' },
    { question: 'How long does a custom web application take to develop?', answer: 'A custom landing page can be ready in 1 to 2 weeks, while larger SaaS tools, custom CRMs, and complex web apps usually take 6 to 12 weeks depending on features.', category: 'Timeline' },
    { question: 'Do you offer post-launch support and security patches?', answer: 'Yes, we provide dedicated support contracts detailing daily backups, server maintenance, security upgrades, and routine minor content modifications.', category: 'Support' },
    { question: 'Can you work with existing databases and APIs?', answer: 'Absolutely. We specialize in API integrations and database migrations, adapting modern React/Next.js frontends to interface with legacy ERP systems or PostgreSQL/MySQL engines.', category: 'Technical' },
  ];

  let faqCount = 0;
  for (const f of faqs) {
    const existing = await prisma.fAQ.findFirst({ where: { question: f.question } });
    if (!existing) {
      await prisma.fAQ.create({ data: f });
      faqCount++;
    }
  }
  console.log(`✔ Seeded ${faqCount} FAQs`);

  // 5. Create Pricing Packages (Wipe and re-seed clean list)
  await prisma.pricingPackage.deleteMany({});
  const pricing = [
    { name: 'Starter Website', price: '₹14,999', billing: 'One-time', features: JSON.stringify(['Custom UI Landing Page', 'Mobile Responsive design', 'Basic SEO Meta Configuration', 'Contact Inquiry Form', '1 Month Support']), popular: false },
    { name: 'Business Website', price: '₹29,999', billing: 'One-time', features: JSON.stringify(['Multi-page Corporate Website', 'Integrated Admin Dashboard (CMS)', 'Prisma/SQLite Database Setup', 'Full Google SEO Optimizations', 'Razorpay/Stripe Integrations', '3 Months Dedicated Support']), popular: true },
    { name: 'Enterprise Solution', price: 'Starting from ₹79,999', billing: 'One-time', features: JSON.stringify(['Custom SaaS/CRM Application', 'Multi-tenant Isolation Architecture', 'AI Integrations & Chatbots', 'Cloud deployment setup (AWS/Vercel)', 'Unlimited Database Scales', '1 Year Priority SLA Support']), popular: false },
  ];

  for (const p of pricing) {
    await prisma.pricingPackage.create({ data: p });
  }
  console.log(`✔ Seeded ${pricing.length} Pricing Packages`);

  // 6. Create Testimonials
  const testimonials = [
    { name: 'Alex Thompson', role: 'CTO', company: 'HealthPulse Systems', text: 'AP Technologies built our EHR telemedicine platform in record time. Their architectural decisions and dark design aesthetics are state-of-the-art.', avatar: '/avatars/alex.jpg', rating: 5 },
    { name: 'Meera Nair', role: 'Founder', company: 'HabitFit', text: 'The gym management dashboard they delivered automated all membership plans. Our customer check-in queues literally dropped to zero.', avatar: '/avatars/meera.jpg', rating: 5 },
  ];

  let testCount = 0;
  for (const t of testimonials) {
    const existing = await prisma.testimonial.findFirst({ where: { name: t.name } });
    if (!existing) {
      await prisma.testimonial.create({ data: t });
      testCount++;
    }
  }
  console.log(`✔ Seeded ${testCount} Testimonials`);

  // 7. Create Team Members (Clear and re-seed clean list)
  await prisma.team.deleteMany({});
  const team = [
    { name: 'Akshat Tarapara', role: 'Founder & CEO', image: '/team/akshat.jpg', linkedin: 'https://www.linkedin.com/in/akshat-tarapra-645a45294' },
    { name: 'Mayur Tarapara', role: 'Lead Frontend Developer', image: '/team/mayur.jpg', linkedin: 'https://linkedin.com' },
    { name: 'Dhruvil', role: 'Lead Full-Stack Architect', image: '/team/dhruvil.jpg', linkedin: 'https://linkedin.com' },
  ];

  for (const tm of team) {
    await prisma.team.create({ data: tm });
  }
  console.log(`✔ Seeded ${team.length} Team Members`);

  // 8. Create Career Openings (Clear and re-seed clean list)
  await prisma.career.deleteMany({});
  const careers = [
    { title: 'Senior React Developer', department: 'Engineering', location: 'Remote (USA / India)', type: 'Full-time', description: 'Join our team to build high-end React 19 and Next.js applications featuring fluid Framer Motion animations.', requirements: JSON.stringify(['4+ Years React Experience', 'Expertise in Tailwind CSS v4', 'Experience with TypeScript & state management']), salaryRange: '₹30,000 - ₹40,000/month', active: true },
    { title: 'UI/UX Designer', department: 'Design', location: 'Hybrid (Bangalore, India)', type: 'Full-time', description: 'Help us design luxury corporate layouts, interactive mouse effects, and glassmorphic admin dashboards.', requirements: JSON.stringify(['3+ Years Figma Experience', 'Portfolio showing modern dark-mode layouts', 'Understanding of responsive grid layout design']), salaryRange: '₹30,000 - ₹40,000/month', active: true },
  ];

  for (const c of careers) {
    await prisma.career.create({ data: c });
  }
  console.log(`✔ Seeded ${careers.length} Career Openings`);

  // 9. Create Blog Posts
  const blogs = [
    { slug: 'nextjs-15-tailwind-v4-guide', title: 'Why Next.js 15 & Tailwind CSS v4 are the Future of Web Apps', content: '<p>The landscape of web development shifts rapidly. With the release of Next.js 15 and Tailwind CSS v4, building premium user interfaces has become faster and more integrated than ever.</p><h3>The Power of Tailwind CSS v4</h3><p>Tailwind CSS v4 introduces a fully custom rust-based parser that executes build steps in milliseconds. It eliminates configuration bloat, allowing developers to import theme rules directly in CSS stylesheets.</p><h3>Next.js 15 Server-Components</h3><p>By default, Server Components execute on the server. This cuts down bundle sizes on the frontend, yielding instant Core Web Vital indicators and high Lighthouse scores.</p>', excerpt: 'An in-depth look at how Tailwind CSS v4 and Next.js 15 are reshaping high-end frontend development.', coverImage: '/images/blog/next15.jpg', category: 'Frontend', readTime: '5 min read', published: true },
    { slug: 'building-secure-enterprise-apis', title: 'Security Best Practices: Safeguarding Express Backends from Vulnerabilities', content: '<p>Security is not an afterthought; it is a core architecture design criteria. When writing Express Node backends, you must shield routes against SQL Injection, XSS, CSRF, and rate abuse.</p><h3>Defending Against Inputs Attacks</h3><p>We use Prisma to ensure all database transactions utilize parameterized commands, making SQL injection impossible. For input sanitization, we filter parameter lists to remove scripts elements before they trigger evaluations.</p>', excerpt: 'Essential guidelines for securing Express REST endpoints, covering Helmet configurations, JWT validation, and input sanitization.', coverImage: '/images/blog/secure.jpg', category: 'Backend Security', readTime: '8 min read', published: true },
  ];

  for (const b of blogs) {
    await prisma.blog.upsert({
      where: { slug: b.slug },
      update: b,
      create: b,
    });
  }
  console.log(`✔ Seeded ${blogs.length} Blog Posts`);

  console.log('Seeding process completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
