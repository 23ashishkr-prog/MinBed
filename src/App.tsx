import React, { useState, useEffect, useRef } from 'react';
import { User } from 'firebase/auth';
import { 
  CurrencyCode, 
  Course, 
  BatchSchedule, 
  DriveFileItem, 
  CourseCategory,
  CrmLead,
  SeoPageConfig,
  SeoCourseConfig,
  RedirectRule,
  LearnerEnrollment,
  LeadStatus,
  AdminUser
} from './types';
import { 
  INITIAL_COURSES, 
  INITIAL_BATCH_SCHEDULES, 
  SUPPORTED_CURRENCIES,
  INITIAL_TESTIMONIALS
} from './data/coursesData';
import { 
  INITIAL_CRM_LEADS, 
  INITIAL_SEO_PAGES, 
  INITIAL_COURSE_SEO_MAP, 
  INITIAL_REDIRECT_RULES, 
  INITIAL_ENROLLMENTS_DATA,
  INITIAL_ADMIN_USERS
} from './data/adminData';
import { 
  initAuth, 
  googleSignIn, 
  logout, 
  getAccessToken 
} from './services/firebaseAuth';
import { 
  GoogleDriveService, 
  TARGET_DRIVE_FOLDER_ID, 
  DEFAULT_FOLDER_FILES 
} from './services/googleDriveService';
import { 
  trackUserIpLocation, 
  UserLocationInfo, 
  LanguageCode, 
  setUserLocationOverride, 
  clearUserLocationCache 
} from './services/ipLocationService';
import { getTranslations } from './services/i18n';

// Components
import { Header } from './components/Header';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryBrowser } from './components/CategoryBrowser';
import { CourseCatalog } from './components/CourseCatalog';
import { ScheduleView } from './components/ScheduleView';
import { CorporateTraining } from './components/CorporateTraining';
import { WhyInvensis } from './components/WhyInvensis';
import { AccreditationSection } from './components/AccreditationSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CourseDetailModal } from './components/CourseDetailModal';
import { EnrollmentModal } from './components/EnrollmentModal';
import { ContactModal } from './components/ContactModal';
import { DriveSyncModal } from './components/DriveSyncModal';
import { IpLocationModal } from './components/IpLocationModal';
import { IpLocationBanner } from './components/IpLocationBanner';
import { DocumentReaderModal } from './components/DocumentReaderModal';
import { PaymentGatewayInfoModal } from './components/PaymentGatewayInfoModal';
import { Footer } from './components/Footer';
import { AdminPortal } from './components/admin/AdminPortal';
import { AdminLoginModal } from './components/admin/AdminLoginModal';

