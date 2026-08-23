import { Course, BatchSchedule, Currency, Testimonial } from '../types';

export const SUPPORTED_CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', rateToUSD: 1.0, label: 'USD ($)', flag: '🇺🇸', symbolPosition: 'prefix' },
  { code: 'GBP', symbol: '£', rateToUSD: 0.78, label: 'GBP (£)', flag: '🇬🇧', symbolPosition: 'prefix' },
  { code: 'EUR', symbol: '€', rateToUSD: 0.92, label: 'EUR (€)', flag: '🇪🇺', symbolPosition: 'prefix' },
  { code: 'AUD', symbol: 'A$', rateToUSD: 1.52, label: 'AUD (A$)', flag: '🇦🇺', symbolPosition: 'prefix' },
  { code: 'CAD', symbol: 'C$', rateToUSD: 1.36, label: 'CAD (C$)', flag: '🇨🇦', symbolPosition: 'prefix' },
  { code: 'INR', symbol: '₹', rateToUSD: 83.5, label: 'INR (₹)', flag: '🇮🇳', symbolPosition: 'prefix' },
  { code: 'SGD', symbol: 'S$', rateToUSD: 1.34, label: 'SGD (S$)', flag: '🇸🇬', symbolPosition: 'prefix' },
  { code: 'JPY', symbol: '¥', rateToUSD: 154.0, label: 'JPY (¥)', flag: '🇯🇵', symbolPosition: 'prefix' },
  { code: 'AED', symbol: 'AED ', rateToUSD: 3.67, label: 'AED (د.إ)', flag: '🇦🇪', symbolPosition: 'prefix' },
  { code: 'SAR', symbol: 'SAR ', rateToUSD: 3.75, label: 'SAR (﷼)', flag: '🇸🇦', symbolPosition: 'prefix' },
  { code: 'CHF', symbol: 'CHF ', rateToUSD: 0.89, label: 'CHF', flag: '🇨🇭', symbolPosition: 'prefix' },
  { code: 'BRL', symbol: 'R$ ', rateToUSD: 5.60, label: 'BRL (R$)', flag: '🇧🇷', symbolPosition: 'prefix' },
  { code: 'MXN', symbol: 'Mex$ ', rateToUSD: 18.2, label: 'MXN ($)', flag: '🇲🇽', symbolPosition: 'prefix' },
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'pmp-certification',
    slug: 'pmp-certification-training',
    title: 'PMP® Certification Training Course',
    shortTitle: 'PMP® Exam Prep',
    tagline: 'PMI Authorized Training Partner (ATP) 35 Contact Hours Live Training',
    category: 'Project Management',
    certificationBody: 'PMI',
    accreditationBadge: 'PMI Premier ATP',
    level: 'Advanced',
    rating: 4.9,
    reviewsCount: 3840,
    durationDays: 4,
    durationHours: 35,
    pduOrContactHours: 35,
    basePriceUSD: 1299,
    discountPriceUSD: 899,
    popular: true,
    featured: true,
    bestseller: true,
    overview: 'Our PMP® Certification Training course is accredited by the Project Management Institute (PMI) and aligned with the latest PMP Examination Content Outline (ECO). Delivered by certified PMI Authorized Training Partner instructors, this 35-hour interactive program provides the required 35 Contact Hours, 1000+ realistic practice questions, PMBOK Guide 7th Edition deep dive, and a 100% Pass Guarantee.',
    keyHighlights: [
      '35 Contact Hours / PDUs Certificate issued directly upon completion',
      'PMI-approved licensed instructor-led training material',
      '4 Full-length PMP Simulation Mock Exams (720 questions)',
      '100% Money-Back Exam Pass Guarantee',
      'Complimentary assistance with your PMI application & audit support',
      'Unlimited lifetime access to recorded classroom sessions'
    ],
    learningObjectives: [
      'Master the three PMP Examination Domains: People (42%), Process (50%), and Business Environment (8%)',
      'Apply Predictive (Waterfall), Agile, and Hybrid project management frameworks in real enterprise scenarios',
      'Lead cross-functional teams, manage conflict, empower team members, and navigate stakeholder expectations',
      'Implement value-driven delivery, risk governance, procurement, and project compliance standards'
    ],
    targetAudience: [
      'Project Managers, Associate PMs, and Technical Leads',
      'Program Managers and Portfolio Directors',
      'Engineers, Consultants, and Business Analysts aspiring for project leadership',
      'Professionals seeking the gold standard in globally recognized credentials'
    ],
    prerequisites: [
      'Four-Year Degree + 36 months leading projects + 35 hours project management education OR',
      'High School Diploma + 60 months leading projects + 35 hours project management education'
    ],
    examDetails: {
      format: '180 Multiple Choice, Multiple Response, Drag-and-Drop & Hotspot Questions',
      questionsCount: 180,
      durationMinutes: 230,
      passingScore: 'Psychometric Scaled Score (~61-68%)',
      isIncludedInFee: false,
      passGuarantee: true
    },
    curriculum: [
      {
        moduleNumber: 1,
        title: 'Creating a High-Performing Team',
        durationHours: 8,
        topics: ['Building a Team', 'Defining Team Ground Rules', 'Negotiating Project Agreements', 'Empowering Team Members & Stakeholders', 'Training Team Members and Mentoring']
      },
      {
        moduleNumber: 2,
        title: 'Starting the Project & Scope Management',
        durationHours: 9,
        topics: ['Determining Appropriate Project Methodology/Methods', 'Planning & Managing Scope', 'Budget and Resources Planning', 'Project Schedule & Critical Path Method (CPM)', 'Quality of Deliverables']
      },
      {
        moduleNumber: 3,
        title: 'Doing the Work & Value Delivery',
        durationHours: 10,
        topics: ['Assessing & Managing Project Risks', 'Executing Project to Deliver Value', 'Managing Communications & Stakeholder Engagement', 'Managing Project Changes & Artifacts', 'Issue Management & Knowledge Transfer']
      },
      {
        moduleNumber: 4,
        title: 'Keeping the Team on Track & Business Context',
        durationHours: 8,
        topics: ['Leading a Team & Emotional Intelligence', 'Managing Conflict Resolution', 'Collaborating with Stakeholders', 'Project Governance & Compliance', 'Evaluating Organizational Changes & Value Realization']
      }
    ],
    faqs: [
      {
        question: 'Does this course fulfill the PMI 35 Contact Hours requirement?',
        answer: 'Yes. As a PMI Authorized Training Partner, Invensis Learning provides the official 35 Contact Hours Certificate upon course completion, satisfying all PMI eligibility prerequisites.'
      },
      {
        question: 'What is the Invensis 100% Pass Guarantee?',
        answer: 'If you take the PMP exam within 45 days of completing training and do not pass on your first try after taking all mock tests, we pay for your second exam attempt and provide free 1-on-1 coaching.'
      }
    ]
  },
  {
    id: 'itil-4-foundation',
    slug: 'itil-4-foundation-certification-training',
    title: 'ITIL® 4 Foundation Certification Training',
    shortTitle: 'ITIL® 4 Foundation',
    tagline: 'PeopleCert / AXELOS Accredited IT Service Management Certification',
    category: 'IT Service Management',
    certificationBody: 'PeopleCert / AXELOS',
    accreditationBadge: 'PeopleCert ATO',
    level: 'Beginner',
    rating: 4.8,
    reviewsCount: 2950,
    durationDays: 2,
    durationHours: 16,
    pduOrContactHours: 16,
    basePriceUSD: 1099,
    discountPriceUSD: 749,
    popular: true,
    featured: true,
    bestseller: true,
    overview: 'The ITIL® 4 Foundation certification introduces modern IT Service Management (ITSM) concepts, focusing on the Service Value System (SVS), the Four Dimensions of Service Management, and the 7 Guiding Principles. As an accredited PeopleCert ATO, Invensis Learning equips candidates with official PeopleCert eBooks, mock exam papers, and live interactive instruction.',
    keyHighlights: [
      'PeopleCert Accredited Training Organization (ATO) curriculum',
      'Includes Official ITIL 4 Foundation PeopleCert Exam Voucher with Take2 option',
      'Official AXELOS/PeopleCert Digital Core Guidance and eBook',
      '2 Full-length practice mock exam simulations with detailed answer keys',
      '16 PDUs for PMI credential holders',
      'Weekend and Weekday flexible instructor-led schedules'
    ],
    learningObjectives: [
      'Understand key concepts of Service Management: value co-creation, service relationships, and outcomes',
      'Master the Four Dimensions of Service Management: Organizations, Information, Partners, Value Streams',
      'Apply the 7 ITIL Guiding Principles to streamline modern DevOps and Agile operations',
      'Explore 15 key ITIL Management Practices including Incident, Problem, Change Enablement, and Service Desk'
    ],
    targetAudience: [
      'IT Service Desk Managers, System Administrators, and IT Support Engineers',
      'DevOps Engineers, Software Developers, and Cloud Operations Specialists',
      'IT Managers, CIOs, CTOs, and Business Process Owners',
      'Anyone seeking entry into IT Service Management'
    ],
    prerequisites: [
      'No formal prerequisites required. Basic familiarity with IT terminology is beneficial.'
    ],
    examDetails: {
      format: '40 Multiple Choice Questions (Closed Book)',
      questionsCount: 40,
      durationMinutes: 60,
      passingScore: '65% (26 out of 40 correct)',
      isIncludedInFee: true,
      passGuarantee: true
    },
    curriculum: [
      {
        moduleNumber: 1,
        title: 'Introduction to Key Concepts of Service Management',
        durationHours: 4,
        topics: ['Value and Value Co-Creation', 'Organizations, Service Providers, Service Consumers', 'Products, Services, and Service Offerings', 'Service Relationships and Value, Outcomes, Costs, and Risks (VOCR)']
      },
      {
        moduleNumber: 2,
        title: 'The Four Dimensions of Service Management & SVS',
        durationHours: 4,
        topics: ['Organizations and People', 'Information and Technology', 'Partners and Suppliers', 'Value Streams and Processes', 'The ITIL Service Value System (SVS) Architecture']
      },
      {
        moduleNumber: 3,
        title: 'The 7 ITIL Guiding Principles',
        durationHours: 4,
        topics: ['Focus on Value', 'Start Where You Are', 'Progress Iteratively with Feedback', 'Collaborate and Promote Visibility', 'Think and Work Holistically', 'Keep It Simple and Practical', 'Optimize and Automate']
      },
      {
        moduleNumber: 4,
        title: 'ITIL Management Practices & Exam Preparation',
        durationHours: 4,
        topics: ['General Management Practices', 'Service Management Practices (Incident, Problem, Change Enablement, Service Level Management)', 'Technical Management Practices', 'Official Mock Exam Review']
      }
    ],
    faqs: [
      {
        question: 'Is the official PeopleCert exam voucher included in the price?',
        answer: 'Yes! Our course package includes the official PeopleCert exam voucher with online proctoring, allowing you to take the exam from the comfort of your home or office.'
      }
    ]
  },
  {
    id: 'csm-certification',
    slug: 'certified-scrummaster-csm-training',
    title: 'Certified ScrumMaster (CSM)® Certification Training',
    shortTitle: 'CSM® Certification',
    tagline: 'Scrum Alliance Certified Scrum Trainer (CST) 2-Day Live Workshop',
    category: 'Agile & Scrum',
    certificationBody: 'Scrum Alliance',
    accreditationBadge: 'Scrum Alliance Registered',
    level: 'Beginner',
    rating: 4.9,
    reviewsCount: 4120,
    durationDays: 2,
    durationHours: 16,
    pduOrContactHours: 16,
    basePriceUSD: 999,
    discountPriceUSD: 699,
    popular: true,
    featured: true,
    bestseller: true,
    overview: 'Become a Certified ScrumMaster (CSM)® with globally recognized Certified Scrum Trainers (CSTs). This 2-day hands-on workshop dives deep into the Scrum framework, Agile values, servant leadership, sprint ceremonies, backlog refinement, and scaling Scrum across high-performing enterprise engineering teams.',
    keyHighlights: [
      'Taught directly by world-class Certified Scrum Trainers (CSTs)',
      'Includes Scrum Alliance CSM Exam fee with 2 free attempts',
      '2-Year Scrum Alliance Membership included',
      '16 SEUs (Scrum Education Units) & 16 PMI PDUs',
      'Interactive role-playing, simulation games, and enterprise case studies',
      '99.2% First-time Exam Passing Rate'
    ],
    learningObjectives: [
      'Gain deep mastery of the Scrum Framework, Scrum Guide 2020 updates, and Agile Manifesto',
      'Facilitate effective Sprint Planning, Daily Scrums, Sprint Reviews, and Sprint Retrospectives',
      'Remove organizational impediments and coach development teams toward high velocity',
      'Collaborate with Product Owners to create user stories and manage Product Backlogs'
    ],
    targetAudience: [
      'Aspiring and practicing Scrum Masters, Agile Coaches, and Project Managers',
      'Product Owners, Team Leads, Software Engineers, and QA Leads',
      'Managers transitioning teams from Waterfall to Agile frameworks'
    ],
    prerequisites: [
      'No formal prerequisites. Familiarity with software development or project lifecycle is recommended.'
    ],
    examDetails: {
      format: '50 Multiple Choice Questions (Open Book Online)',
      questionsCount: 50,
      durationMinutes: 60,
      passingScore: '74% (37 out of 50)',
      isIncludedInFee: true,
      passGuarantee: true
    },
    curriculum: [
      {
        moduleNumber: 1,
        title: 'Scrum Theory, Values & Principles',
        durationHours: 4,
        topics: ['Empirical Process Control (Transparency, Inspection, Adaptation)', 'Scrum Values (Commitment, Courage, Focus, Openness, Respect)', 'Agile Manifesto vs. Traditional Waterfall']
      },
      {
        moduleNumber: 2,
        title: 'Scrum Roles & Accountabilities',
        durationHours: 4,
        topics: ['The Scrum Master as a Servant Leader', 'The Product Owner: Value Maximizer', 'The Developers: Cross-Functional & Self-Managing Teams']
      },
      {
        moduleNumber: 3,
        title: 'Scrum Events & Artifacts',
        durationHours: 4,
        topics: ['Product Backlog & Definition of Ready', 'Sprint Planning & Sprint Backlog', 'Daily Standup best practices', 'Increment & Definition of Done (DoD)', 'Sprint Review & Sprint Retrospective']
      },
      {
        moduleNumber: 4,
        title: 'Enterprise Agile Coaching & Simulation',
        durationHours: 4,
        topics: ['Resolving Team Conflict', 'Scaling Scrum Frameworks', 'Mock Exam Walkthrough & Certification Next Steps']
      }
    ],
    faqs: [
      {
        question: 'How do I take the CSM exam after the class?',
        answer: 'Following the 2-day live workshop, Invensis Learning registers you directly with Scrum Alliance. You will receive an email link to take the 50-question online exam at your own convenience.'
      }
    ]
  },
  {
    id: 'lean-six-sigma-green-belt',
    slug: 'lean-six-sigma-green-belt-certification',
    title: 'Lean Six Sigma Green Belt (LSSGB) Certification',
    shortTitle: 'LSS Green Belt',
    tagline: 'IASSC Aligned DMAIC Methodology with Minitab Statistical Training',
    category: 'Quality Management',
    certificationBody: 'IASSC',
    accreditationBadge: 'IASSC Accredited',
    level: 'Intermediate',
    rating: 4.8,
    reviewsCount: 1870,
    durationDays: 4,
    durationHours: 32,
    pduOrContactHours: 32,
    basePriceUSD: 1199,
    discountPriceUSD: 799,
    popular: true,
    featured: false,
    bestseller: false,
    overview: 'Master data-driven process improvement and root-cause defect reduction with our IASSC-aligned Lean Six Sigma Green Belt Certification Training. Learn to execute high-impact DMAIC (Define, Measure, Analyze, Improve, Control) projects using industry-standard statistical software such as Minitab.',
    keyHighlights: [
      'Comprehensive DMAIC roadmap aligned with IASSC Book of Knowledge',
      'Hands-on statistical data analysis using Minitab exercises',
      'Includes real-world end-to-end industry case studies (Manufacturing, Healthcare, IT, Banking)',
      '32 PDUs / Professional Development Hours certificate',
      'Optional IASSC Official Exam Voucher with discount'
    ],
    learningObjectives: [
      'Understand Lean principles: 8 Wastes (Muda), Value Stream Mapping, 5S, and Kaizen',
      'Execute DMAIC phases: Project Charter, SIPOC, Gage R&R, Process Capability (Cp/Cpk)',
      'Perform hypothesis testing (t-tests, ANOVA, Chi-Square) and regression modeling in Minitab',
      'Implement Statistical Process Control (SPC) charts and Control Plans to sustain improvements'
    ],
    targetAudience: [
      'Quality Managers, Process Improvement Specialists, and Operations Leads',
      'Supply Chain Analysts, Manufacturing Engineers, and Six Sigma practitioners',
      'Team Leaders seeking to drive operational excellence and reduce defect rates'
    ],
    prerequisites: [
      'No mandatory prerequisite. Basic analytical/mathematical aptitude is recommended.'
    ],
    examDetails: {
      format: '100 Multiple Choice & True/False Questions',
      questionsCount: 100,
      durationMinutes: 180,
      passingScore: '70% (385 out of 500 on IASSC scale)',
      isIncludedInFee: false,
      passGuarantee: true
    },
    curriculum: [
      {
        moduleNumber: 1,
        title: 'Define Phase & Lean Foundations',
        durationHours: 8,
        topics: ['Six Sigma Fundamentals', 'Voice of Customer (VOC) to Critical to Quality (CTQ)', 'Project Charter Formulation', 'SIPOC Diagrams & Process Flowcharting']
      },
      {
        moduleNumber: 2,
        title: 'Measure Phase & Data Collection',
        durationHours: 8,
        topics: ['Data Types & Sampling Techniques', 'Measurement System Analysis (Gage R&R)', 'Process Capability Metrics (Cp, Cpk, DPMO)', 'Descriptive Statistics in Minitab']
      },
      {
        moduleNumber: 3,
        title: 'Analyze Phase & Hypothesis Testing',
        durationHours: 8,
        topics: ['Root Cause Analysis (Fishbone, 5 Whys)', 'FMEA (Failure Mode and Effects Analysis)', 'Hypothesis Testing (t-tests, ANOVA, Chi-Square)', 'Correlation & Linear Regression']
      },
      {
        moduleNumber: 4,
        title: 'Improve & Control Phases (SPC)',
        durationHours: 8,
        topics: ['Solution Selection Matrix & Poka-Yoke', 'Statistical Process Control (X-bar R, I-MR, p-charts)', 'Control Plan Development & Transition to Process Owners']
      }
    ],
    faqs: [
      {
        question: 'Do I get access to Minitab during the course?',
        answer: 'Yes, our trainers guide you step-by-step using free 30-day trial versions of Minitab, providing datasets and sample templates for every statistical tool.'
      }
    ]
  },
  {
    id: 'devops-foundation',
    slug: 'devops-foundation-certification-training',
    title: 'DevOps Foundation® Certification Training',
    shortTitle: 'DevOps Foundation',
    tagline: 'DevOps Institute (DOI) Accredited Continuous Delivery & Culture Course',
    category: 'DevOps',
    certificationBody: 'DevOps Institute',
    accreditationBadge: 'DevOps Institute REP',
    level: 'Intermediate',
    rating: 4.8,
    reviewsCount: 1640,
    durationDays: 2,
    durationHours: 16,
    pduOrContactHours: 16,
    basePriceUSD: 1199,
    discountPriceUSD: 799,
    popular: true,
    featured: false,
    bestseller: false,
    overview: 'DevOps Foundation® provides a baseline understanding of key DevOps terminology, concepts, principles, and practices. Designed by DevOps Institute, this course explores continuous integration (CI), continuous delivery (CD), automated testing, microservices, DevSecOps, and SRE cultural pillars.',
    keyHighlights: [
      'Accredited DevOps Institute Registered Education Partner (REP) course',
      'Includes Official DevOps Foundation Exam Voucher',
      'Covers CALMS model, Three Ways, and modern cloud deployment pipelines',
      '16 PDUs and DevOps Institute digital badge',
      'Case studies from Netflix, Amazon, and Target DevOps journeys'
    ],
    learningObjectives: [
      'Explain DevOps objectives, business value, and ROI for modern engineering orgs',
      'Apply CALMS framework: Culture, Automation, Lean, Measurement, and Sharing',
      'Design automated CI/CD deployment pipelines using modern toolchains',
      'Implement DevSecOps security guardrails and Site Reliability Engineering (SRE) practices'
    ],
    targetAudience: [
      'Software Developers, DevOps Engineers, and System Architects',
      'QA/Test Automation Engineers and Infrastructure Engineers',
      'IT Operations Managers and Technical Leaders managing cloud migration'
    ],
    prerequisites: ['Basic understanding of IT service lifecycle and software development.'],
    examDetails: {
      format: '40 Multiple Choice Questions (Open Book)',
      questionsCount: 40,
      durationMinutes: 60,
      passingScore: '65% (26 of 40)',
      isIncludedInFee: true,
      passGuarantee: true
    },
    curriculum: [
      {
        moduleNumber: 1,
        title: 'DevOps Principles & Culture',
        durationHours: 4,
        topics: ['What is DevOps?', 'The Three Ways: Flow, Feedback, Continuous Learning', 'CALMS Framework', 'Organizational Culture and Psychological Safety']
      },
      {
        moduleNumber: 2,
        title: 'DevOps Practices & CI/CD Pipelines',
        durationHours: 4,
        topics: ['Continuous Integration (CI) and Automated Testing', 'Continuous Delivery (CD) vs. Continuous Deployment', 'Microservices and Containerization (Docker, Kubernetes)']
      },
      {
        moduleNumber: 3,
        title: 'DevSecOps & Site Reliability Engineering (SRE)',
        durationHours: 4,
        topics: ['Shifting Security Left: DevSecOps Pipelines', 'SRE Fundamentals: SLIs, SLOs, and Error Budgets', 'Chaos Engineering and Observability']
      },
      {
        moduleNumber: 4,
        title: 'Toolchains, Metrics & Exam Preparation',
        durationHours: 4,
        topics: ['DevOps Toolchain Matrix', 'DORA Metrics (Deployment Frequency, Lead Time, MTTR, Change Failure)', 'Mock Exam Walkthrough']
      }
    ],
    faqs: [
      {
        question: 'Is this certification recognized globally?',
        answer: 'Yes, DevOps Institute certifications are the industry standard for DevOps and DevSecOps practitioners globally.'
      }
    ]
  },
  {
    id: 'prince2-practitioner',
    slug: 'prince2-practitioner-certification-training',
    title: 'PRINCE2® Practitioner Certification Training',
    shortTitle: 'PRINCE2® Practitioner',
    tagline: 'PeopleCert / AXELOS Process-Based Project Management Gold Standard',
    category: 'Project Management',
    certificationBody: 'PeopleCert / AXELOS',
    accreditationBadge: 'PeopleCert ATO',
    level: 'Advanced',
    rating: 4.8,
    reviewsCount: 2210,
    durationDays: 2,
    durationHours: 16,
    pduOrContactHours: 16,
    basePriceUSD: 1399,
    discountPriceUSD: 949,
    popular: false,
    featured: false,
    bestseller: false,
    overview: 'PRINCE2® (Projects IN Controlled Environments) is the globally renowned process-based method for effective project management. This Practitioner-level training equips you to tailor and apply the 7 Principles, 7 Themes, and 7 Processes to real enterprise initiatives.',
    keyHighlights: [
      'PeopleCert Accredited Training Organization curriculum',
      'Includes Official PRINCE2 Practitioner Exam Voucher with Take2 option',
      'Scenario-based objective testing training with sample projects',
      '16 PDUs for PMI credential holders',
      'Globally accepted in UK, Europe, Australia, Middle East, and worldwide'
    ],
    learningObjectives: [
      'Tailor PRINCE2 processes to suit projects of varying scale and organizational contexts',
      'Manage Business Justification, Organization structures, and Quality controls',
      'Direct and control projects through structured Stage Gate reviews'
    ],
    targetAudience: ['Project Managers, PMO Leaders, Consultants, and PRINCE2 Foundation holders.'],
    prerequisites: ['Must hold PRINCE2 Foundation, PMP, CAPM, or IPMA certification.'],
    examDetails: {
      format: '68 Objective Testing Questions (Open Book)',
      questionsCount: 68,
      durationMinutes: 150,
      passingScore: '55% (38 out of 68)',
      isIncludedInFee: true,
      passGuarantee: true
    },
    curriculum: [
      {
        moduleNumber: 1,
        title: 'Applying the 7 PRINCE2 Principles',
        durationHours: 4,
        topics: ['Continued Business Justification', 'Learn from Experience', 'Defined Roles & Responsibilities', 'Manage by Stages', 'Manage by Exception', 'Focus on Products', 'Tailor to Suit Project']
      },
      {
        moduleNumber: 2,
        title: 'Practicing the 7 PRINCE2 Themes in Real Scenarios',
        durationHours: 4,
        topics: ['Business Case Theme', 'Organization & Governance Theme', 'Quality & Plans Themes', 'Risk & Change Control Themes', 'Progress Monitoring Theme']
      },
      {
        moduleNumber: 3,
        title: 'Navigating the 7 PRINCE2 Processes',
        durationHours: 4,
        topics: ['Starting Up a Project (SU)', 'Initiating a Project (IP)', 'Directing a Project (DP)', 'Controlling a Stage (CS)', 'Managing Product Delivery (MP)', 'Managing a Stage Boundary (SB)', 'Closing a Project (CP)']
      },
      {
        moduleNumber: 4,
        title: 'Scenario Analysis & Mock Exam Drills',
        durationHours: 4,
        topics: ['Scenario-based question dissecting techniques', 'Time management strategies', 'Official Sample Paper 1 & 2 analysis']
      }
    ],
    faqs: [
      {
        question: 'Can I take PRINCE2 Practitioner without Foundation?',
        answer: 'You must have passed PRINCE2 Foundation or hold a recognized qualification such as PMP® or CAPM®.'
      }
    ]
  },
  {
    id: 'cobit-2019-foundation',
    slug: 'cobit-2019-foundation-training',
    title: 'COBIT® 2019 Foundation Certification',
    shortTitle: 'COBIT® 2019',
    tagline: 'ISACA Accredited Information & Technology Enterprise Governance',
    category: 'IT Security & Governance',
    certificationBody: 'ISACA',
    accreditationBadge: 'ISACA Aligned',
    level: 'Intermediate',
    rating: 4.7,
    reviewsCount: 1420,
    durationDays: 2,
    durationHours: 16,
    pduOrContactHours: 16,
    basePriceUSD: 1299,
    discountPriceUSD: 849,
    popular: false,
    featured: false,
    bestseller: false,
    overview: 'COBIT 2019 is the world-leading framework for enterprise governance of information and technology (EGIT). Delivered by ISACA-accredited experts, this training enables IT leaders to design customized governance systems aligned with business strategy and compliance.',
    keyHighlights: [
      'Aligned with official ISACA COBIT 2019 Framework & Core Principles',
      'Hands-on design guide and governance system tailoring workshop',
      '16 CPE/PDU credits for certified professionals',
      'Comprehensive mock question bank and study materials'
    ],
    learningObjectives: [
      'Distinguish between Governance and Management domains in IT',
      'Apply COBIT 2019 40 Core Governance and Management Objectives',
      'Tailor governance systems using 11 Design Factors and Focus Areas'
    ],
    targetAudience: ['IT Directors, Audit Leads, Chief Risk Officers, Compliance Managers, and Security Architects.'],
    prerequisites: ['No mandatory prerequisites. Familiarity with IT governance is helpful.'],
    examDetails: {
      format: '75 Multiple Choice Questions (Closed Book)',
      questionsCount: 75,
      durationMinutes: 120,
      passingScore: '65% (49 of 75)',
      isIncludedInFee: false,
      passGuarantee: true
    },
    curriculum: [
      {
        moduleNumber: 1,
        title: 'COBIT 2019 Framework Overview & Principles',
        durationHours: 4,
        topics: ['What is Enterprise Governance of IT?', '6 Governance System Principles', '3 Governance Framework Principles']
      },
      {
        moduleNumber: 2,
        title: 'Core Model & Governance Components',
        durationHours: 4,
        topics: ['The 5 Governance and Management Domains (EDM, APO, BAI, DSS, MEA)', '40 Core Objectives', '7 Governance Components']
      },
      {
        moduleNumber: 3,
        title: 'Performance Management & CMMI Alignment',
        durationHours: 4,
        topics: ['Capability Levels (0-5)', 'Maturity Levels (0-5)', 'Performance Management of Processes and Components']
      },
      {
        moduleNumber: 4,
        title: 'Designing a Tailored Governance System',
        durationHours: 4,
        topics: ['11 Design Factors impact analysis', 'Governance System Design Workflow', 'Exam Preparation & Practice']
      }
    ],
    faqs: [
      {
        question: 'Who issues the official COBIT 2019 exam?',
        answer: 'ISACA issues the official exam, which can be scheduled online with remote proctoring.'
      }
    ]
  },
  {
    id: 'lean-six-sigma-black-belt',
    slug: 'lean-six-sigma-black-belt-certification',
    title: 'Lean Six Sigma Black Belt (LSSBB) Certification',
    shortTitle: 'LSS Black Belt',
    tagline: 'IASSC Aligned Advanced Statistical Optimization & Project Leadership',
    category: 'Quality Management',
    certificationBody: 'IASSC',
    accreditationBadge: 'IASSC Accredited',
    level: 'Advanced',
    rating: 4.9,
    reviewsCount: 1980,
    durationDays: 6,
    durationHours: 48,
    pduOrContactHours: 48,
    basePriceUSD: 1799,
    discountPriceUSD: 1199,
    popular: true,
    featured: false,
    bestseller: false,
    overview: 'The Lean Six Sigma Black Belt certification is the pinnacle of process excellence and statistical quality mastery. This rigorous 48-hour program empowers senior leaders to spearhead multimillion-dollar transformation projects using Design of Experiments (DOE), non-parametric statistics, and advanced Minitab simulations.',
    keyHighlights: [
      'Comprehensive 48-Hour Live Interactive Masterclass',
      'Advanced Design of Experiments (DOE), Multiple Regression, and Non-Parametric drills',
      'IASSC & ASQ Black Belt BOK compliant',
      '48 PDUs certificate upon completion',
      'Includes 3 complete real-world enterprise project coaching blueprints'
    ],
    learningObjectives: [
      'Lead enterprise-wide DMAIC transformations and mentor Green Belts',
      'Execute full and fractional factorial Design of Experiments (DOE) in Minitab',
      'Model complex multi-variable systems and calculate financial ROI accurately'
    ],
    targetAudience: ['Senior Quality Managers, Operations Directors, Continuous Improvement Heads, and Lean Champions.'],
    prerequisites: ['Prior Lean Six Sigma Green Belt knowledge or experience is strongly recommended.'],
    examDetails: {
      format: '150 Multiple Choice & Scenario Questions',
      questionsCount: 150,
      durationMinutes: 240,
      passingScore: '70% (580 on IASSC scale)',
      isIncludedInFee: false,
      passGuarantee: true
    },
    curriculum: [
      {
        moduleNumber: 1,
        title: 'Enterprise DMAIC Leadership & Define',
        durationHours: 8,
        topics: ['Organizational Roadmaps', 'Advanced Project Selection & Financial Cost of Poor Quality (COPQ)', 'Project Risk Management']
      },
      {
        moduleNumber: 2,
        title: 'Advanced Measure & Capability',
        durationHours: 10,
        topics: ['Continuous vs. Attribute Gage R&R', 'Non-Normal Process Capability Analysis', 'Advanced Statistical Distributions (Weibull, Poisson, Binomial)']
      },
      {
        moduleNumber: 3,
        title: 'Advanced Analytics & Multi-Vari Analysis',
        durationHours: 12,
        topics: ['Multi-Vari Charting', 'Multiple Linear & Logistic Regression', 'Non-Parametric Tests (Mann-Whitney, Kruskal-Wallis, Moods Median)']
      },
      {
        moduleNumber: 4,
        title: 'Design of Experiments (DOE) & Control',
        durationHours: 18,
        topics: ['Full Factorial 2^k Designs', 'Fractional Factorial & Confounding', 'Response Surface Methodology (RSM)', 'Advanced SPC Charts (CUSUM, EWMA)', 'Change Management in Control']
      }
    ],
    faqs: [
      {
        question: 'Do I need project submission for IASSC Black Belt?',
        answer: 'IASSC tests pure knowledge and competency through the 150-question exam, meaning no mandatory project submission is required to earn the IASSC credential.'
      }
    ]
  },
  {
    id: 'safe-agilist-certification',
    slug: 'leading-safe-6-agilist-certification',
    title: 'Leading SAFe® 6.0 Certification Training (SA)',
    shortTitle: 'Leading SAFe® 6.0',
    tagline: 'Scaled Agile Certified SAFe® Practice Consultant (SPC) Workshop',
    category: 'Agile & Scrum',
    certificationBody: 'Scaled Agile (SAFe)',
    accreditationBadge: 'Scaled Agile Partner',
    level: 'Intermediate',
    rating: 4.9,
    reviewsCount: 2430,
    durationDays: 2,
    durationHours: 16,
    pduOrContactHours: 16,
    basePriceUSD: 1099,
    discountPriceUSD: 749,
    popular: true,
    featured: true,
    bestseller: false,
    overview: 'Lead the Lean-Agile transformation across enterprise organizations with Leading SAFe® 6.0. Learn how to execute PI (Program Increment) Planning, coordinate Agile Release Trains (ARTs), implement Lean Portfolio Management, and foster Business Agility.',
    keyHighlights: [
      'Taught by certified SAFe Practice Consultants (SPCs)',
      'Includes Official Scaled Agile SAFe Agilist 6.0 Exam Fee',
      '1-Year Membership to the SAFe Community Platform',
      'Hands-on PI Planning Simulation Workshop',
      '16 PDUs and 16 SEUs'
    ],
    learningObjectives: [
      'Empower enterprise teams with SAFe Core Values and Lean-Agile mindset',
      'Establish and execute high-performing Agile Release Trains (ARTs)',
      'Facilitate PI Planning events that align business strategy to team execution'
    ],
    targetAudience: ['Executives, VPs, Directors, Program Managers, Scrum Masters, Architects, and Agile Coaches.'],
    prerequisites: ['5+ years experience in software development, testing, business analysis, or project management.'],
    examDetails: {
      format: '45 Multiple Choice Questions (Web-enabled)',
      questionsCount: 45,
      durationMinutes: 90,
      passingScore: '80% (36 of 45)',
      isIncludedInFee: true,
      passGuarantee: true
    },
    curriculum: [
      {
        moduleNumber: 1,
        title: 'Thriving in the Digital Age with Business Agility',
        durationHours: 4,
        topics: ['Business Agility in SAFe 6.0', 'The 7 Core Competencies of Business Agility', 'Embracing the Lean-Agile Mindset']
      },
      {
        moduleNumber: 2,
        title: 'Establishing Team & Technical Agility',
        durationHours: 4,
        topics: ['Forming Cross-Functional Agile Teams', 'Building on Quality (Built-In Quality)', 'Organizing Agile Release Trains (ARTs)']
      },
      {
        moduleNumber: 3,
        title: 'Experiencing Program Increment (PI) Planning',
        durationHours: 4,
        topics: ['PI Planning Simulation Day 1 & Day 2', 'Creating Team PI Objectives', 'Managing Dependencies & ROAMing Risks']
      },
      {
        moduleNumber: 4,
        title: 'Lean Portfolio Management & Leading the Change',
        durationHours: 4,
        topics: ['Strategic Themes & Portfolio Canvas', 'Lean Budget Guardrails', 'Exam Prep & Community Access']
      }
    ],
    faqs: [
      {
        question: 'When can I take the SAFe exam?',
        answer: 'You have 30 days from the end of the course to take the online exam through your Scaled Agile community account.'
      }
    ]
  },
  {
    id: 'cbap-certification',
    slug: 'cbap-certification-training',
    title: 'CBAP® Certification Training (Certified Business Analysis)',
    shortTitle: 'CBAP® Exam Prep',
    tagline: 'IIBA Endorsed 35 Professional Development (PD) Hours Course',
    category: 'Business Analysis',
    certificationBody: 'IIBA',
    accreditationBadge: 'IIBA EEP',
    level: 'Advanced',
    rating: 4.8,
    reviewsCount: 1520,
    durationDays: 4,
    durationHours: 35,
    pduOrContactHours: 35,
    basePriceUSD: 1299,
    discountPriceUSD: 899,
    popular: false,
    featured: false,
    bestseller: false,
    overview: 'Achieve the premier business analysis credential with our IIBA-endorsed CBAP® (Certified Business Analysis Professional) Training. Grounded in the BABOK® Guide v3, this course covers all 6 Knowledge Areas and 50 techniques.',
    keyHighlights: [
      'IIBA Endorsed Education Provider (EEP) certified curriculum',
      '35 IIBA Professional Development (PD) Hours Certificate',
      '1200+ BABOK v3 aligned case study and simulation questions',
      'Guidance on IIBA CBAP application filing and audit clearance'
    ],
    learningObjectives: [
      'Master the 6 BABOK v3 Knowledge Areas from Strategy Analysis to Solution Evaluation',
      'Identify enterprise business problems and model high-impact requirements',
      'Apply advanced elicitation, agile requirements engineering, and stakeholder techniques'
    ],
    targetAudience: ['Senior Business Analysts, Product Managers, Enterprise Architects, and Systems Analysts.'],
    prerequisites: ['7,500 hours of Business Analysis work experience in last 10 years + 35 hours of PD.'],
    examDetails: {
      format: '120 Scenario and Case Study-based Questions',
      questionsCount: 120,
      durationMinutes: 210,
      passingScore: 'Scaled Score (Cut score established by IIBA)',
      isIncludedInFee: false,
      passGuarantee: true
    },
    curriculum: [
      {
        moduleNumber: 1,
        title: 'Business Analysis Key Concepts & Planning',
        durationHours: 8,
        topics: ['BABOK v3 Core Concepts Model (BACCM)', 'Business Analysis Planning and Monitoring', 'Stakeholder Engagement Strategies']
      },
      {
        moduleNumber: 2,
        title: 'Elicitation, Collaboration & Lifecycle',
        durationHours: 9,
        topics: ['Elicitation Techniques (Workshops, Interviews, Prototyping)', 'Requirements Life Cycle Management', 'Traceability & Change Control']
      },
      {
        moduleNumber: 3,
        title: 'Strategy Analysis & Requirements Definition',
        durationHours: 10,
        topics: ['Current State vs. Future State Analysis', 'Risk Assessment & Change Strategy', 'Requirements Analysis and Design Definition (RADD)']
      },
      {
        moduleNumber: 4,
        title: 'Solution Evaluation & 50 BABOK Techniques',
        durationHours: 8,
        topics: ['Measuring Solution Performance', 'Analyzing Performance Limitations', 'Case Study Drill & Mock Exam Review']
      }
    ],
    faqs: [
      {
        question: 'Does this course give me the 35 hours required for CBAP eligibility?',
        answer: 'Yes! Invensis Learning issues the verified 35 PD Hours certificate recognized directly by IIBA.'
      }
    ]
  }
];

