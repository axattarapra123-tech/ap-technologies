import { Router } from 'express';
import prisma from '../prisma';

const router = Router();

// ==========================================
// PORTFOLIO ENDPOINTS
// ==========================================

// Get all portfolio projects
router.get('/portfolio', async (req, res) => {
  try {
    const projects = await prisma.portfolioProject.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(projects);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching portfolio projects.' });
  }
});

// Get single portfolio project by slug
router.get('/portfolio/:slug', async (req, res) => {
  try {
    const project = await prisma.portfolioProject.findUnique({
      where: { slug: req.params.slug },
    });
    if (!project) {
      return res.status(404).json({ error: 'Project not found.' });
    }
    res.json(project);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching project.' });
  }
});

// ==========================================
// SERVICES ENDPOINTS
// ==========================================

// Get all services
router.get('/services', async (req, res) => {
  try {
    const services = await prisma.service.findMany({
      orderBy: { createdAt: 'asc' },
    });
    res.json(services);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching services.' });
  }
});

// Get single service by slug
router.get('/services/:slug', async (req, res) => {
  try {
    const service = await prisma.service.findUnique({
      where: { slug: req.params.slug },
    });
    if (!service) {
      return res.status(404).json({ error: 'Service not found.' });
    }
    res.json(service);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching service.' });
  }
});

// ==========================================
// BLOG ENDPOINTS
// ==========================================

// Get all published blogs
router.get('/blogs', async (req, res) => {
  try {
    const blogs = await prisma.blog.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json(blogs);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching blogs.' });
  }
});

// Get single blog post by slug
router.get('/blogs/:slug', async (req, res) => {
  try {
    const blog = await prisma.blog.findUnique({
      where: { slug: req.params.slug },
    });
    if (!blog || !blog.published) {
      return res.status(404).json({ error: 'Blog post not found.' });
    }
    res.json(blog);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching blog post.' });
  }
});

// ==========================================
// CAREERS ENDPOINTS
// ==========================================

// Get all active job listings
router.get('/careers', async (req, res) => {
  try {
    const careers = await prisma.career.findMany({
      where: { active: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json(careers);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching careers.' });
  }
});

// Get single career by ID
router.get('/careers/:id', async (req, res) => {
  try {
    const career = await prisma.career.findUnique({
      where: { id: req.params.id },
    });
    if (!career || !career.active) {
      return res.status(404).json({ error: 'Job listing not found.' });
    }
    res.json(career);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching job details.' });
  }
});

// Submit job application
router.post('/apply', async (req, res) => {
  try {
    const { careerId, name, email, phone, coverLetter, resumeUrl } = req.body;

    if (!careerId || !name || !email || !resumeUrl) {
      return res.status(400).json({ error: 'Required fields missing: careerId, name, email, resumeUrl.' });
    }

    const application = await prisma.jobApplication.create({
      data: {
        careerId,
        name,
        email,
        phone: phone || '',
        coverLetter: coverLetter || '',
        resumeUrl,
      },
    });

    res.status(201).json({ message: 'Application submitted successfully.', application });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error submitting application.' });
  }
});

// ==========================================
// FAQ, TESTIMONIALS, TEAM, PRICING ENDPOINTS
// ==========================================

// Get FAQs
router.get('/faqs', async (req, res) => {
  try {
    const faqs = await prisma.fAQ.findMany({
      orderBy: { category: 'asc' },
    });
    res.json(faqs);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching FAQs.' });
  }
});

// Get Testimonials
router.get('/testimonials', async (req, res) => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(testimonials);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching testimonials.' });
  }
});

// Get Team
router.get('/team', async (req, res) => {
  try {
    const team = await prisma.team.findMany({
      orderBy: { createdAt: 'asc' },
    });
    res.json(team);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching team members.' });
  }
});

// Get Pricing
router.get('/pricing', async (req, res) => {
  try {
    const pricing = await prisma.pricingPackage.findMany({
      orderBy: { createdAt: 'asc' },
    });
    res.json(pricing);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error fetching pricing plans.' });
  }
});

// ==========================================
// CONTACT ENDPOINT
// ==========================================

// Submit contact request
router.post('/contact', async (req, res) => {
  try {
    const { name, email, phone, company, message, service, budget } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    const contactRequest = await prisma.contactRequest.create({
      data: {
        name,
        email,
        phone: phone || '',
        company: company || '',
        message,
        service: service || 'General Inquiry',
        budget: budget || 'Not Specified',
      },
    });

    res.status(201).json({ message: 'Contact request submitted successfully.', contactRequest });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error submitting contact request.' });
  }
});

export default router;
