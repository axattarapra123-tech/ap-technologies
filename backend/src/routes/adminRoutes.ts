import { Router } from 'express';
import prisma from '../prisma';
import { authenticateJWT } from '../middlewares/auth';

const router = Router();

// Apply auth check to all admin routes
router.use(authenticateJWT);

// ==========================================
// ANALYTICS & DASHBOARD SUMMARY
// ==========================================
router.get('/analytics', async (req, res) => {
  try {
    const blogCount = await prisma.blog.count();
    const projectCount = await prisma.portfolioProject.count();
    const activeJobsCount = await prisma.career.count({ where: { active: true } });
    const contactRequestsCount = await prisma.contactRequest.count();
    const contactPendingCount = await prisma.contactRequest.count({ where: { status: 'PENDING' } });
    const applicationsCount = await prisma.jobApplication.count();

    // Fetch or generate general visitor traffic analytics
    let stats = await prisma.analyticsMetric.findMany({
      take: 7,
      orderBy: { date: 'desc' },
    });

    if (stats.length === 0) {
      // Seed temporary mock metrics if database stats is empty
      stats = [
        { id: '1', date: new Date(Date.now() - 6 * 24 * 3600000), visitors: 450, views: 1200, bounceRate: 35.5, sessions: 320 },
        { id: '2', date: new Date(Date.now() - 5 * 24 * 3600000), visitors: 520, views: 1540, bounceRate: 32.1, sessions: 410 },
        { id: '3', date: new Date(Date.now() - 4 * 24 * 3600000), visitors: 610, views: 1890, bounceRate: 30.2, sessions: 505 },
        { id: '4', date: new Date(Date.now() - 3 * 24 * 3600000), visitors: 580, views: 1720, bounceRate: 31.8, sessions: 470 },
        { id: '5', date: new Date(Date.now() - 2 * 24 * 3600000), visitors: 700, views: 2100, bounceRate: 28.5, sessions: 580 },
        { id: '6', date: new Date(Date.now() - 1 * 24 * 3600000), visitors: 820, views: 2450, bounceRate: 26.4, sessions: 670 },
        { id: '7', date: new Date(), visitors: 950, views: 2900, bounceRate: 24.1, sessions: 790 },
      ] as any;
    }

    res.json({
      counters: {
        blogs: blogCount,
        projects: projectCount,
        activeJobs: activeJobsCount,
        totalContacts: contactRequestsCount,
        pendingContacts: contactPendingCount,
        applications: applicationsCount,
      },
      traffic: stats.reverse(),
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error compiling analytics data.' });
  }
});

// ==========================================
// CONTACT LEADS & APPLICATIONS
// ==========================================

// Get all contact requests
router.get('/contacts', async (req, res) => {
  try {
    const contacts = await prisma.contactRequest.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(contacts);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching contact requests.' });
  }
});

// Update contact request status
router.put('/contacts/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['PENDING', 'CONTACTED', 'RESOLVED'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status. Must be PENDING, CONTACTED, or RESOLVED.' });
    }

    const updated = await prisma.contactRequest.update({
      where: { id: req.params.id },
      data: { status },
    });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error updating status.' });
  }
});

// Delete contact request
router.delete('/contacts/:id', async (req, res) => {
  try {
    await prisma.contactRequest.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Contact request deleted.' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error deleting request.' });
  }
});

// Get job applications
router.get('/applications', async (req, res) => {
  try {
    const applications = await prisma.jobApplication.findMany({
      include: { career: { select: { title: true, department: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(applications);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching job applications.' });
  }
});

// Delete application
router.delete('/applications/:id', async (req, res) => {
  try {
    await prisma.jobApplication.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Job application deleted.' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error deleting application.' });
  }
});

// ==========================================
// PORTFOLIO CRUD
// ==========================================
router.post('/portfolio', async (req, res) => {
  try {
    const { title, slug, category, overview, problem, solution, technologies, gallery, results, featured } = req.body;
    const project = await prisma.portfolioProject.create({
      data: { title, slug, category, overview, problem, solution, technologies, gallery, results, featured: featured ?? false },
    });
    res.status(201).json(project);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error creating portfolio item.' });
  }
});

router.put('/portfolio/:id', async (req, res) => {
  try {
    const { title, slug, category, overview, problem, solution, technologies, gallery, results, featured } = req.body;
    const updated = await prisma.portfolioProject.update({
      where: { id: req.params.id },
      data: { title, slug, category, overview, problem, solution, technologies, gallery, results, featured },
    });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error updating portfolio item.' });
  }
});

router.delete('/portfolio/:id', async (req, res) => {
  try {
    await prisma.portfolioProject.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Portfolio item deleted.' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error deleting portfolio item.' });
  }
});

// ==========================================
// SERVICE CRUD
// ==========================================
router.post('/services', async (req, res) => {
  try {
    const { title, slug, description, category, icon, details } = req.body;
    const service = await prisma.service.create({
      data: { title, slug, description, category, icon, details },
    });
    res.status(201).json(service);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error creating service.' });
  }
});

router.put('/services/:id', async (req, res) => {
  try {
    const { title, slug, description, category, icon, details } = req.body;
    const updated = await prisma.service.update({
      where: { id: req.params.id },
      data: { title, slug, description, category, icon, details },
    });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error updating service.' });
  }
});

router.delete('/services/:id', async (req, res) => {
  try {
    await prisma.service.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Service deleted.' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error deleting service.' });
  }
});

