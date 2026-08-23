import React, { useState } from 'react';
import { 
  GraduationCap, 
  ChevronDown, 
  Search, 
  Layers, 
  Calendar, 
  Building2, 
  Award, 
  FolderGit2, 
  Menu, 
  X, 
  Sparkles,
  BookOpen,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { CourseCategory, Course } from '../types';
import { Translations } from '../services/i18n';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  onOpenQuoteModal: () => void;
  onOpenDriveModal: () => void;
  onSearchFocus: () => void;
  onOpenAdmin?: () => void;
  t: Translations;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  courses,
  onSelectCourse,
  onOpenQuoteModal,
  onOpenDriveModal,
  onSearchFocus,
  onOpenAdmin,
  t
}) => {
  const [isCoursesDropdownOpen, setIsCoursesDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedMegaCategory, setSelectedMegaCategory] = useState<CourseCategory>('Project Management');

  const categories: CourseCategory[] = [
    'Project Management',
    'Agile & Scrum',
    'DevOps',
    'IT Service Management',
    'Quality Management',
    'IT Security & Governance',
    'Cloud & Architecture',
    'Business Analysis'
  ];

  const categoryFilteredCourses = courses.filter(c => c.category === selectedMegaCategory);

  return (
    <nav className="bg-white text-slate-800 sticky top-0 z-40 shadow-xs border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-xs text-white">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-2xl font-extrabold tracking-tight text-slate-900 font-['Outfit']">INVENSIS</span>
                <span className="text-2xl font-light tracking-wider text-blue-600 font-['Outfit']">LEARNING</span>
              </div>
              <p className="text-[10px] tracking-wider text-slate-500 uppercase font-semibold">Globally Accredited Training</p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1 font-medium text-sm">
            
            {/* Courses Mega-Menu Trigger */}
            <div 
              className="relative"
              onMouseEnter={() => setIsCoursesDropdownOpen(true)}
              onMouseLeave={() => setIsCoursesDropdownOpen(false)}
            >
              <button
                id="nav-courses-dropdown-btn"
                className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg transition-colors ${
                  isCoursesDropdownOpen || activeTab === 'courses' 
                    ? 'bg-blue-50 text-blue-700 font-semibold' 
                    : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
                }`}
                onClick={() => {
                  setActiveTab('courses');
                  setIsCoursesDropdownOpen(false);
                }}
              >
                <Layers className="w-4 h-4 text-blue-600" />
                <span>{t.allCourses || 'All Courses'}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isCoursesDropdownOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} />
              </button>

              {/* Mega Menu Overlay */}
              {isCoursesDropdownOpen && (
                <div className="absolute top-full left-0 w-[800px] bg-white text-slate-900 rounded-xl shadow-xl border border-slate-200 mt-1 p-5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="grid grid-cols-12 gap-5">
                    
                    {/* Categories Column */}
                    <div className="col-span-5 border-r border-slate-100 pr-3 space-y-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 px-2.5">
                        {t.categoriesTitle || 'Course Categories'}
                      </p>
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onMouseEnter={() => setSelectedMegaCategory(cat)}
                          onClick={() => {
                            setActiveTab('courses');
                            setIsCoursesDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between transition-all ${
                            selectedMegaCategory === cat
                              ? 'bg-blue-50 text-blue-700 font-bold border-l-4 border-blue-600'
                              : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span>{cat}</span>
                          <ArrowRight className={`w-3 h-3 ${selectedMegaCategory === cat ? 'text-blue-600' : 'text-slate-300'}`} />
                        </button>
                      ))}
                    </div>

                    {/* Filtered Courses Column */}
                    <div className="col-span-7 pl-2">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          {selectedMegaCategory}
                        </p>
                        <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                          {categoryFilteredCourses.length} {t.foundCourses || 'Available'}
                        </span>
                      </div>

                      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                        {categoryFilteredCourses.map((c) => (
                          <div
                            key={c.id}
                            onClick={() => {
                              onSelectCourse(c);
                              setIsCoursesDropdownOpen(false);
                            }}
                            className="group p-2.5 rounded-lg border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all cursor-pointer"
                          >
                            <div className="flex items-start justify-between">
                              <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-700">
                                {c.title}
                              </h4>
                              <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">
                                {c.accreditationBadge}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{c.tagline}</p>
                            <div className="flex items-center space-x-3 text-[10px] text-slate-400 mt-1.5 font-medium">
                              <span>⏱ {c.durationHours} Hours / {c.durationDays} Days</span>
                              <span>⭐ {c.rating} ({c.reviewsCount})</span>
                              <span className="text-emerald-700 font-semibold">{t.passGuarantee || '100% Pass Guarantee'}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] text-slate-500">Looking for custom team training?</span>
                        <button
                          onClick={() => {
                            setIsCoursesDropdownOpen(false);
                            setActiveTab('corporate');
                          }}
                          className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1"
                        >
                          <span>{t.corporateTraining || 'Corporate Upskilling'}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              )}
            </div>

            {/* Schedules */}
            <button
              id="nav-schedules-btn"
              onClick={() => setActiveTab('schedules')}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg transition-colors ${
                activeTab === 'schedules' ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              <Calendar className="w-4 h-4 text-slate-500" />
              <span>{t.schedules || 'Live Schedules'}</span>
            </button>

            {/* Corporate Training */}
            <button
              id="nav-corporate-btn"
              onClick={() => setActiveTab('corporate')}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg transition-colors ${
                activeTab === 'corporate' ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              <Building2 className="w-4 h-4 text-slate-500" />
              <span>{t.corporateTraining || 'Corporate Training'}</span>
            </button>

            {/* Accreditations */}
            <button
              id="nav-accreditations-btn"
              onClick={() => setActiveTab('accreditations')}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg transition-colors ${
                activeTab === 'accreditations' ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              <Award className="w-4 h-4 text-slate-500" />
              <span>{t.accreditations || 'Accreditations'}</span>
            </button>

            {/* Google Drive Hub */}
            <button
              id="nav-drive-btn"
              onClick={onOpenDriveModal}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-slate-700 hover:text-blue-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors text-xs"
            >
              <FolderGit2 className="w-3.5 h-3.5 text-blue-600" />
              <span className="font-semibold text-slate-800">{t.driveDataHub || 'Drive Data Hub'}</span>
            </button>

          </div>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              id="nav-search-btn"
              onClick={onSearchFocus}
              className="p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
              title={t.searchCoursesButton || 'Search Courses'}
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              id="nav-quote-cta-btn"
              onClick={onOpenQuoteModal}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-lg shadow-xs text-xs tracking-wide transition-colors flex items-center space-x-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.requestQuote || 'Enterprise Quote'}</span>
            </button>
          </div>

          {/* Mobile Menu Burger */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-slate-700 hover:text-slate-900 hover:bg-slate-100"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-3">
          <button
            onClick={() => { setActiveTab('courses'); setIsMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded text-slate-700 hover:bg-slate-100 text-sm font-medium flex items-center space-x-2"
          >
            <Layers className="w-4 h-4 text-blue-600" />
            <span>{t.allCourses || 'All Courses & Certifications'}</span>
          </button>
          <button
            onClick={() => { setActiveTab('schedules'); setIsMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded text-slate-700 hover:bg-slate-100 text-sm font-medium flex items-center space-x-2"
          >
            <Calendar className="w-4 h-4 text-blue-600" />
            <span>{t.schedules || 'Schedules & Batches'}</span>
          </button>
          <button
            onClick={() => { setActiveTab('corporate'); setIsMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded text-slate-700 hover:bg-slate-100 text-sm font-medium flex items-center space-x-2"
          >
            <Building2 className="w-4 h-4 text-blue-600" />
            <span>{t.corporateTraining || 'Corporate Enterprise Training'}</span>
          </button>
          <button
            onClick={() => { setActiveTab('accreditations'); setIsMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded text-slate-700 hover:bg-slate-100 text-sm font-medium flex items-center space-x-2"
          >
            <Award className="w-4 h-4 text-blue-600" />
            <span>{t.accreditations || 'Global Accreditations'}</span>
          </button>
          <button
            onClick={() => { onOpenDriveModal(); setIsMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded bg-slate-50 text-slate-800 text-sm font-semibold flex items-center space-x-2"
          >
            <FolderGit2 className="w-4 h-4 text-blue-600" />
            <span>{t.driveDataHub || 'Drive Data Hub'}</span>
          </button>
          {onOpenAdmin && (
            <button
              onClick={() => { onOpenAdmin(); setIsMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded bg-blue-50 text-blue-900 text-sm font-semibold flex items-center space-x-2 border border-blue-200"
            >
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Admin & CRM Portal</span>
            </button>
          )}

          <div className="pt-2">
            <button
              onClick={() => { onOpenQuoteModal(); setIsMobileMenuOpen(false); }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg text-sm"
            >
              {t.requestQuote || 'Request a Custom Quote'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