export function App() {
  // Navigation & View state
  const [isAdminViewOpen, setIsAdminViewOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  
  // Admin Users & Auth Session
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(() => {
    const saved = localStorage.getItem('invensis_admin_users');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!parsed.some((u: AdminUser) => u.username.toLowerCase() === 'ashish')) {
          return [...INITIAL_ADMIN_USERS, ...parsed];
        }
        return parsed;
      } catch {
        return INITIAL_ADMIN_USERS;
      }
    }
    return INITIAL_ADMIN_USERS;
  });

  const [authenticatedAdmin, setAuthenticatedAdmin] = useState<AdminUser | null>(() => {
    const saved = localStorage.getItem('invensis_auth_admin');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>(() => {
    return (localStorage.getItem('invensis_user_currency') as CurrencyCode) || 'USD';
  });
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>(() => {
    return (localStorage.getItem('invensis_user_lang') as LanguageCode) || 'en';
  });
  const [locationInfo, setLocationInfo] = useState<UserLocationInfo | null>(null);
  const [isIpModalOpen, setIsIpModalOpen] = useState<boolean>(false);
  const [isIpBannerDismissed, setIsIpBannerDismissed] = useState<boolean>(() => {
    return sessionStorage.getItem('invensis_ip_banner_dismissed') === 'true';
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Course & Batch Data
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [batchSchedules, setBatchSchedules] = useState<BatchSchedule[]>(INITIAL_BATCH_SCHEDULES);

  // Admin & CRM State
  const [crmLeads, setCrmLeads] = useState<CrmLead[]>(INITIAL_CRM_LEADS);
  const [seoPages, setSeoPages] = useState<SeoPageConfig[]>(INITIAL_SEO_PAGES);
  const [courseSeoMap, setCourseSeoMap] = useState<Record<string, SeoCourseConfig>>(INITIAL_COURSE_SEO_MAP);
  const [redirectRules, setRedirectRules] = useState<RedirectRule[]>(INITIAL_REDIRECT_RULES);
  const [enrollments, setEnrollments] = useState<LearnerEnrollment[]>(INITIAL_ENROLLMENTS_DATA);

  // Google Drive & Auth State
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [driveFiles, setDriveFiles] = useState<DriveFileItem[]>(DEFAULT_FOLDER_FILES);
  const [isDriveSyncing, setIsDriveSyncing] = useState<boolean>(false);

  // Modals state
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<Course | null>(null);

  const [isEnrollmentModalOpen, setIsEnrollmentModalOpen] = useState(false);
  const [enrollmentCourse, setEnrollmentCourse] = useState<Course | null>(null);
  const [enrollmentBatch, setEnrollmentBatch] = useState<BatchSchedule | null>(null);

  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isDriveModalOpen, setIsDriveModalOpen] = useState(false);
  const [isDocReaderOpen, setIsDocReaderOpen] = useState(false);
  const [selectedDocForReader, setSelectedDocForReader] = useState<DriveFileItem | null>(null);
  const [isPaymentInfoOpen, setIsPaymentInfoOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Translations dictionary for the active language
  const t = React.useMemo(() => getTranslations(selectedLanguage), [selectedLanguage]);

  // Category counts calculation
  const categoryCounts = React.useMemo(() => {
    const counts: Record<string, number> = { All: courses.length };
    courses.forEach((c) => {
      counts[c.category] = (counts[c.category] || 0) + 1;
    });
    return counts;
  }, [courses]);

  // IP Location Auto-Tracking on load
  useEffect(() => {
    let isMounted = true;

    async function initLocation() {
      try {
        const detected = await trackUserIpLocation();
        if (isMounted && detected) {
          setLocationInfo(detected);

          // If user hasn't explicitly set preferences in localStorage before, apply detected ones
          const hasManualCurrency = localStorage.getItem('invensis_user_currency');
          const hasManualLang = localStorage.getItem('invensis_user_lang');

          if (!hasManualCurrency && detected.detectedCurrency) {
            setSelectedCurrency(detected.detectedCurrency);
          }
          if (!hasManualLang && detected.detectedLanguage) {
            setSelectedLanguage(detected.detectedLanguage);
          }
        }
      } catch (err) {
        console.warn('IP Location tracking initialization error:', err);
      }
    }

    initLocation();

    return () => {
      isMounted = false;
    };
  }, []);

  // Update localStorage when currency or language changes
  const handleSelectCurrency = (currency: CurrencyCode) => {
    setSelectedCurrency(currency);
    localStorage.setItem('invensis_user_currency', currency);
  };

  const handleSelectLanguage = (lang: LanguageCode) => {
    setSelectedLanguage(lang);
    localStorage.setItem('invensis_user_lang', lang);
  };

  const handleSimulateLocation = (simulated: UserLocationInfo) => {
    setUserLocationOverride(simulated);
    setLocationInfo(simulated);
    handleSelectCurrency(simulated.detectedCurrency);
    handleSelectLanguage(simulated.detectedLanguage);
  };

  const handleResetLocation = () => {
    clearUserLocationCache();
    trackUserIpLocation().then((loc) => {
      setLocationInfo(loc);
      handleSelectCurrency(loc.detectedCurrency);
      handleSelectLanguage(loc.detectedLanguage);
    });
  };

  const handleDismissBanner = () => {
    setIsIpBannerDismissed(true);
    sessionStorage.setItem('invensis_ip_banner_dismissed', 'true');
  };

  // Initialize Firebase Auth listener
  useEffect(() => {
    const unsubscribe = initAuth(
      async (authUser, token) => {
        setUser(authUser);
        setAccessToken(token);
        // Automatically sync drive files when token available
        await syncDriveFiles(token);
      },
      () => {
        setUser(null);
        setAccessToken(null);
      }
    );

    return () => {
      if (typeof unsubscribe === 'function') {
        unsubscribe();
      }
    };
  }, []);

  // Sync Google Drive files
  const syncDriveFiles = async (token?: string | null) => {
    const tokenToUse = token || accessToken;
    if (!tokenToUse) {
      // If no token yet, keep default folder representation
      setDriveFiles(DEFAULT_FOLDER_FILES);
      return;
    }

    setIsDriveSyncing(true);
    try {
      const files = await GoogleDriveService.fetchFolderFiles(tokenToUse, TARGET_DRIVE_FOLDER_ID);
      if (files && files.length > 0) {
        setDriveFiles(files);
      }
    } catch (err) {
      console.error('Error syncing Drive files:', err);
    } finally {
      setIsDriveSyncing(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setIsDriveSyncing(true);
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setAccessToken(res.accessToken);
        await syncDriveFiles(res.accessToken);
      }
    } catch (err) {
      console.error('Sign in failed:', err);
    } finally {
      setIsDriveSyncing(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setAccessToken(null);
    setDriveFiles(DEFAULT_FOLDER_FILES);
  };

  // Handlers for modal interactions
  const handleSelectCourse = (course: Course) => {
    setSelectedCourseForModal(course);
    setIsCourseModalOpen(true);
  };

  const handleEnrollNow = (course: Course, batch?: BatchSchedule) => {
    setEnrollmentCourse(course);
    setEnrollmentBatch(batch || null);
    setIsEnrollmentModalOpen(true);
    setIsCourseModalOpen(false);
  };

  const handleDownloadSyllabus = (course: Course) => {
    GoogleDriveService.downloadSyllabus(course, driveFiles);
  };

  const handleDownloadDriveFile = (file: DriveFileItem) => {
    GoogleDriveService.downloadDriveFile(file);
  };

  const handleReadDocument = (file: DriveFileItem) => {
    setSelectedDocForReader(file);
    setIsDocReaderOpen(true);
  };

  const handleOpenPaymentInfo = () => {
    setIsPaymentInfoOpen(true);
  };

  const handleAddCustomCourseFromFile = (file: DriveFileItem) => {
    // Allows reading or importing a custom syllabus or course from Drive into catalog
    handleReadDocument(file);
  };

  const handleHeroSearch = (term: string, cat: string) => {
    setSearchQuery(term);
    setSelectedCategory(cat);
    setActiveTab('courses');
    
    // Scroll to catalog section smoothly
    const elem = document.getElementById('course-catalog-section');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchFocus = () => {
    setActiveTab('home');
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // CRM & Admin Handlers
  const handleUpdateLeadStatus = (id: string, newStatus: LeadStatus) => {
    setCrmLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
  };

  const handleAddLeadNote = (id: string, note: string) => {
    setCrmLeads(prev => prev.map(l => l.id === id ? {
      ...l,
      notes: [...(l.notes || []), note]
    } : l));
  };

  const handleCreateLead = (leadData: Omit<CrmLead, 'id' | 'createdAt'>) => {
    const newLead: CrmLead = {
      ...leadData,
      id: `lead-manual-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setCrmLeads(prev => [newLead, ...prev]);
  };

  const handleUpdateSeoPage = (updated: SeoPageConfig) => {
    setSeoPages(prev => prev.map(p => p.pagePath === updated.pagePath ? updated : p));
  };

  const handleUpdateCourseSeo = (courseId: string, updated: SeoCourseConfig) => {
    setCourseSeoMap(prev => ({
      ...prev,
      [courseId]: updated
    }));
  };

  const handleAddRedirectRule = (rule: Omit<RedirectRule, 'id' | 'hitsCount'>) => {
    const newRule: RedirectRule = {
      ...rule,
      id: `redir-${Date.now()}`,
      hitsCount: 0
    };
    setRedirectRules(prev => [newRule, ...prev]);
  };

  const handleToggleRedirectRule = (id: string) => {
    setRedirectRules(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  const handleDeleteRedirectRule = (id: string) => {
    setRedirectRules(prev => prev.filter(r => r.id !== id));
  };

  const handleUpdateCourse = (updated: Course) => {
    setCourses(prev => prev.map(c => c.id === updated.id ? updated : c));
  };

  const handleCreateCourse = (newCourse: Course) => {
    setCourses(prev => [newCourse, ...prev]);
  };

  const handleDeleteCourse = (courseId: string) => {
    setCourses(prev => prev.filter(c => c.id !== courseId));
  };

  const handleUpdateBatch = (updated: BatchSchedule) => {
    setBatchSchedules(prev => prev.map(b => b.id === updated.id ? updated : b));
  };

  const handleCreateBatch = (newBatch: BatchSchedule) => {
    setBatchSchedules(prev => [newBatch, ...prev]);
  };

  const handleDeleteBatch = (batchId: string) => {
    setBatchSchedules(prev => prev.filter(b => b.id !== batchId));
  };

  // Capture inquiries from public website directly into CRM Leads
  const handleInquirySubmitted = (inquiry: {
    fullName: string;
    email: string;
    phone: string;
    company: string;
    country: string;
    teamSize: string;
    selectedCourse: string;
    message: string;
  }) => {
    const newCrmLead: CrmLead = {
      id: `lead-inquiry-${Date.now()}`,
      leadType: 'Corporate Quote',
      assignedAgent: 'David Miller',
      fullName: inquiry.fullName,
      email: inquiry.email,
      phone: inquiry.phone,
      company: inquiry.company || 'Enterprise Prospect',
      country: inquiry.country,
      teamSize: inquiry.teamSize,
      interestedCourse: courses.find(c => c.id === inquiry.selectedCourse)?.title || inquiry.selectedCourse,
      source: 'Corporate Inquiry Form',
      status: 'New',
      priority: 'High',
      createdAt: new Date().toISOString(),
      notes: [inquiry.message].filter(Boolean),
      estimatedValueUSD: inquiry.teamSize.includes('50+') ? 45000 : inquiry.teamSize.includes('10-49') ? 18000 : 5000
    };
    setCrmLeads(prev => [newCrmLead, ...prev]);
  };

  // Capture completed enrollments into CRM and Orders repository
  const handleEnrollmentSuccess = (enrollment: LearnerEnrollment) => {
    setEnrollments(prev => [enrollment, ...prev]);

    const enrollmentLead: CrmLead = {
      id: `lead-order-${Date.now()}`,
      leadType: 'Course Enrollment',
      assignedAgent: 'Sarah Jenkins',
      fullName: `${enrollment.firstName} ${enrollment.lastName}`,
      email: enrollment.email,
      phone: enrollment.phone,
      company: enrollment.company || 'Direct Learner',
      country: enrollment.country,
      teamSize: 'Individual (1 learner)',
      interestedCourse: courses.find(c => c.id === enrollment.courseId)?.title || enrollment.courseId,
      source: 'Direct Checkout Enrollment',
      status: 'Closed Won',
      priority: 'Medium',
      createdAt: new Date().toISOString(),
      notes: [`Order Confirmed via ${enrollment.paymentMethod}. Txn ID: ${enrollment.paymentTransactionId}`],
      estimatedValueUSD: enrollment.totalAmount
    };
    setCrmLeads(prev => [enrollmentLead, ...prev]);
  };

  // Admin Authentication & CRM Access Handlers
  const handleOpenAdminCRM = () => {
    if (authenticatedAdmin) {
      setIsAdminViewOpen(true);
    } else {
      setIsAdminLoginOpen(true);
    }
  };

  const handleAdminLoginSuccess = (loggedInUser: AdminUser) => {
    const updatedUser: AdminUser = {
      ...loggedInUser,
      lastLogin: new Date().toISOString()
    };
    setAuthenticatedAdmin(updatedUser);
    localStorage.setItem('invensis_auth_admin', JSON.stringify(updatedUser));
    
    // Update lastLogin in adminUsers list & storage
    setAdminUsers(prev => {
      const updatedList = prev.map(u => u.id === updatedUser.id ? updatedUser : u);
      localStorage.setItem('invensis_admin_users', JSON.stringify(updatedList));
      return updatedList;
    });

    setIsAdminLoginOpen(false);
    setIsAdminViewOpen(true);
  };

  const handleLogoutAdmin = () => {
    setAuthenticatedAdmin(null);
    localStorage.removeItem('invensis_auth_admin');
    setIsAdminViewOpen(false);
  };

  const handleAddAdminUser = (userData: Omit<AdminUser, 'id' | 'createdAt'>) => {
    const newUser: AdminUser = {
      ...userData,
      id: `admin-user-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setAdminUsers(prev => {
      const updated = [newUser, ...prev];
      localStorage.setItem('invensis_admin_users', JSON.stringify(updated));
      return updated;
    });
  };

  const handleUpdateAdminUser = (updatedUser: AdminUser) => {
    setAdminUsers(prev => {
      const updated = prev.map(u => u.id === updatedUser.id ? updatedUser : u);
      localStorage.setItem('invensis_admin_users', JSON.stringify(updated));
      return updated;
    });
    if (authenticatedAdmin && authenticatedAdmin.id === updatedUser.id) {
      setAuthenticatedAdmin(updatedUser);
      localStorage.setItem('invensis_auth_admin', JSON.stringify(updatedUser));
    }
  };

  const handleDeleteAdminUser = (userId: string) => {
    setAdminUsers(prev => {
      const updated = prev.filter(u => u.id !== userId);
      localStorage.setItem('invensis_admin_users', JSON.stringify(updated));
      return updated;
    });
  };

  // If Admin view is toggled and user is authenticated, render the Admin CRM Portal
  if (isAdminViewOpen && authenticatedAdmin) {
    return (
      <AdminPortal
        onExitAdmin={() => setIsAdminViewOpen(false)}
        currentUser={authenticatedAdmin}
        onLogoutAdmin={handleLogoutAdmin}
        adminUsers={adminUsers}
        onAddAdminUser={handleAddAdminUser}
        onUpdateAdminUser={handleUpdateAdminUser}
        onDeleteAdminUser={handleDeleteAdminUser}
        courses={courses}
        onUpdateCourse={handleUpdateCourse}
        onCreateCourse={handleCreateCourse}
        onDeleteCourse={handleDeleteCourse}
        batchSchedules={batchSchedules}
        onUpdateBatch={handleUpdateBatch}
        onCreateBatch={handleCreateBatch}
        onDeleteBatch={handleDeleteBatch}
        driveFiles={driveFiles}
        onRefreshDrive={() => syncDriveFiles(accessToken)}
        leads={crmLeads}
        onUpdateLeadStatus={handleUpdateLeadStatus}
        onAddLeadNote={handleAddLeadNote}
        onCreateLead={handleCreateLead}
        seoPages={seoPages}
        onUpdateSeoPage={handleUpdateSeoPage}
        courseSeoMap={courseSeoMap}
        onUpdateCourseSeo={handleUpdateCourseSeo}
        redirectRules={redirectRules}
        onAddRedirectRule={handleAddRedirectRule}
        onToggleRedirectRule={handleToggleRedirectRule}
        onDeleteRedirectRule={handleDeleteRedirectRule}
        enrollments={enrollments}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
      
      {/* Dynamic IP Location & Currency Auto-Detection Banner */}
      <IpLocationBanner
        locationInfo={locationInfo}
        selectedLanguage={selectedLanguage}
        selectedCurrency={selectedCurrency}
        onOpenIpModal={() => setIsIpModalOpen(true)}
        onDismiss={handleDismissBanner}
        isDismissed={isIpBannerDismissed}
        t={t}
      />

      {/* Top Helpline, IP Geolocation Pill, Currency & Drive Sync Status Bar */}
      <Header
        selectedCurrency={selectedCurrency}
        onSelectCurrency={handleSelectCurrency}
        selectedLanguage={selectedLanguage}
        onSelectLanguage={handleSelectLanguage}
        locationInfo={locationInfo}
        onOpenIpModal={() => setIsIpModalOpen(true)}
        user={user}
        onOpenDriveModal={() => setIsDriveModalOpen(true)}
        onGoogleSignIn={handleGoogleSignIn}
        onLogout={handleLogout}
        onOpenAdmin={handleOpenAdminCRM}
        driveFileCount={driveFiles.length}
        isDriveSyncing={isDriveSyncing}
        t={t}
      />

      {/* Main Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        courses={courses}
        onSelectCourse={handleSelectCourse}
        onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
        onOpenDriveModal={() => setIsDriveModalOpen(true)}
        onSearchFocus={handleSearchFocus}
        onOpenAdmin={handleOpenAdminCRM}
        t={t}
      />

      {/* Main Views */}
      <main className="flex-1">
        
        {activeTab === 'home' && (
          <>
            <Hero
              onSearch={handleHeroSearch}
              onExploreCourses={() => {
                const elem = document.getElementById('course-catalog-section');
                if (elem) elem.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenCorporate={() => setActiveTab('corporate')}
              onOpenDriveModal={() => setIsDriveModalOpen(true)}
              courses={courses}
              searchInputRef={searchInputRef}
              t={t}
              selectedCurrency={selectedCurrency}
            />

            <CategoryBrowser
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                const elem = document.getElementById('course-catalog-section');
                if (elem) elem.scrollIntoView({ behavior: 'smooth' });
              }}
              courseCounts={categoryCounts}
            />

            <CourseCatalog
              courses={courses}
              batchSchedules={batchSchedules}
              selectedCurrency={selectedCurrency}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectCourse={handleSelectCourse}
              onEnrollNow={handleEnrollNow}
              onDownloadSyllabus={handleDownloadSyllabus}
            />

            <ScheduleView
              batchSchedules={batchSchedules}
              courses={courses}
              selectedCurrency={selectedCurrency}
              onEnrollBatch={handleEnrollNow}
              onSelectCourse={handleSelectCourse}
            />

            <CorporateTraining
              courses={courses}
              onRequestQuote={() => setIsQuoteModalOpen(true)}
            />

            <WhyInvensis />

            <AccreditationSection />

            <TestimonialsSection />
          </>
        )}

        {activeTab === 'courses' && (
          <>
            <CategoryBrowser
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              courseCounts={categoryCounts}
            />

            <CourseCatalog
              courses={courses}
              batchSchedules={batchSchedules}
              selectedCurrency={selectedCurrency}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectCourse={handleSelectCourse}
              onEnrollNow={handleEnrollNow}
              onDownloadSyllabus={handleDownloadSyllabus}
            />

            <WhyInvensis />
          </>
        )}

        {activeTab === 'schedules' && (
          <>
            <div className="bg-slate-900 text-white py-10 border-b border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-2xl sm:text-4xl font-extrabold font-['Outfit']">
                  Global Training Schedules & Batches
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Choose from weekend and weekday live instructor-led batches across all global timezones.
                </p>
              </div>
            </div>

            <ScheduleView
              batchSchedules={batchSchedules}
              courses={courses}
              selectedCurrency={selectedCurrency}
              onEnrollBatch={handleEnrollNow}
              onSelectCourse={handleSelectCourse}
            />

            <WhyInvensis />
          </>
        )}

        {activeTab === 'corporate' && (
          <>
            <CorporateTraining
              courses={courses}
              onRequestQuote={() => setIsQuoteModalOpen(true)}
            />
            <AccreditationSection />
            <TestimonialsSection />
          </>
        )}

        {activeTab === 'accreditations' && (
          <>
            <div className="bg-slate-900 text-white py-10 border-b border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-2xl sm:text-4xl font-extrabold font-['Outfit']">
                  Global Accreditations & Partnerships
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Invensis Learning courses meet the rigorous standards established by global governing bodies.
                </p>
              </div>
            </div>
            <AccreditationSection />
            <WhyInvensis />
          </>
        )}

      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setActiveTab('courses');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenDriveModal={() => setIsDriveModalOpen(true)}
        onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
        onOpenIpModal={() => setIsIpModalOpen(true)}
        onOpenPaymentInfo={handleOpenPaymentInfo}
        onOpenAdmin={handleOpenAdminCRM}
        t={t}
      />

      {/* IP Geolocation, Language & Currency Inspector / Simulator Modal */}
      <IpLocationModal
        isOpen={isIpModalOpen}
        onClose={() => setIsIpModalOpen(false)}
        locationInfo={locationInfo}
        selectedCurrency={selectedCurrency}
        selectedLanguage={selectedLanguage}
        onSelectCurrency={handleSelectCurrency}
        onSelectLanguage={handleSelectLanguage}
        onSimulateLocation={handleSimulateLocation}
        onResetLocation={handleResetLocation}
        t={t}
      />

      {/* Course Detail Modal */}
      <CourseDetailModal
        course={selectedCourseForModal}
        isOpen={isCourseModalOpen}
        onClose={() => setIsCourseModalOpen(false)}
        selectedCurrency={selectedCurrency}
        batchSchedules={batchSchedules}
        onEnrollBatch={handleEnrollNow}
        onDownloadSyllabus={handleDownloadSyllabus}
        onOpenCorporate={() => {
          setIsCourseModalOpen(false);
          setIsQuoteModalOpen(true);
        }}
        driveFiles={driveFiles}
      />

      {/* Enrollment Modal */}
      <EnrollmentModal
        isOpen={isEnrollmentModalOpen}
        onClose={() => setIsEnrollmentModalOpen(false)}
        course={enrollmentCourse}
        selectedBatch={enrollmentBatch}
        allBatches={batchSchedules}
        selectedCurrency={selectedCurrency}
        onEnrollmentSuccess={handleEnrollmentSuccess}
        onOpenPaymentInfo={handleOpenPaymentInfo}
      />

      {/* Contact & Custom Quote Modal */}
      <ContactModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        courses={courses}
        onSubmitInquiry={handleInquirySubmitted}
      />

      {/* Google Drive Inspector & Live Sync Modal */}
      <DriveSyncModal
        isOpen={isDriveModalOpen}
        onClose={() => setIsDriveModalOpen(false)}
        user={user}
        onGoogleSignIn={handleGoogleSignIn}
        driveFiles={driveFiles}
        isSyncing={isDriveSyncing}
        onRefreshDrive={() => syncDriveFiles(accessToken)}
        onAddCustomCourseFromFile={handleAddCustomCourseFromFile}
        onDownloadFile={handleDownloadDriveFile}
        onReadDocument={handleReadDocument}
        onOpenPaymentInfo={handleOpenPaymentInfo}
      />

      {/* In-App Document Reader Modal (Full Text, Curriculums, Policies, Master Catalogs) */}
      <DocumentReaderModal
        isOpen={isDocReaderOpen}
        onClose={() => setIsDocReaderOpen(false)}
        document={selectedDocForReader}
        onDownload={handleDownloadDriveFile}
      />

      {/* Payment Gateway Architecture & Invoicing Manual Modal */}
      <PaymentGatewayInfoModal
        isOpen={isPaymentInfoOpen}
        onClose={() => setIsPaymentInfoOpen(false)}
      />

      {/* Admin CRM Authentication Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
        adminUsers={adminUsers}
      />

    </div>
  );
}

export default App;

