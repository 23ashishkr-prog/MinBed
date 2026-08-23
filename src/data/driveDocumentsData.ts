import { DriveFileItem } from '../types';

export const TARGET_DRIVE_FOLDER_ID = '1EAQKNVOex1mlpAAoqvgt7CM1Yxi8vH0P';

export const IN_DEPTH_DRIVE_DOCUMENTS: DriveFileItem[] = [
  {
    id: '1_invensis_payment_gateway_manual',
    name: 'Invensis_Payment_Gateway_Invoicing_and_Tax_Policy_Manual.pdf',
    mimeType: 'application/pdf',
    size: '2.4 MB',
    modifiedTime: '2026-08-21T09:30:00Z',
    category: 'Payment & Invoicing Policy',
    documentType: 'PaymentManual',
    version: 'v4.2-2026',
    description: 'Architecture specification of multi-currency payment gateways (Stripe, Razorpay, PayPal, Corporate PO Net 30, Klarna BNPL, 3DS2 & GST/VAT rules)',
    webViewLink: `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`,
    fullContent: `================================================================================
INVENSIS LEARNING - PAYMENT GATEWAY & INVOICING ARCHITECTURE SPECIFICATION
================================================================================
Document Reference: DOC-INV-PAY-2026-V4
Effective Date: 2026-08-01
Scope: Global eCommerce, Multi-Currency Routing, Corporate Invoicing, & Tax Engine

1. EXECUTIVE OVERVIEW & PAYMENT ROUTING
--------------------------------------------------------------------------------
Invensis Learning provides global certification training across 150+ countries. The payment infrastructure is designed with a multi-tiered, localized gateway architecture to guarantee maximum authorization rates, minimal FX conversion overhead, and regional compliance (PCI-DSS Level 1, RBI India guidelines, EU PSD2 Strong Customer Authentication).

2. GATEWAY CONFIGURATION & SUPPORTED CHANNELS
--------------------------------------------------------------------------------
A. STRIPE (Global Credit/Debit & Digital Wallets)
   - Primary Region: North America (US/Canada), EMEA (UK, Europe, Middle East), APAC (Australia, Singapore, Japan).
   - Supported Instruments: Visa, MasterCard, American Express, Discover, Diners Club, JCB, UnionPay.
   - Digital Wallets: Apple Pay (Touch ID / Face ID Web API), Google Pay (Google Chrome Payment Request API).
   - Local European Direct Rails: SEPA Direct Debit (Eurozone), iDEAL (Netherlands), Bancontact (Belgium), Giropay & Sofort (Germany/Austria), BACS (United Kingdom).
   - Middle East Local Cards: Mada (Saudi Arabia), Benefit (Bahrain), KNET (Kuwait), UAE Domestic Debit via 3D Secure 2.0.
   - Security: Stripe Radar with machine-learning fraud scoring, dynamic 3DS2 step-up challenge, tokenized card vaulting.

B. RAZORPAY / CCAVENUE (India Domestic Hub)
   - Primary Region: India (INR Transactions).
   - UPI (Unified Payments Interface): Zero-latency instant payments via Google Pay, PhonePe, Paytm, BHIM, Cred, and custom VPA handles (@okhdfcbank, @oksbi, @ybl, @axl).
   - Net Banking: Direct API integration with 58+ Indian banks including HDFC, ICICI, SBI, Axis, Kotak, Punjab National Bank.
   - RuPay Debit & Corporate Cards: Compliant with RBI card-on-file tokenization guidelines.
   - India EMI Options: No-Cost & Low-Cost EMI across major credit cards (HDFC, ICICI, SBI, Axis) for 3, 6, 9, and 12-month tenures.
   - Automated GST Invoice Dispatch: Captures student/corporate GSTIN, generating B2B / B2C tax invoice with HSN/SAC code 999293 (Commercial Training & Education Services, 18% GST).

C. PAYPAL (Global Alternate Payment)
   - Primary Region: International cross-border purchasers & enterprise buyers preferring PayPal balance or linked bank accounts.
   - Features: 1-Click PayPal Checkout, Pay in 4 (PayPal BNPL), buyer protection warranty.

D. CORPORATE PURCHASE ORDERS (Net 30 Invoicing)
   - Target Segment: Fortune 500, Government entities, Mid-Market enterprise teams enrolling 2+ delegates.
   - Workflow: Buyer inputs formal Purchase Order (PO) Number, Billing Contact, and Tax ID (EIN / VAT / GSTIN).
   - Invoicing: Instant generation of a Proforma / Tax Invoice with standard Net 30 payment terms.
   - Settlement Channels: Direct ACH transfer (US), SEPA Credit Transfer (EU), BACS (UK), and SWIFT International Wire Transfer.
   - Onboarding: Automated W-9 (US), Vendor Registration Package, and Certificate of Good Standing dispatched to client procurement.

E. BUY-NOW-PAY-LATER (BNPL) & INSTALLMENTS
   - Providers: Klarna, Affirm, Afterpay, Splitit.
   - Plan: 3 or 4 interest-free monthly installments (0% APR) with instant soft credit approval.

3. DYNAMIC CURRENCY CONVERSION & AUTO-GEOLOCATION
--------------------------------------------------------------------------------
- Real-time IP geolocation maps visitor country to 13 supported international currencies (USD, GBP, EUR, AUD, CAD, INR, SGD, JPY, AED, SAR, CHF, BRL, MXN).
- Pricing is settled in native currency without foreign exchange markup fees for the learner.
- Price rounding: Clean, localized psychological pricing applied across all course tiers.

4. 100% MONEY-BACK & REFUND POLICY RULES
--------------------------------------------------------------------------------
- Full Refund Guarantee: If an attendee is unsatisfied after attending Session 1 of any live virtual course, a 100% no-questions-asked refund is issued within 5 business days to the original payment method.
- Exam Retake Insurance (Take2): If a candidate does not pass their proctored exam on the first attempt, Invensis covers 100% of the second exam voucher fee or provides 1-on-1 tutoring sessions at no extra charge.
- Batch Rescheduling: Free unlimited batch rescheduling with at least 48 hours notice.

5. SECURITY, ENCRYPTION & DATA PRIVACY
--------------------------------------------------------------------------------
- End-to-End Encryption: TLS 1.3 with AES-256 GCM cipher suites.
- Tokenization: Zero raw credit card storage on Invensis servers; cardholder data is securely vaulted in PCI-DSS Level 1 compliant gateway HSMs.
- SOC 2 Type II & ISO 27001 certified data handling processes.
================================================================================`,
    sections: [
      {
        title: 'Multi-Gateway Stack Overview',
        content: 'Invensis uses Stripe & PayPal for international commerce, Razorpay for Indian UPI/NetBanking/GST, and Net 30 Purchase Orders for enterprise corporate cohorts.'
      },
      {
        title: 'India UPI & GST Setup',
        content: 'Indian transactions route through Razorpay supporting UPI apps (GPay, PhonePe, Paytm), RuPay cards, and 18% GST invoice generation with SAC code 999293.'
      },
      {
        title: 'Corporate Purchase Orders & Net 30 Terms',
        content: 'Enterprise buyers can checkout via Purchase Order (PO) to receive instant tax-compliant invoices payable via ACH, SEPA, or Bank SWIFT wire within 30 days.'
      },
      {
        title: 'Refunds & 100% Pass Guarantee',
        content: 'Full 100% refund available after Day 1, plus 100% exam re-examination Take2 insurance vouchers for eligible accreditation programs.'
      }
    ]
  },
  {
    id: '2_invensis_master_catalog_2026',
    name: 'Invensis_Learning_Master_Course_Catalog_2026.xlsx',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    size: '1.4 MB',
    modifiedTime: '2026-08-20T10:30:00Z',
    category: 'Course Catalog & Pricing',
    documentType: 'Catalog',
    version: '2026.3',
    description: 'Master course listing, duration, accreditations, batch pricing across 13 global currencies and 8 learning categories',
    webViewLink: `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`,
    fullContent: `================================================================================
INVENSIS LEARNING - MASTER COURSE CATALOG & ACCREDITATION DIRECTORY 2026
================================================================================
Publisher: Invensis Learning Curriculum & Academic Board
Accreditation Bodies: PMI (Premier ATP), PeopleCert / AXELOS, Scrum Alliance, IASSC, ISACA, DevOps Institute, Scaled Agile (SAFe), IIBA

1. PROJECT MANAGEMENT & AGILE CERTIFICATIONS
--------------------------------------------------------------------------------
1.1 PMP® (Project Management Professional)
    - Body: Project Management Institute (PMI ATP #4532)
    - Duration: 4 Days (35 Contact Hours / PDUs)
    - Curriculum: PMBOK Guide 7th Ed & Process Groups Practice Guide (People, Process, Business Environment)
    - Pricing: Base $1,299 | Discounted $899 (GBP £701 | EUR €827 | INR ₹75,066 | AUD A$1,366 | CAD C$1,222)
    - Exam: 180 questions, 230 minutes, 100% Pass Guarantee

1.2 Certified ScrumMaster (CSM)®
    - Body: Scrum Alliance (Certified Scrum Trainer CST Led)
    - Duration: 2 Days (16 Hours, 16 SEUs / PDUs)
    - Curriculum: Scrum Framework, Roles, Artifacts, Events, Servant Leadership & Retrospectives
    - Pricing: Base $999 | Discounted $649 (GBP £506 | EUR €597 | INR ₹54,191 | AUD A$986)
    - Exam: 50 MCQs, 60 minutes, 2 Free Exam Attempts included

1.3 Leading SAFe® 6.0 (Certified SAFe Agilist)
    - Body: Scaled Agile Inc. (SAFe SPCT Led)
    - Duration: 2 Days (16 Hours)
    - Curriculum: Business Agility, Team/Technical Agility, PI Planning Simulation, Lean Portfolio
    - Pricing: Base $1,199 | Discounted $799 (GBP £623 | EUR €735 | INR ₹66,716)

1.4 PRINCE2® Practitioner Certification
    - Body: PeopleCert / AXELOS Accredited
    - Duration: 3 Days (24 Hours)
    - Curriculum: 7 Principles, 7 Themes, 7 Processes, Tailoring PRINCE2 to Enterprise Environments
    - Pricing: Base $1,149 | Discounted $799

2. IT SERVICE MANAGEMENT & QUALITY
--------------------------------------------------------------------------------
2.1 ITIL® 4 Foundation
    - Body: PeopleCert / AXELOS Official ATO
    - Duration: 2 Days (16 Hours, 16 PDUs)
    - Curriculum: 4 Dimensions of Service Management, Service Value System (SVS), 7 Guiding Principles, 14 Core Practices
    - Pricing: Base $899 | Discounted $599 (Exam voucher included in bundle)

2.2 Lean Six Sigma Green Belt (LSSGB)
    - Body: IASSC & ASQ Aligned
    - Duration: 4 Days (32 Hours)
    - Curriculum: DMAIC Framework, Minitab statistical analysis, Process Capability (Cp/Cpk), Hypothesis Testing, SPC
    - Pricing: Base $1,099 | Discounted $749

2.3 Lean Six Sigma Black Belt (LSSBB)
    - Body: IASSC Aligned Master Black Belt Led
    - Duration: 6 Days (48 Hours)
    - Curriculum: Advanced DMAIC, DOE (Design of Experiments), Multi-vari charts, Lean Transformation Leadership
    - Pricing: Base $1,599 | Discounted $1,199

3. DEVOPS, SECURITY & BUSINESS ANALYSIS
--------------------------------------------------------------------------------
3.1 DevOps Foundation®
    - Body: DevOps Institute (DOI)
    - Duration: 2 Days (16 Hours)
    - Curriculum: CALMS framework, CI/CD Pipeline Automation, SRE (Site Reliability), DevSecOps Culture
    - Pricing: Base $899 | Discounted $599

3.2 COBIT® 2019 Foundation
    - Body: ISACA Accredited
    - Duration: 2 Days (16 Hours)
    - Curriculum: IT Governance, 40 Governance and Management Objectives, CMMI Capability Scoring
    - Pricing: Base $999 | Discounted $699

3.3 CBAP® (Certified Business Analysis Professional)
    - Body: IIBA (International Institute of Business Analysis)
    - Duration: 4 Days (35 CDUs / Contact Hours)
    - Curriculum: BABOK Guide v3, 6 Knowledge Areas, 50 Business Analysis Techniques, Strategy Analysis
    - Pricing: Base $1,299 | Discounted $899
================================================================================`,
    sections: [
      {
        title: 'Course Offerings & Accredited Bodies',
        content: 'Covers 10+ premier global certifications with PMI, PeopleCert, Scrum Alliance, IASSC, ISACA, DevOps Institute, SAFe, and IIBA.'
      },
      {
        title: 'Global Currency Matrix',
        content: 'Standard pricing converted across USD, GBP, EUR, AUD, CAD, INR, SGD, JPY, AED, SAR, CHF, BRL, and MXN.'
      }
    ]
  },
  {
    id: '3_pmp_official_curriculum_2026',
    name: 'PMP_Exam_Prep_Complete_Curriculum_ECO_Aligned.pdf',
    mimeType: 'application/pdf',
    size: '3.8 MB',
    modifiedTime: '2026-08-18T14:20:00Z',
    category: 'Syllabus & Curriculum',
    documentType: 'Syllabus',
    version: 'PMBOK 7th Ed ECO-2026',
    description: '35 PDUs Project Management Professional syllabus based on PMBOK 7th edition & Process Groups Practice Guide',
    parsedCourseId: 'pmp-certification',
    webViewLink: `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`,
    fullContent: `================================================================================
PMP® EXAMINATION PREPARATION - OFFICIAL 35 CONTACT HOURS CURRICULUM
================================================================================
Accreditation: PMI Authorized Training Partner (Premier ATP ID #4532)
Audience: Project Managers, Leads, Program Directors
Duration: 4 Days / 35 PDUs (Instructor-Led Virtual & Classroom)

MODULE 1: CREATING A HIGH-PERFORMING TEAM (Domain 1: People - 42%)
- Building and Empowering High-Performing Project Teams
- Establishing Team Ground Rules and Social Contracts
- Negotiating Project Agreements and Resource Commitments
- Empowering Team Members and Managing Cross-Functional Stakeholders
- Ensuring Team Diversity, Equity, and Conflict Resolution Protocols
- Leading with Emotional Intelligence and Servant Leadership

MODULE 2: STARTING THE PROJECT & SCOPE (Domain 2: Process - 50%)
- Selecting Optimal Delivery Methodologies (Predictive / Agile / Hybrid)
- Scope Definition, Work Breakdown Structures (WBS), and Backlog Grooming
- Schedule Development: Critical Path Method (CPM), PERT, Lead & Lag Time
- Cost Estimation: Earned Value Management (EVM - CPI, SPI, EAC, ETC)
- Quality Planning: Continuous Improvement, Kaizen, and Cost of Quality (CoQ)
- Procurement, Vendor Sourcing, and Contract Lifecycle Management

MODULE 3: DOING THE WORK & VALUE DELIVERY
- Managing Project Risk: Qualitative & Quantitative Risk Analysis (Monte Carlo)
- Executing Value-Driven Increments and Iteration Planning
- Stakeholder Engagement Strategies and Communication Matrices
- Managing Project Artifacts, Baseline Changes, and CCB Approval Flows
- Knowledge Transfer, Project Transitions, and Handover Governance

MODULE 4: KEEPING THE TEAM ON TRACK & BUSINESS ENVIRONMENT (Domain 3: 8%)
- Evaluating Environmental Factors and Organizational Value Realization
- Project Compliance, Safety, Legal, and ESG Standards
- Organizational Change Management (Kotter & ADKAR models)
- Continuous Value Governance & Post-Project Review

EXAM STRUCTURE & 100% PASS GUARANTEE:
- Total Questions: 180 (Multiple choice, multi-select, drag-and-drop, hotspot)
- Time Limit: 230 Minutes with two 10-minute scheduled breaks
- Pass Guarantee: Free 1-on-1 coaching + free retake voucher if required.
================================================================================`,
    sections: [
      {
        title: 'Domain Breakdown',
        content: 'People (42%), Process (50%), and Business Environment (8%) aligned to the latest Examination Content Outline (ECO).'
      },
      {
        title: 'Exam Format & Simulation Tools',
        content: '180 questions, 230 minutes, with access to 4 full-length 720-question practice simulators and PMI application audit guidance.'
      }
    ]
  },
  {
    id: '4_itil4_foundation_syllabus',
    name: 'ITIL4_Foundation_Syllabus_and_Exam_Pattern_PeopleCert.pdf',
    mimeType: 'application/pdf',
    size: '2.1 MB',
    modifiedTime: '2026-08-12T09:15:00Z',
    category: 'Syllabus & Curriculum',
    documentType: 'Syllabus',
    version: 'v4.1 AXELOS',
    description: 'Official PeopleCert / AXELOS ITIL 4 Foundation 16-hour curriculum breakdown, exam pattern, & practice tests',
    parsedCourseId: 'itil-4-foundation',
    webViewLink: `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`,
    fullContent: `================================================================================
ITIL® 4 FOUNDATION - OFFICIAL PEOPLECERT / AXELOS CURRICULUM
================================================================================
Accredited Training Organization: Invensis Learning ATO ID #7721
Duration: 2 Days / 16 Hours (16 PDUs)

1. KEY CONCEPTS OF SERVICE MANAGEMENT
- Definition of Value, Co-creation, Service Relationships, and Outcomes
- Cost, Risk, Utility, and Warranty principles

2. THE FOUR DIMENSIONS OF SERVICE MANAGEMENT
- Organizations & People
- Information & Technology
- Partners & Suppliers
- Value Streams & Processes

3. THE ITIL SERVICE VALUE SYSTEM (SVS) & 7 GUIDING PRINCIPLES
- Focus on Value
- Start Where You Are
- Progress Iteratively with Feedback
- Collaborate and Promote Visibility
- Think and Work Holistically
- Keep It Simple and Practical
- Optimize and Automate

4. MANAGEMENT PRACTICES
- Incident Management, Problem Management, Change Enablement
- Service Desk, Continual Improvement, Service Level Management (SLAs/XLAs)
- Release Management, Service Request Management, Information Security Management

EXAM BLUEPRINT:
- 40 Multiple Choice Questions (Closed Book)
- Passing Score: 65% (26 out of 40)
- Duration: 60 minutes (75 minutes for non-native English speakers)
================================================================================`
  },
  {
    id: '5_csm_scrummaster_handbook',
    name: 'Certified_ScrumMaster_CSM_Course_Outline_ScrumAlliance.pdf',
    mimeType: 'application/pdf',
    size: '2.6 MB',
    modifiedTime: '2026-08-10T16:45:00Z',
    category: 'Syllabus & Curriculum',
    documentType: 'Syllabus',
    version: '2026 Scrum Guide Aligned',
    description: 'Scrum Alliance Certified ScrumMaster 16-hour interactive workshop outline and mock exam guide',
    parsedCourseId: 'csm-certification',
    webViewLink: `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`,
    fullContent: `================================================================================
CERTIFIED SCRUMMASTER (CSM)® - SCRUM ALLIANCE WORKSHOP BLUEPRINT
================================================================================
Trainer Level: Certified Scrum Trainer (CST)
Duration: 2 Days / 16 SEUs / 16 PDUs

MODULE 1: LEAN, AGILE & SCRUM FOUNDATIONS
- Empirical Process Control: Transparency, Inspection, and Adaptation
- Scrum Values: Commitment, Focus, Openness, Respect, Courage
- Scrum Framework vs. Traditional Waterfall: Cycle time and agility benefits

MODULE 2: SCRUM ROLES & ACCOUNTABILITIES
- Scrum Master: True leader serving team and organization
- Product Owner: Maximizing value and managing product goal/backlog
- Developers: Creating quality usable increments every sprint

MODULE 3: SCRUM EVENTS & ARTIFACTS
- Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective
- Product Backlog, Sprint Backlog, Increment, Definition of Done (DoD)

MODULE 4: COACHING & ENTERPRISE AGILITY
- Removing organizational impediments
- Facilitating high-trust team dynamics and overcoming anti-patterns
- 2-Year Scrum Alliance Membership included
================================================================================`
  },
  {
    id: '6_lean_six_sigma_green_belt_curriculum',
    name: 'Lean_Six_Sigma_Green_Belt_IASSC_Aligned_Syllabus.docx',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    size: '1.9 MB',
    modifiedTime: '2026-08-08T11:00:00Z',
    category: 'Syllabus & Curriculum',
    documentType: 'Syllabus',
    version: 'DMAIC-2026',
    description: 'IASSC & ASQ aligned DMAIC methodology 32-hour syllabus with Minitab statistical toolkit',
    parsedCourseId: 'lean-six-sigma-green-belt',
    webViewLink: `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`,
    fullContent: `================================================================================
LEAN SIX SIGMA GREEN BELT (LSSGB) - DMAIC SYLLABUS & MINITAB LABS
================================================================================
Accreditation: IASSC & ASQ Aligned Body of Knowledge
Duration: 4 Days / 32 Hours (32 PDUs)

PHASE 1: DEFINE
- Project Charter, Business Case, Problem Statement
- Voice of Customer (VOC) to Critical to Quality (CTQ) Flowdown
- Process Mapping: SIPOC, Value Stream Mapping (VSM)

PHASE 2: MEASURE
- Data Types, Data Collection Plans, Stratification
- Measurement System Analysis (Gage R&R - Continuous and Attribute)
- Process Capability Analysis: Cp, Cpk, Pp, Ppk, DPMO, Sigma Level

PHASE 3: ANALYZE
- Root Cause Analysis: 5 Whys, Ishikawa Fishbone, FMEA
- Hypothesis Testing: t-tests, ANOVA, Chi-Square, Correlation & Linear Regression

PHASE 4 & 5: IMPROVE & CONTROL
- Lean Tools: 5S, Poka-Yoke (Mistake Proofing), SMED, Kanban, Kaizen
- Statistical Process Control (SPC): Xbar-R, I-MR, p, np, c, u charts
- Control Plans and Handover to Process Owners
================================================================================`
  },
  {
    id: '7_devops_foundation_blueprint',
    name: 'DevOps_Foundation_Certification_Blueprint_DOI.pdf',
    mimeType: 'application/pdf',
    size: '2.3 MB',
    modifiedTime: '2026-08-14T08:30:00Z',
    category: 'Syllabus & Curriculum',
    documentType: 'Syllabus',
    version: 'DOI 2026',
    description: 'DevOps Institute certified DevOps Foundation course modules, CI/CD pipeline labs, and exam format',
    parsedCourseId: 'devops-foundation',
    webViewLink: `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`,
    fullContent: `================================================================================
DEVOPS FOUNDATION® CERTIFICATION BLUEPRINT - DEVOPS INSTITUTE
================================================================================
Accreditation: DevOps Institute Registered Education Partner
Duration: 2 Days / 16 Hours (16 PDUs)

1. DEVOPS OBJECTIVES & VOCABULARY
- CALMS Model: Culture, Automation, Lean, Measurement, Sharing
- The Three Ways (Flow, Feedback, Continuous Learning)

2. CI/CD & AUTOMATION TOOLCHAINS
- Version Control, Continuous Integration, Automated Testing, Continuous Deployment
- Infrastructure as Code (IaC) with Terraform, Docker & Kubernetes

3. SRE (SITE RELIABILITY ENGINEERING) & DEVSECOPS
- Service Level Objectives (SLOs), Error Budgets, Blameless Post-Mortems
- Shifting Security Left, Static & Dynamic Code Scanning (SAST/DAST)
================================================================================`
  },
  {
    id: '8_batch_schedule_global_q3_q4_2026',
    name: 'Invensis_Global_Batch_Schedules_Q3_Q4_2026.xlsx',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    size: '890 KB',
    modifiedTime: '2026-08-20T12:00:00Z',
    category: 'Schedules & Batches',
    documentType: 'Schedule',
    version: 'Q3-Q4-2026.1',
    description: 'Interactive schedules across North America, EMEA, APAC, and ANZ with instructor profiles and capacity',
    webViewLink: `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`,
    fullContent: `================================================================================
INVENSIS LEARNING - GLOBAL BATCH SCHEDULES (Q3 - Q4 2026)
================================================================================
All batches are delivered Live Virtual via Zoom / MS Teams enterprise rooms or corporate on-site.
Timezones Supported: EST, CST, PST, GMT/BST, CET, IST, SGT, AEST.

SELECTED UPCOMING HIGHLIGHT BATCHES:
1. PMP® Certification (Weekend Batch)
   - Dates: Sept 05 – Sept 13, 2026 (Sat & Sun, 4 Days)
   - Time: 09:00 AM – 05:00 PM EST | Instructor: Dr. Marcus Vance, PMP, PMI-ACP (18 yrs exp)
   - Status: Guaranteed to Run | 6 Seats Remaining

2. PMP® Certification (Weekday Fast-track)
   - Dates: Sept 14 – Sept 17, 2026 (Mon – Thu, 4 Days)
   - Time: 09:00 AM – 05:00 PM CST | Instructor: Sarah Jenkins, PfMP, PMP (15 yrs exp)
   - Status: Guaranteed to Run | 9 Seats Remaining

3. ITIL® 4 Foundation (Weekday Live Virtual)
   - Dates: Sept 08 – Sept 09, 2026 (Tue & Wed, 2 Days)
   - Time: 09:00 AM – 05:00 PM GMT | Instructor: David Ross, ITIL Master (16 yrs exp)
   - Status: Guaranteed to Run | 8 Seats Remaining

4. Certified ScrumMaster (CSM)® (Weekend Interactive)
   - Dates: Sept 12 – Sept 13, 2026 (Sat & Sun, 2 Days)
   - Time: 09:00 AM – 05:00 PM EST | Instructor: Elena Rostova, CST, CEC (14 yrs exp)
   - Status: Guaranteed to Run | 5 Seats Remaining

5. Lean Six Sigma Green Belt (Weekend Batch)
   - Dates: Sept 19 – Sept 27, 2026 (Sat & Sun, 4 Days)
   - Time: 09:00 AM – 05:00 PM EST | Instructor: Robert Thorne, MBB, ASQ CMQ/OE (20 yrs exp)
   - Status: Guaranteed to Run | 7 Seats Remaining

6. Leading SAFe® 6.0 (Weekend Batch)
   - Dates: Oct 03 – Oct 04, 2026 (Sat & Sun, 2 Days)
   - Time: 09:00 AM – 05:00 PM EST | Instructor: Rajesh Sharma, SPCT, SAFe Fellow (16 yrs exp)
   - Status: Guaranteed to Run | 10 Seats Remaining
================================================================================`
  },
  {
    id: '9_enterprise_custom_training_brochure',
    name: 'Invensis_Enterprise_Corporate_Training_Solutions_2026.pdf',
    mimeType: 'application/pdf',
    size: '5.2 MB',
    modifiedTime: '2026-08-05T15:10:00Z',
    category: 'Enterprise & Corporate',
    documentType: 'Brochure',
    version: '2026 Edition',
    description: 'Custom learning pathways, LMS integration, enterprise volume discounts, Net 30 invoicing and client case studies',
    webViewLink: `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`,
    fullContent: `================================================================================
INVENSIS ENTERPRISE CORPORATE WORKFORCE TRANSFORMATION SOLUTIONS
================================================================================
Trusted by 1,000+ Fortune 500 & Global 2000 enterprises including Microsoft, IBM, Amazon, Siemens, Dell, Capgemini, Cisco, and Honeywell.

ENTERPRISE ADVANTAGES:
1. Tailored Learning Cohorts: Custom agendas aligned to your company's technology stack and agile transformation roadmaps.
2. Flexible Delivery Options: Dedicated on-premise trainer delivery, private live virtual classroom, or hybrid blended formats.
3. Tiered Volume Discounts:
   - 5 to 14 Learners: 15% Group Discount
   - 15 to 29 Learners: 25% Enterprise Discount
   - 30+ Learners / Global Framework: 35%+ Custom Enterprise SLA
4. Enterprise Procurement & Net 30 Billing:
   - Direct Purchase Order (PO) billing with Net 30 settlement.
   - Dedicated Account Manager & Executive Sponsor.
   - Centralized Learner Progress Dashboard & Attendance / Mock Exam Analytics.
   - Customized SCORM/xAPI packages for your internal LMS (Cornerstone, Workday Learning, SAP SuccessFactors).
================================================================================`
  },
  {
    id: '10_pass_guarantee_terms',
    name: 'Invensis_100_Percent_Money_Back_Exam_Pass_Guarantee_Terms.pdf',
    mimeType: 'application/pdf',
    size: '1.2 MB',
    modifiedTime: '2026-08-16T11:00:00Z',
    category: 'Policy & Guarantee',
    documentType: 'Policy',
    version: '2026 Terms',
    description: 'Official 100% Money-Back & Exam Pass Guarantee Terms, Retake insurance policies and reimbursement process',
    webViewLink: `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`,
    fullContent: `================================================================================
INVENSIS LEARNING - 100% EXAM PASS & MONEY-BACK GUARANTEE POLICY
================================================================================
Policy Number: POL-INV-GRNT-2026
Effective Date: January 1, 2026

1. THE GUARANTEE COMMITMENT
Invensis Learning takes pride in delivering world-class instruction with a 98.4% first-time exam pass rate across all accredited programs. To ensure complete student confidence, we back our training with a comprehensive 100% Exam Pass Guarantee.

2. TERMS & ELIGIBILITY:
a. Complete 100% attendance in all scheduled course sessions.
b. Complete all assigned chapter quizzes and score at least 80% on at least 3 full-length mock simulation exams within the Invensis learning portal.
c. Attempt the official certification examination within 45 days of course completion.

3. TAKE2 RETAKE SUPPORT:
If a candidate does not pass on their first attempt, Invensis Learning provides:
- A complimentary 1-on-1 coaching session with a Senior Master Instructor to identify knowledge gaps.
- Full funding of the second official exam voucher fee (Take2 Coverage).
- If the candidate still does not succeed on the second attempt, a 100% tuition refund is processed to the original payment method within 5 working days.
================================================================================`
  },
  {
    id: '11_vendor_tax_compliance_w9_gst',
    name: 'Invensis_Corporate_Vendor_W9_and_GST_Tax_Compliance.pdf',
    mimeType: 'application/pdf',
    size: '1.6 MB',
    modifiedTime: '2026-08-19T16:00:00Z',
    category: 'Payment & Invoicing Policy',
    documentType: 'TaxForm',
    version: 'FY2026-27',
    description: 'Vendor registration details, US W-9, UK/EU VAT IDs, India GSTIN credentials, and Bank ACH/SWIFT routing details',
    webViewLink: `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`,
    fullContent: `================================================================================
INVENSIS LEARNING - VENDOR REGISTRATION & GLOBAL TAX COMPLIANCE GUIDE
================================================================================
Legal Entity (US): Invensis Inc. / Invensis Learning Inc.
EIN (US Federal Tax ID): 46-XXXXXXX | C-Corporation
Registered Office (US): Wilmington, DE / Alpharetta, GA

Legal Entity (India): Invensis Technologies Pvt. Ltd.
GSTIN (India): 29AAACI3129K1Z5 | HSN/SAC: 999293
Registered Office (India): Bangalore, Karnataka

Legal Entity (UK/EU): Invensis Learning UK Limited
VAT Registration: GB-XXXXXXXXX | Company Reg: 089XXXXX
Registered Office (UK): London, EC1V 2NX

BANK WIRE & ACH ROUTING:
- US ACH / FedWire: Available on invoice
- Europe SEPA IBAN: Available on invoice
- Global SWIFT Wire: Available on invoice
For vendor onboarding forms and supplier portal setups (Ariba, Coupa, Tipalti), contact: billing@invensislearning.com
================================================================================`
  }
];
