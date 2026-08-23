import { CrmLead, SeoPageConfig, SeoCourseConfig, RedirectRule, LearnerEnrollment, AdminUser } from '../types';

export const INITIAL_CRM_LEADS: CrmLead[] = [
  {
    id: 'LEAD-2026-891',
    leadType: 'Corporate Quote',
    fullName: 'Robert Sterling',
    email: 'r.sterling@deloitte.com',
    phone: '+1 415-890-2341',
    company: 'Deloitte Consulting',
    jobTitle: 'VP of Technology & Delivery',
    country: 'United States',
    teamSize: '50-100',
    interestedCourse: 'PMP® Certification Training & PMI-ACP® Combo',
    status: 'Proposal Sent',
    priority: 'High',
    estimatedValueUSD: 42500,
    createdAt: '2026-08-21 14:32',
    lastContacted: '2026-08-22 10:15',
    assignedAgent: 'Ashish Kumar (Enterprise Director)',
    source: 'Corporate Request a Quote Form',
    notes: [
      'Requested blended virtual delivery for 60 Scrum Masters and PMs across US and Europe timezones.',
      'Customized enterprise quote sent with 25% volume discount and 100% exam pass guarantee SLA.',
      'Final procurement review scheduled with Deloitte Finance.'
    ]
  },
  {
    id: 'LEAD-2026-892',
    leadType: 'Corporate Quote',
    fullName: 'Ananya Sharma',
    email: 'asharma@tcs.com',
    phone: '+91 98201 54321',
    company: 'Tata Consultancy Services',
    jobTitle: 'Head of Agile Center of Excellence',
    country: 'India',
    teamSize: '25-50',
    interestedCourse: 'Leading SAFe® 6.0 Certification',
    status: 'Qualified',
    priority: 'High',
    estimatedValueUSD: 18500,
    createdAt: '2026-08-22 09:10',
    lastContacted: '2026-08-22 17:00',
    assignedAgent: 'Priya Nair (Senior Consultant)',
    source: 'Drive Syllabus Download',
    notes: [
      'Need Scaled Agile Framework rollout for Banking client project.',
      'Requested weekend fast-track schedule with SAFe Practice Consultant trainer.'
    ]
  },
  {
    id: 'LEAD-2026-893',
    leadType: 'Course Enrollment',
    fullName: 'Marcus Vance',
    email: 'mvance@barclays.co.uk',
    phone: '+44 20 7946 0912',
    company: 'Barclays UK',
    jobTitle: 'IT Operations Lead',
    country: 'United Kingdom',
    teamSize: '1-5',
    interestedCourse: 'ITIL® 4 Managing Professional (Direct to MP)',
    status: 'Contacted',
    priority: 'Medium',
    estimatedValueUSD: 3450,
    createdAt: '2026-08-22 16:45',
    lastContacted: '2026-08-23 08:30',
    assignedAgent: 'David Clark (UK Sales)',
    source: 'Schedule Batch Enrollment Trigger',
    notes: [
      'Customer inquired about PeopleCert exam voucher validity (12 months requested).',
      'Followed up with schedule confirmation for Sept 12th weekend batch.'
    ]
  },
  {
    id: 'LEAD-2026-894',
    leadType: 'Corporate Quote',
    fullName: 'Dr. Klaus Becker',
    email: 'klaus.becker@siemens.de',
    phone: '+49 89 636 00',
    company: 'Siemens AG',
    jobTitle: 'Quality Director',
    country: 'Germany',
    teamSize: '10-25',
    interestedCourse: 'Lean Six Sigma Black Belt (IASSC Accredited)',
    status: 'New',
    priority: 'High',
    estimatedValueUSD: 14200,
    createdAt: '2026-08-23 02:15',
    assignedAgent: 'Unassigned',
    source: 'Website Contact Modal',
    notes: [
      'Inquiry for Minitab data analysis training and Black Belt project coaching.',
      'Awaiting sales assignment for European business hours.'
    ]
  },
  {
    id: 'LEAD-2026-895',
    leadType: 'Exam Pass Guarantee',
    fullName: 'Noura Al-Dosari',
    email: 'noura.aldosari@aramco.com',
    phone: '+966 13 872 0115',
    company: 'Saudi Aramco',
    jobTitle: 'Senior Risk Engineer',
    country: 'Saudi Arabia',
    teamSize: '1-5',
    interestedCourse: 'CRISC® - Certified in Risk and Information Systems Control',
    status: 'Closed Won',
    priority: 'Medium',
    estimatedValueUSD: 1699,
    createdAt: '2026-08-19 11:20',
    lastContacted: '2026-08-20 15:10',
    assignedAgent: 'Ashish Kumar',
    source: 'Direct Checkout',
    notes: [
      'Enrolled in Saudi timezone live weekend batch.',
      'Exam pass guarantee documentation and ISACA QAE simulator credentials dispatched.'
    ]
  }
];

