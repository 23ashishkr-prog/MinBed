export type CurrencyCode = 
  | 'USD' 
  | 'GBP' 
  | 'EUR' 
  | 'AUD' 
  | 'CAD' 
  | 'INR' 
  | 'SGD' 
  | 'JPY' 
  | 'AED' 
  | 'SAR' 
  | 'CHF' 
  | 'BRL' 
  | 'MXN';

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  rateToUSD: number;
  label: string;
  flag: string;
  symbolPosition?: 'prefix' | 'suffix';
}

export type CourseCategory = 
  | 'Project Management'
  | 'Agile & Scrum'
  | 'DevOps'
  | 'IT Service Management'
  | 'Quality Management'
  | 'IT Security & Governance'
  | 'Cloud & Architecture'
  | 'Business Analysis';

export type DeliveryMode = 'Live Virtual' | '1-on-1 Training' | 'Classroom' | 'Corporate Group' | 'Self-Paced';

export type CertificationBody = 
  | 'PMI'
  | 'PeopleCert / AXELOS'
  | 'Scrum Alliance'
  | 'IASSC'
  | 'ISACA'
  | 'DevOps Institute'
  | 'IIBA'
  | 'The Open Group'
  | 'Scaled Agile (SAFe)';

export interface BatchSchedule {
  id: string;
  courseId: string;
  startDate: string; // e.g. '2026-09-05'
  endDate: string;
  days: 'Weekend (Sat & Sun)' | 'Weekday (Mon - Thu)' | 'Fast-track Bootcamp';
  timeSlot: string; // e.g. '09:00 AM - 05:00 PM EST'
  timezone: string;
  mode: DeliveryMode;
  instructor: {
    name: string;
    designation: string;
    experienceYears: number;
    rating: number;
  };
  totalSeats: number;
  availableSeats: number;
  priceUSD: number;
  discountPercentage: number;
  isGuaranteedToRun: boolean;
}

export interface CourseModule {
  moduleNumber: number;
  title: string;
  durationHours: number;
  topics: string[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: CourseCategory;
  certificationBody: CertificationBody;
  accreditationBadge: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  rating: number;
  reviewsCount: number;
  durationDays: number;
  durationHours: number;
  pduOrContactHours: number;
  basePriceUSD: number;
  discountPriceUSD: number;
  popular: boolean;
  featured: boolean;
  bestseller: boolean;
  overview: string;
  keyHighlights: string[];
  learningObjectives: string[];
  targetAudience: string[];
  prerequisites: string[];
  examDetails: {
    format: string;
    questionsCount: number;
    durationMinutes: number;
    passingScore: string;
    isIncludedInFee: boolean;
    passGuarantee: boolean;
  };
  curriculum: CourseModule[];
  faqs: FAQ[];
  syllabusDocName?: string;
  syllabusDriveFileId?: string;
  driveFolderId?: string;
  driveSynced?: boolean;
}

export interface DocumentSection {
  title: string;
  content: string;
}

export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
  webViewLink?: string;
  iconLink?: string;
  category?: string;
  description?: string;
  parsedCourseId?: string;
  version?: string;
  documentType?: 'Syllabus' | 'Catalog' | 'Schedule' | 'Policy' | 'Brochure' | 'PaymentManual' | 'TaxForm';
  fullContent?: string;
  sections?: DocumentSection[];
}

export type PaymentMethodType = 'credit_card' | 'razorpay_upi' | 'paypal' | 'corporate_po' | 'klarna_installments';

export interface LearnerEnrollment {
  courseId: string;
  batchId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  company?: string;
  jobTitle?: string;
  includeExamVoucher: boolean;
  includePracticeSimulator: boolean;
  selectedCurrency: CurrencyCode;
  totalAmount: number;
  paymentMethod?: PaymentMethodType;
  paymentTransactionId?: string;
  discountCodeApplied?: string;
  discountAmount?: number;
  taxAmount?: number;
  poNumber?: string;
  billingAddress?: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    gstinOrTaxId?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  country: string;
  courseTitle: string;
  rating: number;
  date: string;
  comment: string;
  avatarUrl?: string;
  verified: boolean;
}

export interface CorporateInquiry {
  companyName: string;
  contactPerson: string;
  workEmail: string;
  phoneNumber: string;
  country: string;
  teamSize: string;
  preferredCourses: string[];
  customRequirements: string;
  deliveryPreference: DeliveryMode;
}

export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Proposal Sent' | 'Closed Won' | 'Closed Lost';
export type LeadPriority = 'High' | 'Medium' | 'Low';
export type LeadType = 'Corporate Quote' | 'Course Enrollment' | 'Exam Pass Guarantee' | 'General Callback' | 'Brochure Download';

export interface CrmLead {
  id: string;
  leadType: LeadType;
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  jobTitle?: string;
  country: string;
  teamSize?: string;
  interestedCourse?: string;
  status: LeadStatus;
  priority: LeadPriority;
  estimatedValueUSD: number;
  createdAt: string;
  notes: string[];
  assignedAgent: string;
  source: string;
  lastContacted?: string;
}

export interface SeoPageConfig {
  id: string;
  pagePath: string;
  pageName: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  primaryKeywords: string[];
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robotsMeta: 'index, follow' | 'noindex, follow' | 'index, nofollow';
  schemaType: 'EducationalOrganization' | 'Course' | 'WebSite' | 'FAQPage';
  schemaJson: string;
  lastUpdated: string;
}

export interface SeoCourseConfig {
  courseId: string;
  customSlug: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  focusKeywords: string[];
  searchIntent: 'Commercial' | 'Informational' | 'Transactional';
  targetAudienceTag: string;
  ogImage: string;
  schemaCourseType: string;
  jsonLdCustomSnippet?: string;
  faqCount: number;
  seoScore: number; // 0-100
}

export interface RedirectRule {
  id: string;
  fromPath: string;
  toPath: string;
  statusCode: 301 | 302;
  hitsCount: number;
  active: boolean;
  notes?: string;
}

export type AdminRole = 'Super Admin' | 'CRM Manager' | 'Course Admin' | 'SEO Specialist';

export interface AdminUser {
  id: string;
  username: string;
  password: string;
  fullName: string;
  email: string;
  role: AdminRole;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}
