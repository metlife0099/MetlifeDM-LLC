import mongoose from 'mongoose';
import { interiorDesign } from './interiorDesign.js';
import { config } from '../config/index.js';
import connectDatabase, { disconnectDatabase } from '../config/database.js';
import logger from '../config/logger.js';
import {
  User, Service, Settings, FAQ, Industry, Portfolio, CaseStudy, EmailTemplate, BlogCategory,
} from '../models/index.js';
import { USER_ROLES, USER_STATUS } from '../utils/constants.js';

const upsert = async (Model, filter, doc) => {
  const existing = await Model.findOne(filter);
  if (existing) {
    logger.info(`↔  ${Model.modelName} exists: ${JSON.stringify(filter)}`);
    return existing;
  }
  const created = await Model.create(doc);
  logger.info(`✓  ${Model.modelName} created`);
  return created;
};

const seedSuperAdmin = async () => {
  const email = config.seed.superAdminEmail;
  const password = config.seed.superAdminPassword;
  if (!email || !password) {
    logger.warn('⚠️  SEED_SUPER_ADMIN_EMAIL / _PASSWORD not set — skipping super admin');
    return;
  }
  const existing = await User.findOne({ email });
  if (existing) {
    logger.info(`↔  Super admin already exists: ${email}`);
    return existing;
  }
  const admin = await User.create({
    firstName: 'Super',
    lastName: 'Admin',
    email,
    password,
    role: USER_ROLES.SUPER_ADMIN,
    status: USER_STATUS.ACTIVE,
    emailVerified: true,
    emailVerifiedAt: new Date(),
  });
  logger.info(`✓  Super admin created: ${email}`);
  return admin;
};

const seedSettings = async () =>
  upsert(Settings, { key: 'global' }, {
    key: 'global',
    site: {
      name: 'MetlifeDM LLC',
      tagline: 'Enterprise Digital Marketing for USA Businesses',
      description: 'US-based digital marketing agency providing SEO, paid media, content and website support for small businesses.',
    },
    contact: {
      // No phone line — every contact channel is this one inbox.
      email: 'metlifedm4u@gmail.com',
      supportEmail: 'metlifedm4u@gmail.com',
      salesEmail: 'metlifedm4u@gmail.com',
      officeHours: 'Mon-Fri 9AM-6PM EST',
    },
    homepage: {
      hero: {
        eyebrow: 'Digital Marketing Excellence',
        title: 'Scale Your Business with Data-Driven Growth',
        subtitle: 'Practical SEO, paid media, content and website support for small businesses across the United States.',
        ctaPrimary: { label: 'Discuss Your Goals', url: '/consultation' },
        ctaSecondary: { label: 'View Case Studies', url: '/case-studies' },
      },
      stats: [{ label: 'Founded', value: '2024', suffix: '' }],
    },
  });

const seedServices = async () => {
  const services = [
    {
      title: 'Enterprise SEO',
      shortDescription: 'Technical SEO, useful content and search planning for US businesses.',
      description: 'A scoped SEO service covering technical priorities, search intent, content, internal linking and conversion measurement.',
      category: 'seo',
      startingPrice: 2500,
      icon: '🚀',
      isFeatured: true,
      isPublished: true,
      pricingPlans: [
        { name: 'Starter', price: 2500, billingCycle: 'monthly', features: [{ label: 'Technical audit', included: true }, { label: '10 target keywords', included: true }, { label: 'Monthly reports', included: true }] },
        { name: 'Growth', price: 5000, billingCycle: 'monthly', isPopular: true, features: [{ label: '30 target keywords', included: true }, { label: 'Content strategy', included: true }, { label: 'Link building', included: true }, { label: 'Weekly reports', included: true }] },
        { name: 'Enterprise', price: 12000, billingCycle: 'monthly', features: [{ label: 'Unlimited keywords', included: true }, { label: 'Dedicated strategist', included: true }, { label: 'Custom dashboards', included: true }] },
      ],
    },
    {
      title: 'Google Ads Management',
      shortDescription: 'Google Ads campaign management connected to conversion tracking and lead-quality review.',
      description: 'Google Ads planning and management covering account structure, search terms, ads, landing-page review, conversion tracking and practical reporting.',
      category: 'ppc',
      startingPrice: 1500,
      icon: '💰',
      isFeatured: true,
      isPublished: true,
    },
    {
      title: 'Social Media Marketing',
      shortDescription: 'Social media planning and campaign support tied to the customer journey.',
      description: 'Social media support covering audience research, content planning, publishing workflows, paid campaigns where appropriate and measurement.',
      category: 'social_media',
      startingPrice: 1800,
      icon: '📱',
      isPublished: true,
    },
    {
      title: 'Custom Web Development',
      shortDescription: 'Responsive websites structured around clear services, useful content and simple conversion paths.',
      description: 'Website planning, design and development with search-friendly structure, responsive layouts, accessible navigation and documented launch checks.',
      category: 'web_development',
      startingPrice: 8000,
      icon: '💻',
      isPublished: true,
    },
    {
      title: 'AI Marketing Solutions',
      shortDescription: 'Carefully scoped automation support for repetitive marketing and customer-service workflows.',
      description: 'A practical review of workflow automation opportunities with documented safeguards and human oversight.',
      category: 'ai_solutions',
      startingPrice: 3500,
      icon: '🤖',
      isFeatured: true,
      isPublished: true,
    },
  ];

  for (const svc of services) {
    await upsert(Service, { title: svc.title }, svc);
  }
};