export const INITIAL_SEO_PAGES: SeoPageConfig[] = [
  {
    id: 'seo-home',
    pagePath: '/',
    pageName: 'Home - Global Certification Training Portal',
    metaTitle: 'Invensis Learning™ | Globally Accredited Certification Training & Corporate Upskilling',
    metaDescription: 'Accelerate your career with globally accredited certification training. PMP, Agile SAFe, DevOps, ITIL 4, Six Sigma, CISA. 100% exam pass guarantee, live virtual batches, and enterprise solutions.',
    canonicalUrl: 'https://www.invensislearning.com/',
    primaryKeywords: [
      'certification training',
      'PMP certification prep',
      'corporate training courses',
      'ITIL 4 training',
      'Agile Scrum certifications',
      'Six Sigma Green Belt'
    ],
    ogTitle: 'Invensis Learning - Global Leader in Professional Certifications',
    ogDescription: 'Upskill your workforce with 60+ globally accredited certification courses. Live online instructor-led batches with exam pass guarantee.',
    ogImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=630&fit=crop',
    robotsMeta: 'index, follow',
    schemaType: 'EducationalOrganization',
    schemaJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "Invensis Learning",
      "url": "https://www.invensislearning.com",
      "logo": "https://www.invensislearning.com/logo.png",
      "description": "Global certification training provider delivering accredited courses across 150+ countries.",
      "telephone": "+1-470-260-0084",
      "sameAs": [
        "https://www.linkedin.com/company/invensis-learning",
        "https://twitter.com/invensislearn"
      ]
    }, null, 2),
    lastUpdated: '2026-08-23'
  },
  {
    id: 'seo-courses',
    pagePath: '/courses',
    pageName: 'Course Catalog & Certifications',
    metaTitle: 'All Professional Certification Courses & Master Catalog | Invensis Learning',
    metaDescription: 'Browse 60+ certified courses across Project Management, Agile, DevOps, IT Service, Cyber Security & Quality. Check live schedules, pricing, and syllabi.',
    canonicalUrl: 'https://www.invensislearning.com/courses',
    primaryKeywords: ['online training courses', 'certification catalog', 'accredited training provider', 'professional certifications 2026'],
    ogTitle: 'Explore 60+ Accredited Certification Courses | Invensis Learning',
    ogDescription: 'Search live schedules, interactive curriculum modules, and accredited certification tracks.',
    ogImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&h=630&fit=crop',
    robotsMeta: 'index, follow',
    schemaType: 'Course',
    schemaJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "PMP Certification Training" },
        { "@type": "ListItem", "position": 2, "name": "Leading SAFe 6.0" },
        { "@type": "ListItem", "position": 3, "name": "ITIL 4 Foundation" }
      ]
    }, null, 2),
    lastUpdated: '2026-08-22'
  },
  {
    id: 'seo-schedules',
    pagePath: '/schedules',
    pageName: 'Live Schedules & Batches',
    metaTitle: 'Global Live Online Training Schedules & Batches 2026 | Invensis Learning',
    metaDescription: 'Find upcoming weekend and weekday batch schedules across US, UK, Australia, Europe, India and Middle East timezones. Guaranteed to run batches.',
    canonicalUrl: 'https://www.invensislearning.com/schedules',
    primaryKeywords: ['training batch schedule', 'live virtual classes calendar', 'weekend PMP batch', 'guaranteed to run training'],
    ogTitle: 'Global Live Online Batch Schedules | Invensis Learning',
    ogDescription: 'Select your preferred timezone and delivery format for upcoming certification batches.',
    ogImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&h=630&fit=crop',
    robotsMeta: 'index, follow',
    schemaType: 'WebSite',
    schemaJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Global Live Training Schedules",
      "provider": { "@type": "Organization", "name": "Invensis Learning" }
    }, null, 2),
    lastUpdated: '2026-08-21'
  },
  {
    id: 'seo-corporate',
    pagePath: '/corporate-training',
    pageName: 'Corporate & Enterprise Upskilling',
    metaTitle: 'Enterprise Upskilling & Corporate Training Solutions | Invensis Learning',
    metaDescription: 'Customized workforce transformation programs for Fortune 500 enterprises. Tailored curriculum, dedicated instructors, flexible timezones, and enterprise reporting.',
    canonicalUrl: 'https://www.invensislearning.com/corporate-training',
    primaryKeywords: ['enterprise corporate training', 'B2B employee upskilling', 'custom tech training programs', 'workforce certification'],
    ogTitle: 'Transform Your Workforce With Enterprise Training | Invensis Learning',
    ogDescription: 'Scalable corporate learning solutions trusted by Fortune 500 companies globally.',
    ogImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=630&fit=crop',
    robotsMeta: 'index, follow',
    schemaType: 'EducationalOrganization',
    schemaJson: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": "Corporate Training and Workforce Development",
      "provider": { "@type": "EducationalOrganization", "name": "Invensis Learning" }
    }, null, 2),
    lastUpdated: '2026-08-20'
  }
];

