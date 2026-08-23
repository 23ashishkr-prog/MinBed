import React, { useState } from 'react';
import { 
  Search, 
  ShieldCheck, 
  Users, 
  Trophy, 
  Sparkles, 
  CheckCircle, 
  ArrowRight,
  FolderGit2
} from 'lucide-react';
import { CourseCategory, Course, CurrencyCode } from '../types';
import { Translations } from '../services/i18n';
import { SUPPORTED_CURRENCIES } from '../data/coursesData';

interface HeroProps {
  onSearch: (searchTerm: string, category: string) => void;
  onExploreCourses: () => void;
  onOpenCorporate: () => void;
  onOpenDriveModal: () => void;
  courses: Course[];
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  t: Translations;
  selectedCurrency: CurrencyCode;
}

export const Hero: React.FC<HeroProps> = ({
  onSearch,
  onExploreCourses,
  onOpenCorporate,
  onOpenDriveModal,
  courses,
  searchInputRef,
  t,
  selectedCurrency
}) => {
  const [keyword, setKeyword] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [suggestions, setSuggestions] = useState<Course[]>([]);

  const curr = SUPPORTED_CURRENCIES.find(c => c.code === selectedCurrency) || SUPPORTED_CURRENCIES[0];

  const formatPrice = (usd: number) => {
    const converted = Math.round(usd * curr.rateToUSD);
    return `${curr.symbol}${converted.toLocaleString()}`;
  };

  const handleKeywordChange = (val: string) => {
    setKeyword(val);
    if (val.trim().length > 1) {
      const filtered = courses.filter(c => 
        c.title.toLowerCase().includes(val.toLowerCase()) || 
        c.shortTitle.toLowerCase().includes(val.toLowerCase()) ||
        c.category.toLowerCase().includes(val.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(keyword, selectedCat);
    setSuggestions([]);
  };

  return (
    <section className="relative bg-gradient-to-b from-blue-50/50 via-white to-slate-50 text-slate-900 overflow-hidden pt-10 pb-16 lg:pb-20 border-b border-slate-200">
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-5">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-1.5 shadow-2xs text-xs text-blue-800 font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>{t.heroBadge || 'Global Authorized Training Partner (ATP)'}</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight font-['Outfit']">
            {t.heroTitle1 || 'Accelerate Your Career With'} <br className="hidden sm:inline" />
            <span className="text-blue-600">
              {t.heroTitleHighlight || 'Globally Accredited'} {t.heroTitle2 || 'Certifications'}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            {t.heroSubtitle || 'Master high-impact skills in Project Management, Agile, DevOps, ITIL 4, Six Sigma, and Cloud with live expert-led training and 100% pass guarantee.'}
          </p>

          {/* Interactive Search Bar / Course Finder */}
          <div className="relative max-w-2xl mx-auto mt-6">
            <form onSubmit={handleSearchSubmit} className="bg-white p-2 rounded-xl shadow-md flex flex-col sm:flex-row items-center gap-2 border border-slate-200">
              
              {/* Category Selector */}
              <div className="w-full sm:w-44 border-b sm:border-b-0 sm:border-r border-slate-200 px-3 py-1.5">
                <label className="block text-[10px] uppercase font-bold text-slate-400 text-left">{t.allCategories || 'Category'}</label>
                <select
                  id="hero-category-select"
                  value={selectedCat}
                  onChange={(e) => setSelectedCat(e.target.value)}
                  className="w-full text-xs font-semibold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="All">{t.allCategories || 'All Categories'}</option>
                  <option value="Project Management">Project Management</option>
                  <option value="Agile & Scrum">Agile & Scrum</option>
                  <option value="DevOps">DevOps</option>
                  <option value="IT Service Management">IT Service Management</option>
                  <option value="Quality Management">Quality Management</option>
                  <option value="IT Security & Governance">IT Security & Governance</option>
                  <option value="Business Analysis">Business Analysis</option>
                </select>
              </div>

              {/* Keyword Search */}
              <div className="w-full flex-1 px-3 py-1.5 flex items-center">
                <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                <input
                  id="hero-search-input"
                  ref={searchInputRef}
                  type="text"
                  placeholder={t.searchPlaceholder || 'Search PMP, ITIL, CSM, Six Sigma, DevOps, TOGAF...'}
                  value={keyword}
                  onChange={(e) => handleKeywordChange(e.target.value)}
                  className="w-full text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              {/* Submit Button */}
              <button
                id="hero-search-submit-btn"
                type="submit"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg text-xs sm:text-sm transition-all flex items-center justify-center space-x-1.5 shrink-0 shadow-xs"
              >
                <span>{t.searchCoursesButton || 'Find Course'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Live Autocomplete Dropdown */}
            {suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-200 z-50 text-left overflow-hidden divide-y divide-slate-100">
                {suggestions.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => {
                      setKeyword(c.title);
                      setSuggestions([]);
                      onSearch(c.title, c.category);
                    }}
                    className="p-3 hover:bg-blue-50/60 cursor-pointer flex items-center justify-between text-slate-900 transition-colors"
                  >
                    <div>
                      <p className="text-xs font-bold text-blue-900">{c.title}</p>
                      <p className="text-[11px] text-slate-500">{c.category} • {c.accreditationBadge}</p>
                    </div>
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                      {formatPrice(c.discountPriceUSD)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick CTAs & Google Drive status link */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <button
              id="hero-explore-btn"
              onClick={onExploreCourses}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-lg text-xs sm:text-sm shadow-xs transition-colors flex items-center space-x-2"
            >
              <span>{t.exploreCatalog || 'Explore 60+ Programs'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <button
              id="hero-corporate-btn"
              onClick={onOpenCorporate}
              className="bg-white hover:bg-slate-50 text-slate-700 font-semibold px-5 py-2.5 rounded-lg text-xs sm:text-sm border border-slate-300 transition-colors flex items-center space-x-2"
            >
              <span>{t.corporateTraining || 'Corporate Upskilling'}</span>
            </button>

            <button
              id="hero-drive-sync-btn"
              onClick={onOpenDriveModal}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-lg text-xs border border-slate-200 transition-colors flex items-center space-x-1.5"
            >
              <FolderGit2 className="w-4 h-4 text-blue-600" />
              <span className="text-slate-800">{t.driveDataHub || 'Drive Data Hub'}</span>
            </button>
          </div>

          {/* Key Value Metric Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-8 text-left">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-blue-600" />
                <span className="text-base sm:text-lg font-extrabold text-slate-900">100,000+</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">{t.globalLearners || 'Professionals Trained'}</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
              <div className="flex items-center space-x-2">
                <Trophy className="w-4 h-4 text-blue-600" />
                <span className="text-base sm:text-lg font-extrabold text-slate-900">98.4%</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">First-Time Pass Rate</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="text-base sm:text-lg font-extrabold text-slate-900">100%</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">{t.passGuarantee || 'Exam Pass Guarantee'}</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span className="text-base sm:text-lg font-extrabold text-slate-900">450+</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">Fortune 500 Clients</p>
            </div>
          </div>

        </div>
      </div>

      {/* Accreditation Ticker Ribbon */}
      <div className="mt-12 pt-6 border-t border-slate-200 bg-slate-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] uppercase tracking-widest text-slate-500 font-semibold mb-4">
            Authorized Training Partner & Global Accreditation Body Approvals
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs font-semibold text-slate-700">
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
              PMI Authorized Partner
            </span>
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
              PeopleCert / AXELOS ATO
            </span>
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
              Scrum Alliance CSTs
            </span>
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
              IASSC Accredited Provider
            </span>
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
              DevOps Institute REP
            </span>
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
              IIBA Endorsed Provider
            </span>
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
              Scaled Agile Partner (SAFe)
            </span>
          </div>
        </div>
      </div>

    </section>
  );
};