export const INITIAL_BATCH_SCHEDULES: BatchSchedule[] = [
  {
    id: 'batch-pmp-sept-we',
    courseId: 'pmp-certification',
    startDate: '2026-09-05',
    endDate: '2026-09-13',
    days: 'Weekend (Sat & Sun)',
    timeSlot: '09:00 AM - 05:30 PM EST',
    timezone: 'North America (EST / PST)',
    mode: 'Live Virtual',
    instructor: {
      name: 'Dr. Marcus Vance, PMP, PMI-ACP',
      designation: 'PMI Authorized Training Partner Instructor',
      experienceYears: 18,
      rating: 4.95
    },
    totalSeats: 20,
    availableSeats: 4,
    priceUSD: 899,
    discountPercentage: 30,
    isGuaranteedToRun: true
  },
  {
    id: 'batch-pmp-sept-wd',
    courseId: 'pmp-certification',
    startDate: '2026-09-15',
    endDate: '2026-09-18',
    days: 'Weekday (Mon - Thu)',
    timeSlot: '08:30 AM - 05:00 PM GMT',
    timezone: 'Europe / UK (GMT / BST)',
    mode: 'Live Virtual',
    instructor: {
      name: 'Sarah Jenkins, PMP, PgMP',
      designation: 'Global Enterprise PMO Consultant',
      experienceYears: 15,
      rating: 4.92
    },
    totalSeats: 18,
    availableSeats: 6,
    priceUSD: 899,
    discountPercentage: 30,
    isGuaranteedToRun: true
  },
  {
    id: 'batch-pmp-oct-apac',
    courseId: 'pmp-certification',
    startDate: '2026-10-03',
    endDate: '2026-10-11',
    days: 'Weekend (Sat & Sun)',
    timeSlot: '10:00 AM - 06:30 PM IST',
    timezone: 'APAC / India (IST / SGT)',
    mode: 'Live Virtual',
    instructor: {
      name: 'Rajesh Sharma, PMP, CSM',
      designation: 'Senior PMI Master Trainer',
      experienceYears: 20,
      rating: 4.98
    },
    totalSeats: 22,
    availableSeats: 3,
    priceUSD: 899,
    discountPercentage: 30,
    isGuaranteedToRun: true
  },
  {
    id: 'batch-itil-sept-wd',
    courseId: 'itil-4-foundation',
    startDate: '2026-09-08',
    endDate: '2026-09-09',
    days: 'Weekday (Mon - Thu)',
    timeSlot: '09:00 AM - 05:00 PM EST',
    timezone: 'North America (EST / PST)',
    mode: 'Live Virtual',
    instructor: {
      name: 'David Connelly, ITIL Managing Professional',
      designation: 'PeopleCert Accredited Trainer',
      experienceYears: 16,
      rating: 4.88
    },
    totalSeats: 16,
    availableSeats: 5,
    priceUSD: 749,
    discountPercentage: 32,
    isGuaranteedToRun: true
  },
  {
    id: 'batch-itil-sept-we',
    courseId: 'itil-4-foundation',
    startDate: '2026-09-19',
    endDate: '2026-09-20',
    days: 'Weekend (Sat & Sun)',
    timeSlot: '09:00 AM - 05:00 PM GMT',
    timezone: 'Europe / UK (GMT / BST)',
    mode: 'Live Virtual',
    instructor: {
      name: 'Emma Watson, ITIL Master',
      designation: 'Enterprise ITSM Lead',
      experienceYears: 14,
      rating: 4.9
    },
    totalSeats: 16,
    availableSeats: 2,
    priceUSD: 749,
    discountPercentage: 32,
    isGuaranteedToRun: true
  },
  {
    id: 'batch-csm-sept-we',
    courseId: 'csm-certification',
    startDate: '2026-09-12',
    endDate: '2026-09-13',
    days: 'Weekend (Sat & Sun)',
    timeSlot: '09:00 AM - 05:00 PM EST',
    timezone: 'North America (EST / PST)',
    mode: 'Live Virtual',
    instructor: {
      name: 'Michael Chang, CST, CEC',
      designation: 'Certified Scrum Trainer® (Scrum Alliance)',
      experienceYears: 17,
      rating: 4.97
    },
    totalSeats: 25,
    availableSeats: 7,
    priceUSD: 699,
    discountPercentage: 30,
    isGuaranteedToRun: true
  },
  {
    id: 'batch-csm-sept-apac',
    courseId: 'csm-certification',
    startDate: '2026-09-26',
    endDate: '2026-09-27',
    days: 'Weekend (Sat & Sun)',
    timeSlot: '09:30 AM - 05:30 PM SGT',
    timezone: 'APAC / Singapore (SGT / AEST)',
    mode: 'Live Virtual',
    instructor: {
      name: 'Linda Tan, CST',
      designation: 'Enterprise Agile Transformation Coach',
      experienceYears: 13,
      rating: 4.93
    },
    totalSeats: 20,
    availableSeats: 4,
    priceUSD: 699,
    discountPercentage: 30,
    isGuaranteedToRun: true
  },
  {
    id: 'batch-lssgb-sept-we',
    courseId: 'lean-six-sigma-green-belt',
    startDate: '2026-09-12',
    endDate: '2026-09-20',
    days: 'Weekend (Sat & Sun)',
    timeSlot: '09:00 AM - 05:00 PM EST',
    timezone: 'North America (EST / PST)',
    mode: 'Live Virtual',
    instructor: {
      name: 'Robert Sterling, LSS Master Black Belt',
      designation: 'IASSC Accredited Master Trainer',
      experienceYears: 22,
      rating: 4.91
    },
    totalSeats: 16,
    availableSeats: 3,
    priceUSD: 799,
    discountPercentage: 33,
    isGuaranteedToRun: true
  },
  {
    id: 'batch-devops-sept-wd',
    courseId: 'devops-foundation',
    startDate: '2026-09-22',
    endDate: '2026-09-23',
    days: 'Weekday (Mon - Thu)',
    timeSlot: '09:00 AM - 05:00 PM GMT',
    timezone: 'Europe / UK (GMT / BST)',
    mode: 'Live Virtual',
    instructor: {
      name: 'Alexandre Dubois, DevOps Fellow',
      designation: 'DevOps Institute Lead Instructor',
      experienceYears: 12,
      rating: 4.87
    },
    totalSeats: 15,
    availableSeats: 5,
    priceUSD: 799,
    discountPercentage: 33,
    isGuaranteedToRun: true
  },
  {
    id: 'batch-safe-sept-we',
    courseId: 'safe-agilist-certification',
    startDate: '2026-09-26',
    endDate: '2026-09-27',
    days: 'Weekend (Sat & Sun)',
    timeSlot: '09:00 AM - 05:00 PM EST',
    timezone: 'North America (EST / PST)',
    mode: 'Live Virtual',
    instructor: {
      name: 'Jessica Thorne, SAFe Fellow & SPC6',
      designation: 'Scaled Agile Strategic Advisor',
      experienceYears: 16,
      rating: 4.96
    },
    totalSeats: 20,
    availableSeats: 6,
    priceUSD: 749,
    discountPercentage: 32,
    isGuaranteedToRun: true
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Jonathan Miller',
    role: 'Senior Project Manager',
    company: 'Siemens Energy',
    country: 'United States',
    courseTitle: 'PMP® Certification Training',
    rating: 5,
    date: 'August 2026',
    comment: 'The PMP training from Invensis Learning was phenomenal. The mock test simulations and Dr. Marcus Vance’s real-world examples were spot-on. Passed my PMP exam on the first attempt with Above Target in all 3 domains!',
    verified: true
  },
  {
    id: 'test-2',
    name: 'Claire Beauchamp',
    role: 'IT Service Delivery Lead',
    company: 'Barclays Bank',
    country: 'United Kingdom',
    courseTitle: 'ITIL® 4 Foundation',
    rating: 5,
    date: 'August 2026',
    comment: 'Clear, structured, and very interactive. The PeopleCert Take2 voucher gave me total peace of mind, but thanks to Invensis’ practice sessions, I scored 38/40 on my very first try.',
    verified: true
  },
  {
    id: 'test-3',
    name: 'Anand Kulkarni',
    role: 'Agile Transformation Coach',
    company: 'Infosys Singapore',
    country: 'Singapore',
    courseTitle: 'Certified ScrumMaster (CSM)®',
    rating: 5,
    date: 'July 2026',
    comment: 'The 2-day CSM workshop was packed with engaging simulations. Michael Chang is an exceptional CST. Received my Scrum Alliance certificate the very next evening.',
    verified: true
  },
  {
    id: 'test-4',
    name: 'Kirsten Schmidt',
    role: 'Quality Assurance Director',
    company: 'Bayer Healthcare',
    country: 'Germany',
    courseTitle: 'Lean Six Sigma Green Belt',
    rating: 5,
    date: 'July 2026',
    comment: 'The Minitab exercises and real DMAIC case studies provided immediate ROI. Our team has already launched our first waste reduction project in packaging.',
    verified: true
  }
];