export const INITIAL_COURSE_SEO_MAP: Record<string, SeoCourseConfig> = {
  'pmp-certification-training': {
    courseId: 'pmp-certification-training',
    customSlug: 'project-management/pmp-certification-training',
    metaTitle: 'PMP® Certification Exam Prep Training | 35 Contact Hours | 100% Pass Guarantee',
    metaDescription: 'Pass the PMP exam on your first attempt with PMI-Authorized Training Partner Invensis Learning. 35 PDUs/contact hours, mock exam simulator, PMBOK 7th Guide aligned.',
    canonicalUrl: 'https://www.invensislearning.com/project-management/pmp-certification-training',
    focusKeywords: ['pmp certification training', 'pmp exam prep', '35 contact hours pmp', 'pmi pmp online course'],
    searchIntent: 'Commercial',
    targetAudienceTag: 'Project Managers, Program Managers, PMO Leaders',
    ogImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=630&fit=crop',
    schemaCourseType: 'ProjectManagementTraining',
    faqCount: 6,
    seoScore: 96
  },
  'capm-certification-training': {
    courseId: 'capm-certification-training',
    customSlug: 'project-management/capm-certification-training',
    metaTitle: 'CAPM® Certification Training Course | 23 Contact Hours PMI Aligned',
    metaDescription: 'Kickstart your project management career with Certified Associate in Project Management (CAPM) training. Official PMI courseware & mock exams.',
    canonicalUrl: 'https://www.invensislearning.com/project-management/capm-certification-training',
    focusKeywords: ['capm certification training', 'entry level project management certification', 'capm exam prep'],
    searchIntent: 'Commercial',
    targetAudienceTag: 'Entry Level PMs, Associates, Project Coordinators',
    ogImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=630&fit=crop',
    schemaCourseType: 'Course',
    faqCount: 5,
    seoScore: 92
  },
  'itil-4-foundation': {
    courseId: 'itil-4-foundation',
    customSlug: 'it-service-management/itil-4-foundation',
    metaTitle: 'ITIL® 4 Foundation Certification Training | PeopleCert Accredited',
    metaDescription: 'Master IT Service Management (ITSM) with accredited ITIL 4 Foundation training. Includes official PeopleCert exam voucher, practice tests, and certified instructor.',
    canonicalUrl: 'https://www.invensislearning.com/it-service-management/itil-4-foundation',
    focusKeywords: ['itil 4 foundation certification', 'itil 4 training', 'itsm certification', 'peoplecert itil voucher'],
    searchIntent: 'Transactional',
    targetAudienceTag: 'IT Support, SysAdmins, ITSM Managers, CIOs',
    ogImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&h=630&fit=crop',
    schemaCourseType: 'ITILTraining',
    faqCount: 5,
    seoScore: 94
  },
  'csm-certification-training': {
    courseId: 'csm-certification-training',
    customSlug: 'agile-scrum/csm-certification-training',
    metaTitle: 'Certified ScrumMaster (CSM®) Training | Scrum Alliance CST Led',
    metaDescription: 'Earn your CSM certification with live interactive training from Certified Scrum Trainers (CST). 2-year Scrum Alliance membership & exam included.',
    canonicalUrl: 'https://www.invensislearning.com/agile-scrum/csm-certification-training',
    focusKeywords: ['csm certification training', 'certified scrummaster course', 'scrum alliance csm online'],
    searchIntent: 'Commercial',
    targetAudienceTag: 'Scrum Masters, Agile Coaches, Product Owners, Developers',
    ogImage: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&h=630&fit=crop',
    schemaCourseType: 'AgileScrumCourse',
    faqCount: 6,
    seoScore: 95
  }
};