// ==========================================
// BLOG CRUD
// ==========================================
router.post('/blogs', async (req, res) => {
  try {
    const { title, slug, content, excerpt, coverImage, category, readTime, published } = req.body;
    const blog = await prisma.blog.create({
      data: { title, slug, content, excerpt, coverImage, category, readTime, published: published ?? true },
    });
    res.status(201).json(blog);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error creating blog post.' });
  }
});

router.put('/blogs/:id', async (req, res) => {
  try {
    const { title, slug, content, excerpt, coverImage, category, readTime, published } = req.body;
    const updated = await prisma.blog.update({
      where: { id: req.params.id },
      data: { title, slug, content, excerpt, coverImage, category, readTime, published },
    });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error updating blog post.' });
  }
});

router.delete('/blogs/:id', async (req, res) => {
  try {
    await prisma.blog.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Blog post deleted.' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error deleting blog post.' });
  }
});

// ==========================================
// CAREER CRUD
// ==========================================
router.post('/careers', async (req, res) => {
  try {
    const { title, department, location, type, description, requirements, salaryRange, active } = req.body;
    const career = await prisma.career.create({
      data: { title, department, location, type, description, requirements, salaryRange, active: active ?? true },
    });
    res.status(201).json(career);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error creating career listing.' });
  }
});

router.put('/careers/:id', async (req, res) => {
  try {
    const { title, department, location, type, description, requirements, salaryRange, active } = req.body;
    const updated = await prisma.career.update({
      where: { id: req.params.id },
      data: { title, department, location, type, description, requirements, salaryRange, active },
    });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error updating career listing.' });
  }
});

router.delete('/careers/:id', async (req, res) => {
  try {
    await prisma.career.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Career listing deleted.' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error deleting career listing.' });
  }
});

// ==========================================
// FAQ CRUD
// ==========================================
router.post('/faqs', async (req, res) => {
  try {
    const { question, answer, category } = req.body;
    const faq = await prisma.fAQ.create({
      data: { question, answer, category },
    });
    res.status(201).json(faq);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error creating FAQ.' });
  }
});

router.put('/faqs/:id', async (req, res) => {
  try {
    const { question, answer, category } = req.body;
    const updated = await prisma.fAQ.update({
      where: { id: req.params.id },
      data: { question, answer, category },
    });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error updating FAQ.' });
  }
});

router.delete('/faqs/:id', async (req, res) => {
  try {
    await prisma.fAQ.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'FAQ deleted.' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error deleting FAQ.' });
  }
});

// ==========================================
// TESTIMONIAL CRUD
// ==========================================
router.post('/testimonials', async (req, res) => {
  try {
    const { name, role, company, text, avatar, rating } = req.body;
    const testimonial = await prisma.testimonial.create({
      data: { name, role, company, text, avatar, rating: rating ?? 5 },
    });
    res.status(201).json(testimonial);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error creating testimonial.' });
  }
});

router.put('/testimonials/:id', async (req, res) => {
  try {
    const { name, role, company, text, avatar, rating } = req.body;
    const updated = await prisma.testimonial.update({
      where: { id: req.params.id },
      data: { name, role, company, text, avatar, rating },
    });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error updating testimonial.' });
  }
});

router.delete('/testimonials/:id', async (req, res) => {
  try {
    await prisma.testimonial.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Testimonial deleted.' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error deleting testimonial.' });
  }
});

// ==========================================
// TEAM CRUD
// ==========================================
router.post('/team', async (req, res) => {
  try {
    const { name, role, image, linkedin } = req.body;
    const team = await prisma.team.create({
      data: { name, role, image, linkedin: linkedin ?? '' },
    });
    res.status(201).json(team);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error creating team profile.' });
  }
});

router.put('/team/:id', async (req, res) => {
  try {
    const { name, role, image, linkedin } = req.body;
    const updated = await prisma.team.update({
      where: { id: req.params.id },
      data: { name, role, image, linkedin },
    });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error updating team profile.' });
  }
});

router.delete('/team/:id', async (req, res) => {
  try {
    await prisma.team.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Team profile deleted.' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error deleting team profile.' });
  }
});

// ==========================================
// PRICING CRUD
// ==========================================
router.post('/pricing', async (req, res) => {
  try {
    const { name, price, billing, features, popular } = req.body;
    const pricing = await prisma.pricingPackage.create({
      data: { name, price, billing, features, popular: popular ?? false },
    });
    res.status(201).json(pricing);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error creating pricing package.' });
  }
});

router.put('/pricing/:id', async (req, res) => {
  try {
    const { name, price, billing, features, popular } = req.body;
    const updated = await prisma.pricingPackage.update({
      where: { id: req.params.id },
      data: { name, price, billing, features, popular },
    });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error updating pricing package.' });
  }
});

router.delete('/pricing/:id', async (req, res) => {
  try {
    await prisma.pricingPackage.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Pricing package deleted.' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error deleting pricing package.' });
  }
});

export default router;
