import React, { useState } from 'react';
import { 
  X, 
  Award, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  Download, 
  Star, 
  Users, 
  HelpCircle, 
  BookOpen, 
  ShieldCheck, 
  Sparkles, 
  FolderGit2, 
  ArrowRight,
  FileText
} from 'lucide-react';
import { Course, BatchSchedule, CurrencyCode, DriveFileItem } from '../types';
import { SUPPORTED_CURRENCIES } from '../data/coursesData';

interface CourseDetailModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
  selectedCurrency: CurrencyCode;
  batchSchedules: BatchSchedule[];
  onEnrollBatch: (course: Course, batch?: BatchSchedule) => void;
  onDownloadSyllabus: (course: Course) => void;
  onOpenCorporate: () => void;
  driveFiles: DriveFileItem[];
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  isOpen,
  onClose,
  selectedCurrency,
  batchSchedules,
  onEnrollBatch,
  onDownloadSyllabus,
  onOpenCorporate,
  driveFiles
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'exam' | 'schedules' | 'faq'>('overview');

  if (!isOpen || !course) return null;

  const currencyObj = SUPPORTED_CURRENCIES.find(c => c.code === selectedCurrency) || SUPPORTED_CURRENCIES[0];
  const formatPrice = (usdAmount: number) => {
    const converted = Math.round(usdAmount * currencyObj.rateToUSD);
    return `${currencyObj.symbol}${converted.toLocaleString()}`;
  };

  const courseBatches = batchSchedules.filter(b => b.courseId === course.id);

  // Check if there is a matching drive syllabus
  const courseKey = (course.shortTitle || course.title || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const matchedDriveFile = driveFiles.find(
    f => f.parsedCourseId === course.id || (courseKey && f.name.toLowerCase().includes(courseKey))
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white w-full max-w-5xl rounded-xl shadow-xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Top Banner */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-800 p-2 rounded-lg transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider bg-blue-600 text-white px-2.5 py-0.5 rounded">
              {course.category}
            </span>
            <span className="text-xs font-semibold text-slate-200 bg-slate-800 px-2.5 py-0.5 rounded border border-slate-700 flex items-center space-x-1">
              <Award className="w-3.5 h-3.5 text-blue-400" />
              <span>{course.certificationBody} • {course.accreditationBadge}</span>
            </span>
            <span className="text-xs text-slate-300 bg-slate-800 px-2.5 py-0.5 rounded">
              Level: {course.level}
            </span>
          </div>

          <h2 className="text-xl sm:text-3xl font-extrabold text-white leading-tight font-['Outfit']">
            {course.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl leading-relaxed">
            {course.tagline}
          </p>

          {/* Quick specs grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-slate-800 text-xs">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-slate-800 rounded-lg text-blue-400">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Duration</p>
                <p className="font-bold text-white">{course.durationHours} Hours / {course.durationDays} Days</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <div className="p-2 bg-slate-800 rounded-lg text-blue-400">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Credits</p>
                <p className="font-bold text-white">{course.pduOrContactHours} PDUs / Contact Hrs</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <div className="p-2 bg-slate-800 rounded-lg text-blue-400">
                <Star className="w-4 h-4 fill-current" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Alumni Rating</p>
                <p className="font-bold text-white">{course.rating} / 5.0 ({course.reviewsCount} reviews)</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <div className="p-2 bg-slate-800 rounded-lg text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Assurance</p>
                <p className="font-bold text-emerald-300">100% Pass Guarantee</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 flex items-center space-x-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview & Highlights' },
            { id: 'curriculum', label: `Curriculum (${course.curriculum.length} Modules)` },
            { id: 'exam', label: 'Exam & Certification' },
            { id: 'schedules', label: `Upcoming Batches (${courseBatches.length})` },
            { id: 'faq', label: 'FAQs' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3.5 px-3 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600 bg-white shadow-2xs'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Tab Contents (Scrollable) */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 text-slate-700 space-y-6 text-sm bg-white">
          
          {/* Tab 1: Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-2 font-['Outfit']">About This Certification Program</h3>
                <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
                  {course.overview}
                </p>
              </div>

              {/* Key Highlights */}
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center space-x-2 font-['Outfit']">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span>Key Course Highlights</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.keyHighlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Learning Objectives */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-3 font-['Outfit']">What You Will Learn & Master</h4>
                <div className="space-y-2">
                  {course.learningObjectives.map((obj, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-600">
                      <span className="font-bold text-blue-700 bg-blue-50 w-5 h-5 rounded flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Who Should Attend & Prerequisites */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Who Should Attend
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {course.targetAudience.map((aud, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>{aud}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Prerequisites & Eligibility
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {course.prerequisites.map((prereq, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>{prereq}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          )}

          {/* Tab 2: Curriculum */}
          {activeTab === 'curriculum' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-['Outfit']">Comprehensive Course Syllabus</h3>
                  <p className="text-xs text-slate-500">Structured into {course.curriculum.length} core learning modules ({course.durationHours} hours total)</p>
                </div>
                <button
                  onClick={() => onDownloadSyllabus(course)}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold px-3 py-1.5 rounded-lg text-xs flex items-center space-x-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Full Syllabus</span>
                </button>
              </div>

              <div className="space-y-3">
                {course.curriculum.map((module) => (
                  <div
                    key={module.moduleNumber}
                    className="border border-slate-200 rounded-xl p-4 bg-white hover:border-blue-400 transition-colors shadow-2xs"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="bg-slate-900 text-white font-bold text-xs px-2.5 py-1 rounded">
                          Module {module.moduleNumber}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 font-['Outfit']">
                          {module.title}
                        </h4>
                      </div>
                      <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        ⏱ {module.durationHours} hrs
                      </span>
                    </div>

                    <div className="mt-3 pl-2 border-l-2 border-slate-200 space-y-1.5">
                      {module.topics.map((topic, tIdx) => (
                        <p key={tIdx} className="text-xs text-slate-600 flex items-center space-x-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                          <span>{topic}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Exam Details */}
          {activeTab === 'exam' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1 font-['Outfit']">Official Examination & Certification Format</h3>
                <p className="text-xs text-slate-500">Authorized guidelines from {course.certificationBody}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <p className="text-[11px] uppercase font-bold text-slate-400">Exam Question Format</p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 mt-1">{course.examDetails.format}</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <p className="text-[11px] uppercase font-bold text-slate-400">Total Questions</p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 mt-1">{course.examDetails.questionsCount} Questions</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <p className="text-[11px] uppercase font-bold text-slate-400">Time Allowed</p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 mt-1">{course.examDetails.durationMinutes} Minutes ({Math.round(course.examDetails.durationMinutes / 60)} Hours)</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <p className="text-[11px] uppercase font-bold text-slate-400">Passing Score Criteria</p>
                  <p className="text-xs sm:text-sm font-bold text-emerald-700 mt-1">{course.examDetails.passingScore}</p>
                </div>
              </div>

              {/* Pass Guarantee Assurance */}
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-5">
                <div className="flex items-start space-x-3">
                  <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-emerald-900 font-['Outfit']">Invensis 100% Exam Pass Guarantee</h4>
                    <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                      We stand firmly behind our curriculum and instructor quality. If you attend all sessions, complete the mock exam simulator drills, and do not pass your official exam on your first try within 45 days, Invensis Learning provides <strong>free 1-on-1 coaching</strong> and pays for your <strong>second exam attempt</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Schedules */}
          {activeTab === 'schedules' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-['Outfit']">Available Live Virtual Batches</h3>
                  <p className="text-xs text-slate-500">Select your preferred timezone and date slot</p>
                </div>
              </div>

              {courseBatches.length > 0 ? (
                <div className="space-y-3">
                  {courseBatches.map((b) => (
                    <div
                      key={b.id}
                      className="border border-slate-200 rounded-xl p-4 bg-white hover:border-blue-400 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="bg-slate-100 text-slate-800 font-bold text-xs px-2.5 py-0.5 rounded">
                            {b.days}
                          </span>
                          <span className="text-xs font-bold text-slate-900">
                            {new Date(b.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(b.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                          {b.isGuaranteedToRun && (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                              ✓ 100% Guaranteed to Run
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 font-medium">
                          🕒 {b.timeSlot} ({b.timezone})
                        </p>
                        <p className="text-[11px] text-slate-500">
                          👨‍🏫 Trainer: <strong>{b.instructor.name}</strong> ({b.instructor.designation} • {b.instructor.experienceYears}+ yrs exp)
                        </p>
                      </div>

                      <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto gap-2">
                        <div className="text-right">
                          <span className="text-base font-extrabold text-slate-900 font-['Outfit']">
                            {formatPrice(b.priceUSD)}
                          </span>
                          <p className="text-[10px] text-emerald-700 font-bold">
                            {b.availableSeats} of {b.totalSeats} seats left
                          </p>
                        </div>
                        <button
                          onClick={() => onEnrollBatch(course, b)}
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg text-xs transition-colors shadow-xs"
                        >
                          Book Seat
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-slate-50 rounded-xl border border-slate-200 text-slate-500">
                  <Calendar className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                  <p className="text-xs font-bold text-slate-700">Custom Weekend & Weekday batches available on demand.</p>
                  <button
                    onClick={onOpenCorporate}
                    className="mt-3 bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-1.5 rounded-lg text-xs transition-colors"
                  >
                    Request Custom Schedule
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Tab 5: FAQs */}
          {activeTab === 'faq' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 mb-2 font-['Outfit']">Frequently Asked Questions</h3>
              <div className="space-y-3">
                {course.faqs.map((faq, idx) => (
                  <div key={idx} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 flex items-start space-x-2 font-['Outfit']">
                      <HelpCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{faq.question}</span>
                    </h4>
                    <p className="text-xs text-slate-600 mt-2 pl-6 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Sticky Footer Actions */}
        <div className="bg-slate-50 p-4 sm:p-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-extrabold text-slate-900 font-['Outfit']">
                {formatPrice(course.discountPriceUSD)}
              </span>
              <span className="text-xs text-slate-400 line-through">
                {formatPrice(course.basePriceUSD)}
              </span>
            </div>
            <p className="text-[11px] text-emerald-700 font-medium">Includes Live Training + Mock Exams + 100% Pass Guarantee</p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => onDownloadSyllabus(course)}
              className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold px-4 py-2.5 rounded-lg text-xs flex items-center space-x-1.5 transition-colors shadow-2xs"
            >
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              <span>{matchedDriveFile ? 'View Drive Syllabus' : 'Download Syllabus'}</span>
            </button>

            <button
              id={`modal-enroll-action-btn-${course.id}`}
              onClick={() => onEnrollBatch(course, courseBatches[0])}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-lg text-xs sm:text-sm shadow-xs transition-colors flex items-center space-x-2"
            >
              <span>Instant Enrollment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