const seedIndustries = async () => {
  const industries = [
    interiorDesign,
    { name: 'E-Commerce', shortDescription: 'Search, paid media and conversion support for online stores.', icon: '🛒' },
    { name: 'SaaS', shortDescription: 'Content, search and paid acquisition support for software businesses.', icon: '☁️' },
    { name: 'Healthcare', shortDescription: 'Clear digital journeys for clinics, telehealth providers and health businesses.', icon: '⚕️' },
    { name: 'Real Estate', shortDescription: 'Local search, website and enquiry support for real estate businesses.', icon: '🏡' },
    { name: 'Legal Services', shortDescription: 'Search, content and paid media support for law firms.', icon: '⚖️' },
    { name: 'Financial Services', shortDescription: 'Compliance-friendly marketing for fintech and financial advisors.', icon: '💵' },
  ];
  for (const i of industries) await upsert(Industry, { name: i.name }, { ...i, isPublished: true });
};

const seedFAQs = async () => {
  const faqs = [
    { question: 'How long does digital marketing take to show useful results?', answer: 'The timeline depends on the channel, starting point, competition, budget and sales cycle. We define review points without guaranteeing leads or revenue.', category: 'general', order: 20 },
    { question: 'How are agreements structured?', answer: 'The agreement may be a defined project or an ongoing service with documented deliverables, timing, responsibilities and payment terms.', category: 'payment', order: 21 },
    { question: 'Does MetlifeDM serve businesses across the United States?', answer: 'Yes. MetlifeDM LLC is a US-registered remote-first agency that supports businesses in multiple US markets through online planning, delivery and reporting.', category: 'general', order: 22 },
    { question: 'Do you offer white-label services?', answer: 'Yes. Agency partnerships can include scoped website, SEO, paid media, maintenance or content work under an agreed white-label process.', category: 'services', order: 23 },
    { question: 'Which industries do you support?', answer: 'We assess each business based on its market, customer journey, compliance needs and internal capacity. Current industry pages describe the areas where we have defined service approaches.', category: 'services', order: 24 },
    {
      question: 'Why does digital marketing matter to a small business?',
      answer: 'Customers often use search, websites, reviews, ads and social channels before contacting a business. Digital marketing helps the company provide accurate information at those decision points and measure which activity leads to useful enquiries.',
      category: 'general', isFeatured: true, order: 1,
    },
    {
      question: 'How should I evaluate a digital marketing agency?',
      answer: 'Ask how the agency defines the business problem, chooses priorities, documents scope and measures progress. The proposed work should match your market, budget, sales process and ability to follow up with customers.',
      category: 'general', isFeatured: true, order: 2,
    },
    {
      question: 'When should I expect a digital marketing review?',
      answer: 'Every proposal should identify implementation milestones and review points. The timing depends on how much data the channel needs and how long the customer usually takes to make a decision.',
      category: 'process', isFeatured: true, order: 3,
    },
    {
      question: 'Which digital marketing services does MetlifeDM offer?',
      answer: 'MetlifeDM provides SEO, Google Ads management, social media marketing, website design, content and related measurement support. The recommended mix depends on the problem identified during discovery.',
      category: 'services', isFeatured: true, order: 4,
    },
    {
      question: 'How much does digital marketing cost?',
      answer: 'Cost depends on the channels, current assets, competition, content needs and implementation workload. We provide a written scope and fee after reviewing the business instead of publishing a range that may not apply.',
      category: 'pricing', isFeatured: true, order: 5,
    },
    {
      question: 'Can an agency guarantee a number-one Google ranking?',
      answer: 'No. Search positions depend on relevance, competition, authority, location and systems outside an agency’s control. MetlifeDM documents the work and review process without guaranteeing rankings, leads or revenue.',
      category: 'seo', isFeatured: true, order: 6,
    },
    {
      question: 'How do I start a conversation with MetlifeDM?',
      answer: 'Use the consultation form to describe the business, market, current marketing and main problem. We use the first conversation to determine whether there is a practical fit.',
      category: 'support', order: 25,
    },
  ];
  for (const f of faqs) await upsert(FAQ, { question: f.question }, { ...f, isPublished: true });
};

