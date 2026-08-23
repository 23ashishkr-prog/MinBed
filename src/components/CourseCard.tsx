import React from 'react';
import { 
  Star, 
  Clock, 
  Award, 
  Calendar, 
  CheckCircle, 
  Download, 
  ArrowRight, 
  Sparkles,
  ShieldCheck,
  FolderGit2
} from 'lucide-react';
import { Course, Currency, CurrencyCode, BatchSchedule } from '../types';
import { SUPPORTED_CURRENCIES } from '../data/coursesData';

interface CourseCardProps {
  course: Course;
  selectedCurrency: CurrencyCode;
  upcomingBatch?: BatchSchedule;
  onSelectCourse: (course: Course) => void;
  onEnrollNow: (course: Course, batch?: BatchSchedule) => void;
  onDownloadSyllabus: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  selectedCurrency,
  upcomingBatch,
  onSelectCourse,
  onEnrollNow,
  onDownloadSyllabus
}) => {
  const currencyObj = SUPPORTED_CURRENCIES.find(c => c.code === selectedCurrency) || SUPPORTED_CURRENCIES[0];

  const formatPrice = (usdAmount: number) => {
    const converted = Math.round(usdAmount * currencyObj.rateToUSD);
    return `${currencyObj.symbol}${converted.toLocaleString()}`;
  };

  const discountPercent = Math.round(
    ((course.basePriceUSD - course.discountPriceUSD) / course.basePriceUSD) * 100
  );

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs hover:shadow-md hover:border-blue-400 transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      
      {/* Top Header Card Info */}
      <div className="p-5 pb-4">
        
        {/* Badges row */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100 flex items-center space-x-1">
            <Award className="w-3 h-3 text-blue-600" />
            <span>{course.accreditationBadge}</span>
          </span>

          <div className="flex items-center space-x-1.5">
            {course.bestseller && (
              <span className="text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200/80 px-2 py-0.5 rounded-md">
                Bestseller
              </span>
            )}
            <span className="text-[10px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
              {course.level}
            </span>
          </div>
        </div>

        {/* Course Title */}
        <h3 
          onClick={() => onSelectCourse(course)}
          className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors cursor-pointer line-clamp-2 leading-snug font-['Outfit']"
        >
          {course.title}
        </h3>

        {/* Tagline */}
        <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
          {course.tagline}
        </p>

        {/* Rating and Duration info */}
        <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600">
          <div className="flex items-center space-x-1.5">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="font-bold text-slate-900">{course.rating}</span>
            <span className="text-[11px] text-slate-400">({course.reviewsCount})</span>
          </div>

          <div className="flex items-center space-x-1.5 text-slate-600">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-medium">{course.durationHours} Hours / {course.durationDays} Days</span>
          </div>
        </div>

        {/* Upcoming Live Batch Date */}
        {upcomingBatch && (
          <div className="mt-3 bg-blue-50/50 border border-blue-100 rounded-lg p-2.5 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <Calendar className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <div>
                <p className="text-[10px] font-semibold text-blue-900 uppercase">Next Live Batch</p>
                <p className="font-bold text-slate-900 text-xs">
                  {new Date(upcomingBatch.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(upcomingBatch.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
            {upcomingBatch.isGuaranteedToRun && (
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/80 px-1.5 py-0.5 rounded shrink-0">
                ✓ Guaranteed
              </span>
            )}
          </div>
        )}

        {/* Highlights bullets */}
        <ul className="mt-3.5 space-y-1.5 text-[11px] text-slate-600">
          <li className="flex items-center space-x-1.5">
            <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
            <span>{course.pduOrContactHours} PDUs / Official Contact Hours Certificate</span>
          </li>
          <li className="flex items-center space-x-1.5">
            <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
            <span>100% Exam Pass Guarantee with free retake coaching</span>
          </li>
        </ul>

      </div>

      {/* Footer Price & Action Buttons */}
      <div className="bg-slate-50/80 p-5 pt-4 border-t border-slate-100">
        
        {/* Pricing */}
        <div className="flex items-baseline justify-between mb-3">
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-xl sm:text-2xl font-extrabold text-slate-900 font-['Outfit']">
                {formatPrice(course.discountPriceUSD)}
              </span>
              <span className="text-xs text-slate-400 line-through">
                {formatPrice(course.basePriceUSD)}
              </span>
            </div>
            <p className="text-[10px] text-emerald-700 font-semibold">Save {discountPercent}% • Early Bird Batch</p>
          </div>

          <button
            onClick={() => onDownloadSyllabus(course)}
            className="text-xs font-semibold text-slate-600 hover:text-blue-600 flex items-center space-x-1 p-1"
            title="Download Course Syllabus"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Syllabus</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            id={`course-view-details-${course.id}`}
            onClick={() => onSelectCourse(course)}
            className="w-full bg-white hover:bg-slate-50 text-slate-700 font-semibold py-2.5 px-3 rounded-lg border border-slate-300 text-xs transition-colors text-center shadow-2xs"
          >
            Curriculum
          </button>

          <button
            id={`course-enroll-btn-${course.id}`}
            onClick={() => onEnrollNow(course, upcomingBatch)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-3 rounded-lg text-xs transition-colors shadow-xs flex items-center justify-center space-x-1"
          >
            <span>Enroll Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
};
