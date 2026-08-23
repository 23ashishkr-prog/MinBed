import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  Search, 
  RotateCcw, 
  Award, 
  CheckSquare, 
  ArrowUpDown,
  BookOpen
} from 'lucide-react';
import { Course, CourseCategory, BatchSchedule, CurrencyCode } from '../types';
import { CourseCard } from './CourseCard';

interface CourseCatalogProps {
  courses: Course[];
  batchSchedules: BatchSchedule[];
  selectedCurrency: CurrencyCode;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCourse: (course: Course) => void;
  onEnrollNow: (course: Course, batch?: BatchSchedule) => void;
  onDownloadSyllabus: (course: Course) => void;
}

export const CourseCatalog: React.FC<CourseCatalogProps> = ({
  courses,
  batchSchedules,
  selectedCurrency,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onSelectCourse,
  onEnrollNow,
  onDownloadSyllabus
}) => {
  const [selectedBody, setSelectedBody] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'price-asc' | 'price-desc'>('popular');

  const certificationBodies = ['All', 'PMI', 'PeopleCert / AXELOS', 'Scrum Alliance', 'IASSC', 'ISACA', 'DevOps Institute', 'IIBA', 'Scaled Agile (SAFe)'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredAndSortedCourses = useMemo(() => {
    let result = courses.filter((c) => {
      const matchCategory = selectedCategory === 'All' || c.category === selectedCategory;
      const matchBody = selectedBody === 'All' || c.certificationBody.includes(selectedBody);
      const matchLevel = selectedLevel === 'All' || c.level === selectedLevel;
      const matchSearch = searchQuery.trim() === '' || 
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.accreditationBadge.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCategory && matchBody && matchLevel && matchSearch;
    });

    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'price-asc') {
      result.sort((a, b) => a.discountPriceUSD - b.discountPriceUSD);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.discountPriceUSD - a.discountPriceUSD);
    } else {
      result.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
    }

    return result;
  }, [courses, selectedCategory, selectedBody, selectedLevel, searchQuery, sortBy]);

  const handleResetFilters = () => {
    onSelectCategory('All');
    setSelectedBody('All');
    setSelectedLevel('All');
    onSearchChange('');
    setSortBy('popular');
  };

  return (
    <div id="course-catalog-section" className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-slate-200 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
              <BookOpen className="w-4 h-4" />
              <span>Accredited Programs</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit']">
              {selectedCategory === 'All' ? 'All Professional Certification Courses' : `${selectedCategory} Certifications`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Showing {filteredAndSortedCourses.length} accredited training programs with live upcoming batches
            </p>
          </div>

          {/* Quick Search & Sort */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-60">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Filter courses..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center space-x-1.5 bg-white px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500 text-[11px]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent font-semibold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar Filters */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-6">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2 text-slate-900 font-bold text-sm">
                  <Filter className="w-4 h-4 text-blue-600" />
                  <span>Filter Programs</span>
                </div>
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center space-x-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Accreditation Body Filter */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Accreditation Body
                </label>
                <div className="space-y-1">
                  {certificationBodies.map((body) => (
                    <button
                      key={body}
                      onClick={() => setSelectedBody(body)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                        selectedBody === body
                          ? 'bg-blue-600 text-white font-bold'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="truncate">{body}</span>
                      {selectedBody === body && <CheckSquare className="w-3.5 h-3.5 text-white shrink-0 ml-1" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Level Filter */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Experience Level
                </label>
                <div className="space-y-1">
                  {levels.map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setSelectedLevel(lvl)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                        selectedLevel === lvl
                          ? 'bg-blue-600 text-white font-bold'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span>{lvl}</span>
                      {selectedLevel === lvl && <CheckSquare className="w-3.5 h-3.5 text-white shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Invensis Pass Guarantee Card in Sidebar */}
              <div className="bg-blue-50/70 p-4 rounded-xl border border-blue-200 text-xs">
                <div className="flex items-center space-x-1.5 text-blue-900 font-bold mb-1">
                  <Award className="w-4 h-4 text-blue-600" />
                  <span>100% Pass Guarantee</span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  All live courses include full-length exam mock simulations and free retake coaching.
                </p>
              </div>

            </div>
          </div>

          {/* Right Courses Grid */}
          <div className="lg:col-span-3">
            {filteredAndSortedCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredAndSortedCourses.map((course) => {
                  const upcoming = batchSchedules.find(b => b.courseId === course.id);
                  return (
                    <CourseCard
                      key={course.id}
                      course={course}
                      selectedCurrency={selectedCurrency}
                      upcomingBatch={upcoming}
                      onSelectCourse={onSelectCourse}
                      onEnrollNow={onEnrollNow}
                      onDownloadSyllabus={onDownloadSyllabus}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl border border-slate-200 p-8 shadow-xs">
                <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-900 font-['Outfit']">No courses match your filter</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                  Try clearing your search query or selecting "All" in the category and accreditation filters.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-lg text-xs transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