const seedTestimonials = async () => {
  // Testimonials must come from verified clients and must never be fabricated by a seed job.
};

const seedBlogCategories = async () => {
  const cats = [
    { name: 'SEO', color: '#1E40AF', icon: '🔍' },
    { name: 'PPC & Paid Media', color: '#DC2626', icon: '💰' },
    { name: 'Content Marketing', color: '#059669', icon: '📝' },
    { name: 'Social Media', color: '#7C3AED', icon: '📱' },
    { name: 'Growth Strategy', color: '#EA580C', icon: '📈' },
    { name: 'AI & Marketing', color: '#0891B2', icon: '🤖' },
  ];
  for (const c of cats) await upsert(BlogCategory, { name: c.name }, c);
};

const seedEmailTemplates = async () => {
  const templates = [
    { key: 'WELCOME_EMAIL', name: 'Welcome Email', category: 'auth', subject: 'Welcome to MetlifeDM 👋', html: '<h1>Welcome {{firstName}}!</h1>', isSystem: true },
    { key: 'EMAIL_VERIFICATION', name: 'Email Verification', category: 'auth', subject: 'Verify your email', html: '<a href="{{verifyUrl}}">Verify</a>', isSystem: true },
    { key: 'PASSWORD_RESET', name: 'Password Reset', category: 'auth', subject: 'Reset your password', html: '<a href="{{resetUrl}}">Reset</a>', isSystem: true },
    { key: 'ORDER_CONFIRMATION', name: 'Order Confirmation', category: 'order', subject: 'Order {{orderNumber}} confirmed', html: '<p>Thanks for your order!</p>', isSystem: true },
    { key: 'PAYMENT_RECEIPT', name: 'Payment Receipt', category: 'payment', subject: 'Receipt {{invoiceNumber}}', html: '<p>Payment received</p>', isSystem: true },
    { key: 'CONSULTATION_CONFIRMED', name: 'Consultation Confirmed', category: 'consultation', subject: 'Your consultation is confirmed', html: '<p>See you soon!</p>', isSystem: true },
    { key: 'TICKET_CREATED', name: 'Ticket Created', category: 'ticket', subject: 'Ticket {{ticketNumber}}', html: '<p>Ticket opened</p>', isSystem: true },
    { key: 'NEWSLETTER_WELCOME', name: 'Newsletter Welcome', category: 'marketing', subject: 'Welcome to our newsletter', html: '<p>You\'re in!</p>', isSystem: true },
  ];
  for (const t of templates) await upsert(EmailTemplate, { key: t.key }, t);
};

const run = async () => {
  logger.info('🌱  Starting database seeder...');
  await connectDatabase();

  try {
    await seedSuperAdmin();
    await seedSettings();
    await seedServices();
    await seedIndustries();
    await seedFAQs();
    await seedTestimonials();
    await seedBlogCategories();
    await seedEmailTemplates();
    logger.info('🎉  Seeder complete');
  } catch (err) {
    logger.error(`Seeder failed: ${err.message}`);
    logger.error(err.stack);
  } finally {
    await disconnectDatabase();
    process.exit(0);
  }
};

run();