export const INITIAL_REDIRECT_RULES: RedirectRule[] = [
  {
    id: 'redir-1',
    fromPath: '/courses/pmp-prep-old',
    toPath: '/courses#pmp-certification-training',
    statusCode: 301,
    hitsCount: 1420,
    active: true,
    notes: 'Legacy 2024 PMP Course URL migrated'
  },
  {
    id: 'redir-2',
    fromPath: '/itil-v3-expert',
    toPath: '/courses#itil-4-managing-professional',
    statusCode: 301,
    hitsCount: 840,
    active: true,
    notes: 'ITIL v3 deprecation redirect to ITIL 4 MP'
  },
  {
    id: 'redir-3',
    fromPath: '/schedule/usa-weekend',
    toPath: '/schedules',
    statusCode: 301,
    hitsCount: 650,
    active: true,
    notes: 'Direct schedule filter route'
  }
];

export const INITIAL_ENROLLMENTS_DATA: LearnerEnrollment[] = [
  {
    courseId: 'pmp-certification-training',
    batchId: 'batch-pmp-01',
    firstName: 'Sarah',
    lastName: 'Connors',
    email: 's.connors@raytheon.com',
    phone: '+1 617-432-9011',
    country: 'United States',
    company: 'Raytheon Technologies',
    jobTitle: 'Senior Project Lead',
    includeExamVoucher: true,
    includePracticeSimulator: true,
    selectedCurrency: 'USD',
    totalAmount: 1299,
    paymentMethod: 'credit_card',
    paymentTransactionId: 'ch_stripe_3N9z8L4K9q018X',
    discountCodeApplied: 'GLOBAL20',
    discountAmount: 260,
    taxAmount: 0,
    billingAddress: {
      street: '870 Winter Street',
      city: 'Waltham',
      state: 'MA',
      postalCode: '02451',
      country: 'United States'
    }
  },
  {
    courseId: 'leading-safe-6-0',
    batchId: 'batch-safe-01',
    firstName: 'Rajesh',
    lastName: 'Kulkarni',
    email: 'rajesh.k@infosys.com',
    phone: '+91 99012 34567',
    country: 'India',
    company: 'Infosys Ltd',
    jobTitle: 'Principal Agile Consultant',
    includeExamVoucher: true,
    includePracticeSimulator: true,
    selectedCurrency: 'INR',
    totalAmount: 78500,
    paymentMethod: 'razorpay_upi',
    paymentTransactionId: 'pay_rzp_K89f029Xka1',
    discountCodeApplied: 'EARLYBIRD',
    discountAmount: 7850,
    taxAmount: 14130,
    billingAddress: {
      street: 'Electronics City, Hosur Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560100',
      country: 'India',
      gstinOrTaxId: '29AAACI1234F1Z8'
    }
  },
  {
    courseId: 'cisa-certification-training',
    batchId: 'batch-cisa-01',
    firstName: 'Alexander',
    lastName: 'Schmidt',
    email: 'a.schmidt@allianz.de',
    phone: '+49 89 3800 0',
    country: 'Germany',
    company: 'Allianz SE',
    jobTitle: 'IT Audit Manager',
    includeExamVoucher: true,
    includePracticeSimulator: true,
    selectedCurrency: 'EUR',
    totalAmount: 1450,
    paymentMethod: 'paypal',
    paymentTransactionId: 'PP-990218942-DE',
    billingAddress: {
      street: 'Koeniginstrasse 28',
      city: 'Munich',
      state: 'Bavaria',
      postalCode: '80802',
      country: 'Germany'
    }
  }
];

export const INITIAL_ADMIN_USERS: AdminUser[] = [
  {
    id: 'admin-user-01',
    username: 'ashish',
    password: '@Ashish123',
    fullName: 'Ashish Kumar',
    email: '23.ashish.kr@gmail.com',
    role: 'Super Admin',
    isActive: true,
    createdAt: '2026-01-15T08:00:00Z',
    lastLogin: '2026-08-23T03:55:00Z'
  },
  {
    id: 'admin-user-02',
    username: 'crm.manager',
    password: 'InvensisCRM@2026',
    fullName: 'Sarah Jenkins',
    email: 'sarah.j@invensislearning.com',
    role: 'CRM Manager',
    isActive: true,
    createdAt: '2026-02-10T10:30:00Z',
    lastLogin: '2026-08-22T14:20:00Z'
  },
  {
    id: 'admin-user-03',
    username: 'seo.lead',
    password: 'InvensisSEO@2026',
    fullName: 'David Miller',
    email: 'david.m@invensislearning.com',
    role: 'SEO Specialist',
    isActive: true,
    createdAt: '2026-03-01T09:00:00Z',
    lastLogin: '2026-08-21T18:45:00Z'
  }
];

